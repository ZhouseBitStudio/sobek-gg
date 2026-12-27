using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Linq;
using System.Net;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using Microsoft.Win32;

[assembly: System.Reflection.AssemblyTitle("SOBEK GG Desktop App")]
[assembly: System.Reflection.AssemblyProduct("SOBEK GG")]
[assembly: System.Reflection.AssemblyVersion("2.0.0.0")]

namespace SobekNotifier
{
    static class Program
    {
        private const string MutexName = "Global\\SOBEK_GG_DESKTOP_APP_SINGLE_INSTANCE";

        [STAThread]
        static void Main(string[] args)
        {
            ServicePointManager.SecurityProtocol = (SecurityProtocolType)3072 | SecurityProtocolType.Tls12;
            bool backgroundOnly = args != null && args.Any(a => string.Equals(a, "--background", StringComparison.OrdinalIgnoreCase));
            bool isNew;
            using (var mutex = new Mutex(true, MutexName, out isNew))
            {
                if (!isNew)
                {
                    if (!backgroundOnly) NotifierContext.LaunchAppWindow("https://sobekgg.com/");
                    return;
                }
                Application.EnableVisualStyles();
                Application.SetCompatibleTextRenderingDefault(false);
                Application.Run(new NotifierContext(backgroundOnly));
            }
        }
    }

    sealed class CreatorEntry
    {
        public string Id = "";
        public string Name = "";
        public string NameAr = "";
        public List<string> Games = new List<string>();
        public string Twitch = "";
        public string Kick = "";
        public string Youtube = "";

        public string DisplayName { get { return string.IsNullOrWhiteSpace(NameAr) ? Name : NameAr; } }
        public string PrimaryGame { get { return Games.Count > 0 ? Games[0] : "lol-pc"; } }
        public string ProfileUrl { get { return "https://sobekgg.com/streamers/" + Uri.EscapeDataString(PrimaryGame) + "/" + Uri.EscapeDataString(Id); } }
    }

    sealed class LiveEntry
    {
        public string Platform = "";
        public int Viewers = 0;
    }

    sealed class AppConfig
    {
        public List<string> Favorites = new List<string>();
        public bool NotifyAll = true;
        public bool AutoStart = true;
        public int PollSeconds = 60;
    }

    sealed class NotifierContext : ApplicationContext
    {
        private const string CreatorsUrl = "https://live.sobekgg.com/creators.json";
        private const string BootstrapUrl = "https://live.sobekgg.com/bootstrap.json";
        private const string RunRegKey = @"SOFTWARE\Microsoft\Windows\CurrentVersion\Run";
        private const string RunAppName = "SOBEK-GG-App";
        private const string AppHomeUrl = "https://sobekgg.com/";

        private readonly string _configPath;
        private readonly NotifyIcon _tray;
        private readonly System.Windows.Forms.Timer _pollTimer;
        private readonly System.Windows.Forms.Timer _creatorsTimer;
        private readonly JavaScriptSerializer _json = new JavaScriptSerializer();
        private readonly AppConfig _config;
        private readonly Dictionary<string, DateTime> _liveState = new Dictionary<string, DateTime>(StringComparer.OrdinalIgnoreCase);
        private readonly TimeSpan _offlineGrace = TimeSpan.FromMinutes(15);

        private List<CreatorEntry> _creators = new List<CreatorEntry>();
        private Dictionary<string, LiveEntry> _currentLive = new Dictionary<string, LiveEntry>(StringComparer.OrdinalIgnoreCase);
        private string _lastToastUrl = "https://sobekgg.com/streamers/all";
        private bool _initialSeedDone;
        private SettingsForm _settingsForm;
        private DateTime _lastSyncUtc = DateTime.MinValue;
        private int _checking;

        public NotifierContext(bool backgroundOnly)
        {
            string dir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "SOBEK-GG");
            Directory.CreateDirectory(dir);
            _configPath = Path.Combine(dir, "config.json");
            bool firstRun = !File.Exists(_configPath);
            _config = LoadConfig();
            if (firstRun)
            {
                _config.NotifyAll = true;
                _config.AutoStart = true;
                try { File.WriteAllText(_configPath, _json.Serialize(_config), Encoding.UTF8); } catch { }
                ApplyAutoStart(true);
                CreateDesktopShortcut();
            }

