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
  Search,
  Menu,
  X,
  ChevronRight,
  UserCheck,
} from 'lucide-react';
import { useQM } from '../context/QMContext';
import { ScreenId, SpaceId } from '../types/qm';

interface NavItemDef {
  screenId: ScreenId;
  code: string;
  label: string;
  icon: React.FC<{ className?: string }>;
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
    ],
  },
];

export const ShellLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { route, navigate, activeUser, setActiveUserById, users, inbox, outbox, toast } = useQM();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const pendingInboxCount = inbox.filter((i) => i.status === 'Pending').length;
  const failedOutboxCount = outbox.filter((o) => o.status === 'Failed').length;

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
    for (const sp of SPACE_NAVIGATION) {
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
    return matches.slice(0, 7);
  }, [quickQuery]);

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="px-4 py-4 border-b border-[#2e3742]">
        <button
          onClick={() => {
            navigate({ screenId: 'shell-home' });
            setMobileNavOpen(false);
          }}
          className="text-left w-full group cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-[6px] bg-[#0070F2] flex items-center justify-center text-white font-bold text-xs shrink-0">
              PB
            </div>
            <div className="min-w-0">
              <div className="text-[13px] font-bold text-white leading-tight truncate group-hover:text-[#4db1ff] transition-colors">
                Perfect Business
              </div>
              <div className="text-[11px] text-[#8fa1b3] truncate">
                SAP S/4HANA QM Launchpad
              </div>
            </div>
          </div>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-4" aria-label="SAP S/4HANA QM Launchpad Spaces">
        {SPACE_NAVIGATION.map((space) => (
          <div key={space.spaceId}>
            <div className="px-2.5 pb-1.5 text-[11px] font-semibold text-[#7d90a3] tracking-tight truncate">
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
                    className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-[6px] text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#0070F2]/18 text-white border border-[#0070F2]/40'
                        : 'text-[#b5c2cf] hover:bg-[#1e262f] hover:text-white border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-[#4db1ff]' : 'text-[#7d90a3]'
                        }`}
                      />
                      <div className="min-w-0">
                        <div className="text-[12.5px] font-medium leading-tight truncate">
                          {item.label}
                        </div>
                        <div className="text-[10.5px] font-mono text-[#7d90a3] truncate">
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
    <div className="min-h-screen bg-[#12171c] text-[#eaecef] flex">
      {/* Desktop Left Navigation Rail */}
      <aside className="hidden lg:flex lg:flex-col w-[268px] shrink-0 bg-[#161c22] border-r border-[#2e3742] sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-[280px] max-w-[85vw] bg-[#161c22] border-r border-[#2e3742] h-full shadow-2xl">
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
      <div className="flex-1 flex flex-col min-w-0">
        {/* SAP Fiori Shell Bar */}
        <header className="sticky top-0 z-30 h-14 bg-[#161c22]/95 backdrop-blur border-b border-[#2e3742] px-4 lg:px-6 flex items-center justify-between gap-4">
          {/* Zone 1: Menu + Breadcrumb */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileNavOpen((v) => !v)}
              className="lg:hidden p-1.5 rounded-[6px] text-[#9fb0c2] hover:text-white hover:bg-[#232b33] cursor-pointer"
              aria-label="Toggle navigation"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="flex items-center gap-1.5 text-xs min-w-0">
              <button
                onClick={() => navigate({ screenId: 'shell-home' })}
                className="text-[#8fa1b3] hover:text-[#4db1ff] whitespace-nowrap shrink-0 cursor-pointer"
              >
                SAP Fiori Launchpad
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-[#566677] shrink-0" />
              <span className="text-[#8fa1b3] hidden md:inline truncate">
                {activeMeta.spaceTitle}
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-[#566677] hidden md:inline shrink-0" />
              <span className="text-white font-semibold truncate">
                {activeMeta.item.label}
              </span>
              <span className="hidden xl:inline font-mono text-[11px] text-[#4db1ff] ml-1 shrink-0">
                ({activeMeta.item.code})
              </span>
            </div>
          </div>

          {/* Zone 2: Quick Jump T-Code / Fiori App Search */}
          <div className="relative hidden md:block w-64 lg:w-72 shrink-0">
            <Search className="w-3.5 h-3.5 text-[#7d90a3] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={quickQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 160)}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="Jump to T-Code or Fiori App..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#12171c] border border-[#2e3742] focus:border-[#0070F2] rounded-[6px] text-white placeholder-[#6f8295] outline-none transition-colors"
            />
            {searchFocused && searchResults.length > 0 && (
              <div className="absolute right-0 left-0 mt-1.5 bg-[#1c2228] border border-[#2e3742] rounded-[6px] shadow-xl py-1 z-40">
                {searchResults.map(({ spaceTitle, item }) => (
                  <button
                    key={item.screenId}
                    onMouseDown={() => {
                      navigate({ screenId: item.screenId });
                      setQuickQuery('');
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-[#232b33] flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-white truncate">{item.label}</div>
                      <div className="text-[11px] text-[#7d90a3] truncate">{spaceTitle}</div>
                    </div>
                    <span className="font-mono text-[11px] text-[#4db1ff] shrink-0">
                      {item.code}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Zone 3: Active SAP User / Role Switcher (drives RBAC & SoD) */}
          <div className="flex items-center gap-2 shrink-0">
            <UserCheck className="w-4 h-4 text-[#4db1ff] hidden sm:block shrink-0" />
            <label htmlFor="sap-user-switcher" className="sr-only">
              Active SAP User Profile
            </label>
            <select
              id="sap-user-switcher"
              value={activeUser.id}
              onChange={(e) => setActiveUserById(e.target.value)}
              className="bg-[#1c2228] border border-[#2e3742] hover:border-[#4db1ff]/60 rounded-[6px] px-2.5 py-1.5 text-xs text-white font-medium outline-none cursor-pointer max-w-[215px]"
              title="Switch active SAP Business Role to test RBAC (QA11/F0862) and Segregation of Duties (403)"
            >
              {users.map((u) => (
                <option key={u.id} value={u.id} className="bg-[#1c2228] text-white">
                  {u.name} · {u.roleLabel}
                </option>
              ))}
            </select>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 p-4 lg:p-6 max-w-[1440px] w-full mx-auto">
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
