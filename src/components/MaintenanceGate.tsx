import React from 'react';
import { Lock, LogOut, Wrench } from 'lucide-react';
import type { AuthUser } from '../utils/authClient';
import type { Lang } from '../types';

interface MaintenanceGateProps {
  lang: Lang;
  checking: boolean;
  authUser: AuthUser | null;
  onOpenAuth: () => void;
  onLogout: () => void | Promise<void>;
}

export const MaintenanceGate: React.FC<MaintenanceGateProps> = ({
  lang,
  checking,
  authUser,
  onOpenAuth,
  onLogout,
}) => {
  const isAr = lang !== 'en';
  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 overflow-y-auto"
      style={{
        background:
          'radial-gradient(circle at 50% 25%, rgba(205, 174, 110, 0.12), transparent 55%), #090d16',
        color: '#f5f2ea',
      }}
    >
      <div className="w-full max-w-md text-center space-y-6">
        <div className="flex flex-col items-center gap-3">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center border"
            style={{
              backgroundColor: 'rgba(205, 174, 110, 0.1)',
              borderColor: 'rgba(205, 174, 110, 0.35)',
              color: '#cdae6e',
            }}
          >
            <Wrench className="w-7 h-7" />
          </div>
          <div
            className="text-xs font-black tracking-[0.22em] uppercase"
            style={{ color: '#cdae6e' }}
            dir="ltr"
          >
            SOBEK GG
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-black leading-snug">
            {isAr ? 'الموقع مغلق للصيانة مؤقتًا' : 'Site Temporarily Closed for Maintenance'}
          </h1>
          <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: '#a8b0be' }}>
            {isAr
              ? 'نجري حاليًا تحديثات ومراجعات شاملة لتحسين المحتوى والدقة. سنعود للعمل قريبًا.'
              : 'We are currently performing updates and reviews to improve content quality and accuracy. We will be back soon.'}
          </p>
        </div>

        {checking ? (
          <div className="text-xs font-semibold" style={{ color: '#a8b0be' }}>
            {isAr ? 'جارٍ التحقق من الصلاحيات...' : 'Checking access...'}
          </div>
        ) : authUser ? (
          <div className="space-y-3 pt-2">
            <div
              className="rounded-xl border px-4 py-3 text-xs leading-relaxed"
              style={{
                backgroundColor: 'rgba(239, 68, 68, 0.08)',
                borderColor: 'rgba(239, 68, 68, 0.3)',
                color: '#fca5a5',
              }}
            >
              {isAr
                ? `الحساب الحالي (${authUser.email}) لا يملك صلاحية الدخول أثناء فترة الصيانة. الدخول متاح لحساب المشرف فقط.`
                : `The signed-in account (${authUser.email}) does not have access during maintenance. Admin access only.`}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={onOpenAuth}
                className="px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#cdae6e', color: '#090d16' }}
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{isAr ? 'تبديل إلى حساب المشرف' : 'Switch to Admin Account'}</span>
              </button>
              <button
                type="button"
                onClick={() => void onLogout()}
                className="px-4 py-2.5 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 cursor-pointer hover:bg-white/5"
                style={{ borderColor: 'rgba(255,255,255,0.14)', color: '#e5e7eb' }}
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{isAr ? 'تسجيل الخروج' : 'Sign Out'}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="pt-2">
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 border cursor-pointer transition-colors hover:bg-white/5"
              style={{
                borderColor: 'rgba(205, 174, 110, 0.4)',
                color: '#e5d4a8',
              }}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{isAr ? 'دخول المشرف' : 'Admin Sign In'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
