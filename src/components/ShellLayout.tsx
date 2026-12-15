import React, { useMemo, useState } from 'react';
import {
  Home,
  LayoutDashboard,
  ClipboardList,
  Sliders,
  BookOpen,
  CheckSquare,
  Percent,
  Database,
  ArrowLeftRight,
  Send,
  Layers,
  FlaskConical,
  Inbox,
  ShieldAlert,
  GitBranch,
  Users,
  BarChart3,
  KeyRound,
  Table2,
  Plug,
  Palette,
  Search,
  Menu,
  X,
  ChevronRight,
  UserCheck,
} from 'lucide-react';
import { REQUIRED_ADMIN_SCREENS, useQM } from '../context/QMContext';
import { ScreenId, SpaceId } from '../types/qm';
import { getPatternCss } from '../screens/AppearanceStudioScreen';

interface NavItemDef {
  screenId: ScreenId;
  code: string;
  label: string;
  icon: React.FC<{ className?: string; style?: React.CSSProperties }>;
}

interface SpaceGroupDef {
  spaceId: SpaceId;
  shortTitle: string;
  items: NavItemDef[];
}

export const SPACE_NAVIGATION: SpaceGroupDef[] = [
  {
    spaceId: 'space-0',
    shortTitle: '0. My Home & Role Overviews',
    items: [
      { screenId: 'shell-home', code: 'Shell-home', label: 'My Home', icon: Home },
      { screenId: 'f2360-tech-overview', code: 'F2360', label: 'Quality Technician Overview', icon: LayoutDashboard },
      { screenId: 'f2361-eng-overview', code: 'F2361', label: 'Quality Engineer Overview', icon: LayoutDashboard },
    ],
  },
  {
    spaceId: 'space-1',
    shortTitle: '1. QM Master Data & Planning',
    items: [
      { screenId: 'qp03-plans', code: 'QP03 / F3788', label: 'Inspection Plans', icon: ClipboardList },
      { screenId: 'qs23-mics', code: 'QS23 / F2654', label: 'Master Insp. Characteristics', icon: Sliders },
      { screenId: 'qs41-catalogs', code: 'QS41', label: 'Code Groups & Catalogs', icon: BookOpen },
      { screenId: 'qs51-selected-sets', code: 'QS51', label: 'Selected Sets', icon: CheckSquare },
      { screenId: 'qdv2-sampling', code: 'QDV2 / QDP1', label: 'Sampling & ISO 2859-1 AQL', icon: Percent },
      { screenId: 'mm02-masters', code: 'MM02 / OP4A', label: 'Material, Mold & Shift Master', icon: Database },
    ],
  },
  {
    spaceId: 'space-2',
    shortTitle: '2. Goods Movement & Lots',
    items: [
      { screenId: 'migo-goods-movement', code: 'MIGO', label: 'Goods Movement & Auto-Lot', icon: ArrowLeftRight },
      { screenId: 'f1077-outbox', code: 'F1077 / OWTR', label: 'Material Docs & Transfer Outbox', icon: Send },
    ],
  },
  {
    spaceId: 'space-3',
    shortTitle: '3. Tech — Inspection Execution',
    items: [
      { screenId: 'f2343-lots', code: 'F2343', label: 'Manage Inspection Lots', icon: Layers },
      { screenId: 'f1685-results', code: 'F1685 / QE51N', label: 'Record Inspection Results', icon: FlaskConical },
    ],
  },
  {
    spaceId: 'space-4',
    shortTitle: '4. Engineer — UD, Inbox & 8D',
    items: [
      { screenId: 'qa11-inbox', code: 'QA11 / F0862', label: 'Usage Decisions & My Inbox', icon: Inbox },
      { screenId: 'qm01-capa', code: 'QM01 / F4536', label: 'Notifications & 8D CAPA Hub', icon: ShieldAlert },
    ],
  },
  {
    spaceId: 'space-5',
    shortTitle: '5. Custom Z-RAP Extensions',
    items: [
      { screenId: 'zqc-gate-lot', code: 'ZQC_GATE_LOT', label: '4-Gate Traceability & Final AQL', icon: GitBranch },
      { screenId: 'zqc-eval-setup', code: 'ZQC_EVAL_SETUP', label: 'Workforce & Setup Suite', icon: Users },
      { screenId: 'zqc-perf-rpt', code: 'ZQC_PERF_RPT', label: 'Verify Rejects, Escape & 18-Col', icon: BarChart3 },
    ],
  },
  {
    spaceId: 'space-6',
    shortTitle: '6. System Admin & 62-Feature Map',
    items: [
      { screenId: 'f1492-admin', code: 'F1492 / SNRO', label: 'Roles, SNRO & SLG1 Audit Diff', icon: KeyRound },
      { screenId: 'fit-gap-62', code: 'FIT_GAP_62', label: '62-Feature S/4HANA Map', icon: Table2 },
      { screenId: 'sm59-erp-connections', code: 'SM59 / Z_BUDGET_API', label: 'ERP Connections', icon: Plug },
      { screenId: 'flp-appearance', code: 'FLP_THEME', label: 'Appearance Studio', icon: Palette },
    ],
  },
];

