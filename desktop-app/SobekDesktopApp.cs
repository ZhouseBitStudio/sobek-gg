using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Sockets;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
using Microsoft.Win32;

[assembly: AssemblyTitle("SOBEK GG Desktop App")]
[assembly: AssemblyProduct("SOBEK GG")]
[assembly: AssemblyDescription("SOBEK GG Custom Desktop Application with Built-in Live Stream Notifications")]
[assembly: AssemblyCompany("SOBEK GG")]
[assembly: AssemblyCopyright("Copyright © 2026 SOBEK GG")]
[assembly: AssemblyVersion("5.0.0.0")]
[assembly: AssemblyFileVersion("5.0.0.0")]
[assembly: AssemblyInformationalVersion("5.0.0")]

namespace SobekDesktopApp
{
    static class NativeBootstrap
    {
        [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
        public static extern bool SetDllDirectory(string lpPathName);

        [DllImport("dwmapi.dll")]
        public static extern int DwmSetWindowAttribute(IntPtr hwnd, int attr, ref int attrValue, int attrSize);

        private const string RuntimeVersion = "1.0.2903.40";
        private static string _runtimeDir = "";
        public static string LogoPngPath = "";

        public static void PrepareEmbeddedWebView2()
        {
            string local = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
            string baseDir = Path.Combine(local, "SOBEK-GG");
            Directory.CreateDirectory(baseDir);
            _runtimeDir = Path.Combine(Path.Combine(baseDir, "runtime"), RuntimeVersion);
            Directory.CreateDirectory(_runtimeDir);

            LogoPngPath = Path.Combine(baseDir, "sobek-512.png");
            ExtractResourceToPath("sobek-512.png", LogoPngPath);
            RegisterToastAumid(LogoPngPath);

            ExtractResourceIfMissing("Microsoft.Web.WebView2.Core.dll", "Microsoft.Web.WebView2.Core.dll");
            ExtractResourceIfMissing("Microsoft.Web.WebView2.WinForms.dll", "Microsoft.Web.WebView2.WinForms.dll");

            string loaderRes = Environment.Is64BitProcess ? "WebView2Loader_x64.dll" : "WebView2Loader_x86.dll";
            ExtractResourceIfMissing(loaderRes, "WebView2Loader.dll");

            SetDllDirectory(_runtimeDir);

            AppDomain.CurrentDomain.AssemblyResolve += delegate(object sender, ResolveEventArgs args)
            {
                string simpleName = new AssemblyName(args.Name).Name;
                string candidate = Path.Combine(_runtimeDir, simpleName + ".dll");
                if (File.Exists(candidate)) return Assembly.LoadFrom(candidate);
                return null;
            };
        }

        private static void RegisterToastAumid(string iconPath)
        {
            try
            {
                using (var key = Registry.CurrentUser.CreateSubKey(@"Software\Classes\AppUserModelId\SOBEK.GG.Desktop"))
                {
                    if (key != null)
                    {
                        key.SetValue("DisplayName", "SOBEK GG");
                        if (File.Exists(iconPath)) key.SetValue("IconUri", iconPath);
                        key.SetValue("IconBackgroundColor", "FF0A0E14");
                    }
                }
            }
            catch { }
        }

        private static void ExtractResourceToPath(string resName, string outPath)
        {
            using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream(resName))
            {
                if (s == null) return;
                if (File.Exists(outPath) && new FileInfo(outPath).Length == s.Length) return;
                try
                {
                    using (var fs = new FileStream(outPath, FileMode.Create, FileAccess.Write, FileShare.Read))
                    {
                        s.CopyTo(fs);
                    }
                }
                catch { }
            }
        }

        private static void ExtractResourceIfMissing(string resName, string fileName)
        {
            string outPath = Path.Combine(_runtimeDir, fileName);
            using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream(resName))
            {
                if (s == null) return;
                if (File.Exists(outPath) && new FileInfo(outPath).Length == s.Length) return;
                try
                {
                    using (var fs = new FileStream(outPath, FileMode.Create, FileAccess.Write, FileShare.Read))
                    {
                        s.CopyTo(fs);
                    }
                }
                catch { }
            }
        }

