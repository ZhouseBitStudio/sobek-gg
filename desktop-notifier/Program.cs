using System.Diagnostics;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Text.Json;
using Microsoft.Win32;

namespace SobekNotifier;

internal static class Program
{
    private const string MutexName = "Global\\SOBEK_GG_DESKTOP_NOTIFIER_SINGLE_INSTANCE";

    [STAThread]
    private static void Main()
    {
        using var mutex = new Mutex(true, MutexName, out bool isNew);
        if (!isNew)
        {
            MessageBox.Show(
                "برنامج SOBEK GG Notifier شغّال بالفعل جنب الساعة تحت!",
                "SOBEK GG",
                MessageBoxButtons.OK,
                MessageBoxIcon.Information,
                MessageBoxDefaultButton.Button1,
                MessageBoxOptions.RtlReading | MessageBoxOptions.RightAlign
            );
            return;
        }

        ApplicationConfiguration.Initialize();
        Application.Run(new NotifierContext());
    }
}

internal sealed class CreatorEntry
{
    public string Id { get; set; } = "";
    public string Name { get; set; } = "";
    public string NameAr { get; set; } = "";
    public List<string> Games { get; set; } = new();
    public string Twitch { get; set; } = "";
    public string Kick { get; set; } = "";
    public string Youtube { get; set; } = "";

    public string DisplayName => string.IsNullOrWhiteSpace(NameAr) ? Name : NameAr;
    public string PrimaryGame => Games.FirstOrDefault() ?? "lol-pc";
    public string ProfileUrl => $"https://sobekgg.com/streamers/{Uri.EscapeDataString(PrimaryGame)}/{Uri.EscapeDataString(Id)}";
}

internal sealed class CreatorsPayload
{
    public bool Ok { get; set; }
    public long Ts { get; set; }
    public List<CreatorEntry> Creators { get; set; } = new();
}

internal sealed class LiveInfo
{
    public int ViewerCount { get; set; }
    public string? Platform { get; set; }
    public string? Title { get; set; }
}

internal sealed class LiveMapWrap
{
    public Dictionary<string, LiveInfo> LiveMap { get; set; } = new(StringComparer.OrdinalIgnoreCase);
}

internal sealed class BootstrapPayload
{
    public bool Ok { get; set; }
    public long Ts { get; set; }
    public LiveMapWrap? TwitchLive { get; set; }
    public LiveMapWrap? KickLive { get; set; }
    public LiveMapWrap? YoutubeLive { get; set; }
}

internal sealed class AppConfig
{
    public HashSet<string> Favorites { get; set; } = new(StringComparer.OrdinalIgnoreCase);
    public bool NotifyAll { get; set; }
    public bool AutoStart { get; set; }
    public int PollSeconds { get; set; } = 60;
}

internal sealed class NotifierContext : ApplicationContext
{
    private const string CreatorsUrl = "https://live.sobekgg.com/creators.json";
    private const string BootstrapUrl = "https://live.sobekgg.com/bootstrap.json";
    private const string RunRegKey = @"SOFTWARE\Microsoft\Windows\CurrentVersion\Run";
    private const string RunAppName = "SOBEK-GG-Notifier";

    private static readonly JsonSerializerOptions JsonOpts = new() { PropertyNameCaseInsensitive = true };

    private readonly string _configPath;
    private readonly HttpClient _http;
    private readonly NotifyIcon _tray;
    private readonly System.Windows.Forms.Timer _pollTimer;
    private readonly System.Windows.Forms.Timer _creatorsTimer;
    private readonly AppConfig _config;
    private readonly Dictionary<string, DateTime> _liveState = new(StringComparer.OrdinalIgnoreCase);
    private readonly TimeSpan _offlineGrace = TimeSpan.FromMinutes(15);

    private List<CreatorEntry> _creators = new();
    private Dictionary<string, (string Platform, int Viewers)> _currentLive = new(StringComparer.OrdinalIgnoreCase);
    private string _lastToastUrl = "https://sobekgg.com/streamers/all";
    private bool _initialSeedDone;
    private SettingsForm? _settingsForm;
    private DateTime _lastSyncUtc = DateTime.MinValue;
    private bool _isChecking;

