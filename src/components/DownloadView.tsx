import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Monitor,
  Share,
  Smartphone,
  X,
} from 'lucide-react';
import type { Lang } from '../types';
import { BRAND_MARK } from './brandMark';

export type InstallPromptEvent = {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

type DeviceTab = 'desktop' | 'android' | 'ios';

interface DownloadViewProps {
  lang: Lang;
  installPrompt?: InstallPromptEvent | null;
  isAppInstalled?: boolean;
  onClearInstallPrompt?: () => void;
  onBackHome: () => void;
}

const WIN_APP_URL = 'https://live.sobekgg.com/downloads/SOBEK-GG-Setup.exe';
const ANDROID_APK_URL = 'https://live.sobekgg.com/downloads/SOBEK-GG.apk';

function detectDevice(): DeviceTab {
  if (typeof navigator === 'undefined') return 'desktop';
  const ua = navigator.userAgent || '';
  const isIpadOs = navigator.platform === 'MacIntel' && (navigator.maxTouchPoints || 0) > 1;
  if (/iPhone|iPad|iPod/i.test(ua) || isIpadOs) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}

export const DownloadView: React.FC<DownloadViewProps> = ({
  lang,
  installPrompt = null,
  isAppInstalled = false,
  onClearInstallPrompt,
  onBackHome,
}) => {
  const isAr = lang !== 'en';
  const detectedDevice = useMemo<DeviceTab>(() => detectDevice(), []);
  const [activeTab, setActiveTab] = useState<DeviceTab>(detectedDevice);
  const [installBusy, setInstallBusy] = useState(false);
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const isIosNonSafari = useMemo(() => {
    if (typeof navigator === 'undefined') return false;
    const ua = navigator.userAgent || '';
    const isIos = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && (navigator.maxTouchPoints || 0) > 1);
    return isIos && (/CriOS|FxiOS|EdgiOS|FBAN|FBAV|Instagram|WhatsApp|TikTok|musical_ly/i.test(ua) || !/Safari/i.test(ua));
  }, []);

  const handleCopySiteUrl = async () => {
    try {
      await navigator.clipboard.writeText('https://sobekgg.com');
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // ignore
    }
  };

  const handlePwaInstall = async () => {
    if (!installPrompt || installBusy) return;
    setInstallBusy(true);
    try {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome === 'accepted') onClearInstallPrompt?.();
    } finally {
      setInstallBusy(false);
    }
  };

  const tabs: { id: DeviceTab; labelAr: string; labelEn: string; icon: React.ReactNode }[] = [
    { id: 'desktop', labelAr: 'ويندوز', labelEn: 'Windows', icon: <Monitor className="w-4 h-4 shrink-0" /> },
    { id: 'android', labelAr: 'أندرويد', labelEn: 'Android', icon: <Smartphone className="w-4 h-4 shrink-0" /> },
    { id: 'ios', labelAr: 'آيفون', labelEn: 'iPhone', icon: <Smartphone className="w-4 h-4 shrink-0" /> },
  ];

  return (
    <div className="max-w-[680px] mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-5">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-md text-xs font-bold cursor-pointer border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-primary)',
        }}
      >
        {isAr ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
        <span>{isAr ? 'الرئيسية' : 'Home'}</span>
      </button>

      {/* Clean Minimal Header */}
      <div className="text-center space-y-2 py-2">
        <img src={BRAND_MARK} alt="SOBEK GG" width={48} height={48} className="w-12 h-12 object-contain mx-auto" />
        <h1 className="text-2xl sm:text-3xl font-black" style={{ color: 'var(--text-primary)' }}>
          {isAr ? 'تحميل تطبيق SOBEK GG' : 'Download SOBEK GG'}
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          {isAr ? 'إشعارات لايف فورية + تحديث تلقائي من الموقع.' : 'Instant live alerts + automatic updates.'}
        </p>
      </div>

      {/* 3 Simple Tabs matching site-wide underline tabs */}
      <div role="tablist" className="grid grid-cols-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className="py-3 px-2 border-b-2 font-extrabold text-sm cursor-pointer flex items-center justify-center gap-2 transition-colors"
              style={{
                backgroundColor: 'transparent',
                borderColor: active ? 'var(--brand-gold)' : 'transparent',
                color: active ? 'var(--gold-text)' : 'var(--text-secondary)',
              }}
            >
              {tab.icon}
              <span>{isAr ? tab.labelAr : tab.labelEn}</span>
            </button>
          );
        })}
      </div>

      {/* Active Clean Card */}
      <div role="tabpanel" className="riot-panel p-6 sm:p-8 text-center space-y-5" style={{ color: 'var(--text-primary)' }}>
        {activeTab === 'desktop' && (
          <>
            <div className="space-y-1.5">
              <h2 className="text-xl font-black">
                {isAr ? 'تطبيق ويندوز (EXE)' : 'Windows App (EXE)'}
              </h2>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {isAr ? 'Windows 10 / 11 • إشعارات في الخلفية جنب الساعة' : 'Windows 10 / 11 • Background tray alerts'}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={WIN_APP_URL}
                download="SOBEK-GG-Setup.exe"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 min-h-[48px] rounded-xl font-black text-sm transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--brand-fill)', color: '#0b0e14' }}
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>{isAr ? 'تثبيت على ويندوز' : 'Install on Windows'}</span>
              </a>
              {installPrompt && !isAppInstalled && (
                <button
                  type="button"
                  onClick={handlePwaInstall}
                  disabled={installBusy}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl font-bold text-sm border cursor-pointer"
                  style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)', backgroundColor: 'var(--bg-elevated)' }}
                >
                  <span>{isAr ? 'تثبيت من المتصفح' : 'Install from browser'}</span>
                </button>
              )}
            </div>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              {isAr ? (
                <>لو ظهرت <bdi dir="ltr">SmartScreen</bdi>: اضغط <bdi dir="ltr">More info → Run anyway</bdi></>
              ) : (
                'If SmartScreen appears: More info → Run anyway'
              )}
            </p>
          </>
        )}

        {activeTab === 'android' && (
          <>
            <div className="space-y-1.5">
              <h2 className="text-xl font-black">
                {isAr ? 'تطبيق أندرويد (APK)' : 'Android App (APK)'}
              </h2>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {isAr ? 'إشعارات لايف حتى والموبايل مقفول' : 'Live alerts even when locked'}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={ANDROID_APK_URL}
                download="SOBEK-GG.apk"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 min-h-[48px] rounded-xl font-black text-sm transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--brand-fill)', color: '#0b0e14' }}
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>{isAr ? 'تثبيت على أندرويد (APK)' : 'Install on Android (APK)'}</span>
              </a>
              {isAppInstalled ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--amber-text)' }}>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isAr ? 'مثبّت بالفعل' : 'Installed'}</span>
                </span>
              ) : installPrompt ? (
                <button
                  type="button"
                  onClick={handlePwaInstall}
                  disabled={installBusy}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl font-bold text-sm border cursor-pointer"
                  style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)', backgroundColor: 'var(--bg-elevated)' }}
                >
                  <span>{isAr ? 'تثبيت من Chrome' : 'Install via Chrome'}</span>
                </button>
              ) : null}
            </div>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              {isAr ? 'افتح التطبيق بعد التثبيت ودوس «تفعيل» للإشعارات.' : 'Open the app and tap "Enable" for alerts.'}
            </p>
          </>
        )}

        {activeTab === 'ios' && (
          <>
            <div className="space-y-1.5">
              <h2 className="text-xl font-black">
                {isAr ? 'آيفون وآيباد (Safari)' : 'iPhone & iPad (Safari)'}
              </h2>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {isAr ? 'إشعارات لايف في الخلفية بعد الإضافة للشاشة الرئيسية' : 'Background alerts after adding to Home Screen'}
              </p>
            </div>

            {isIosNonSafari && (
              <div
                className="rounded-xl border p-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs"
                style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'rgba(217, 168, 78, 0.4)' }}
              >
                <span>{isAr ? 'افتح الموقع في Safari الأول.' : 'Open in Safari first.'}</span>
                <button
                  type="button"
                  onClick={handleCopySiteUrl}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold border cursor-pointer"
                  style={{ borderColor: 'var(--brand-gold)', color: 'var(--amber-text)' }}
                >
                  {copiedUrl ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedUrl ? (isAr ? 'تم النسخ' : 'Copied') : (isAr ? 'نسخ الرابط' : 'Copy link')}</span>
                </button>
              </div>
            )}

            <div className="flex items-center justify-center">
              {isAppInstalled ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-bold" style={{ color: 'var(--amber-text)' }}>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isAr ? 'مثبّت بالفعل' : 'Already installed'}</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowIosGuide(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 min-h-[48px] rounded-xl font-black text-sm cursor-pointer transition-opacity hover:opacity-90"
                  style={{ backgroundColor: 'var(--brand-fill)', color: '#0b0e14' }}
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>{isAr ? 'تثبيت على آيفون' : 'Install on iPhone'}</span>
                </button>
              )}
            </div>
            <p className="text-xs flex flex-wrap items-center justify-center gap-1" style={{ color: 'var(--text-secondary)' }}>
              {isAr ? (
                <>
                  <span>في <bdi dir="ltr">Safari</bdi> اضغط</span>
                  <Share className="w-3.5 h-3.5 inline-block" style={{ color: 'var(--amber-text)' }} />
                  <span>ثم «إضافة إلى الشاشة الرئيسية»</span>
                </>
              ) : (
                <>
                  <span>In Safari tap</span>
                  <Share className="w-3.5 h-3.5 inline-block" style={{ color: 'var(--amber-text)' }} />
                  <span>then &ldquo;Add to Home Screen&rdquo;</span>
                </>
              )}
            </p>
          </>
        )}
      </div>

      {/* Compact iOS Guided Modal */}
      {showIosGuide && (
        <div
          className="fixed inset-0 z-[80] bg-black/75 flex items-end sm:items-center justify-center p-4"
          onClick={() => setShowIosGuide(false)}
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'تثبيت على آيفون' : 'Install on iPhone'}
        >
          <div
            className="w-full max-w-sm rounded-2xl border p-5 space-y-4 shadow-2xl"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--brand-gold)', color: 'var(--text-primary)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black">{isAr ? 'تثبيت من Safari' : 'Install from Safari'}</h3>
              <button
                type="button"
                onClick={() => setShowIosGuide(false)}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="p-1 cursor-pointer"
                style={{ color: 'var(--text-secondary)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ol className="space-y-2.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>1. </strong>
                {isAr ? 'اضغط ' : 'Tap '}
                <Share className="w-4 h-4 inline-block align-text-bottom mx-0.5" style={{ color: 'var(--amber-text)' }} />
                {isAr ? ' تحت في Safari.' : ' at the bottom of Safari.'}
              </li>
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>2. </strong>
                {isAr ? 'اختار «إضافة إلى الشاشة الرئيسية» ← Add.' : 'Tap "Add to Home Screen" → Add.'}
              </li>
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>3. </strong>
                {isAr ? 'افتح التطبيق ودوس «تفعيل» للإشعارات.' : 'Open the app and tap "Enable".'}
              </li>
            </ol>
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleCopySiteUrl}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold border cursor-pointer"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
              >
                {copiedUrl ? <Check className="w-3.5 h-3.5" style={{ color: 'var(--amber-text)' }} /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedUrl ? (isAr ? 'تم النسخ' : 'Copied') : (isAr ? 'نسخ الرابط' : 'Copy link')}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowIosGuide(false)}
                className="px-5 py-2 rounded-lg text-xs font-black cursor-pointer"
                style={{ backgroundColor: 'var(--brand-fill)', color: '#0b0e14' }}
              >
                {isAr ? 'فهمت' : 'Got it'}
              </button>
            </div>
            <div className="flex justify-center sm:hidden" style={{ color: 'var(--amber-text)' }}>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DownloadView;
