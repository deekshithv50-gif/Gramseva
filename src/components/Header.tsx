import React, { useState, useEffect } from 'react';
import {
  Phone,
  Clock,
  ShieldCheck,
  User,
  LogOut,
  Info,
  Share2,
  MapPin,
} from 'lucide-react';
import { KarnatakaEmblem } from '../utils/karnatakaEmblem';
import { GramPanchayatInfo, UserSession, OfficeStatusResult } from '../types';
import { getOfficeStatus } from '../utils/officeHours';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeSelector } from './ThemeSelector';
import { UserProfileModal } from './UserProfileModal';

interface HeaderProps {
  panchayat: GramPanchayatInfo;
  user: UserSession | null;
  onOpenAuth: () => void;
  onOpenLocation: () => void;
  onOpenSchedule: () => void;
  onOpenShare: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  panchayat,
  user,
  onOpenAuth,
  onOpenLocation,
  onOpenSchedule,
  onOpenShare,
  onLogout,
}) => {
  const { t, isKannada, isEnglish } = useLanguage();
  const { theme, isDark } = useTheme();
  const [officeStatus, setOfficeStatus] = useState<OfficeStatusResult>(getOfficeStatus());
  const [showProfileModal, setShowProfileModal] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setOfficeStatus(getOfficeStatus());
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 ${
        isDark ? 'bg-slate-900/95 text-slate-100' : 'bg-white/95 text-slate-900'
      } backdrop-blur border-b ${theme.borderClass} shadow-sm`}
    >
      {/* Top Karnataka Tricolor & Helpline Ribbon */}
      <div
        className={`bg-gradient-to-r ${theme.headerGradient} text-white text-xs px-3 py-1.5 sm:px-6 transition-all duration-300`}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Government Identity */}
          <div className="min-w-0 flex items-center gap-2">
            <span className="font-semibold tracking-wide font-kannada truncate">
              {t(
                'ಕರ್ನಾಟಕ ಸರ್ಕಾರ | RDPR ಇಲಾಖೆ',
                'Govt. of Karnataka | RDPR Dept.'
              )}
            </span>
          </div>

          {/* Panchayat Helpline & Office Hours Trigger */}
          <div className="flex flex-wrap items-center gap-2 ml-auto shrink-0">
            <a
              href={`tel:${panchayat.helplineNumber}`}
              className="inline-flex items-center gap-1.5 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-300/40 text-amber-100 px-2.5 py-0.5 rounded-full font-mono font-bold tracking-wider text-[11px] sm:text-xs transition whitespace-nowrap shrink-0"
              title={t('ಅಧಿಕೃತ ಪಂಚಾಯತ್ ಸಹಾಯವಾಣಿ', 'Official Panchayat Helpline')}
            >
              <Phone className="w-3 h-3 text-amber-300 shrink-0" />
              <span>
                {t('ಸಹಾಯವಾಣಿ', 'Helpline')}:{' '}
                <span className="text-white underline">{panchayat.helplineNumber}</span>
              </span>
            </a>

            <button
              type="button"
              onClick={onOpenSchedule}
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium transition cursor-pointer whitespace-nowrap shrink-0 ${
                officeStatus.isOpen
                  ? 'bg-emerald-500/30 text-emerald-100 border border-emerald-400/40 hover:bg-emerald-500/40'
                  : officeStatus.isLunchTime
                  ? 'bg-amber-500/30 text-amber-100 border border-amber-400/40 hover:bg-amber-500/40'
                  : 'bg-rose-500/30 text-rose-100 border border-rose-400/40 hover:bg-rose-500/40'
              }`}
            >
              <Clock className="w-3 h-3 shrink-0" />
              <span>
                {officeStatus.isOpen
                  ? t('ತೆರೆದಿದೆ', 'OPEN')
                  : officeStatus.isLunchTime
                  ? t('ಊಟದ ವಿರಾಮ', 'LUNCH')
                  : t('ಮುಕ್ತಾಯ', 'CLOSED')}
              </span>
              <Info className="w-2.5 h-2.5 opacity-80 shrink-0" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Official Header Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Left Zone: Karnataka Logo + Panchayat Name */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 basis-[260px]">
            <div className="bg-amber-50 p-1 rounded-xl border border-amber-200/80 shadow-xs shrink-0">
              <KarnatakaEmblem size={44} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1
                  className={`text-sm sm:text-lg font-extrabold tracking-tight leading-snug truncate ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {isKannada ? panchayat.nameKn : panchayat.nameEn}
                </h1>
                <button
                  type="button"
                  onClick={onOpenLocation}
                  className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border border-emerald-300 font-bold px-2 py-0.5 rounded-md transition cursor-pointer whitespace-nowrap shrink-0"
                  title={t(
                    'ಗ್ರಾಮ ಪಂಚಾಯತಿ ಬದಲಾಯಿಸಿ (ಜಿಲ್ಲೆ ಮತ್ತು ತಾಲೂಕು)',
                    'Change Gram Panchayat (District & Taluk)'
                  )}
                >
                  <MapPin className="w-3 h-3 text-emerald-700 shrink-0" />
                  <span>{t('ಬದಲಿಸಿ', 'Change GP')}</span>
                </button>
              </div>
              <div
                className={`flex flex-wrap items-center gap-x-2 text-[11px] sm:text-xs font-kannada truncate ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                <span className={`font-semibold ${isDark ? 'text-emerald-300' : 'text-emerald-900'}`}>
                  {isEnglish ? panchayat.nameEn : panchayat.nameKn}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">
                  {isKannada
                    ? `${panchayat.talukKn}, ${panchayat.districtKn}`
                    : `${panchayat.talukEn}, ${panchayat.districtEn}`}
                </span>
              </div>
            </div>
          </div>

          {/* Right Zone: Theme, Language, Share & User Controls (Wraps cleanly without overflow) */}
          <div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2 shrink-0 ml-auto">
            <ThemeSelector />

            <LanguageSwitcher variant="header" />

            {/* Public Share & Notice Board QR Trigger */}
            <button
              type="button"
              onClick={onOpenShare}
              className="inline-flex items-center gap-1.5 text-xs bg-amber-50 hover:bg-amber-100 text-amber-900 px-2.5 py-1.5 rounded-lg border border-amber-300 font-bold transition cursor-pointer shadow-2xs whitespace-nowrap shrink-0"
              title={t('ಸಾರ್ವಜನಿಕ ಲಿಂಕ್ ಮತ್ತು ನೋಟಿಸ್ ಬೋರ್ಡ್ ಕ್ಯೂಆರ್', 'Public Access URL & Notice Board QR Code')}
            >
              <Share2 className="w-3.5 h-3.5 text-amber-700 shrink-0" />
              <span className="hidden xl:inline">{t('ಹಂಚಿಕೊಳ್ಳಿ', 'Share')}</span>
            </button>

            {/* User Session Status & Prominent Login ID Display */}
            {user ? (
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowProfileModal(true)}
                  className="bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 hover:border-emerald-400 px-2.5 py-1 rounded-xl text-left transition cursor-pointer shadow-2xs group flex items-center gap-2 whitespace-nowrap shrink-0"
                  title={t('ಲಾಗಿನ್ ಐಡಿ ಮತ್ತು ವಿವರಗಳನ್ನು ವೀಕ್ಷಿಸಿ', 'View Login ID and Account Details')}
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-700 text-white flex items-center justify-center shrink-0 shadow-xs">
                    {user.authProvider === 'google' ? (
                      <span className="w-5 h-5 rounded-full bg-white border border-slate-200 flex items-center justify-center">
                        <svg className="w-3 h-3" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                        </svg>
                      </span>
                    ) : user.role === 'official_pdo' ? (
                      <ShieldCheck className="w-4 h-4 text-amber-300" />
                    ) : (
                      <User className="w-4 h-4 text-emerald-200" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="font-mono text-[10px] sm:text-xs font-black text-emerald-950 bg-emerald-200/70 px-1.5 rounded">
                        ID: {user.userId}
                      </span>
                    </div>
                    <div className="text-[10px] font-bold text-slate-700 truncate max-w-[110px]">
                      {user.displayName || user.userId}
                    </div>
                  </div>
                  <span className="hidden xl:inline-flex text-[10px] bg-white border border-emerald-300 text-emerald-800 font-bold px-1.5 py-0.5 rounded shadow-2xs group-hover:bg-emerald-600 group-hover:text-white transition">
                    {t('ವಿವರಗಳು ↗', 'Details ↗')}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onLogout}
                  className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl border text-xs font-medium inline-flex items-center gap-1 transition cursor-pointer whitespace-nowrap shrink-0 ${
                    isDark
                      ? 'border-slate-700 text-slate-200 hover:text-rose-400 hover:bg-slate-800'
                      : 'border-slate-300 text-slate-600 hover:text-rose-600 hover:bg-rose-50'
                  }`}
                  title={t('ನಿರ್ಗಮನ', 'Logout')}
                >
                  <LogOut className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden xl:inline">{t('ನಿರ್ಗಮಿಸಿ', 'Logout')}</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className={`inline-flex items-center gap-1.5 ${theme.buttonPrimary} text-xs font-semibold px-3 py-1.5 rounded-lg shadow-sm transition cursor-pointer whitespace-nowrap shrink-0`}
                title={t('ನಾಗರಿಕರ ಲಾಗಿನ್ (Google / Mobile)', 'Citizen Sign In with Google or Mobile OTP')}
              >
                <span className="w-3.5 h-3.5 rounded-full bg-white flex items-center justify-center shrink-0">
                  <svg className="w-2.5 h-2.5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                </span>
                <span>{t('ಪ್ರವೇಶ', 'Login')}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Full User Profile & Official Login ID Details Modal */}
      <UserProfileModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        user={user}
        panchayat={panchayat}
        onLogout={onLogout}
        onOpenAuth={onOpenAuth}
      />
    </header>
  );
};