    public NotifierContext()
    {
        var dir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "SOBEK-GG");
        Directory.CreateDirectory(dir);
        _configPath = Path.Combine(dir, "config.json");
        _config = LoadConfig();

        _http = new HttpClient { Timeout = TimeSpan.FromSeconds(10) };
        _http.DefaultRequestHeaders.UserAgent.ParseAdd("SOBEK-GG-Desktop-Notifier/1.0");

        var icon = LoadAppIcon();
        var menu = new ContextMenuStrip { RightToLeft = RightToLeft.Yes };
        menu.Items.Add("إعدادات الستريمرز والمفضلة", null, (_, _) => ShowSettings());
        menu.Items.Add("فحص اللايف الآن", null, async (_, _) => await RefreshAllAsync(forceCreators: true));
        menu.Items.Add("إشعار تجريبي", null, (_, _) => SendTestNotification());
        menu.Items.Add("فتح صفحة الستريمرز", null, (_, _) => OpenUrl("https://sobekgg.com/streamers/all"));
        menu.Items.Add(new ToolStripSeparator());
        menu.Items.Add("إغلاق البرنامج", null, (_, _) => ExitApp());

        _tray = new NotifyIcon
        {
            Icon = icon,
            Text = "SOBEK GG — متابعة البث المباشر",
            ContextMenuStrip = menu,
            Visible = true,
        };
        _tray.DoubleClick += (_, _) => ShowSettings();
        _tray.BalloonTipClicked += (_, _) => OpenUrl(_lastToastUrl);

        _pollTimer = new System.Windows.Forms.Timer { Interval = Math.Clamp(_config.PollSeconds, 30, 300) * 1000 };
        _pollTimer.Tick += async (_, _) => await CheckLiveAsync();
        _pollTimer.Start();

        _creatorsTimer = new System.Windows.Forms.Timer { Interval = 10 * 60 * 1000 };
        _creatorsTimer.Tick += async (_, _) => await RefreshCreatorsAsync();
        _creatorsTimer.Start();