            Icon icon = LoadAppIcon();
            var menu = new ContextMenuStrip();
            menu.RightToLeft = RightToLeft.Yes;
            menu.Items.Add("فتح تطبيق SOBEK GG", null, delegate { LaunchAppWindow(AppHomeUrl); });
            menu.Items.Add("إعدادات الستريمرز والإشعارات", null, delegate { ShowSettings(); });
            menu.Items.Add("إضافة اختصار على سطح المكتب", null, delegate { CreateDesktopShortcut(); ShowToast("تم!", "تم إضافة اختصار SOBEK GG على سطح المكتب.", AppHomeUrl); });
            menu.Items.Add("فحص اللايف الآن", null, delegate { RunAsync(true); });
            menu.Items.Add("إشعار تجريبي", null, delegate { SendTestNotification(); });
            menu.Items.Add(new ToolStripSeparator());
            menu.Items.Add("إغلاق التطبيق والخلفية", null, delegate { ExitApp(); });

            _tray = new NotifyIcon();
            _tray.Icon = icon;
            _tray.Text = "SOBEK GG — التطبيق شغّال في الخلفية";
            _tray.ContextMenuStrip = menu;
            _tray.Visible = true;
            _tray.DoubleClick += delegate { LaunchAppWindow(AppHomeUrl); };
            _tray.BalloonTipClicked += delegate { LaunchAppWindow(_lastToastUrl); };

            _pollTimer = new System.Windows.Forms.Timer();
            _pollTimer.Interval = Clamp(_config.PollSeconds, 30, 300) * 1000;
            _pollTimer.Tick += delegate { RunAsync(false); };
            _pollTimer.Start();

            _creatorsTimer = new System.Windows.Forms.Timer();
            _creatorsTimer.Interval = 10 * 60 * 1000;
            _creatorsTimer.Tick += delegate { ThreadPool.QueueUserWorkItem(delegate { RefreshCreators(); }); };
            _creatorsTimer.Start();

            ThreadPool.QueueUserWorkItem(delegate
            {
                RefreshCreators();
                CheckLive();
            });

            if (!backgroundOnly)
            {
                LaunchAppWindow(AppHomeUrl);
                if (firstRun)
                {
                    ShowToast(
                        "أهلاً بك في تطبيق SOBEK GG",
                        "الإشعارات في الخلفية شغّالة للكل تلقائياً! اضغط كليك يمين على الأيقونة جنب الساعة لو حابب تخصصها.",
                        AppHomeUrl
                    );
                }
            }
        }