        public static void ApplyDarkTitleBar(IntPtr hwnd)
        {
            try
            {
                int val = 1;
                if (DwmSetWindowAttribute(hwnd, 20, ref val, sizeof(int)) != 0)
                {
                    DwmSetWindowAttribute(hwnd, 19, ref val, sizeof(int));
                }
            }
            catch { }
        }
    }

    static class Program
    {
        private const string MutexName = "Global\\SOBEK_GG_CUSTOM_DESKTOP_APP_V5";
        private const string ShowEventName = "Global\\SOBEK_GG_CUSTOM_DESKTOP_SHOW_V5";

        [STAThread]
        static void Main(string[] args)
        {
            ServicePointManager.SecurityProtocol = (SecurityProtocolType)3072 | SecurityProtocolType.Tls12;
            NativeBootstrap.PrepareEmbeddedWebView2();

            bool backgroundOnly = args != null && args.Any(a => string.Equals(a, "--background", StringComparison.OrdinalIgnoreCase));
            bool isNew;
            using (var mutex = new Mutex(true, MutexName, out isNew))
            {
                if (!isNew)
                {
                    if (!backgroundOnly)
                    {
                        try
                        {
                            using (var ev = EventWaitHandle.OpenExisting(ShowEventName))
                            {
                                ev.Set();
                            }
                        }
                        catch { }
                    }
                    return;
                }

                Application.EnableVisualStyles();
                Application.SetCompatibleTextRenderingDefault(false);
                RunApp(backgroundOnly, ShowEventName);
            }
        }

        private static void RunApp(bool backgroundOnly, string showEventName)
        {
            Application.Run(new SobekAppContext(backgroundOnly, showEventName));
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

    sealed class SobekAppContext : ApplicationContext
    {
        private const string AppHomeUrl = "https://sobekgg.com/";
        private const string CreatorsUrl = "https://live.sobekgg.com/creators.json";
        private const string BootstrapUrl = "https://live.sobekgg.com/bootstrap.json";
        private const string RunRegKey = @"SOFTWARE\Microsoft\Windows\CurrentVersion\Run";
        private const string RunAppName = "SOBEK-GG-Desktop";

        private readonly string _configPath;
        private readonly string _userDataDir;
        private readonly NotifyIcon _tray;
        private readonly System.Windows.Forms.Timer _pollTimer;
        private readonly System.Windows.Forms.Timer _creatorsTimer;
        private readonly JavaScriptSerializer _json = new JavaScriptSerializer();
        private readonly AppConfig _config;
        private readonly Dictionary<string, DateTime> _liveState = new Dictionary<string, DateTime>(StringComparer.OrdinalIgnoreCase);
        private readonly Dictionary<string, DateTime> _matchState = new Dictionary<string, DateTime>(StringComparer.OrdinalIgnoreCase);
        private readonly TimeSpan _offlineGrace = TimeSpan.FromMinutes(15);
        private readonly TimeSpan _matchGrace = TimeSpan.FromHours(6);
        private readonly EventWaitHandle _showEvent;
        private readonly RegisteredWaitHandle _waitHandle;

        private List<CreatorEntry> _creators = new List<CreatorEntry>();
        private Dictionary<string, LiveEntry> _currentLive = new Dictionary<string, LiveEntry>(StringComparer.OrdinalIgnoreCase);
        private string _lastToastUrl = AppHomeUrl;
        private bool _initialSeedDone;
        private MainWebWindow _mainWindow;
        private SettingsForm _settingsForm;
        private DateTime _lastSyncUtc = DateTime.MinValue;
        private int _checking;

        public SobekAppContext(bool backgroundOnly, string showEventName)
        {
            string localDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "SOBEK-GG");
            string roamingDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "SOBEK-GG");
            Directory.CreateDirectory(localDir);
            Directory.CreateDirectory(roamingDir);

            _userDataDir = Path.Combine(localDir, "webview2-profile");
            _configPath = Path.Combine(roamingDir, "config.json");
            bool firstRun = !File.Exists(_configPath);
            _config = LoadConfig();
            if (firstRun)
            {
                _config.NotifyAll = true;
                _config.AutoStart = true;
                SaveConfig();
                CreateDesktopShortcut();
            }

            Icon icon = LoadAppIcon();
            var menu = new ContextMenuStrip();
            menu.RightToLeft = RightToLeft.Yes;
            menu.Items.Add("فتح تطبيق SOBEK GG", null, delegate { ShowMainWindow(AppHomeUrl); });
            menu.Items.Add("العودة للرئيسية", null, delegate { ShowMainWindow(AppHomeUrl, true); });
            menu.Items.Add("إعدادات الإشعارات والستريمرز", null, delegate { ShowSettings(); });
            menu.Items.Add("إضافة اختصار على سطح المكتب", null, delegate { CreateDesktopShortcut(); ShowToast("تم!", "تم إضافة اختصار SOBEK GG على سطح المكتب.", AppHomeUrl); });
            menu.Items.Add("فحص اللايف الآن", null, delegate { RunAsync(true); });
            menu.Items.Add("إشعار تجريبي", null, delegate { SendTestNotification(); });
            menu.Items.Add(new ToolStripSeparator());
            menu.Items.Add("إغلاق التطبيق نهائياً", null, delegate { ExitApp(); });

            _tray = new NotifyIcon();
            _tray.Icon = icon;
            _tray.Text = "SOBEK GG — تطبيق سطح المكتب";
            _tray.ContextMenuStrip = menu;
            _tray.Visible = true;
            _tray.DoubleClick += delegate { ShowMainWindow(AppHomeUrl); };
            _tray.BalloonTipClicked += delegate { ShowMainWindow(_lastToastUrl); };

            bool createdNew;
            _showEvent = new EventWaitHandle(false, EventResetMode.AutoReset, showEventName, out createdNew);
            _waitHandle = ThreadPool.RegisterWaitForSingleObject(_showEvent, delegate
            {
                InvokeUi(delegate { ShowMainWindow(AppHomeUrl); });
            }, null, -1, false);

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
                ShowMainWindow(AppHomeUrl);
                if (firstRun)
                {
                    ShowToast(
                        "أهلاً بك في تطبيق SOBEK GG",
                        "إشعارات الخلفية شغّالة تلقائياً للكل! لو قفلت النافذة هيفضل التطبيق شغّال جنب الساعة.",
                        AppHomeUrl
                    );
                }
            }
        }

        private void InvokeUi(Action action)
        {
            try
            {
                if (_mainWindow != null && !_mainWindow.IsDisposed && _mainWindow.IsHandleCreated)
                    _mainWindow.BeginInvoke(action);
                else if (_settingsForm != null && !_settingsForm.IsDisposed && _settingsForm.IsHandleCreated)
                    _settingsForm.BeginInvoke(action);
                else
                    action();
            }
            catch { }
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

        private int _loginInProgress;

        private void StartBrowserGoogleLogin()
        {
            if (Interlocked.Exchange(ref _loginInProgress, 1) == 1) return;
            ThreadPool.QueueUserWorkItem(delegate
            {
                TcpListener listener = null;
                try
                {
                    listener = new TcpListener(IPAddress.Loopback, 0);
                    listener.Start();
                    int port = ((IPEndPoint)listener.LocalEndpoint).Port;

                    string authUrl = "https://sobekgg.com/api/auth/google?desktop_port=" + port;
                    Process.Start(new ProcessStartInfo { FileName = authUrl, UseShellExecute = true });

                    DateTime deadline = DateTime.UtcNow.AddSeconds(180);
                    string claimCode = null;
                    while (DateTime.UtcNow < deadline && claimCode == null)
                    {
                        if (!listener.Pending())
                        {
                            Thread.Sleep(150);
                            continue;
                        }
                        using (TcpClient client = listener.AcceptTcpClient())
                        using (NetworkStream stream = client.GetStream())
                        {
                            stream.ReadTimeout = 5000;
                            byte[] buf = new byte[4096];
                            int read = stream.Read(buf, 0, buf.Length);
                            string reqText = Encoding.ASCII.GetString(buf, 0, Math.Max(0, read));
                            Match m = Regex.Match(reqText, @"GET\s+/auth-done\?code=(dtk_[a-f0-9]{32})\b");
                            string html;
                            if (m.Success)
                            {
                                claimCode = m.Groups[1].Value;
                                html = "<!doctype html><html lang='ar' dir='rtl'><head><meta charset='utf-8'><title>SOBEK GG</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0a0e14;color:#f4f4f5;font-family:system-ui,Segoe UI,Tahoma,sans-serif}.box{background:#111827;border:1px solid #d9a84e;border-radius:16px;padding:32px;text-align:center;max-width:420px}h1{color:#d9a84e;margin:0 0 10px;font-size:22px}p{color:#a1a1aa;margin:0;line-height:1.7;font-size:14px}</style></head><body><div class='box'><h1>تم تسجيل الدخول بنجاح!</h1><p>يمكنك الآن إغلاق هذه الصفحة والعودة إلى تطبيق SOBEK GG.</p></div></body></html>";
                            }
                            else
                            {
                                html = "<!doctype html><html><body style='background:#0a0e14;color:#f4f4f5;font-family:sans-serif;text-align:center;padding:40px'>Invalid callback.</body></html>";
                            }
                            byte[] bodyBytes = Encoding.UTF8.GetBytes(html);
                            string headers = "HTTP/1.1 200 OK\r\nContent-Type: text/html; charset=utf-8\r\nContent-Length: " + bodyBytes.Length + "\r\nConnection: close\r\n\r\n";
                            byte[] headerBytes = Encoding.ASCII.GetBytes(headers);
                            stream.Write(headerBytes, 0, headerBytes.Length);
                            stream.Write(bodyBytes, 0, bodyBytes.Length);
                            stream.Flush();
                        }
                    }

                    if (!string.IsNullOrEmpty(claimCode))
                    {
                        string claimUrl = "https://sobekgg.com/api/auth/desktop-claim?code=" + claimCode;
                        InvokeUi(delegate { ShowMainWindow(claimUrl); });
                    }
                }
                catch { }
                finally
                {
                    try { if (listener != null) listener.Stop(); } catch { }
                    Interlocked.Exchange(ref _loginInProgress, 0);
                }
            });
        }

        private void ShowMainWindow(string url)
        {
            ShowMainWindow(url, false);
        }

        private void ShowMainWindow(string url, bool forceNavigate)
        {
            if (string.IsNullOrEmpty(url) || !url.StartsWith("https://sobekgg.com", StringComparison.OrdinalIgnoreCase))
                url = AppHomeUrl;

            try
            {
                if (_mainWindow == null || _mainWindow.IsDisposed)
                {
                    _mainWindow = new MainWebWindow(url, _userDataDir, LoadAppIcon(), ShowSettings, ExitApp, delegate(string msgTitle, string msgBody)
                    {
                        ShowToast(msgTitle, msgBody, AppHomeUrl);
                    }, StartBrowserGoogleLogin);
                }
                else
                {
                    _mainWindow.NavigateIfNeeded(url, forceNavigate);
                }

                if (!_mainWindow.Visible) _mainWindow.Show();
                if (_mainWindow.WindowState == FormWindowState.Minimized)
                    _mainWindow.WindowState = FormWindowState.Normal;
                _mainWindow.BringToFront();
                _mainWindow.Activate();
            }
            catch
            {
                // Graceful fallback to Edge/Chrome app mode if WebView2 runtime is missing
                LaunchFallbackBrowser(url);
            }
        }

        private static void LaunchFallbackBrowser(string url)
        {
            try
            {
                string[] candidates = new string[]
                {
                    Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Microsoft\Edge\Application\msedge.exe"),
                    Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Microsoft\Edge\Application\msedge.exe"),
                    Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Google\Chrome\Application\chrome.exe"),
                };
                foreach (string exe in candidates)
                {
                    if (!string.IsNullOrEmpty(exe) && File.Exists(exe))
                    {
                        Process.Start(new ProcessStartInfo { FileName = exe, Arguments = "--app=\"" + url + "\" --window-size=1320,840", UseShellExecute = false });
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
                object shortcut = shellType.InvokeMember("CreateShortcut", BindingFlags.InvokeMethod, null, shell, new object[] { shortcutPath });
                Type scType = shortcut.GetType();
                scType.InvokeMember("TargetPath", BindingFlags.SetProperty, null, shortcut, new object[] { exePath });
                scType.InvokeMember("WorkingDirectory", BindingFlags.SetProperty, null, shortcut, new object[] { Path.GetDirectoryName(exePath) });
                scType.InvokeMember("IconLocation", BindingFlags.SetProperty, null, shortcut, new object[] { exePath + ",0" });
                scType.InvokeMember("Description", BindingFlags.SetProperty, null, shortcut, new object[] { "SOBEK GG Desktop App" });
                scType.InvokeMember("Save", BindingFlags.InvokeMethod, null, shortcut, null);
            }
            catch { }
        }

        private static int Clamp(int v, int min, int max)
        {
            if (v < min) return min;
            if (v > max) return max;
            return v;
        }

        private string DownloadUtf8(string url)
        {
            using (var wc = new WebClient())
            {
                wc.Encoding = Encoding.UTF8;
                wc.Headers["User-Agent"] = "SOBEK-GG-Desktop-App/3.0";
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
                if (_pollTimer != null) _pollTimer.Interval = Clamp(_config.PollSeconds, 30, 300) * 1000;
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

        private Dictionary<string, LiveEntry> ReadLiveMap(Dictionary<string, object> root, string prop)
        {
            var outMap = new Dictionary<string, LiveEntry>(StringComparer.OrdinalIgnoreCase);
            object sectionObj;
            if (!root.TryGetValue(prop, out sectionObj)) return outMap;
            var section = sectionObj as Dictionary<string, object>;
            if (section == null) return outMap;
            object liveObj;
            if (!section.TryGetValue("liveMap", out liveObj)) return outMap;
            var liveDict = liveObj as Dictionary<string, object>;
            if (liveDict == null) return outMap;

            foreach (var kv in liveDict)
            {
                var entry = kv.Value as Dictionary<string, object>;
                int viewers = entry != null ? GetInt(entry, "viewerCount") : 0;
                outMap[kv.Key.ToLowerInvariant()] = new LiveEntry { Platform = prop, Viewers = viewers };
            }
            return outMap;
        }

        private void RefreshCreators()
        {
            try
            {
                string raw = DownloadUtf8(CreatorsUrl + "?t=" + DateTimeOffset.UtcNow.ToUnixTimeSeconds());
                var root = _json.Deserialize<Dictionary<string, object>>(raw);
                if (root == null) return;
                object listObj;
                if (!root.TryGetValue("creators", out listObj)) return;
                var list = listObj as System.Collections.ArrayList;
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
                    if (!string.IsNullOrEmpty(c.Twitch) && tw.TryGetValue(c.Twitch, out info)) { plat = "Twitch"; viewers = info.Viewers; }
                    else if (!string.IsNullOrEmpty(c.Kick) && kick.TryGetValue(c.Kick, out info)) { plat = "Kick"; viewers = info.Viewers; }
                    else if (!string.IsNullOrEmpty(c.Youtube) && yt.TryGetValue(c.Youtube, out info)) { plat = "YouTube"; viewers = info.Viewers; }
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

                // Live match start notifications inside the desktop app (0 extra requests!)
                var newMatches = new List<Tuple<string, string, string>>();
                object matchesObj;
                if (root.TryGetValue("matches", out matchesObj))
                {
                    var mSec = matchesObj as Dictionary<string, object>;
                    object mListObj;
                    if (mSec != null && mSec.TryGetValue("live", out mListObj))
                    {
                        var mList = mListObj as System.Collections.ArrayList;
                        if (mList != null)
                        {
                            foreach (object mo in mList)
                            {
                                var md = mo as Dictionary<string, object>;
                                if (md == null) continue;
                                string mid = GetStr(md, "id");
                                string t1 = GetStr(md, "team1");
                                string t2 = GetStr(md, "team2");
                                if (string.IsNullOrEmpty(mid) || string.IsNullOrEmpty(t1) || string.IsNullOrEmpty(t2)) continue;
                                DateTime mLast;
                                bool mSeen = _matchState.TryGetValue(mid, out mLast) && (nowUtc - mLast) < _matchGrace;
                                _matchState[mid] = nowUtc;
                                if (_initialSeedDone && !mSeen)
                                {
                                    string game = GetStr(md, "game");
                                    if (game != "wild-rift" && game != "valorant") game = "lol-pc";
                                    string gLabel = game == "wild-rift" ? "Wild Rift" : (game == "valorant" ? "VALORANT" : "LoL PC");
                                    string evName = GetStr(md, "event");
                                    string body = t1 + " ضد " + t2 + (string.IsNullOrEmpty(evName) ? "" : " — " + evName);
                                    newMatches.Add(Tuple.Create("مباراة مباشرة بدأت (" + gLabel + ")!", body, "https://sobekgg.com/esports/matches/" + game));
                                }
                            }
                        }
                    }
                }
                foreach (var mk in _matchState.Where(kv => nowUtc - kv.Value >= _matchGrace).Select(kv => kv.Key).ToList())
                    _matchState.Remove(mk);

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
                foreach (var mt in newMatches)
                {
                    ShowToast(mt.Item1, mt.Item2, mt.Item3);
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
                "اختبار إشعارات تطبيق SOBEK GG",
                "ممتاز! إشعارات الخلفية شغّالة على جهازك ومربوطة تلقائياً بالموقع.",
                "https://sobekgg.com/streamers/all"
            );
        }

        private static string EscapeXml(string s)
        {
            if (string.IsNullOrEmpty(s)) return "";
            return s.Replace("&", "&amp;").Replace("<", "&lt;").Replace(">", "&gt;").Replace("\"", "&quot;").Replace("'", "&apos;");
        }

        private bool TryShowWindowsToast(string title, string body)
        {
            try
            {
                Type xmlDocType = Type.GetType("Windows.Data.Xml.Dom.XmlDocument, Windows.Data.Xml.Dom, ContentType=WindowsRuntime");
                Type toastMgrType = Type.GetType("Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType=WindowsRuntime");
                Type toastType = Type.GetType("Windows.UI.Notifications.ToastNotification, Windows.UI.Notifications, ContentType=WindowsRuntime");
                if (xmlDocType == null || toastMgrType == null || toastType == null) return false;

                string imgTag = "";
                if (!string.IsNullOrEmpty(NativeBootstrap.LogoPngPath) && File.Exists(NativeBootstrap.LogoPngPath))
                {
                    string fileUri = new Uri(NativeBootstrap.LogoPngPath).AbsoluteUri;
                    imgTag = "<image placement=\"appLogoOverride\" src=\"" + EscapeXml(fileUri) + "\" />";
                }

                string xml =
                    "<toast duration=\"long\">" +
                    "<visual><binding template=\"ToastGeneric\">" +
                    imgTag +
                    "<text>" + EscapeXml(title) + "</text>" +
                    "<text>" + EscapeXml(body) + "</text>" +
                    "</binding></visual>" +
                    "<audio src=\"ms-winsoundevent:Notification.Default\" />" +
                    "</toast>";

                object doc = Activator.CreateInstance(xmlDocType);
                xmlDocType.InvokeMember("LoadXml", BindingFlags.InvokeMethod, null, doc, new object[] { xml });

                object toast = Activator.CreateInstance(toastType, new object[] { doc });
                try
                {
                    PropertyInfo expProp = toastType.GetProperty("ExpirationTime");
                    if (expProp != null) expProp.SetValue(toast, (DateTimeOffset?)DateTimeOffset.UtcNow.AddDays(3), null);
                }
                catch { }
                try
                {
                    PropertyInfo tagProp = toastType.GetProperty("Tag");
                    if (tagProp != null) tagProp.SetValue(toast, "s" + (DateTime.UtcNow.Ticks % 1000000000), null);
                    PropertyInfo grpProp = toastType.GetProperty("Group");
                    if (grpProp != null) grpProp.SetValue(toast, "SOBEKGG", null);
                }
                catch { }

                object notifier = toastMgrType.InvokeMember(
                    "CreateToastNotifier",
                    BindingFlags.InvokeMethod | BindingFlags.Static | BindingFlags.Public,
                    null,
                    null,
                    new object[] { "SOBEK.GG.Desktop" }
                );
                notifier.GetType().InvokeMember("Show", BindingFlags.InvokeMethod, null, notifier, new object[] { toast });
                return true;
            }
            catch
            {
                return false;
            }
        }

        private void ShowToast(string title, string body, string url)
        {
            _lastToastUrl = url;
            if (TryShowWindowsToast(title, body)) return;
            InvokeUi(delegate
            {
                _tray.BalloonTipTitle = title;
                _tray.BalloonTipText = body;
                _tray.BalloonTipIcon = ToolTipIcon.Info;
                _tray.ShowBalloonTip(15000);
            });
        }

        private void NotifySettingsUi()
        {
            if (_settingsForm != null && !_settingsForm.IsDisposed && _settingsForm.IsHandleCreated)
            {
                try { _settingsForm.BeginInvoke((Action)(() => _settingsForm.RefreshData(_creators, _currentLive, _lastSyncUtc))); }
                catch { }
            }
        }

        private void ShowSettings()
        {
            if (_settingsForm == null || _settingsForm.IsDisposed)
            {
                _settingsForm = new SettingsForm(_config, SaveConfig, delegate { RunAsync(true); }, SendTestNotification, LoadAppIcon());
                _settingsForm.RefreshData(_creators, _currentLive, _lastSyncUtc);
            }
            _settingsForm.Show();
            _settingsForm.WindowState = FormWindowState.Normal;
            _settingsForm.BringToFront();
            _settingsForm.Activate();
        }

        private void ExitApp()
        {
            try { _waitHandle.Unregister(null); } catch { }
            try { _showEvent.Dispose(); } catch { }
            _pollTimer.Stop();
            _creatorsTimer.Stop();
            if (_mainWindow != null && !_mainWindow.IsDisposed)
            {
                _mainWindow.AllowClose = true;
                _mainWindow.Close();
            }
            _tray.Visible = false;
            _tray.Dispose();
            Application.Exit();
        }
    }

    sealed class MainWebWindow : Form
    {
        private readonly WebView2 _webView;
        private readonly string _userDataDir;
        private readonly string _initialUrl;
        private readonly Action<string, string> _notify;
        private readonly Action _startBrowserLogin;
        private bool _ready;
        public bool AllowClose;

        public MainWebWindow(string initialUrl, string userDataDir, Icon icon, Action openSettings, Action exitApp, Action<string, string> notify, Action startBrowserLogin)
        {
            _initialUrl = initialUrl;
            _userDataDir = userDataDir;
            _notify = notify;
            _startBrowserLogin = startBrowserLogin;

            Text = "SOBEK GG";
            Icon = icon;
            Width = 1320;
            Height = 840;
            MinimumSize = new Size(420, 600);
            StartPosition = FormStartPosition.CenterScreen;
            BackColor = Color.FromArgb(10, 14, 20);

            _webView = new WebView2();
            _webView.Dock = DockStyle.Fill;
            _webView.DefaultBackgroundColor = Color.FromArgb(10, 14, 20);
            Controls.Add(_webView);

            Load += delegate
            {
                NativeBootstrap.ApplyDarkTitleBar(Handle);
                InitWebViewAsync();
            };

            FormClosing += delegate(object s, FormClosingEventArgs e)
            {
                if (!AllowClose && e.CloseReason == CloseReason.UserClosing)
                {
                    e.Cancel = true;
                    Hide();
                    _notify("SOBEK GG لسه شغّال في الخلفية", "إشعارات اللايف مستمرة جنب الساعة. اضغط على الأيقونة عشان ترجع تفتح التطبيق.");
                }
            };
        }

        private async void InitWebViewAsync()
        {
            try
            {
                var env = await CoreWebView2Environment.CreateAsync(null, _userDataDir);
                await _webView.EnsureCoreWebView2Async(env);
                var core = _webView.CoreWebView2;

                core.Settings.AreDefaultContextMenusEnabled = true;
                core.Settings.IsStatusBarEnabled = false;
                core.Settings.AreDevToolsEnabled = false;
                core.Settings.IsZoomControlEnabled = true;
                core.Settings.UserAgent = core.Settings.UserAgent + " SobekDesktopApp/5.0";

                // Force Google sign-in links inside the app to jump out to the real system browser.
                core.Settings.AreBrowserAcceleratorKeysEnabled = true;

                core.DocumentTitleChanged += delegate
                {
                    if (!string.IsNullOrWhiteSpace(core.DocumentTitle))
                        Text = core.DocumentTitle;
                };

                core.NewWindowRequested += delegate(object s, CoreWebView2NewWindowRequestedEventArgs e)
                {
                    if (IsGoogleLoginUrl(e.Uri))
                    {
                        e.Handled = true;
                        _startBrowserLogin();
                    }
                    else if (IsInternalUrl(e.Uri))
                    {
                        e.Handled = true;
                        core.Navigate(e.Uri);
                    }
                    else
                    {
                        e.Handled = true;
                        OpenExternal(e.Uri);
                    }
                };

                core.NavigationStarting += delegate(object s, CoreWebView2NavigationStartingEventArgs e)
                {
                    if (IsGoogleLoginUrl(e.Uri))
                    {
                        e.Cancel = true;
                        _startBrowserLogin();
                    }
                    else if (!IsInternalUrl(e.Uri) && e.Uri.StartsWith("http", StringComparison.OrdinalIgnoreCase))
                    {
                        e.Cancel = true;
                        OpenExternal(e.Uri);
                    }
                };

                core.PermissionRequested += delegate(object s, CoreWebView2PermissionRequestedEventArgs e)
                {
                    if (e.PermissionKind == CoreWebView2PermissionKind.Notifications && IsInternalUrl(e.Uri))
                    {
                        e.State = CoreWebView2PermissionState.Allow;
                        e.Handled = true;
                    }
                };

                _ready = true;
                core.Navigate(_initialUrl);
            }
            catch
            {
                AllowClose = true;
                Close();
            }
        }

        public void NavigateIfNeeded(string url, bool forceNavigate)
        {
            if (!_ready || string.IsNullOrEmpty(url)) return;
            try
            {
                if (forceNavigate || (!string.Equals(_webView.CoreWebView2.Source, url, StringComparison.OrdinalIgnoreCase) && !string.Equals(url, "https://sobekgg.com/", StringComparison.OrdinalIgnoreCase)))
                {
                    _webView.CoreWebView2.Navigate(url);
                }
            }
            catch { }
        }

        private static bool IsGoogleLoginUrl(string url)
        {
            if (string.IsNullOrEmpty(url)) return false;
            try
            {
                Uri u = new Uri(url);
                string h = u.Host.ToLowerInvariant();
                string p = u.AbsolutePath.ToLowerInvariant();
                if ((h == "sobekgg.com" || h == "www.sobekgg.com") && (p == "/api/auth/google" || p == "/en/api/auth/google") && u.Query.IndexOf("desktop_port=", StringComparison.OrdinalIgnoreCase) < 0)
                    return true;
                return h == "accounts.google.com";
            }
            catch { return false; }
        }

        private static bool IsInternalUrl(string url)
        {
            if (string.IsNullOrEmpty(url)) return false;
            try
            {
                Uri u = new Uri(url);
                string h = u.Host.ToLowerInvariant();
                return h == "sobekgg.com" || h.EndsWith(".sobekgg.com");
            }
            catch { return false; }
        }

        private static void OpenExternal(string url)
        {
            try { Process.Start(new ProcessStartInfo { FileName = url, UseShellExecute = true }); }
            catch { }
        }
    }

    sealed class SettingsForm : Form
    {
        private readonly AppConfig _config;
        private readonly Action _saveConfig;
        private readonly Action _manualRefresh;
        private readonly Action _testNotif;

        private readonly TextBox _searchBox = new TextBox();
        private readonly CheckBox _notifyAllChk = new CheckBox();
        private readonly CheckBox _autoStartChk = new CheckBox();
        private readonly CheckedListBox _listBox = new CheckedListBox();
        private readonly Label _statusLabel = new Label();
        private readonly List<CreatorEntry> _visibleCreators = new List<CreatorEntry>();

        private List<CreatorEntry> _allCreators = new List<CreatorEntry>();
        private Dictionary<string, LiveEntry> _liveMap = new Dictionary<string, LiveEntry>(StringComparer.OrdinalIgnoreCase);
        private bool _suppressCheck;

        public SettingsForm(AppConfig config, Action saveConfig, Action manualRefresh, Action testNotif, Icon icon)
        {
            _config = config;
            _saveConfig = saveConfig;
            _manualRefresh = manualRefresh;
            _testNotif = testNotif;

            Text = "SOBEK GG — إعدادات الإشعارات والستريمرز";
            Icon = icon;
            Width = 500;
            Height = 620;
            MinimumSize = new Size(420, 480);
            StartPosition = FormStartPosition.CenterScreen;
            RightToLeft = RightToLeft.Yes;
            RightToLeftLayout = true;
            BackColor = Color.FromArgb(10, 14, 20);
            ForeColor = Color.FromArgb(244, 244, 245);
            Font = new Font("Segoe UI", 9.5f);

            Load += delegate { NativeBootstrap.ApplyDarkTitleBar(Handle); };

            var header = new Label
            {
                Text = "إعدادات إشعارات الخلفية — SOBEK GG",
                Dock = DockStyle.Top,
                Height = 46,
                TextAlign = ContentAlignment.MiddleCenter,
                Font = new Font("Segoe UI", 12f, FontStyle.Bold),
                ForeColor = Color.FromArgb(217, 168, 78),
                BackColor = Color.FromArgb(15, 21, 31),
            };

            var topPanel = new Panel { Dock = DockStyle.Top, Height = 104, Padding = new Padding(14, 10, 14, 6) };
            _notifyAllChk.Text = "إشعار عند خروج أي ستريمر لايف (الكل)";
            _notifyAllChk.AutoSize = true;
            _notifyAllChk.Checked = _config.NotifyAll;
            _notifyAllChk.Location = new Point(14, 8);
            _notifyAllChk.CheckedChanged += delegate { _config.NotifyAll = _notifyAllChk.Checked; _saveConfig(); };

            _autoStartChk.Text = "تشغيل الإشعارات تلقائياً مع فتح الويندوز";
            _autoStartChk.AutoSize = true;
            _autoStartChk.Checked = _config.AutoStart;
            _autoStartChk.Location = new Point(14, 34);
            _autoStartChk.CheckedChanged += delegate { _config.AutoStart = _autoStartChk.Checked; _saveConfig(); };

            _searchBox.Location = new Point(14, 66);
            _searchBox.Width = 440;
            _searchBox.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
            _searchBox.BackColor = Color.FromArgb(20, 26, 38);
            _searchBox.ForeColor = Color.White;
            _searchBox.BorderStyle = BorderStyle.FixedSingle;
            _searchBox.TextChanged += delegate { RebuildList(); };

            topPanel.Controls.Add(_notifyAllChk);
            topPanel.Controls.Add(_autoStartChk);
            topPanel.Controls.Add(_searchBox);

            _listBox.Dock = DockStyle.Fill;
            _listBox.CheckOnClick = true;
            _listBox.BackColor = Color.FromArgb(16, 22, 32);
            _listBox.ForeColor = Color.FromArgb(244, 244, 245);
            _listBox.BorderStyle = BorderStyle.None;
            _listBox.ItemCheck += OnItemCheck;

            var bottomPanel = new Panel { Dock = DockStyle.Bottom, Height = 82, Padding = new Padding(14, 8, 14, 8) };
            _statusLabel.Dock = DockStyle.Top;
            _statusLabel.Height = 24;
            _statusLabel.ForeColor = Color.FromArgb(161, 161, 170);
            _statusLabel.Text = "جاري تحميل قائمة الستريمرز من sobekgg.com...";

            var btnRow = new FlowLayoutPanel { Dock = DockStyle.Bottom, Height = 40, FlowDirection = FlowDirection.RightToLeft };
            btnRow.Controls.Add(MakeButton("تحديث الآن", delegate { _manualRefresh(); }));
            btnRow.Controls.Add(MakeButton("إشعار تجريبي", delegate { _testNotif(); }));
            btnRow.Controls.Add(MakeButton("إغلاق النافذة", delegate { Hide(); }));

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