        _ = Task.Run(async () =>
        {
            await RefreshCreatorsAsync();
            await CheckLiveAsync();
            // Open settings on very first launch when user hasn't picked favorites yet
            if (_config.Favorites.Count == 0 && !_config.NotifyAll)
            {
                _tray.ContextMenuStrip?.Invoke(ShowSettings);
            }
        });
    }

    private static Icon LoadAppIcon()
    {
        try
        {
            var exeIcon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
            if (exeIcon != null) return exeIcon;
        }
        catch { }

        using var bmp = new Bitmap(32, 32);
        using var g = Graphics.FromImage(bmp);
        g.SmoothingMode = SmoothingMode.AntiAlias;
        g.Clear(Color.FromArgb(10, 14, 26));
        using var gold = new SolidBrush(Color.FromArgb(217, 168, 78));
        g.FillEllipse(gold, 2, 2, 28, 28);
        using var dark = new SolidBrush(Color.FromArgb(10, 14, 26));
        using var font = new Font("Segoe UI", 14, FontStyle.Bold, GraphicsUnit.Pixel);
        g.DrawString("S", font, dark, new RectangleF(0, 0, 32, 32), new StringFormat { Alignment = StringAlignment.Center, LineAlignment = StringAlignment.Center });
        return Icon.FromHandle(bmp.GetHicon());
    }

    private AppConfig LoadConfig()
    {
        try
        {
            if (File.Exists(_configPath))
            {
                var loaded = JsonSerializer.Deserialize<AppConfig>(File.ReadAllText(_configPath), JsonOpts);
                if (loaded != null) return loaded;
            }
        }
        catch { }
        return new AppConfig();
    }

    public void SaveConfig()
    {
        try
        {
            File.WriteAllText(_configPath, JsonSerializer.Serialize(_config, new JsonSerializerOptions { WriteIndented = true }));
            ApplyAutoStart(_config.AutoStart);
            _pollTimer.Interval = Math.Clamp(_config.PollSeconds, 30, 300) * 1000;
        }
        catch { }
    }

    private static void ApplyAutoStart(bool enabled)
    {
        try
        {
            using var key = Registry.CurrentUser.OpenSubKey(RunRegKey, writable: true);
            if (key == null) return;
            if (enabled)
                key.SetValue(RunAppName, $"\"{Application.ExecutablePath}\"");
            else
                key.DeleteValue(RunAppName, throwOnMissingValue: false);
        }
        catch { }
    }

    private async Task RefreshAllAsync(bool forceCreators)
    {
        if (forceCreators) await RefreshCreatorsAsync();
        await CheckLiveAsync();
    }

    public async Task RefreshCreatorsAsync()
    {
        try
        {
            var url = $"{CreatorsUrl}?t={DateTimeOffset.UtcNow.ToUnixTimeSeconds() / 60}";
            var json = await _http.GetStringAsync(url);
            var payload = JsonSerializer.Deserialize<CreatorsPayload>(json, JsonOpts);
            if (payload?.Creators is { Count: > 0 })
            {
                _creators = payload.Creators
                    .OrderBy(c => c.DisplayName, StringComparer.OrdinalIgnoreCase)
                    .ToList();
                NotifySettingsUi();
            }
        }
        catch { }
    }

    public async Task CheckLiveAsync()
    {
        if (_isChecking) return;
        _isChecking = true;
        try
        {
            if (_creators.Count == 0) await RefreshCreatorsAsync();
            var url = $"{BootstrapUrl}?m={DateTimeOffset.UtcNow.ToUnixTimeSeconds() / 60}";
            var json = await _http.GetStringAsync(url);
            var snap = JsonSerializer.Deserialize<BootstrapPayload>(json, JsonOpts);
            if (snap == null || !snap.Ok) return;

            var tw = snap.TwitchLive?.LiveMap ?? new(StringComparer.OrdinalIgnoreCase);
            var kick = snap.KickLive?.LiveMap ?? new(StringComparer.OrdinalIgnoreCase);
            var yt = snap.YoutubeLive?.LiveMap ?? new(StringComparer.OrdinalIgnoreCase);

            var nowUtc = DateTime.UtcNow;
            var newLive = new Dictionary<string, (string Platform, int Viewers)>(StringComparer.OrdinalIgnoreCase);
            var wentLive = new List<(CreatorEntry Creator, string Platform, int Viewers)>();

            foreach (var c in _creators)
            {
                string? plat = null;
                int viewers = 0;

                if (!string.IsNullOrEmpty(c.Twitch) && tw.TryGetValue(c.Twitch, out var twInfo))
                {
                    plat = "Twitch";
                    viewers = twInfo.ViewerCount;
                }
                else if (!string.IsNullOrEmpty(c.Kick) && kick.TryGetValue(c.Kick, out var kickInfo))
                {
                    plat = "Kick";
                    viewers = kickInfo.ViewerCount;
                }
                else if (!string.IsNullOrEmpty(c.Youtube) && yt.TryGetValue(c.Youtube, out var ytInfo))
                {
                    plat = "YouTube";
                    viewers = ytInfo.ViewerCount;
                }

                if (plat == null) continue;
                newLive[c.Id] = (plat, viewers);

                var stateKey = $"{c.Id}:{plat}";
                var wasRecentlyLive = _liveState.TryGetValue(stateKey, out var lastSeen) && (nowUtc - lastSeen) < _offlineGrace;
                _liveState[stateKey] = nowUtc;

                if (_initialSeedDone && !wasRecentlyLive)
                {
                    var wantsThis = _config.NotifyAll || _config.Favorites.Contains(c.Id) || _config.Favorites.Contains("creator-" + c.Id);
                    if (wantsThis)
                        wentLive.Add((c, plat, viewers));
                }
            }

            // Cleanup old offline entries beyond grace period
            foreach (var staleKey in _liveState.Where(kv => nowUtc - kv.Value >= _offlineGrace).Select(kv => kv.Key).ToList())
                _liveState.Remove(staleKey);

            _currentLive = newLive;
            _lastSyncUtc = nowUtc;
            _initialSeedDone = true;

            _tray.Text = newLive.Count > 0
                ? $"SOBEK GG — {newLive.Count} لايف الآن"
                : "SOBEK GG — لا يوجد بث مباشر الآن";

            foreach (var item in wentLive)
            {
                ShowToast(
                    $"{item.Creator.DisplayName} طلع لايف الآن!",
                    $"مباشر على {item.Platform}" + (item.Viewers > 0 ? $" ({item.Viewers:N0} مشاهد)" : "") + " — اضغط للمشاهدة",
                    item.Creator.ProfileUrl
                );
            }

            NotifySettingsUi();
        }
        catch { }
        finally
        {
            _isChecking = false;
        }
    }

    private void SendTestNotification()
    {
        ShowToast(
            "اختبار إشعارات SOBEK GG",
            "تمام! البرنامج شغّال محلياً على جهازك ومربوط مباشرة بالموقع (0 طلبات Worker).",
            "https://sobekgg.com/streamers/all"
        );
    }

    private void ShowToast(string title, string body, string url)
    {
        _lastToastUrl = url;
        void Display()
        {
            _tray.BalloonTipTitle = title;
            _tray.BalloonTipText = body;
            _tray.BalloonTipIcon = ToolTipIcon.Info;
            _tray.ShowBalloonTip(8000);
        }
        if (_settingsForm != null && !_settingsForm.IsDisposed && _settingsForm.IsHandleCreated)
            _settingsForm.BeginInvoke(Display);
        else
            Display();
    }

    private void NotifySettingsUi()
    {
        if (_settingsForm != null && !_settingsForm.IsDisposed && _settingsForm.IsHandleCreated)
        {
            _settingsForm.BeginInvoke(() => _settingsForm.RefreshData(_creators, _currentLive, _lastSyncUtc));
        }
    }

    private void ShowSettings()
    {
        if (_settingsForm == null || _settingsForm.IsDisposed)
        {
            _settingsForm = new SettingsForm(_config, SaveConfig, async () => await RefreshAllAsync(true), SendTestNotification, OpenUrl);
            _settingsForm.RefreshData(_creators, _currentLive, _lastSyncUtc);
        }
        _settingsForm.Show();
        _settingsForm.WindowState = FormWindowState.Normal;
        _settingsForm.BringToFront();
        _settingsForm.Activate();
    }

    private static void OpenUrl(string url)
    {
        try
        {
            if (url.StartsWith("https://sobekgg.com/", StringComparison.OrdinalIgnoreCase) || url.StartsWith("https://www.twitch.tv/", StringComparison.OrdinalIgnoreCase))
                Process.Start(new ProcessStartInfo { FileName = url, UseShellExecute = true });
        }
        catch { }
    }

    private void ExitApp()
    {
        _pollTimer.Stop();
        _creatorsTimer.Stop();
        _tray.Visible = false;
        _tray.Dispose();
        _http.Dispose();
        Application.Exit();
    }
}