        public static void LaunchAppWindow(string url)
        {
            if (string.IsNullOrEmpty(url) || !url.StartsWith("https://sobekgg.com/", StringComparison.OrdinalIgnoreCase))
                url = AppHomeUrl;
            try
            {
                string[] candidates = new string[]
                {
                    Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Microsoft\Edge\Application\msedge.exe"),
                    Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Microsoft\Edge\Application\msedge.exe"),
                    Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Google\Chrome\Application\chrome.exe"),
                    Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Google\Chrome\Application\chrome.exe"),
                    Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), @"Google\Chrome\Application\chrome.exe"),
                };
                foreach (string exe in candidates)
                {
                    if (!string.IsNullOrEmpty(exe) && File.Exists(exe))
                    {
                        Process.Start(new ProcessStartInfo
                        {
                            FileName = exe,
                            Arguments = "--app=\"" + url + "\" --window-size=1280,820",
                            UseShellExecute = false,
                        });
                        return;
                    }
                }
                Process.Start(new ProcessStartInfo { FileName = url, UseShellExecute = true });
            }
            catch { }
        }

        private static void CreateDesktopShortcut()
        {
            try
            {
                string desktop = Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory);
                string shortcutPath = Path.Combine(desktop, "SOBEK GG.lnk");
                string exePath = Application.ExecutablePath;
                Type shellType = Type.GetTypeFromProgID("WScript.Shell");
                if (shellType == null) return;
                object shell = Activator.CreateInstance(shellType);
                object shortcut = shellType.InvokeMember("CreateShortcut", System.Reflection.BindingFlags.InvokeMethod, null, shell, new object[] { shortcutPath });
                Type scType = shortcut.GetType();
                scType.InvokeMember("TargetPath", System.Reflection.BindingFlags.SetProperty, null, shortcut, new object[] { exePath });
                scType.InvokeMember("WorkingDirectory", System.Reflection.BindingFlags.SetProperty, null, shortcut, new object[] { Path.GetDirectoryName(exePath) });
                scType.InvokeMember("IconLocation", System.Reflection.BindingFlags.SetProperty, null, shortcut, new object[] { exePath + ",0" });
                scType.InvokeMember("Description", System.Reflection.BindingFlags.SetProperty, null, shortcut, new object[] { "SOBEK GG Desktop App" });
                scType.InvokeMember("Save", System.Reflection.BindingFlags.InvokeMethod, null, shortcut, null);
            }
            catch { }
        }

        private void ShowOnceHandler(object sender, EventArgs e)
        {
            _pollTimer.Tick -= ShowOnceHandler;
            ShowSettings();
        }

        private static int Clamp(int v, int min, int max)
        {
            if (v < min) return min;
            if (v > max) return max;
            return v;
        }

        private static Icon LoadAppIcon()
        {
            try
            {
                Icon exeIcon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
                if (exeIcon != null) return exeIcon;
            }
            catch { }
            return SystemIcons.Application;
        }

        private string DownloadUtf8(string url)
        {
            using (var wc = new WebClient())
            {
                wc.Encoding = Encoding.UTF8;
                wc.Headers["User-Agent"] = "SOBEK-GG-Desktop-Notifier/1.1";
                return wc.DownloadString(url);
            }
        }

        private AppConfig LoadConfig()
        {
            try
            {
                if (File.Exists(_configPath))
                {
                    string raw = File.ReadAllText(_configPath, Encoding.UTF8);
                    var cfg = _json.Deserialize<AppConfig>(raw);
                    if (cfg != null)
                    {
                        if (cfg.Favorites == null) cfg.Favorites = new List<string>();
                        return cfg;
                    }
                }
            }
            catch { }
            return new AppConfig();
        }

        public void SaveConfig()
        {
            try
            {
                File.WriteAllText(_configPath, _json.Serialize(_config), Encoding.UTF8);
                ApplyAutoStart(_config.AutoStart);
                _pollTimer.Interval = Clamp(_config.PollSeconds, 30, 300) * 1000;
            }
            catch { }
        }

        private static void ApplyAutoStart(bool enabled)
        {
            try
            {
                using (var key = Registry.CurrentUser.OpenSubKey(RunRegKey, true))
                {
                    if (key == null) return;
                    if (enabled)
                        key.SetValue(RunAppName, "\"" + Application.ExecutablePath + "\" --background");
                    else
                        key.DeleteValue(RunAppName, false);
                }
            }
            catch { }
        }

        private void RunAsync(bool includeCreators)
        {
            ThreadPool.QueueUserWorkItem(delegate
            {
                if (includeCreators) RefreshCreators();
                CheckLive();
            });
        }

        private static string GetStr(Dictionary<string, object> d, string key)
        {
            object v;
            if (d.TryGetValue(key, out v) && v != null) return v.ToString();
            return "";
        }

        private static int GetInt(Dictionary<string, object> d, string key)
        {
            object v;
            if (d.TryGetValue(key, out v) && v != null)
            {
                int n;
                if (int.TryParse(v.ToString(), out n)) return n;
            }
            return 0;
        }

        private static Dictionary<string, LiveEntry> ReadLiveMap(Dictionary<string, object> root, string field)
        {
            var res = new Dictionary<string, LiveEntry>(StringComparer.OrdinalIgnoreCase);
            object wrapObj;
            if (!root.TryGetValue(field, out wrapObj)) return res;
            var wrap = wrapObj as Dictionary<string, object>;
            if (wrap == null) return res;
            object mapObj;
            if (!wrap.TryGetValue("liveMap", out mapObj)) return res;
            var map = mapObj as Dictionary<string, object>;
            if (map == null) return res;
            foreach (var kv in map)
            {
                var info = kv.Value as Dictionary<string, object>;
                if (info == null) continue;
                res[kv.Key] = new LiveEntry
                {
                    Platform = GetStr(info, "platform"),
                    Viewers = GetInt(info, "viewerCount"),
                };
            }
            return res;
        }

        private void RefreshCreators()
        {
            try
            {
                long bucket = DateTimeOffset.UtcNow.ToUnixTimeSeconds() / 60;
                string raw = DownloadUtf8(CreatorsUrl + "?t=" + bucket);
                var root = _json.Deserialize<Dictionary<string, object>>(raw);
                if (root == null) return;
                object arrObj;
                if (!root.TryGetValue("creators", out arrObj)) return;
                var list = arrObj as System.Collections.ArrayList;
                if (list == null || list.Count == 0) return;

                var parsed = new List<CreatorEntry>();
                foreach (object item in list)
                {
                    var d = item as Dictionary<string, object>;
                    if (d == null) continue;
                    var entry = new CreatorEntry
                    {
                        Id = GetStr(d, "id"),
                        Name = GetStr(d, "name"),
                        NameAr = GetStr(d, "nameAr"),
                        Twitch = GetStr(d, "twitch").ToLowerInvariant(),
                        Kick = GetStr(d, "kick").ToLowerInvariant(),
                        Youtube = GetStr(d, "youtube").ToLowerInvariant(),
                    };
                    object gamesObj;
                    if (d.TryGetValue("games", out gamesObj))
                    {
                        var gl = gamesObj as System.Collections.ArrayList;
                        if (gl != null)
                            foreach (object g in gl) if (g != null) entry.Games.Add(g.ToString());
                    }
                    if (!string.IsNullOrEmpty(entry.Id)) parsed.Add(entry);
                }
                if (parsed.Count > 0)
                {
                    _creators = parsed.OrderBy(c => c.DisplayName, StringComparer.OrdinalIgnoreCase).ToList();
                    NotifySettingsUi();
                }
            }
            catch { }
        }

        private void CheckLive()
        {
            if (Interlocked.Exchange(ref _checking, 1) == 1) return;
            try
            {
                if (_creators.Count == 0) RefreshCreators();
                long bucket = DateTimeOffset.UtcNow.ToUnixTimeSeconds() / 60;
                string raw = DownloadUtf8(BootstrapUrl + "?m=" + bucket);
                var root = _json.Deserialize<Dictionary<string, object>>(raw);
                if (root == null) return;

                var tw = ReadLiveMap(root, "twitchLive");
                var kick = ReadLiveMap(root, "kickLive");
                var yt = ReadLiveMap(root, "youtubeLive");

                DateTime nowUtc = DateTime.UtcNow;
                var newLive = new Dictionary<string, LiveEntry>(StringComparer.OrdinalIgnoreCase);
                var wentLive = new List<Tuple<CreatorEntry, string, int>>();

                foreach (var c in _creators)
                {
                    string plat = null;
                    int viewers = 0;
                    LiveEntry info;
                    if (!string.IsNullOrEmpty(c.Twitch) && tw.TryGetValue(c.Twitch, out info))
                    {
                        plat = "Twitch";
                        viewers = info.Viewers;
                    }
                    else if (!string.IsNullOrEmpty(c.Kick) && kick.TryGetValue(c.Kick, out info))
                    {
                        plat = "Kick";
                        viewers = info.Viewers;
                    }
                    else if (!string.IsNullOrEmpty(c.Youtube) && yt.TryGetValue(c.Youtube, out info))
                    {
                        plat = "YouTube";
                        viewers = info.Viewers;
                    }

                    if (plat == null) continue;
                    newLive[c.Id] = new LiveEntry { Platform = plat, Viewers = viewers };

                    string stateKey = c.Id + ":" + plat;
                    DateTime lastSeen;
                    bool recentlyLive = _liveState.TryGetValue(stateKey, out lastSeen) && (nowUtc - lastSeen) < _offlineGrace;
                    _liveState[stateKey] = nowUtc;

                    if (_initialSeedDone && !recentlyLive)
                    {
                        bool fav = _config.NotifyAll || _config.Favorites.Any(f =>
                            string.Equals(f, c.Id, StringComparison.OrdinalIgnoreCase) ||
                            string.Equals(f, "creator-" + c.Id, StringComparison.OrdinalIgnoreCase));
                        if (fav) wentLive.Add(Tuple.Create(c, plat, viewers));
                    }
                }

                foreach (var k in _liveState.Where(kv => nowUtc - kv.Value >= _offlineGrace).Select(kv => kv.Key).ToList())
                    _liveState.Remove(k);

                _currentLive = newLive;
                _lastSyncUtc = nowUtc;
                _initialSeedDone = true;

                string trayText = newLive.Count > 0
                    ? "SOBEK GG — " + newLive.Count + " لايف الآن"
                    : "SOBEK GG — لا يوجد بث مباشر الآن";
                _tray.Text = trayText.Length > 63 ? trayText.Substring(0, 63) : trayText;

                foreach (var item in wentLive)
                {
                    string extra = item.Item3 > 0 ? " (" + item.Item3.ToString("N0") + " مشاهد)" : "";
                    ShowToast(
                        item.Item1.DisplayName + " طلع لايف الآن!",
                        "مباشر على " + item.Item2 + extra + " — اضغط للمشاهدة",
                        item.Item1.ProfileUrl
                    );
                }

                NotifySettingsUi();
            }
            catch { }
            finally
            {
                Interlocked.Exchange(ref _checking, 0);
            }
        }

        private void SendTestNotification()
        {
            ShowToast(
                "اختبار إشعارات SOBEK GG",
                "تمام! البرنامج شغّال على جهازك ومربوط تلقائياً بالموقع (0 طلبات Worker).",
                "https://sobekgg.com/streamers/all"
            );
        }

        private void ShowToast(string title, string body, string url)
        {
            _lastToastUrl = url;
            Action display = delegate
            {
                _tray.BalloonTipTitle = title;
                _tray.BalloonTipText = body;
                _tray.BalloonTipIcon = ToolTipIcon.Info;
                _tray.ShowBalloonTip(8000);
            };
            if (_settingsForm != null && !_settingsForm.IsDisposed && _settingsForm.IsHandleCreated)
                _settingsForm.BeginInvoke(display);
            else
                display();
        }

        private void NotifySettingsUi()
        {
            if (_settingsForm != null && !_settingsForm.IsDisposed && _settingsForm.IsHandleCreated)
            {
                try
                {
                    _settingsForm.BeginInvoke((Action)(() => _settingsForm.RefreshData(_creators, _currentLive, _lastSyncUtc)));
                }
                catch { }
            }
        }

        private void ShowSettings()
        {
            if (_settingsForm == null || _settingsForm.IsDisposed)
            {
                _settingsForm = new SettingsForm(_config, SaveConfig, delegate { RunAsync(true); }, SendTestNotification, OpenUrl);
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
                LaunchAppWindow(url);
            }
            catch { }
        }

        private void ExitApp()
        {
            _pollTimer.Stop();
            _creatorsTimer.Stop();
            _tray.Visible = false;
            _tray.Dispose();
            Application.Exit();
        }
    }

    sealed class SettingsForm : Form
    {
        private readonly AppConfig _config;
        private readonly Action _saveConfig;
        private readonly Action _manualRefresh;
        private readonly Action _testNotif;
        private readonly Action<string> _openUrl;

        private readonly TextBox _searchBox = new TextBox();
        private readonly CheckBox _notifyAllChk = new CheckBox();
        private readonly CheckBox _autoStartChk = new CheckBox();
        private readonly CheckedListBox _listBox = new CheckedListBox();
        private readonly Label _statusLabel = new Label();
        private readonly List<CreatorEntry> _visibleCreators = new List<CreatorEntry>();

        private List<CreatorEntry> _allCreators = new List<CreatorEntry>();
        private Dictionary<string, LiveEntry> _liveMap = new Dictionary<string, LiveEntry>(StringComparer.OrdinalIgnoreCase);
        private bool _suppressCheck;

        public SettingsForm(AppConfig config, Action saveConfig, Action manualRefresh, Action testNotif, Action<string> openUrl)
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
                Font = new Font("Segoe UI", 10.5f, FontStyle.Bold),
                ForeColor = Color.FromArgb(217, 168, 78),
                TextAlign = ContentAlignment.MiddleCenter,
            };

            var topPanel = new Panel { Dock = DockStyle.Top, Height = 104, Padding = new Padding(14, 4, 14, 4) };
            _searchBox.Dock = DockStyle.Top;
            _searchBox.BackColor = Color.FromArgb(20, 24, 38);
            _searchBox.ForeColor = Color.White;
            _searchBox.TextChanged += delegate { RebuildList(); };

            _notifyAllChk.Text = "إشعار عند خروج أي ستريمر لايف (بدل المفضلة فقط)";
            _notifyAllChk.Checked = _config.NotifyAll;
            _notifyAllChk.Dock = DockStyle.Top;
            _notifyAllChk.Height = 30;
            _notifyAllChk.ForeColor = Color.FromArgb(228, 228, 231);
            _notifyAllChk.CheckedChanged += delegate { _config.NotifyAll = _notifyAllChk.Checked; _saveConfig(); };

            _autoStartChk.Text = "تشغيل البرنامج تلقائياً عند فتح ويندوز";
            _autoStartChk.Checked = _config.AutoStart;
            _autoStartChk.Dock = DockStyle.Top;
            _autoStartChk.Height = 30;
            _autoStartChk.ForeColor = Color.FromArgb(228, 228, 231);
            _autoStartChk.CheckedChanged += delegate { _config.AutoStart = _autoStartChk.Checked; _saveConfig(); };

            var searchHint = new Label { Text = "ابحث عن ستريمر:", Dock = DockStyle.Top, Height = 20, ForeColor = Color.FromArgb(161, 161, 170) };
            topPanel.Height = 120;
            topPanel.Controls.Add(_autoStartChk);
            topPanel.Controls.Add(_notifyAllChk);
            topPanel.Controls.Add(_searchBox);
            topPanel.Controls.Add(searchHint);

            _listBox.Dock = DockStyle.Fill;
            _listBox.CheckOnClick = true;
            _listBox.BackColor = Color.FromArgb(16, 20, 32);
            _listBox.ForeColor = Color.FromArgb(244, 244, 245);
            _listBox.BorderStyle = BorderStyle.FixedSingle;
            _listBox.ItemCheck += OnItemCheck;
            _listBox.DoubleClick += delegate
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
            btnRow.Controls.Add(MakeButton("تحديث الآن", delegate { _manualRefresh(); }));
            btnRow.Controls.Add(MakeButton("إشعار تجريبي", delegate { _testNotif(); }));
            btnRow.Controls.Add(MakeButton("إخفاء جنب الساعة", delegate { Hide(); }));

            bottomPanel.Controls.Add(btnRow);
            bottomPanel.Controls.Add(_statusLabel);

            Controls.Add(_listBox);
            Controls.Add(bottomPanel);
            Controls.Add(topPanel);
            Controls.Add(header);

            FormClosing += delegate(object s, FormClosingEventArgs e)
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

        private void OnItemCheck(object sender, ItemCheckEventArgs e)
        {
            if (_suppressCheck || e.Index < 0 || e.Index >= _visibleCreators.Count) return;
            string id = _visibleCreators[e.Index].Id;
            _config.Favorites.RemoveAll(f => string.Equals(f, id, StringComparison.OrdinalIgnoreCase) || string.Equals(f, "creator-" + id, StringComparison.OrdinalIgnoreCase));
            if (e.NewValue == CheckState.Checked) _config.Favorites.Add(id);
            _saveConfig();
        }

        public void RefreshData(List<CreatorEntry> creators, Dictionary<string, LiveEntry> liveMap, DateTime lastSyncUtc)
        {
            _allCreators = creators;
            _liveMap = liveMap;
            string syncText = lastSyncUtc == DateTime.MinValue ? "—" : lastSyncUtc.ToLocalTime().ToString("HH:mm:ss");
            _statusLabel.Text = "الستريمرز: " + _allCreators.Count + " | لايف الآن: " + _liveMap.Count + " | آخر تحديث: " + syncText;
            RebuildList();
        }

        private void RebuildList()
        {
            string q = _searchBox.Text.Trim();
            _suppressCheck = true;
            _listBox.BeginUpdate();
            _listBox.Items.Clear();
            _visibleCreators.Clear();

            var ordered = _allCreators
                .Where(c => string.IsNullOrEmpty(q) || c.Name.IndexOf(q, StringComparison.OrdinalIgnoreCase) >= 0 || c.DisplayName.IndexOf(q, StringComparison.OrdinalIgnoreCase) >= 0)
                .OrderByDescending(c => _liveMap.ContainsKey(c.Id))
                .ThenByDescending(c => _config.Favorites.Any(f => string.Equals(f, c.Id, StringComparison.OrdinalIgnoreCase)))
                .ThenBy(c => c.DisplayName, StringComparer.OrdinalIgnoreCase);

            foreach (var c in ordered)
            {
                _visibleCreators.Add(c);
                LiveEntry li;
                string tag = "";
                if (_liveMap.TryGetValue(c.Id, out li))
                {
                    string v = li.Viewers > 0 ? " · " + li.Viewers.ToString("N0") : "";
                    tag = "  ● LIVE (" + li.Platform + v + ")";
                }
                int idx = _listBox.Items.Add(c.DisplayName + tag);
                bool checkedFav = _config.Favorites.Any(f =>
                    string.Equals(f, c.Id, StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(f, "creator-" + c.Id, StringComparison.OrdinalIgnoreCase));
                _listBox.SetItemChecked(idx, checkedFav);
            }
            _listBox.EndUpdate();
            _suppressCheck = false;
        }
    }
}
