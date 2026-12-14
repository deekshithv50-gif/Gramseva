import React, { useState } from 'react';
import {
  X,
  User,
  ShieldCheck,
  Mail,
  Phone,
  Copy,
  Check,
  LogOut,
  Calendar,
  MapPin,
  Clock,
  KeyRound,
  Lock,
} from 'lucide-react';
import { UserSession, GramPanchayatInfo } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserSession | null;
  panchayat: GramPanchayatInfo;
  onLogout: () => void;
  onOpenAuth: () => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  user,
  panchayat,
  onLogout,
  onOpenAuth,
}) => {
  const { t, isKannada } = useLanguage();
  const [copiedId, setCopiedId] = useState(false);

  if (!isOpen || !user) return null;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Header Ribbon */}
        <div className="bg-gradient-to-r from-emerald-800 to-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/10 border-2 border-emerald-400/40 flex items-center justify-center text-lg font-bold text-white shadow-inner">
              {user.authProvider === 'google' ? (
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
              ) : user.role === 'official_pdo' ? (
                <ShieldCheck className="w-6 h-6 text-amber-300" />
              ) : (
                <User className="w-6 h-6 text-emerald-300" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-base font-bold text-white font-kannada">
                  {user.displayName || user.userId}
                </h3>
                <span className="text-[10px] bg-emerald-500/30 text-emerald-200 border border-emerald-400/40 px-1.5 py-0.2 rounded font-bold">
                  {user.authProvider === 'google'
                    ? 'Google Verified'
                    : user.role === 'official_pdo'
                    ? 'PDO Officer'
                    : 'Citizen'}
                </span>
              </div>
              <p className="text-xs text-emerald-200/90 font-mono">
                {t('ಲಾಗಿನ್ ಐಡಿ & ಖಾತೆ ವಿವರಗಳು', 'Active Login ID & Account Details')}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4 text-xs">
          {/* Prominent Login ID Box */}
          <div className="p-3.5 bg-emerald-50 border-2 border-emerald-300/80 rounded-xl flex items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block font-kannada">
                {t('ನಿಮ್ಮ ಅಧಿಕೃತ ಲಾಗಿನ್ ಐಡಿ (Login ID)', 'Your Registered Login ID')}
              </span>
              <span className="font-mono text-sm sm:text-base font-black text-emerald-950 block mt-0.5 select-all">
                {user.userId}
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(user.userId)}
              className="inline-flex items-center gap-1 px-3 py-1.5 bg-white hover:bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-lg font-bold text-xs shadow-2xs transition cursor-pointer"
              title={t('ಐಡಿ ನಕಲಿಸಿ', 'Copy Login ID')}
            >
              {copiedId ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedId ? t('ನಕಲಿಸಲಾಗಿದೆ', 'Copied') : t('ನಕಲಿಸಿ', 'Copy')}</span>
            </button>
          </div>

          {/* Account Details Table */}
          <div className="border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden bg-slate-50/50">
            {/* Full Name */}
            <div className="p-2.5 flex items-center justify-between">
              <span className="text-slate-500 font-medium flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span>{t('ಪೂರ್ಣ ಹೆಸರು', 'Full Name')}</span>
              </span>
              <span className="font-bold text-slate-900">{user.displayName || user.userId}</span>
            </div>

            {/* Email Address */}
            {user.email && (
              <div className="p-2.5 flex items-center justify-between">
                <span className="text-slate-500 font-medium flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>{t('ಇಮೇಲ್ ವಿಳಾಸ', 'Email Address')}</span>
                </span>
                <span className="font-mono font-semibold text-slate-900 text-[11px]">{user.email}</span>
              </div>
            )}

            {/* Mobile Number */}
            <div className="p-2.5 flex items-center justify-between">
              <span className="text-slate-500 font-medium flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>{t('ನೋಂದಾಯಿತ ಮೊಬೈಲ್', 'Mobile Number')}</span>
              </span>
              <span className="font-mono font-bold text-slate-900">
                +91 {user.phoneNumber}
              </span>
            </div>

            {/* Role / Access Level */}
            <div className="p-2.5 flex items-center justify-between">
              <span className="text-slate-500 font-medium flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                <span>{t('ಬಳಕೆದಾರರ ಪಾತ್ರ', 'Role / Access')}</span>
              </span>
              <span className="font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full text-[10px]">
                {user.role === 'official_pdo'
                  ? t('ಗ್ರಾಮ ಪಂಚಾಯತಿ ಪಿ.ಡಿ.ಒ ಅಧಿಕಾರಿ', 'Gram Panchayat Development Officer')
                  : t('ದೃಢೀಕೃತ ನಾಗರಿಕ (Citizen)', 'Verified Citizen')}
              </span>
            </div>

            {/* Active Panchayat Jurisdiction */}
            <div className="p-2.5 flex items-center justify-between">
              <span className="text-slate-500 font-medium flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{t('ಪಂಚಾಯತಿ ವ್ಯಾಪ್ತಿ', 'GP Jurisdiction')}</span>
              </span>
              <span className="font-bold text-slate-800 text-right">
                {isKannada ? panchayat.nameKn : panchayat.nameEn} ({panchayat.talukEn})
              </span>
            </div>

            {/* Session Time */}
            {user.verifiedAt && (
              <div className="p-2.5 flex items-center justify-between">
                <span className="text-slate-500 font-medium flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>{t('ಲಾಗಿನ್ ಸಮಯ', 'Verified Since')}</span>
                </span>
                <span className="font-mono text-slate-600 text-[11px]">
                  {new Date(user.verifiedAt).toLocaleTimeString('en-IN', {
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: true,
                  })}
                </span>
              </div>
            )}
          </div>

          {/* Anonymous Whistleblower Assurance Box */}
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-900 flex items-start gap-2">
            <Lock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block font-kannada">
                {t('ಅನಾಮಧೇಯತೆ ಸಂರಕ್ಷಣೆ (Whistleblower Protection):', '100% Privacy Guarantee:')}
              </span>
              <p className="text-[10px] text-amber-800 mt-0.5 leading-relaxed">
                {t(
                  'ನೀವು ದೂರು ದಾಖಲಿಸಿದಾಗ, ಸಾರ್ವಜನಿಕರಿಗೆ ನಿಮ್ಮ ಹೆಸರು ಅಥವಾ ಮೊಬೈಲ್ ಬದಲಿಗೆ ಅನಾಮಧೇಯ "CIT-KA-***" ಐಡಿ ಮಾತ್ರ ಗೋಚರಿಸುತ್ತದೆ.',
                  'When you file grievances, public feeds display an anonymous "CIT-KA-***" code instead of your real name or mobile number.'
                )}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAuth();
              }}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold transition cursor-pointer text-xs"
            >
              {t('ಖಾತೆ ಬದಲಿಸಿ / Switch', 'Switch Account')}
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onLogout();
              }}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold transition cursor-pointer text-xs flex items-center gap-1.5 shadow-xs"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t('ನಿರ್ಗಮಿಸಿ (Logout)', 'Logout')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