internal sealed class SettingsForm : Form
{
    private readonly AppConfig _config;
    private readonly Action _saveConfig;
    private readonly Func<Task> _manualRefresh;
    private readonly Action _testNotif;
    private readonly Action<string> _openUrl;

    private readonly TextBox _searchBox = new();
    private readonly CheckBox _notifyAllChk = new();
    private readonly CheckBox _autoStartChk = new();
    private readonly CheckedListBox _listBox = new();
    private readonly Label _statusLabel = new();
    private readonly List<CreatorEntry> _visibleCreators = new();

    private List<CreatorEntry> _allCreators = new();
    private Dictionary<string, (string Platform, int Viewers)> _liveMap = new(StringComparer.OrdinalIgnoreCase);
    private bool _suppressCheck;

    public SettingsForm(
        AppConfig config,
        Action saveConfig,
        Func<Task> manualRefresh,
        Action testNotif,
        Action<string> openUrl)
    {
        _config = config;
        _saveConfig = saveConfig;
        _manualRefresh = manualRefresh;
        _testNotif = testNotif;
        _openUrl = openUrl;

        Text = "SOBEK GG — إشعارات البث المباشر";
        Width = 500;
        Height = 640;
        StartPosition = FormStartPosition.CenterScreen;
        RightToLeft = RightToLeft.Yes;
        RightToLeftLayout = true;
        BackColor = Color.FromArgb(10, 14, 26);
        ForeColor = Color.FromArgb(244, 244, 245);
        Font = new Font("Segoe UI", 9.5f);
        FormBorderStyle = FormBorderStyle.FixedDialog;
        MaximizeBox = false;

        try { Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch { }

        var header = new Label
        {
            Text = "إشعارات SOBEK GG على الديسك توب (تحديث تلقائي من الموقع)",
            Dock = DockStyle.Top,
            Height = 46,
            Font = new Font("Segoe UI", 11f, FontStyle.Bold),
            ForeColor = Color.FromArgb(217, 168, 78),
            TextAlign = ContentAlignment.MiddleCenter,
        };

        var topPanel = new Panel { Dock = DockStyle.Top, Height = 104, Padding = new Padding(14, 4, 14, 4) };
        _searchBox.Dock = DockStyle.Top;
        _searchBox.PlaceholderText = "ابحث عن ستريمر...";
        _searchBox.BackColor = Color.FromArgb(20, 24, 38);
        _searchBox.ForeColor = Color.White;
        _searchBox.TextChanged += (_, _) => RebuildList();

        _notifyAllChk.Text = "إشعار عند خروج أي ستريمر لايف (بدل المفضلة فقط)";
        _notifyAllChk.Checked = _config.NotifyAll;
        _notifyAllChk.Dock = DockStyle.Top;
        _notifyAllChk.Height = 30;
        _notifyAllChk.ForeColor = Color.FromArgb(228, 228, 231);
        _notifyAllChk.CheckedChanged += (_, _) => { _config.NotifyAll = _notifyAllChk.Checked; _saveConfig(); };

        _autoStartChk.Text = "تشغيل البرنامج تلقائياً عند فتح ويندوز";
        _autoStartChk.Checked = _config.AutoStart;
        _autoStartChk.Dock = DockStyle.Top;
        _autoStartChk.Height = 30;
        _autoStartChk.ForeColor = Color.FromArgb(228, 228, 231);
        _autoStartChk.CheckedChanged += (_, _) => { _config.AutoStart = _autoStartChk.Checked; _saveConfig(); };

        topPanel.Controls.Add(_autoStartChk);
        topPanel.Controls.Add(_notifyAllChk);
        topPanel.Controls.Add(_searchBox);

        _listBox.Dock = DockStyle.Fill;
        _listBox.CheckOnClick = true;
        _listBox.BackColor = Color.FromArgb(16, 20, 32);
        _listBox.ForeColor = Color.FromArgb(244, 244, 245);
        _listBox.BorderStyle = BorderStyle.FixedSingle;
        _listBox.ItemCheck += OnItemCheck;
        _listBox.DoubleClick += (_, _) =>
        {
            if (_listBox.SelectedIndex >= 0 && _listBox.SelectedIndex < _visibleCreators.Count)
                _openUrl(_visibleCreators[_listBox.SelectedIndex].ProfileUrl);
        };

        var bottomPanel = new Panel { Dock = DockStyle.Bottom, Height = 82, Padding = new Padding(14, 8, 14, 8) };
        _statusLabel.Dock = DockStyle.Top;
        _statusLabel.Height = 24;
        _statusLabel.ForeColor = Color.FromArgb(161, 161, 170);
        _statusLabel.Text = "جاري تحميل قائمة الستريمرز من sobekgg.com...";

        var btnRow = new FlowLayoutPanel { Dock = DockStyle.Bottom, Height = 40, FlowDirection = FlowDirection.RightToLeft };
        var refreshBtn = MakeButton("تحديث الآن", async (_, _) => await _manualRefresh());
        var testBtn = MakeButton("إشعار تجريبي", (_, _) => _testNotif());
        var hideBtn = MakeButton("إخفاء جنب الساعة", (_, _) => Hide());
        btnRow.Controls.Add(refreshBtn);
        btnRow.Controls.Add(testBtn);
        btnRow.Controls.Add(hideBtn);

        bottomPanel.Controls.Add(btnRow);
        bottomPanel.Controls.Add(_statusLabel);

        Controls.Add(_listBox);
        Controls.Add(bottomPanel);
        Controls.Add(topPanel);
        Controls.Add(header);

        FormClosing += (_, e) =>
        {
            if (e.CloseReason == CloseReason.UserClosing)
            {
                e.Cancel = true;
                Hide();
            }
        };
    }

    private static Button MakeButton(string text, EventHandler onClick)
    {
        var b = new Button
        {
            Text = text,
            AutoSize = true,
            Height = 32,
            Padding = new Padding(10, 0, 10, 0),
            BackColor = Color.FromArgb(217, 168, 78),
            ForeColor = Color.FromArgb(10, 14, 26),
            FlatStyle = FlatStyle.Flat,
            Font = new Font("Segoe UI", 9f, FontStyle.Bold),
            Cursor = Cursors.Hand,
        };
        b.FlatAppearance.BorderSize = 0;
        b.Click += onClick;
        return b;
    }

    private void OnItemCheck(object? sender, ItemCheckEventArgs e)
    {
        if (_suppressCheck || e.Index < 0 || e.Index >= _visibleCreators.Count) return;
        var creator = _visibleCreators[e.Index];
        if (e.NewValue == CheckState.Checked)
            _config.Favorites.Add(creator.Id);
        else
            _config.Favorites.Remove(creator.Id);
        _saveConfig();
    }

    public void RefreshData(List<CreatorEntry> creators, Dictionary<string, (string Platform, int Viewers)> liveMap, DateTime lastSyncUtc)
    {
        _allCreators = creators;
        _liveMap = liveMap;
        var syncText = lastSyncUtc == DateTime.MinValue ? "—" : lastSyncUtc.ToLocalTime().ToString("HH:mm:ss");
        _statusLabel.Text = $"الستريمرز: {_allCreators.Count} | لايف الآن: {_liveMap.Count} | آخر تحديث: {syncText}";
        RebuildList();
    }

    private void RebuildList()
    {
        var q = _searchBox.Text.Trim();
        _suppressCheck = true;
        _listBox.BeginUpdate();
        _listBox.Items.Clear();
        _visibleCreators.Clear();

        var ordered = _allCreators
            .Where(c => string.IsNullOrEmpty(q) || c.Name.Contains(q, StringComparison.OrdinalIgnoreCase) || c.DisplayName.Contains(q, StringComparison.OrdinalIgnoreCase))
            .OrderByDescending(c => _liveMap.ContainsKey(c.Id))
            .ThenByDescending(c => _config.Favorites.Contains(c.Id))
            .ThenBy(c => c.DisplayName, StringComparer.OrdinalIgnoreCase);

        foreach (var c in ordered)
        {
            _visibleCreators.Add(c);
            var tag = _liveMap.TryGetValue(c.Id, out var li)
                ? $"  ● LIVE ({li.Platform}{(li.Viewers > 0 ? $" · {li.Viewers:N0}" : "")})"
                : "";
            var idx = _listBox.Items.Add($"{c.DisplayName}{tag}");
            _listBox.SetItemChecked(idx, _config.Favorites.Contains(c.Id) || _config.Favorites.Contains("creator-" + c.Id));
        }
        _listBox.EndUpdate();
        _suppressCheck = false;
    }
}
