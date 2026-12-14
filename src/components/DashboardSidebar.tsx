import React from 'react';
import {
  SearchCheck,
  Calendar,
  FilePlus2,
  BarChart3,
  ShieldCheck,
  Lock,
  PanelLeft,
  PanelTop,
  PanelRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  UserCheck,
  LogIn,
  Move,
} from 'lucide-react';
import { Complaint, GramPanchayatInfo, UserSession } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export type DashboardPosition = 'left' | 'top' | 'right';
export type PortalTab = 'lodge' | 'track' | 'admin' | 'council' | 'reports';

interface DashboardSidebarProps {
  position: DashboardPosition;
  onChangePosition: (pos: DashboardPosition) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  activeTab: PortalTab;
  onSelectTab: (tab: PortalTab) => void;
  complaints: Complaint[];
  unreadAlertsCount: number;
  panchayat: GramPanchayatInfo;
  user: UserSession | null;
  onOpenLocation: () => void;
  onOpenAuth: () => void;
}

export const DashboardSidebar: React.FC<DashboardSidebarProps> = ({
  position,
  onChangePosition,
  isCollapsed,
  onToggleCollapse,
  activeTab,
  onSelectTab,
  complaints,
  unreadAlertsCount,
  panchayat,
  user,
  onOpenLocation,
  onOpenAuth,
}) => {
  const { t, isKannada } = useLanguage();
  const { theme, isDark } = useTheme();

  const resolvedCount = complaints.filter((c) => c.status === 'resolved').length;
  const openCount = complaints.filter(
    (c) => c.status !== 'resolved' && c.status !== 'rejected'
  ).length;

  const navItems: {
    id: PortalTab;
    labelKn: string;
    labelEn: string;
    shortKn: string;
    shortEn: string;
    icon: React.ElementType;
    badge?: string | number;
    requiresAuthIcon?: boolean;
    alertCount?: number;
    isAdmin?: boolean;
  }[] = [
    {
      id: 'track',
      labelKn: 'ಸ್ಥಿತಿ ಪರಿಶೀಲನೆ',
      labelEn: 'Track Grievance',
      shortKn: 'ಸ್ಥಿತಿ ಪರಿಶೀಲನೆ',
      shortEn: 'Track',
      icon: SearchCheck,
      badge: complaints.length,
    },
    {
      id: 'council',
      labelKn: 'ಮಂಡಳಿ ಸದಸ್ಯರು',
      labelEn: 'Council Members',
      shortKn: 'ಮಂಡಳಿ',
      shortEn: 'Council',
      icon: Calendar,
    },
    {
      id: 'lodge',
      labelKn: 'ದೂರು ದಾಖಲಿಸಿ',
      labelEn: 'Lodge Complaint',
      shortKn: 'ದೂರು ದಾಖಲಿಸಿ',
      shortEn: 'Lodge',
      icon: FilePlus2,
      requiresAuthIcon: !user,
    },
    {
      id: 'reports',
      labelKn: 'ವರದಿಗಳು & ವಿಶ್ಲೇಷಣೆ',
      labelEn: 'Reports & Audit',
      shortKn: 'ವರದಿಗಳು',
      shortEn: 'Reports',
      icon: BarChart3,
    },
    {
      id: 'admin',
      labelKn: 'ಪಿ.ಡಿ.ಒ ಕಚೇರಿ ಡೆಸ್ಕ್',
      labelEn: 'PDO Officer Desk',
      shortKn: 'ಪಿ.ಡಿ.ಒ ಡೆಸ್ಕ್',
      shortEn: 'PDO Desk',
      icon: ShieldCheck,
      alertCount: unreadAlertsCount,
      isAdmin: true,
    },
  ];

  const surfaceClass = isDark
    ? 'bg-slate-900/95 border-slate-800 text-slate-100'
    : 'bg-white/95 border-slate-200/90 text-slate-900';

  const subtleDivider = isDark ? 'border-slate-800' : 'border-slate-200/80';

  const PositionSwitcher = ({ compact = false }: { compact?: boolean }) => (
    <div
      className={`inline-flex items-center gap-0.5 p-0.5 rounded-lg border ${
        isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'
      }`}
      role="group"
      aria-label={t('ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಸ್ಥಾನ ಬದಲಿಸಿ', 'Move Dashboard Position')}
    >
      <button
        type="button"
        onClick={() => onChangePosition('left')}
        className={`p-1.5 rounded-md text-xs font-semibold transition cursor-pointer inline-flex items-center gap-1 ${
          position === 'left'
            ? 'bg-emerald-700 text-white shadow-2xs'
            : isDark
            ? 'text-slate-300 hover:bg-slate-700'
            : 'text-slate-600 hover:bg-white'
        }`}
        title={t('ಎಡಭಾಗಕ್ಕೆ ಸರಿಸಿ (Left Sidebar)', 'Move Dashboard to Left Sidebar')}
        aria-pressed={position === 'left'}
      >
        <PanelLeft className="w-3.5 h-3.5" />
        {!compact && <span className="hidden xl:inline text-[11px]">{t('ಎಡ', 'Left')}</span>}
      </button>

      <button
        type="button"
        onClick={() => onChangePosition('top')}
        className={`p-1.5 rounded-md text-xs font-semibold transition cursor-pointer inline-flex items-center gap-1 ${
          position === 'top'
            ? 'bg-emerald-700 text-white shadow-2xs'
            : isDark
            ? 'text-slate-300 hover:bg-slate-700'
            : 'text-slate-600 hover:bg-white'
        }`}
        title={t('ಮೇಲ್ಭಾಗಕ್ಕೆ ಸರಿಸಿ (Top Bar)', 'Move Dashboard to Top Bar')}
        aria-pressed={position === 'top'}
      >
        <PanelTop className="w-3.5 h-3.5" />
        {!compact && <span className="hidden xl:inline text-[11px]">{t('ಮೇಲೆ', 'Top')}</span>}
      </button>

      <button
        type="button"
        onClick={() => onChangePosition('right')}
        className={`p-1.5 rounded-md text-xs font-semibold transition cursor-pointer inline-flex items-center gap-1 ${
          position === 'right'
            ? 'bg-emerald-700 text-white shadow-2xs'
            : isDark
            ? 'text-slate-300 hover:bg-slate-700'
            : 'text-slate-600 hover:bg-white'
        }`}
        title={t('ಬಲಭಾಗಕ್ಕೆ ಸರಿಸಿ (Right Sidebar)', 'Move Dashboard to Right Sidebar')}
        aria-pressed={position === 'right'}
      >
        <PanelRight className="w-3.5 h-3.5" />
        {!compact && <span className="hidden xl:inline text-[11px]">{t('ಬಲ', 'Right')}</span>}
      </button>
    </div>
  );

  // Horizontal Top Bar layout (also used on mobile/tablet below lg breakpoint)
  const renderHorizontalBar = (onlyMobile: boolean) => (
    <nav
      aria-label="Dashboard Navigation"
      className={`${onlyMobile ? 'lg:hidden' : 'block'} ${surfaceClass} backdrop-blur border rounded-2xl shadow-sm px-3 py-2.5`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        {/* Scrollable single-line nav buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                  isActive
                    ? item.isAdmin
                      ? 'bg-slate-900 text-white shadow-xs dark:bg-emerald-600 dark:text-slate-950'
                      : `${theme.buttonPrimary} shadow-xs`
                    : isDark
                    ? 'text-slate-200 hover:bg-slate-800'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 shrink-0 ${
                    item.isAdmin ? 'text-amber-400' : isActive ? 'text-white' : 'text-emerald-700 dark:text-emerald-400'
                  }`}
                />
                <span>{t(item.labelKn, item.labelEn)}</span>
                {item.requiresAuthIcon && (
                  <Lock className="w-3 h-3 text-amber-500 shrink-0" aria-hidden="true" />
                )}
                {typeof item.badge === 'number' && (
                  <span
                    className={`text-[10px] font-mono tabular-nums px-1.5 py-0.2 rounded ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : isDark
                        ? 'bg-slate-800 text-slate-300'
                        : 'bg-slate-200/80 text-slate-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
                {item.alertCount && item.alertCount > 0 ? (
                  <span className="bg-rose-600 text-white text-[10px] font-mono tabular-nums font-bold px-1.5 py-0.2 rounded-full">
                    {item.alertCount}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Move Dashboard Controls on Desktop Top Mode */}
        {!onlyMobile && (
          <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-200/70 dark:border-slate-800">
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 inline-flex items-center gap-1 whitespace-nowrap">
              <Move className="w-3 h-3" />
              <span>{t('ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಸ್ಥಾನ:', 'Move Dashboard:')}</span>
            </span>
            <PositionSwitcher />
          </div>
        )}
      </div>
    </nav>
  );

  if (position === 'top') {
    return renderHorizontalBar(false);
  }

  // Sidebar Layout (Left or Right on Desktop lg+, horizontal strip on <lg)
  return (
    <>
      {/* Responsive Mobile/Tablet Bar */}
      {renderHorizontalBar(true)}

      {/* Desktop Dockable Sidebar (Left or Right) */}
      <aside
        aria-label="Movable Portal Dashboard"
        className={`hidden lg:flex flex-col shrink-0 transition-all duration-200 ${
          isCollapsed ? 'w-[72px]' : 'w-[268px]'
        }`}
      >
        <div
          className={`sticky top-28 ${surfaceClass} backdrop-blur border rounded-2xl shadow-sm flex flex-col overflow-hidden`}
        >
          {/* Sidebar Top Header + Move Dashboard & Collapse Controls */}
          <div className={`p-3 border-b ${subtleDivider} flex items-center justify-between gap-2`}>
            {!isCollapsed && (
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-1 whitespace-nowrap">
                  <Move className="w-3 h-3 shrink-0" />
                  <span>{t('ಡ್ಯಾಶ್‌ಬೋರ್ಡ್', 'Dashboard')}</span>
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                  {t('ಎಡ / ಮೇಲೆ / ಬಲಕ್ಕೆ ಸರಿಸಿ', 'Move Left · Top · Right')}
                </div>
              </div>
            )}

            <div className={`flex items-center gap-1 ${isCollapsed ? 'mx-auto flex-col' : 'shrink-0'}`}>
              {!isCollapsed && <PositionSwitcher compact />}
              <button
                type="button"
                onClick={onToggleCollapse}
                className={`p-1.5 rounded-lg border transition cursor-pointer ${
                  isDark
                    ? 'border-slate-700 text-slate-300 hover:bg-slate-800'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
                title={
                  isCollapsed
                    ? t('ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ವಿಸ್ತರಿಸಿ', 'Expand Dashboard')
                    : t('ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಕುಗ್ಗಿಸಿ', 'Collapse Dashboard')
                }
                aria-label={isCollapsed ? 'Expand Dashboard' : 'Collapse Dashboard'}
              >
                {position === 'left' ? (
                  isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />
                ) : isCollapsed ? (
                  <ChevronLeft className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* If collapsed, show compact vertical Move buttons */}
          {isCollapsed && (
            <div className={`p-2 border-b ${subtleDivider} flex flex-col items-center gap-1`}>
              <button
                type="button"
                onClick={() => onChangePosition(position === 'left' ? 'right' : 'left')}
                className="w-full p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center cursor-pointer transition"
                title={t('ಎದುರು ಬದಿಗೆ ಸರಿಸಿ', 'Move Dashboard to Opposite Side')}
              >
                {position === 'left' ? <PanelRight className="w-4 h-4" /> : <PanelLeft className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => onChangePosition('top')}
                className="w-full p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center cursor-pointer transition"
                title={t('ಮೇಲ್ಭಾಗಕ್ಕೆ ಸರಿಸಿ', 'Move Dashboard to Top')}
              >
                <PanelTop className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Primary Navigation Links */}
          <nav aria-label="Dashboard Sections" className="p-2.5 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  title={t(item.labelKn, item.labelEn)}
                  className={`w-full px-3 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center ${
                    isCollapsed ? 'justify-center' : 'justify-between gap-2'
                  } ${
                    isActive
                      ? item.isAdmin
                        ? 'bg-slate-900 text-white shadow-xs dark:bg-emerald-600 dark:text-slate-950'
                        : `${theme.buttonPrimary} shadow-xs`
                      : isDark
                      ? 'text-slate-200 hover:bg-slate-800'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        item.isAdmin
                          ? 'text-amber-400'
                          : isActive
                          ? 'text-white dark:text-slate-950'
                          : 'text-emerald-700 dark:text-emerald-400'
                      }`}
                    />
                    {!isCollapsed && (
                      <span className="truncate whitespace-nowrap">
                        {t(item.labelKn, item.labelEn)}
                      </span>
                    )}
                  </div>

                  {!isCollapsed && (
                    <div className="flex items-center gap-1 shrink-0">
                      {item.requiresAuthIcon && (
                        <Lock className="w-3 h-3 text-amber-500" aria-hidden="true" />
                      )}
                      {typeof item.badge === 'number' && (
                        <span
                          className={`text-[11px] font-mono tabular-nums px-1.5 py-0.5 rounded ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : isDark
                              ? 'bg-slate-800 text-slate-300'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                      {item.alertCount && item.alertCount > 0 ? (
                        <span className="bg-rose-600 text-white text-[10px] font-mono tabular-nums font-bold px-1.5 py-0.5 rounded-full">
                          {item.alertCount}
                        </span>
                      ) : null}
                    </div>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Expanded Quick Governance Summary & Identity */}
          {!isCollapsed && (
            <div className={`p-3 border-t ${subtleDivider} space-y-3 text-xs`}>
              {/* Live Tabular Metrics */}
              <div className="grid grid-cols-3 gap-1.5 text-center">
                <div className={`p-2 rounded-xl border ${isDark ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200/80'}`}>
                  <div className="font-mono tabular-nums text-sm font-extrabold">{complaints.length}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                    {t('ಒಟ್ಟು', 'Total')}
                  </div>
                </div>
                <div className={`p-2 rounded-xl border ${isDark ? 'bg-slate-800/70 border-slate-700' : 'bg-amber-50/70 border-amber-200/80'}`}>
                  <div className="font-mono tabular-nums text-sm font-extrabold text-amber-700 dark:text-amber-400">
                    {openCount}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                    {t('ಬಾಕಿ', 'Open')}
                  </div>
                </div>
                <div className={`p-2 rounded-xl border ${isDark ? 'bg-slate-800/70 border-slate-700' : 'bg-emerald-50/70 border-emerald-200/80'}`}>
                  <div className="font-mono tabular-nums text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
                    {resolvedCount}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                    {t('ಪರಿಹಾರ', 'Done')}
                  </div>
                </div>
              </div>

              {/* Active Panchayat Summary */}
              <button
                type="button"
                onClick={onOpenLocation}
                className={`w-full text-left p-2.5 rounded-xl border transition cursor-pointer flex items-center justify-between gap-2 ${
                  isDark
                    ? 'bg-slate-800/60 border-slate-700 hover:bg-slate-800'
                    : 'bg-slate-50 border-slate-200 hover:bg-emerald-50/70 hover:border-emerald-300'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <MapPin className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                  <div className="min-w-0">
                    <div className="font-bold text-xs truncate">
                      {isKannada ? panchayat.nameKn : panchayat.nameEn}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                      {isKannada ? panchayat.talukKn : panchayat.talukEn} · {panchayat.villages.length} {t('ಗ್ರಾಮ', 'Villages')}
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 shrink-0">
                  {t('ಬದಲಿಸಿ', 'Edit')}
                </span>
              </button>

              {/* Logged-in Identity or Quick Sign-in */}
              {user ? (
                <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-emerald-950/50 border-emerald-800/60' : 'bg-emerald-50/80 border-emerald-200'}`}>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                    <UserCheck className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{user.displayName || user.userId}</span>
                  </div>
                  <div className="font-mono text-[10px] text-slate-600 dark:text-slate-300 truncate mt-0.5">
                    ID: {user.userId}
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 ${theme.buttonPrimary}`}
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>{t('ನಾಗರಿಕ / ಅಧಿಕಾರಿ ಲಾಗಿನ್', 'Sign In (Citizen / PDO)')}</span>
                </button>
              )}
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
