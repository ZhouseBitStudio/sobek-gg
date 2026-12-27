using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Reflection;
using System.Threading;
using System.Windows.Forms;
using Microsoft.Win32;

[assembly: AssemblyTitle("SOBEK GG Setup")]
[assembly: AssemblyProduct("SOBEK GG")]
[assembly: AssemblyDescription("SOBEK GG Windows Installer")]
[assembly: AssemblyCompany("SOBEK GG")]
[assembly: AssemblyCopyright("Copyright © 2026 SOBEK GG")]
[assembly: AssemblyVersion("5.0.0.0")]
[assembly: AssemblyFileVersion("5.0.0.0")]
[assembly: AssemblyInformationalVersion("5.0.0")]

namespace SobekSetup
{
    static class Program
    {
        public static readonly string InstallDir = Path.Combine(
            Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Programs"),
            "SOBEK GG"
        );
        public static readonly string AppExePath = Path.Combine(InstallDir, "SOBEK-GG-Desktop.exe");
        public static readonly string UninstPath = Path.Combine(InstallDir, "Uninstall.exe");
        public const string UninstallRegKey = @"SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\SOBEK-GG";
        public const string RunRegKey = @"SOFTWARE\Microsoft\Windows\CurrentVersion\Run";
        public const string RunAppName = "SOBEK-GG-Desktop";

        [STAThread]
        static void Main(string[] args)
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);

            bool uninstall = false;
            if (args != null)
            {
                foreach (string a in args)
                    if (string.Equals(a, "--uninstall", StringComparison.OrdinalIgnoreCase))
                        uninstall = true;
            }
            if (string.Equals(Path.GetFileNameWithoutExtension(Application.ExecutablePath), "Uninstall", StringComparison.OrdinalIgnoreCase))
                uninstall = true;

            if (uninstall)
            {
                DoUninstall();
                return;
            }