export const ShellLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { route, navigate, activeUser, setActiveUserById, users, inbox, outbox, toast, appearance } = useQM();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const pendingInboxCount = inbox.filter((i) => i.status === 'Pending').length;
  const failedOutboxCount = outbox.filter((o) => o.status === 'Failed').length;

  const isLightTheme =
    appearance.themeMode === 'light' ||
    (appearance.themeMode === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: light)').matches);

  const visibleNavigation = useMemo(() => {
    return SPACE_NAVIGATION.map((space) => ({
      ...space,
      items: space.items.filter(
        (item) =>
          REQUIRED_ADMIN_SCREENS.includes(item.screenId) ||
          !appearance.hiddenMenuScreens.includes(item.screenId)
      ),
    })).filter((space) => space.items.length > 0);
  }, [appearance.hiddenMenuScreens]);

  const activeMeta = useMemo(() => {
    for (const sp of SPACE_NAVIGATION) {
      const found = sp.items.find((i) => i.screenId === route.screenId);
      if (found) return { spaceTitle: sp.shortTitle, item: found };
    }
    return { spaceTitle: '0. My Home & Role Overviews', item: SPACE_NAVIGATION[0].items[0] };
  }, [route.screenId]);

  const searchResults = useMemo(() => {
    const q = quickQuery.trim().toLowerCase();
    if (!q) return [];
    const matches: { spaceTitle: string; item: NavItemDef }[] = [];
    for (const sp of visibleNavigation) {
      for (const item of sp.items) {
        if (
          item.label.toLowerCase().includes(q) ||
          item.code.toLowerCase().includes(q) ||
          sp.shortTitle.toLowerCase().includes(q)
        ) {
          matches.push({ spaceTitle: sp.shortTitle, item });
        }
      }
    }
    return matches.slice(0, 8);
  }, [quickQuery, visibleNavigation]);

  const renderLogoMark = () => {
    const code = (appearance.logoCode || 'PB').slice(0, 3).toUpperCase();
    if (appearance.logoBadgeStyle === 'outlined') {
      return (
        <div
          className="w-7 h-7 rounded-[6px] border-2 flex items-center justify-center font-bold text-xs shrink-0"
          style={{ borderColor: appearance.brandAccent, color: appearance.brandAccent }}
        >
          {code}
        </div>
      );
    }
    if (appearance.logoBadgeStyle === 'rounded') {
      return (
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0"
          style={{ backgroundColor: appearance.brandAccent }}
        >
          {code}
        </div>
      );
    }
    return (
      <div
        className="w-7 h-7 rounded-[6px] flex items-center justify-center text-white font-bold text-xs shrink-0"
        style={{ backgroundColor: appearance.brandAccent }}
      >
        {code}
      </div>
    );
  };

  const renderSidebarContent = () => (
    <div
      className="flex flex-col h-full"
      style={{
        backgroundColor: 'var(--fiori-rail)',
        color: 'var(--fiori-rail-text)',
      }}
    >
      <div
        className="px-4 py-4 border-b"
        style={{ borderColor: 'var(--fiori-rail-border)' }}
      >
        <button
          onClick={() => {
            navigate({ screenId: 'shell-home' });
            setMobileNavOpen(false);
          }}
          className="text-left w-full group cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            {renderLogoMark()}
            <div className="min-w-0">
              <div
                className="text-[13px] font-bold leading-tight truncate transition-colors"
                style={{ color: 'var(--fiori-rail-text)' }}
              >
                {appearance.companyName || 'Perfect Business'}
              </div>
              <div
                className="text-[11px] truncate"
                style={{ color: 'var(--fiori-rail-muted)' }}
              >
                {appearance.menuTitle || 'SAP S/4HANA QM Launchpad'}
              </div>
            </div>
          </div>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-4" aria-label="SAP S/4HANA QM Launchpad Spaces">
        {visibleNavigation.map((space) => (
          <div key={space.spaceId}>
            <div
              className="px-2.5 pb-1.5 text-[11px] font-semibold tracking-tight truncate"
              style={{ color: 'var(--fiori-rail-muted)' }}
            >
              {space.shortTitle}
            </div>
            <div className="space-y-0.5">
              {space.items.map((item) => {
                const Icon = item.icon;
                const isActive = route.screenId === item.screenId;
                const badgeCount =
                  item.screenId === 'qa11-inbox'
                    ? pendingInboxCount
                    : item.screenId === 'f1077-outbox'
                    ? failedOutboxCount
                    : 0;
                return (
                  <button
                    key={item.screenId}
                    onClick={() => {
                      navigate({ screenId: item.screenId });
                      setMobileNavOpen(false);
                    }}
                    style={
                      isActive
                        ? {
                            backgroundColor: `${appearance.brandAccent}24`,
                            borderColor: `${appearance.brandAccent}66`,
                            color: 'var(--fiori-rail-text)',
                          }
                        : {
                            color: 'var(--fiori-rail-text)',
                            borderColor: 'transparent',
                          }
                    }
                    className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-[6px] text-left transition-colors cursor-pointer border hover:bg-black/5 dark:hover:bg-white/5"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className="w-4 h-4 shrink-0"
                        style={{
                          color: isActive ? appearance.brandAccent : 'var(--fiori-rail-muted)',
                        }}
                      />
                      <div className="min-w-0">
                        <div className="text-[12.5px] font-medium leading-tight truncate">
                          {item.label}
                        </div>
                        <div
                          className="text-[10.5px] font-mono truncate"
                          style={{ color: 'var(--fiori-rail-muted)' }}
                        >
                          {item.code}
                        </div>
                      </div>
                    </div>
                    {badgeCount > 0 && (
                      <span
                        className={`font-mono text-[11px] font-semibold tabular-nums px-1.5 py-0.5 rounded-[4px] shrink-0 ${
                          item.screenId === 'f1077-outbox'
                            ? 'bg-[#ef4444]/15 text-[#f87171]'
                            : 'bg-[#0070F2]/20 text-[#4db1ff]'
                        }`}
                      >
                        {badgeCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </div>
  );

  return (
    <div
      className="fiori-shell min-h-screen flex relative"
      style={{
        backgroundColor: 'var(--fiori-canvas)',
        color: 'var(--fiori-text)',
      }}
    >
      {/* Live Background Pattern Overlay */}
      {appearance.bgPattern !== 'none' && (
        <div
          className="fixed inset-0 pointer-events-none z-0"
          style={{
            ...getPatternCss(appearance.bgPattern, appearance.brandAccent, isLightTheme),
            opacity: (appearance.bgOverlayOpacity || 0) / 100,
          }}
        />
      )}

      {/* Desktop Left Navigation Rail */}
      <aside
        className="hidden lg:flex lg:flex-col w-[268px] shrink-0 border-r sticky top-0 h-screen z-20"
        style={{
          backgroundColor: 'var(--fiori-rail)',
          borderColor: 'var(--fiori-rail-border)',
        }}
      >
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="w-[280px] max-w-[85vw] border-r h-full shadow-2xl"
            style={{
              backgroundColor: 'var(--fiori-rail)',
              borderColor: 'var(--fiori-rail-border)',
            }}
          >
            {renderSidebarContent()}
          </div>
          <button
            className="flex-1 bg-black/60"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close navigation menu"
          />
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        {/* SAP Fiori Shell Bar */}
        <header
          className="sticky top-0 z-30 h-14 backdrop-blur border-b px-4 lg:px-6 flex items-center justify-between gap-4"
          style={{
            backgroundColor: isLightTheme ? 'rgba(255,255,255,0.92)' : 'rgba(22,28,34,0.95)',
            borderColor: 'var(--fiori-border)',
          }}
        >
          {/* Zone 1: Menu + Breadcrumb */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileNavOpen((v) => !v)}
              className="lg:hidden p-1.5 rounded-[6px] cursor-pointer"
              style={{ color: 'var(--fiori-muted)' }}
              aria-label="Toggle navigation"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="flex items-center gap-1.5 text-xs min-w-0">
              <button
                onClick={() => navigate({ screenId: 'shell-home' })}
                className="whitespace-nowrap shrink-0 cursor-pointer hover:underline"
                style={{ color: 'var(--fiori-muted)' }}
              >
                SAP Fiori Launchpad
              </button>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-50" />
              <span className="hidden md:inline truncate" style={{ color: 'var(--fiori-muted)' }}>
                {activeMeta.spaceTitle}
              </span>
              <ChevronRight className="w-3.5 h-3.5 hidden md:inline shrink-0 opacity-50" />
              <span className="font-semibold truncate" style={{ color: 'var(--fiori-text-strong)' }}>
                {activeMeta.item.label}
              </span>
              <span
                className="hidden xl:inline font-mono text-[11px] ml-1 shrink-0"
                style={{ color: 'var(--fiori-highlight)' }}
              >
                ({activeMeta.item.code})
              </span>
            </div>
          </div>

          {/* Zone 2: Quick Jump T-Code / Fiori App Search */}
          <div className="relative hidden md:block w-64 lg:w-72 shrink-0">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-60" />
            <input
              type="text"
              value={quickQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 160)}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="Jump to T-Code or Fiori App..."
              style={{
                backgroundColor: 'var(--fiori-input-bg)',
                borderColor: 'var(--fiori-border)',
                color: 'var(--fiori-text-strong)',
              }}
              className="w-full pl-8 pr-3 py-1.5 text-xs border rounded-[6px] outline-none transition-colors"
            />
            {searchFocused && searchResults.length > 0 && (
              <div
                style={{
                  backgroundColor: 'var(--fiori-card)',
                  borderColor: 'var(--fiori-border)',
                }}
                className="absolute right-0 left-0 mt-1.5 border rounded-[6px] shadow-xl py-1 z-40"
              >
                {searchResults.map(({ spaceTitle, item }) => (
                  <button
                    key={item.screenId}
                    onMouseDown={() => {
                      navigate({ screenId: item.screenId });
                      setQuickQuery('');
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-black/5 dark:hover:bg-white/5 flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium truncate" style={{ color: 'var(--fiori-text-strong)' }}>
                        {item.label}
                      </div>
                      <div className="text-[11px] truncate" style={{ color: 'var(--fiori-muted)' }}>
                        {spaceTitle}
                      </div>
                    </div>
                    <span className="font-mono text-[11px] shrink-0" style={{ color: 'var(--fiori-highlight)' }}>
                      {item.code}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Zone 3: Active SAP User / Role Switcher (drives RBAC & SoD) */}
          <div className="flex items-center gap-2 shrink-0">
            <UserCheck
              className="w-4 h-4 hidden sm:block shrink-0"
              style={{ color: 'var(--fiori-highlight)' }}
            />
            <label htmlFor="sap-user-switcher" className="sr-only">
              Active SAP User Profile
            </label>
            <select
              id="sap-user-switcher"
              value={activeUser.id}
              onChange={(e) => setActiveUserById(e.target.value)}
              style={{
                backgroundColor: 'var(--fiori-card)',
                borderColor: 'var(--fiori-border)',
                color: 'var(--fiori-text-strong)',
              }}
              className="border rounded-[6px] px-2.5 py-1.5 text-xs font-medium outline-none cursor-pointer max-w-[215px]"
              title="Switch active SAP Business Role to test RBAC (QA11/F0862) and Segregation of Duties (403)"
            >
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} · {u.roleLabel}
                </option>
              ))}
            </select>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="fiori-main-viewport flex-1 p-4 lg:p-6 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Live Feedback Toast */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-50 max-w-md px-4 py-3 rounded-[6px] border shadow-2xl text-xs font-medium flex items-center gap-2.5 ${
            toast.type === 'error'
              ? 'bg-[#2a1518] border-[#ef4444]/60 text-[#fecaca]'
              : toast.type === 'success'
              ? 'bg-[#10261f] border-[#10b981]/50 text-[#a7f3d0]'
              : 'bg-[#172434] border-[#0070F2]/60 text-[#cfe5ff]'
          }`}
        >
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
};
