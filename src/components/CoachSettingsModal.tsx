import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  ExternalLink,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  X,
} from 'lucide-react';
import type { Lang } from '../types';
import { normalizeUserApiKey, saveUserGeminiKey, testUserGeminiKey } from '../utils/directAiClient';
import { syncUserGeminiKey } from '../utils/authClient';

interface CoachSettingsModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  accountId?: string | null;
  userGeminiKey: string;
  onUserGeminiKeyChange: (nextKey: string) => void;
  initialNotice?: string | null;
  threadsCount: number;
  memoryCleared: boolean;
  onClearMemory: () => void;
  onClearAllThreads: () => void;
}

function getLocalCacheCount(): number {
  try {
    const raw = localStorage.getItem('sobek_coach_qcache_v1');
    if (!raw) return 0;
    const obj = JSON.parse(raw) as Record<string, unknown>;
    return obj && typeof obj === 'object' ? Object.keys(obj).length : 0;
  } catch {
    return 0;
  }
}

export const CoachSettingsModal: React.FC<CoachSettingsModalProps> = ({
  open,
  onClose,
  lang,
  accountId = null,
  userGeminiKey,
  onUserGeminiKeyChange,
  initialNotice = null,
  threadsCount,
  memoryCleared,
  onClearMemory,
  onClearAllThreads,
}) => {
  const isAr = lang !== 'en';
  const [keyDraft, setKeyDraft] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [notice, setNotice] = useState<{ type: 'ok' | 'warn' | 'err'; text: string } | null>(
    initialNotice ? { type: 'warn', text: initialNotice } : null
  );
  const [testing, setTesting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [cacheCount, setCacheCount] = useState<number>(() => getLocalCacheCount());
  const [cacheCleared, setCacheCleared] = useState(false);
  const [confirmDeleteAll, setConfirmDeleteAll] = useState(false);

  useEffect(() => {
    if (open) {
      setCacheCount(getLocalCacheCount());
      setCacheCleared(false);
      setConfirmDeleteAll(false);
      if (initialNotice) {
        setNotice({ type: 'warn', text: initialNotice });
      } else if (userGeminiKey) {
        setNotice({
          type: 'ok',
          text: accountId
            ? isAr
              ? 'مفتاحك محفوظ في حسابك (مشفّر) ✅ — يعمل تلقائيًا على أي جهاز تسجّل الدخول منه.'
              : 'Your key is encrypted & saved to your account ✅ — active automatically on every device you sign into.'
            : isAr
            ? 'مفتاحك محفوظ في متصفحك فقط ✅ — سجّل الدخول لحفظه في حسابك ومزامنته بين أجهزتك.'
            : 'Your key is saved in this browser only ✅ — sign in to save it to your account across devices.',
        });
      } else {
        setNotice(null);
      }
    }
  }, [open, initialNotice, userGeminiKey, isAr]);

  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onEsc, true);
    return () => window.removeEventListener('keydown', onEsc, true);
  }, [open, onClose]);

  if (!open) return null;

  const persistKey = async (raw: string, extraOkSuffix?: string): Promise<boolean> => {
    const clean = normalizeUserApiKey(raw);
    if (!clean) {
      if (userGeminiKey) {
        setNotice({
          type: 'ok',
          text: accountId
            ? isAr
              ? 'مفتاحك محفوظ بالفعل في حسابك ✅ — إذا أردت استبداله الصق مفتاحًا جديدًا.'
              : 'Your key is already saved to your account ✅ — paste a new one to replace it.'
            : isAr
            ? 'مفتاحك محفوظ بالفعل في متصفحك ✅ — إذا أردت استبداله الصق مفتاحًا جديدًا.'
            : 'Your key is already saved in this browser ✅ — paste a new one to replace it.',
        });
        return true;
      }
      setNotice({
        type: 'warn',
        text: isAr ? 'الصق مفتاح Gemini الأول قبل ما تضغط حفظ.' : 'Please paste a Gemini API key first.',
      });
      return false;
    }
    setSaving(true);
    try {
      const savedLocal = saveUserGeminiKey(clean, accountId);
      onUserGeminiKeyChange(clean);
      let cloudOk = false;
      if (accountId) {
        const cloudRes = await syncUserGeminiKey(clean);
        cloudOk = Boolean(cloudRes.ok);
        if (!cloudOk) {
          setKeyDraft('');
          setNotice({
            type: 'warn',
            text: isAr
              ? 'حُفظ في متصفحك ✅ لكن تعذّر حفظه في حسابك حاليًا — حاول الضغط على حفظ مجددًا بعد قليل.'
              : 'Saved in this browser ✅ but cloud sync failed — try clicking Save again shortly.',
          });
          return true;
        }
      }
      setKeyDraft('');
      if (extraOkSuffix) {
        setNotice({ type: 'ok', text: extraOkSuffix });
        return true;
      }
      if (accountId && cloudOk) {
        setNotice({
          type: 'ok',
          text: isAr
            ? 'تم الحفظ في حسابك (مشفّر) ومتصفحك ✅ — هيشتغل تلقائي على أي جهاز تسجل دخول عليه (0 طلبات Cloudflare).'
            : 'Encrypted & saved to your account and browser ✅ — works automatically on every device you sign into (0 CF requests).',
        });
        return true;
      }
      if (!savedLocal) {
        setNotice({
          type: 'warn',
          text: isAr
            ? 'المتصفح يمنع الحفظ المحلي — يعمل المفتاح لهذه الجلسة فقط (أو سجّل الدخول لحفظه في حسابك).'
            : 'Browser blocked localStorage — key is active for this session only (sign in to save to your account).',
        });
        return true;
      }
      setNotice({
        type: 'ok',
        text: isAr
          ? 'تم الحفظ في متصفحك ✅ — سجّل الدخول بحسابك إذا أردت حفظه تلقائيًا على جميع أجهزتك.'
          : 'Saved in this browser ✅ — sign in to sync it automatically across all your devices.',
      });
      return true;
    } finally {
      setSaving(false);
    }
  };

  const handleSaveKey = () => {
    void persistKey(keyDraft);
  };

  const handleTestKey = async () => {
    const draftClean = normalizeUserApiKey(keyDraft);
    const candidate = draftClean || normalizeUserApiKey(userGeminiKey);
    if (!candidate) {
      setNotice({
        type: 'warn',
        text: isAr ? 'أضف مفتاحًا أو الصقه في الحقل أولًا لاختباره.' : 'Add or paste a key first to test it.',
      });
      return;
    }
    setTesting(true);
    setNotice(null);
    try {
      const res = await testUserGeminiKey(candidate, 'auto', isAr ? 'ar' : 'en');
      if (res.ok && draftClean) {
        await persistKey(
          draftClean,
          accountId
            ? isAr
              ? `${res.message} — وتم حفظه مشفّراً في حسابك تلقائياً!`
              : `${res.message} — and encrypted & saved to your account automatically!`
            : isAr
            ? `${res.message} — وتم حفظه تلقائياً في متصفحك!`
            : `${res.message} — and saved automatically in this browser!`
        );
        return;
      }
      setNotice({ type: res.ok ? 'ok' : 'err', text: res.message });
    } finally {
      setTesting(false);
    }
  };

  const handleRemoveKey = () => {
    saveUserGeminiKey('', accountId);
    onUserGeminiKeyChange('');
    setKeyDraft('');
    if (accountId) {
      void syncUserGeminiKey('').then((res) => {
        setNotice({
          type: 'warn',
          text: res.ok
            ? isAr
              ? 'اتمسح مفتاحك من حسابك ومتصفحك — الشات رجع لحصة سوبك اليومية.'
              : 'Key removed from your account & browser — chat is back on Sobek’s daily quota.'
            : isAr
            ? 'اتمسح من متصفحك، لكن تعذر حذفه من الحساب حالياً — جرب تاني.'
            : 'Removed locally, but failed to remove from account — please try again.',
        });
      });
      return;
    }
    setNotice({
      type: 'warn',
      text: isAr ? 'اتمسح مفتاحك من المتصفح — الشات رجع لحصة سوبك اليومية.' : 'Key removed — chat is back on Sobek’s daily quota.',
    });
  };

  const handleClearCache = () => {
    try {
      localStorage.removeItem('sobek_coach_qcache_v1');
    } catch {
      // ignore
    }
    setCacheCount(0);
    setCacheCleared(true);
  };

  const pillClass =
    'px-2.5 py-1.5 rounded-[var(--r-md)] text-[11px] font-bold border cursor-pointer transition-colors whitespace-nowrap';

  const mutedPillStyle: React.CSSProperties = {
    backgroundColor: 'var(--bg-muted)',
    borderColor: 'var(--border-subtle)',
    color: 'var(--text-secondary)',
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-5"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.72)' }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isAr ? 'إعدادات سوبك AI' : 'Sobek AI Settings'}
        className="w-full max-w-xl max-h-[88vh] flex flex-col rounded-[var(--r-lg)] border overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-base)',
          borderColor: 'var(--border-strong)',
          color: 'var(--text-primary)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-4 sm:px-5 py-3.5 border-b flex items-center justify-between gap-3 shrink-0"
          style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <SlidersHorizontal className="w-4 h-4 shrink-0" style={{ color: 'var(--amber-text)' }} />
            <div className="min-w-0">
              <div
                className="text-sm font-black truncate"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
              >
                {isAr ? 'إعدادات سوبك AI' : 'Sobek AI Settings'}
              </div>
              <div className="text-[11px] flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: userGeminiKey ? 'var(--green-text)' : 'var(--amber-text)' }}
                />
                <span className="truncate">
                  {userGeminiKey
                    ? isAr
                      ? 'متصل بمفتاحك المجاني (0 طلبات Cloudflare)'
                      : 'Using your free Google key (0 CF requests)'
                    : isAr
                    ? 'حصة سوبك اليومية (15 سؤال + 3 صور)'
                    : 'Sobek daily quota (15 questions + 3 images)'}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق الإعدادات' : 'Close settings'}
            className="w-8 h-8 rounded-[var(--r-md)] border flex items-center justify-center cursor-pointer shrink-0 transition-colors"
            style={{
              backgroundColor: 'var(--bg-muted)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5">
          {/* 1. API Key */}
          <section
            className="rounded-[var(--r-lg)] border p-4 space-y-3"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                className="flex items-center gap-2 text-xs font-extrabold"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
              >
                <KeyRound className="w-4 h-4" style={{ color: 'var(--amber-text)' }} />
                <span>{isAr ? 'مفتاح Gemini المجاني الخاص بيك' : 'Your Free Gemini API Key'}</span>
              </div>
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[var(--r-sm)] text-[10px] font-bold border"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-muted)',
                  color: 'var(--text-secondary)',
                }}
              >
                <ShieldCheck className="w-3 h-3" style={{ color: 'var(--green-text)' }} />
                <span>
                  {accountId
                    ? isAr
                      ? 'محفوظ في حسابك (مشفّر)'
                      : 'Encrypted in your account'
                    : isAr
                    ? 'للضيف في متصفحك فقط'
                    : 'Guest locally'}
                </span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
              <div
                className="rounded-[var(--r-md)] p-2.5 border"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-muted)' }}
              >
                <div className="font-bold" style={{ color: 'var(--text-primary)' }}>
                  {isAr ? '1. افتح Google AI Studio' : '1. Open AI Studio'}
                </div>
                <a
                  href="https://aistudio.google.com/apikey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 font-bold underline"
                  style={{ color: 'var(--amber-text)' }}
                >
                  <span>aistudio.google.com</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div
                className="rounded-[var(--r-md)] p-2.5 border"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-muted)' }}
              >
                <div className="font-bold" style={{ color: 'var(--text-primary)' }}>
                  {isAr ? '2. اعمل مفتاح منفصل' : '2. Create a key'}
                </div>
                <div className="mt-0.5">{isAr ? 'Create API key بدون Billing.' : 'Create API key (no Billing).'}</div>
              </div>
              <div
                className="rounded-[var(--r-md)] p-2.5 border"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-muted)' }}
              >
                <div className="font-bold" style={{ color: 'var(--text-primary)' }}>
                  {isAr ? '3. الصقه واختبره' : '3. Paste & test'}
                </div>
                <div className="mt-0.5">
                  {accountId
                    ? isAr
                      ? 'مشفّر في حسابك ومتزامن بين أجهزتك.'
                      : 'Encrypted & synced across your devices.'
                    : isAr
                    ? 'سجّل دخول لمزامنته بين أجهزتك.'
                    : 'Sign in to sync across your devices.'}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[190px]" dir="ltr">
                <input
                  type={showKey ? 'text' : 'password'}
                  dir="ltr"
                  value={keyDraft}
                  onChange={(e) => setKeyDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSaveKey();
                    }
                  }}
                  placeholder={
                    userGeminiKey
                      ? isAr
                        ? '•••••••• (محفوظ — الصق للتبديل)'
                        : '•••••••• (saved — paste to replace)'
                      : 'AIza...'
                  }
                  className="w-full pl-3 pr-9 py-2 rounded-[var(--r-md)] border text-xs outline-none"
                  style={{
                    backgroundColor: 'var(--bg-base)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-data)',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowKey((v) => !v)}
                  aria-label={showKey ? 'Hide key' : 'Show key'}
                  className="absolute inset-y-0 right-2 flex items-center cursor-pointer opacity-70 hover:opacity-100"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {showKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
              <button
                type="button"
                onClick={handleSaveKey}
                disabled={saving}
                className="px-3.5 py-2 rounded-[var(--r-md)] text-xs font-black cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-50"
                style={{ backgroundColor: 'var(--brand-fill)', color: 'var(--on-brand)' }}
              >
                {saving && <Loader2 className="w-3 h-3 animate-spin" />}
                <span>{isAr ? 'حفظ' : 'Save'}</span>
              </button>
              <button
                type="button"
                onClick={() => void handleTestKey()}
                disabled={testing}
                className="px-3 py-2 rounded-[var(--r-md)] text-xs font-bold border cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-50"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                {testing && <Loader2 className="w-3 h-3 animate-spin" />}
                <span>{isAr ? 'اختبار' : 'Test'}</span>
              </button>
              {userGeminiKey && (
                <button
                  type="button"
                  onClick={handleRemoveKey}
                  className="px-3 py-2 rounded-[var(--r-md)] text-xs font-bold border cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-muted)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--red-text)',
                  }}
                >
                  {isAr ? 'حذف' : 'Remove'}
                </button>
              )}
            </div>

            {notice && (
              <div
                className="px-3 py-2 rounded-[var(--r-md)] text-[11px] font-semibold border"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  borderColor: 'var(--border-subtle)',
                  color:
                    notice.type === 'ok'
                      ? 'var(--green-text)'
                      : notice.type === 'err'
                      ? 'var(--red-text)'
                      : 'var(--amber-text)',
                }}
              >
                {notice.text}
              </div>
            )}
          </section>

          {/* 2. Quotas + Cache */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <section
              className="rounded-[var(--r-lg)] border p-4 space-y-2.5"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <div
                className="flex items-center gap-1.5 text-xs font-extrabold"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
              >
                <CheckCircle2 className="w-3.5 h-3.5" style={{ color: 'var(--amber-text)' }} />
                <span>{isAr ? 'الحدود اليومية على الموقع' : 'Daily Site Quota'}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div
                  className="rounded-[var(--r-md)] p-2.5 text-center border"
                  style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-muted)' }}
                >
                  <div className="text-lg font-black tabular-nums" style={{ color: 'var(--amber-text)' }}>
                    15
                  </div>
                  <div className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>
                    {isAr ? 'سؤال / يوم' : 'Questions / day'}
                  </div>
                </div>
                <div
                  className="rounded-[var(--r-md)] p-2.5 text-center border"
                  style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-muted)' }}
                >
                  <div className="text-lg font-black tabular-nums" style={{ color: 'var(--amber-text)' }}>
                    3
                  </div>
                  <div className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>
                    {isAr ? 'صور / يوم' : 'Images / day'}
                  </div>
                </div>
              </div>
            </section>

            <section
              className="rounded-[var(--r-lg)] border p-4 space-y-2.5"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <div
                className="flex items-center gap-1.5 text-xs font-extrabold"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
              >
                <Database className="w-3.5 h-3.5" style={{ color: 'var(--amber-text)' }} />
                <span>{isAr ? 'الكاش والبيانات' : 'Cache & Data'}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={handleClearCache}
                  className={pillClass}
                  style={mutedPillStyle}
                >
                  {cacheCleared
                    ? isAr
                      ? 'اتمسح الكاش ✓'
                      : 'Cleared ✓'
                    : isAr
                    ? `مسح الكاش (${cacheCount})`
                    : `Clear cache (${cacheCount})`}
                </button>
                <button
                  type="button"
                  onClick={onClearMemory}
                  className={pillClass}
                  style={mutedPillStyle}
                >
                  {memoryCleared
                    ? isAr
                      ? 'اتمسحت الذاكرة ✓'
                      : 'Cleared ✓'
                    : isAr
                    ? 'مسح الذاكرة'
                    : 'Clear memory'}
                </button>
                {threadsCount > 0 && !confirmDeleteAll && (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteAll(true)}
                    className={`${pillClass} inline-flex items-center gap-1`}
                    style={{
                      backgroundColor: 'var(--bg-muted)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--red-text)',
                    }}
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>{isAr ? `حذف المحادثات (${threadsCount})` : `Delete chats (${threadsCount})`}</span>
                  </button>
                )}
                {confirmDeleteAll && (
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        onClearAllThreads();
                        setConfirmDeleteAll(false);
                      }}
                      className={pillClass}
                      style={{
                        backgroundColor: 'var(--live)',
                        borderColor: 'var(--live)',
                        color: 'var(--on-live)',
                      }}
                    >
                      {isAr ? 'تأكيد' : 'Confirm'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteAll(false)}
                      className={pillClass}
                      style={mutedPillStyle}
                    >
                      {isAr ? 'إلغاء' : 'Cancel'}
                    </button>
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