            Application.Run(new InstallerForm());
        }

        public static void StopOldProcesses()
        {
            try
            {
                foreach (Process p in Process.GetProcesses())
                {
                    try
                    {
                        if (p.ProcessName.StartsWith("SOBEK-GG-Desktop", StringComparison.OrdinalIgnoreCase) ||
                            p.ProcessName.StartsWith("SOBEK-GG-Notifier", StringComparison.OrdinalIgnoreCase) ||
                            p.ProcessName.StartsWith("SOBEK-GG-App", StringComparison.OrdinalIgnoreCase))
                        {
                            p.Kill();
                            p.WaitForExit(3000);
                        }
                    }
                    catch { }
                }
            }
            catch { }
        }

        public static void CreateShortcut(string lnkPath, string targetPath, string workingDir, string desc)
        {
            try
            {
                string parent = Path.GetDirectoryName(lnkPath);
                if (!string.IsNullOrEmpty(parent)) Directory.CreateDirectory(parent);
                Type shellType = Type.GetTypeFromProgID("WScript.Shell");
                if (shellType == null) return;
                object shell = Activator.CreateInstance(shellType);
                object sc = shellType.InvokeMember("CreateShortcut", BindingFlags.InvokeMethod, null, shell, new object[] { lnkPath });
                Type t = sc.GetType();
                t.InvokeMember("TargetPath", BindingFlags.SetProperty, null, sc, new object[] { targetPath });
                t.InvokeMember("WorkingDirectory", BindingFlags.SetProperty, null, sc, new object[] { workingDir });
                t.InvokeMember("IconLocation", BindingFlags.SetProperty, null, sc, new object[] { targetPath + ",0" });
                t.InvokeMember("Description", BindingFlags.SetProperty, null, sc, new object[] { desc });
                t.InvokeMember("Save", BindingFlags.InvokeMethod, null, sc, null);
            }
            catch { }
        }

        public static void InstallCore(Action<int, string> progress)
        {
            progress(15, "جاري إغلاق أي نسخة قديمة...");
            StopOldProcesses();
            Thread.Sleep(250);

            progress(40, "جاري نسخ ملفات SOBEK GG...");
            Directory.CreateDirectory(InstallDir);

            using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream("SOBEK-GG-Desktop.exe"))
            {
                if (s == null) throw new Exception("Embedded app binary missing.");
                using (var fs = new FileStream(AppExePath, FileMode.Create, FileAccess.Write, FileShare.None))
                {
                    s.CopyTo(fs);
                }
            }

            try
            {
                if (!string.Equals(Application.ExecutablePath, UninstPath, StringComparison.OrdinalIgnoreCase))
                    File.Copy(Application.ExecutablePath, UninstPath, true);
            }
            catch { }

            progress(68, "جاري إنشاء الاختصارات...");
            string desktopLnk = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), "SOBEK GG.lnk");
            string startMenuLnk = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs), "SOBEK GG.lnk");
            CreateShortcut(desktopLnk, AppExePath, InstallDir, "SOBEK GG Desktop App");
            CreateShortcut(startMenuLnk, AppExePath, InstallDir, "SOBEK GG Desktop App");

            progress(85, "جاري تسجيل التطبيق في ويندوز...");
            try
            {
                using (var key = Registry.CurrentUser.OpenSubKey(RunRegKey, true))
                {
                    if (key != null) key.SetValue(RunAppName, "\"" + AppExePath + "\" --background");
                }
            }
            catch { }

            try
            {
                using (var u = Registry.CurrentUser.CreateSubKey(UninstallRegKey))
                {
                    if (u != null)
                    {
                        long totalBytes = 0;
                        try { if (File.Exists(AppExePath)) totalBytes += new FileInfo(AppExePath).Length; } catch { }
                        try { if (File.Exists(UninstPath)) totalBytes += new FileInfo(UninstPath).Length; } catch { }
                        int estimatedKb = (int)Math.Max(1, Math.Ceiling(totalBytes / 1024.0));

                        u.SetValue("DisplayName", "SOBEK GG");
                        u.SetValue("Publisher", "SOBEK GG");
                        u.SetValue("DisplayVersion", "5.0.0");
                        u.SetValue("DisplayIcon", AppExePath + ",0");
                        u.SetValue("InstallLocation", InstallDir);
                        u.SetValue("InstallDate", DateTime.Now.ToString("yyyyMMdd"));
                        u.SetValue("EstimatedSize", estimatedKb, RegistryValueKind.DWord);
                        u.SetValue("URLInfoAbout", "https://sobekgg.com");
                        u.SetValue("HelpLink", "https://sobekgg.com/contact");
                        u.SetValue("Comments", "SOBEK GG Desktop App with Live Alerts");
                        u.SetValue("UninstallString", "\"" + UninstPath + "\" --uninstall");
                        u.SetValue("NoModify", 1, RegistryValueKind.DWord);
                        u.SetValue("NoRepair", 1, RegistryValueKind.DWord);
                    }
                }
            }
            catch { }

            progress(100, "تم التثبيت بنجاح! جاري فتح SOBEK GG...");
            Thread.Sleep(350);
            Process.Start(new ProcessStartInfo { FileName = AppExePath, WorkingDirectory = InstallDir, UseShellExecute = true });
        }

        private static void DoUninstall()
        {
            var confirm = MessageBox.Show(
                "هل تريد إزالة تطبيق SOBEK GG من جهازك؟",
                "إزالة SOBEK GG",
                MessageBoxButtons.YesNo,
                MessageBoxIcon.Question,
                MessageBoxDefaultButton.Button2,
                MessageBoxOptions.RtlReading | MessageBoxOptions.RightAlign
            );
            if (confirm != DialogResult.Yes) return;

            StopOldProcesses();
            try
            {
                using (var key = Registry.CurrentUser.OpenSubKey(RunRegKey, true))
                    if (key != null) key.DeleteValue(RunAppName, false);
            }
            catch { }
            try { Registry.CurrentUser.DeleteSubKeyTree(UninstallRegKey, false); } catch { }

            try { File.Delete(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), "SOBEK GG.lnk")); } catch { }
            try { File.Delete(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs), "SOBEK GG.lnk")); } catch { }

            try
            {
                string cmd = "/c timeout /t 2 /nobreak >nul & rmdir /s /q \"" + InstallDir + "\"";
                Process.Start(new ProcessStartInfo
                {
                    FileName = "cmd.exe",
                    Arguments = cmd,
                    CreateNoWindow = true,
                    UseShellExecute = false,
                });
            }
            catch { }

            MessageBox.Show(
                "تمت إزالة SOBEK GG بنجاح.",
                "SOBEK GG",
                MessageBoxButtons.OK,
                MessageBoxIcon.Information,
                MessageBoxDefaultButton.Button1,
                MessageBoxOptions.RtlReading | MessageBoxOptions.RightAlign
            );
        }
    }

    sealed class InstallerForm : Form
    {
        private readonly Label _status = new Label();
        private readonly ProgressBar _bar = new ProgressBar();
        private readonly Button _installBtn = new Button();

        public InstallerForm()
        {
            Text = "تثبيت SOBEK GG";
            Width = 440;
            Height = 290;
            FormBorderStyle = FormBorderStyle.FixedDialog;
            MaximizeBox = false;
            MinimizeBox = true;
            StartPosition = FormStartPosition.CenterScreen;
            RightToLeft = RightToLeft.Yes;
            RightToLeftLayout = true;
            BackColor = Color.FromArgb(10, 14, 20);
            ForeColor = Color.FromArgb(244, 244, 245);
            Font = new Font("Segoe UI", 9.5f);

            try { Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch { }

            var title = new Label
            {
                Text = "تثبيت تطبيق SOBEK GG",
                Dock = DockStyle.Top,
                Height = 58,
                TextAlign = ContentAlignment.MiddleCenter,
                Font = new Font("Segoe UI", 14f, FontStyle.Bold),
                ForeColor = Color.FromArgb(217, 168, 78),
                BackColor = Color.FromArgb(15, 21, 31),
            };

            var sub = new Label
            {
                Text = "تطبيق كامل + إشعارات اللايف والمباريات في الخلفية\r\nيتثبت تلقائياً على جهازك ويشتغل بدون ملفات في Downloads",
                Location = new Point(24, 78),
                Size = new Size(378, 46),
                TextAlign = ContentAlignment.MiddleCenter,
                ForeColor = Color.FromArgb(161, 161, 170),
            };

            _bar.Location = new Point(36, 138);
            _bar.Size = new Size(354, 16);
            _bar.Style = ProgressBarStyle.Continuous;
            _bar.Value = 0;

            _status.Text = "اضغط «تثبيت الآن» للبدء.";
            _status.Location = new Point(24, 162);
            _status.Size = new Size(378, 24);
            _status.TextAlign = ContentAlignment.MiddleCenter;
            _status.ForeColor = Color.FromArgb(212, 212, 216);

            _installBtn.Text = "تثبيت الآن";
            _installBtn.Location = new Point(128, 198);
            _installBtn.Size = new Size(170, 42);
            _installBtn.BackColor = Color.FromArgb(217, 168, 78);
            _installBtn.ForeColor = Color.FromArgb(11, 14, 20);
            _installBtn.FlatStyle = FlatStyle.Flat;
            _installBtn.Font = new Font("Segoe UI", 10.5f, FontStyle.Bold);
            _installBtn.Cursor = Cursors.Hand;
            _installBtn.FlatAppearance.BorderSize = 0;
            _installBtn.Click += OnInstallClick;

            Controls.Add(_installBtn);
            Controls.Add(_status);
            Controls.Add(_bar);
            Controls.Add(sub);
            Controls.Add(title);
        }

        private void OnInstallClick(object sender, EventArgs e)
        {
            _installBtn.Enabled = false;
            ThreadPool.QueueUserWorkItem(delegate
            {
                try
                {
                    Program.InstallCore(delegate(int pct, string msg)
                    {
                        if (!IsDisposed && IsHandleCreated)
                        {
                            BeginInvoke((Action)(() =>
                            {
                                _bar.Value = Math.Min(100, Math.Max(0, pct));
                                _status.Text = msg;
                            }));
                        }
                    });
                    if (!IsDisposed && IsHandleCreated)
                        BeginInvoke((Action)Close);
                }
                catch (Exception ex)
                {
                    if (!IsDisposed && IsHandleCreated)
                    {
                        BeginInvoke((Action)(() =>
                        {
                            _status.Text = "حصل خطأ: " + ex.Message;
                            _installBtn.Enabled = true;
                        }));
                    }
                }
            });
        }
    }
}
