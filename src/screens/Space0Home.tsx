import React, { useState } from 'react';
import {
  ArrowRight,
  AlertTriangle,
  Inbox,
  CheckCircle2,
  ClipboardCheck,
  ShieldAlert,
  GitBranch,
  Layers,
  RefreshCw,
} from 'lucide-react';
import { useQM } from '../context/QMContext';
import { ClassificationBadge, ScreenId } from '../types/qm';
import { ClassificationTag, ObjectStatus } from '../components/BadgeTag';

type HomeCategoryTab =
  | 'all'
  | 'space-1'
  | 'space-2'
  | 'space-3-4'
  | 'space-5-6';

interface KpiTileDef {
  id: string;
  group: 'space-1' | 'space-2' | 'space-3-4' | 'space-5-6';
  groupTitle: string;
  title: string;
  subtitle: string;
  code: string;
  kpiValue: string;
  kpiUnit: string;
  classification: ClassificationBadge;
  screenId: ScreenId;
  subTab?: string;
}

export const Space0Home: React.FC = () => {
  const { route, navigate, activeUser, inbox, outbox, lots, plans, mics, capas, gateLot, rejectVerifications, repostOutboxItem } = useQM();
  const [activeTab, setActiveTab] = useState<HomeCategoryTab>('all');

  if (route.screenId === 'f2360-tech-overview') {
    return <QualityTechnicianOverview />;
  }
  if (route.screenId === 'f2361-eng-overview') {
    return <QualityEngineerOverview />;
  }

  const pendingInbox = inbox.filter((i) => i.status === 'Pending');
  const failedOutbox = outbox.filter((o) => o.status === 'Failed');
  const openLots = lots.filter((l) => l.status !== 'UD_DONE');
  const pendingSoD = rejectVerifications.filter((r) => r.status === 'Pending Verification').length;

  const tiles: KpiTileDef[] = [
    // Group 1: QM Master Data & Planning
    {
      id: 't-qp03',
      group: 'space-1',
      groupTitle: '1. QM Master Data & Planning',
      title: 'Manage Inspection Plans',
      subtitle: 'QC Templates & Single Default Active',
      code: 'QP03 / F3788',
      kpiValue: String(plans.filter((p) => p.isDefaultActive).length),
      kpiUnit: `of ${plans.length} active`,
      classification: 'SAP S/4HANA Native',
      screenId: 'qp03-plans',
    },
    {
      id: 't-qs23',
      group: 'space-1',
      groupTitle: '1. QM Master Data & Planning',
      title: 'Master Insp. Characteristics',
      subtitle: 'QC & Machine Parameter MICs',
      code: 'QS23 / F2654',
      kpiValue: String(mics.length),
      kpiUnit: 'Released MICs',
      classification: 'SAP S/4HANA Native',
      screenId: 'qs23-mics',
    },
    {
      id: 't-qs41',
      group: 'space-1',
      groupTitle: '1. QM Master Data & Planning',
      title: 'Code Groups & Catalogs',
      subtitle: 'Cat 9, D/E/2/8 & Curated CDS',
      code: 'QS41',
      kpiValue: '5',
      kpiUnit: 'Catalogs Active',
      classification: 'SAP ERP Native',
      screenId: 'qs41-catalogs',
    },
    {
      id: 't-qs51',
      group: 'space-1',
      groupTitle: '1. QM Master Data & Planning',
      title: 'Edit Selected Sets',
      subtitle: 'Explicit PASS / FAIL / INFO',
      code: 'QS51',
      kpiValue: '3',
      kpiUnit: 'Selected Sets',
      classification: 'SAP ERP Native',
      screenId: 'qs51-selected-sets',
    },
    {
      id: 't-qdv2',
      group: 'space-1',
      groupTitle: '1. QM Master Data & Planning',
      title: 'Sampling & ISO 2859-1 AQL',
      subtitle: 'Pct 200 · Fixed 100 · ISO AQL',
      code: 'QDV2 / QDP1',
      kpiValue: 'GII 1.5',
      kpiUnit: 'Active Scheme',
      classification: 'SAP ERP Native',
      screenId: 'qdv2-sampling',
    },
    {
      id: 't-mm02',
      group: 'space-1',
      groupTitle: '1. QM Master Data & Planning',
      title: 'Material, Mold & Shift Master',
      subtitle: 'QM View, PRTs & Overnight Calc',
      code: 'MM02 / OP4A',
      kpiValue: '22:00→06:00',
      kpiUnit: 'Shift C Ready',
      classification: 'SAP ERP Native',
      screenId: 'mm02-masters',
    },

    // Group 2: Goods Movement & Lots
    {
      id: 't-migo',
      group: 'space-2',
      groupTitle: '2. Goods Movement & Inspection Lot Triggers',
      title: 'Post Goods Movement & Auto-Lot',
      subtitle: 'Mvt 101 / 501 / 651 Delta Sync',
      code: 'MIGO',
      kpiValue: '4',
      kpiUnit: 'Manual Syncs Retired',
      classification: 'SAP ERP Native',
      screenId: 'migo-goods-movement',
    },
    {
      id: 't-f1077',
      group: 'space-2',
      groupTitle: '2. Goods Movement & Inspection Lot Triggers',
      title: 'Material Docs & Transfer Outbox',
      subtitle: 'Unified Stock Transfers (OWTR)',
      code: 'F1077 / OWTR',
      kpiValue: String(failedOutbox.length),
      kpiUnit: failedOutbox.length > 0 ? 'Pending Retry' : 'All Posted',
      classification: 'SAP S/4HANA Native',
      screenId: 'f1077-outbox',
    },

    // Group 3-4: Tech, Engineer & CAPA
    {
      id: 't-f2343',
      group: 'space-3-4',
      groupTitle: '3–4. Inspection Execution, Usage Decisions & 8D CAPA',
      title: 'Manage Inspection Lots',
      subtitle: 'Origin 01 / 03 / 04 / 06 Worklist',
      code: 'F2343',
      kpiValue: String(openLots.length),
      kpiUnit: 'Open Lots',
      classification: 'SAP S/4HANA Native',
      screenId: 'f2343-lots',
    },
    {
      id: 't-f1685',
      group: 'space-3-4',
      groupTitle: '3–4. Inspection Execution, Usage Decisions & 8D CAPA',
      title: 'Record Inspection Results',
      subtitle: 'Process QC, Machine QC & Split',
      code: 'F1685 / QE51N',
      kpiValue: '98.4%',
      kpiUnit: 'Auto-Val Match',
      classification: 'SAP S/4HANA Native',
      screenId: 'f1685-results',
    },
    {
      id: 't-qa11',
      group: 'space-3-4',
      groupTitle: '3–4. Inspection Execution, Usage Decisions & 8D CAPA',
      title: 'Usage Decisions & My Inbox',
      subtitle: 'Sequential WF 103–122 & RBAC',
      code: 'QA11 / F0862',
      kpiValue: String(pendingInbox.length),
      kpiUnit: 'Pending Approvals',
      classification: 'SAP S/4HANA Native',
      screenId: 'qa11-inbox',
    },
    {
      id: 't-qm01',
      group: 'space-3-4',
      groupTitle: '3–4. Inspection Execution, Usage Decisions & 8D CAPA',
      title: 'Notifications & 8D CAPA Hub',
      subtitle: 'Unified NCR · CAR · RCA · ICA',
      code: 'QM01 / F4536',
      kpiValue: String(capas.filter((c) => c.status !== 'Closed').length),
      kpiUnit: 'Active 8D Cases',
      classification: 'SAP S/4HANA Native',
      screenId: 'qm01-capa',
    },

    // Group 5-6: Custom Z-RAP & Admin
    {
      id: 't-gate',
      group: 'space-5-6',
      groupTitle: '5–6. Custom Clean-Core Z-RAP & System Admin',
      title: '4-Gate Traceability & Final AQL',
      subtitle: 'Dispatch Lock · WF 121 · Genealogy',
      code: 'ZQC_GATE_LOT',
      kpiValue: gateLot.finalAql.dispatchLocked ? 'LOCKED' : 'CLEAR',
      kpiUnit: `AQL ${gateLot.finalAql.aql} (${gateLot.finalAql.defectsFound}/${gateLot.finalAql.re})`,
      classification: 'Clean-Core Custom (Z-RAP)',
      screenId: 'zqc-gate-lot',
    },
    {
      id: 't-eval',
      group: 'space-5-6',
      groupTitle: '5–6. Custom Clean-Core Z-RAP & System Admin',
      title: 'QC Evaluation Workforce Suite',
      subtitle: '11 Setup Tabs · 1:1 Lock · WF 120',
      code: 'ZQC_EVAL_SETUP',
      kpiValue: '11',
      kpiUnit: 'RAP Setup Modules',
      classification: 'Clean-Core Custom (Z-RAP)',
      screenId: 'zqc-eval-setup',
    },
    {
      id: 't-perf',
      group: 'space-5-6',
      groupTitle: '5–6. Custom Clean-Core Z-RAP & System Admin',
      title: 'Verify Rejects (SoD) & 18-Col',
      subtitle: '403 SoD · Escape Rate · WF 122',
      code: 'ZQC_PERF_RPT',
      kpiValue: String(pendingSoD),
      kpiUnit: 'Pending SoD Verify',
      classification: 'Clean-Core Custom (Z-RAP)',
      screenId: 'zqc-perf-rpt',
    },
    {
      id: 't-admin',
      group: 'space-5-6',
      groupTitle: '5–6. Custom Clean-Core Z-RAP & System Admin',
      title: 'Roles, SNRO & SLG1 Audit Diff',
      subtitle: 'F1492 · UPDLOCK ICI- · JSON Diff',
      code: 'F1492 / SNRO',
      kpiValue: 'ICI-',
      kpiUnit: 'UPDLOCK Verified',
      classification: 'SAP ERP Native',
      screenId: 'f1492-admin',
    },
    {
      id: 't-map62',
      group: 'space-5-6',
      groupTitle: '5–6. Custom Clean-Core Z-RAP & System Admin',
      title: '62-Feature S/4HANA Fit/Gap Map',
      subtitle: 'Complete Legacy-to-S/4HANA Register',
      code: 'FIT_GAP_62',
      kpiValue: '62 / 62',
      kpiUnit: '100% Mapped',
      classification: 'Clean-Core Custom (Z-RAP)',
      screenId: 'fit-gap-62',
    },
    {
      id: 't-sm59',
      group: 'space-5-6',
      groupTitle: '5–6. Custom Clean-Core Z-RAP & System Admin',
      title: 'ERP Connections & Budget API',
      subtitle: 'supplier-portal-api · B1SL · OData V4',
      code: 'SM59 / Z_BUDGET_API',
      kpiValue: '6 APIs',
      kpiUnit: 'Express 5.3 + PG',
      classification: 'Clean-Core Custom (Z-RAP)',
      screenId: 'sm59-erp-connections',
    },
    {
      id: 't-flp-theme',
      group: 'space-5-6',
      groupTitle: '5–6. Custom Clean-Core Z-RAP & System Admin',
      title: 'Appearance Studio',
      subtitle: 'Live Horizon Theme, Scale & Menu Vis',
      code: 'FLP_THEME',
      kpiValue: '5 Tabs',
      kpiUnit: 'Live Shell Sync',
      classification: 'Clean-Core Custom (Z-RAP)',
      screenId: 'flp-appearance',
    },
  ];

  const categoryTabs: { id: HomeCategoryTab; label: string }[] = [
    { id: 'all', label: 'All Apps' },
    { id: 'space-1', label: '1. QM Master Data & Planning' },
    { id: 'space-2', label: '2. Goods Movement & Lots' },
    { id: 'space-3-4', label: '3–4. Tech, Engineer & CAPA' },
    { id: 'space-5-6', label: '5–6. Custom Z-RAP & Admin' },
  ];

  const visibleGroups: ('space-1' | 'space-2' | 'space-3-4' | 'space-5-6')[] =
    activeTab === 'all'
      ? ['space-1', 'space-2', 'space-3-4', 'space-5-6']
      : [activeTab];

  return (
    <div className="space-y-6">
      {/* Greeting Banner */}
      <section className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div>
          <p className="text-xs font-mono text-[#4db1ff] mb-1">
            Shell-home · Plant {activeUser.plant} · {activeUser.roleKey}
          </p>
          <h1 className="text-2xl sm:text-[28px] font-bold text-white tracking-tight">
            Hi {activeUser.name.split(' ')[0]}, great to see you!
          </h1>
          <p className="text-sm text-[#9fb0c2] mt-1.5 max-w-2xl">
            Perfect Business SAP S/4HANA Quality Management workspace. Follow the Launchpad Space sequence from Master Data Planning through 4-Gate Clean-Core Traceability and 62-Feature Fit/Gap Governance.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={() => navigate({ screenId: 'f2360-tech-overview' })}
            className="px-3.5 py-2 text-xs font-medium bg-[#232b33] hover:bg-[#2c3640] text-white border border-[#2e3742] rounded-[6px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Technician Overview (F2360)
          </button>
          <button
            onClick={() => navigate({ screenId: 'f2361-eng-overview' })}
            className="px-3.5 py-2 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Engineer Overview (F2361)
          </button>
        </div>
      </section>

      {/* Actionable To-Dos Row */}
      <section aria-label="Actionable To-Dos">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-white">Actionable To-Dos</h2>
          <span className="text-xs text-[#8fa1b3]">
            {pendingInbox.length} My Inbox approvals · {failedOutbox.length} Outbox retry alerts
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* My Inbox Approvals Card */}
          <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[6px] bg-[#0070F2]/15 border border-[#0070F2]/30 flex items-center justify-center shrink-0">
                  <Inbox className="w-4 h-4 text-[#4db1ff]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-white">My Inbox Approvals (WF 103–122)</h3>
                    <ObjectStatus
                      label={`${pendingInbox.length} Pending`}
                      tone={pendingInbox.length > 0 ? 'info' : 'positive'}
                    />
                  </div>
                  <p className="text-xs text-[#9fb0c2] mt-1">
                    {pendingInbox.length > 0
                      ? `Next urgent item: ${pendingInbox[0].wfTitle} (${pendingInbox[0].lotId})`
                      : 'All sequential QM workflow approvals are up to date.'}
                  </p>
                </div>
              </div>
              <span className="font-mono text-2xl font-bold text-white tabular-nums">
                {pendingInbox.length}
              </span>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#2e3742] text-xs">
              <span className="text-[#8fa1b3] font-mono">F0862 · RBAC Enforced</span>
              <button
                onClick={() => navigate({ screenId: 'qa11-inbox', subTab: 'inbox' })}
                className="inline-flex items-center gap-1.5 text-[#4db1ff] hover:text-white font-medium cursor-pointer"
              >
                Open My Inbox
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Outbox Retry Alert Card */}
          <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div
                  className={`w-9 h-9 rounded-[6px] border flex items-center justify-center shrink-0 ${
                    failedOutbox.length > 0
                      ? 'bg-[#ef4444]/12 border-[#ef4444]/35'
                      : 'bg-[#10b981]/12 border-[#10b981]/35'
                  }`}
                >
                  {failedOutbox.length > 0 ? (
                    <AlertTriangle className="w-4 h-4 text-[#f87171]" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-[#34d399]" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-white">QC Transfer Outbox Alert (OWTR)</h3>
                    <ObjectStatus
                      label={failedOutbox.length > 0 ? `${failedOutbox.length} Failed` : 'Healthy'}
                      tone={failedOutbox.length > 0 ? 'negative' : 'positive'}
                    />
                  </div>
                  <p className="text-xs text-[#9fb0c2] mt-1">
                    {failedOutbox.length > 0
                      ? `${failedOutbox[0].transferNote} (${failedOutbox[0].fromSloc} → ${failedOutbox[0].toSloc}, ${failedOutbox[0].qty} ${failedOutbox[0].uom}) awaiting retry.`
                      : 'All stock transfers posted cleanly to S/4HANA Material Ledger.'}
                  </p>
                </div>
              </div>
              <span className="font-mono text-2xl font-bold text-white tabular-nums">
                {failedOutbox.length}
              </span>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#2e3742] text-xs">
              <span className="text-[#8fa1b3] font-mono">F1077 / OWTR Outbox</span>
              <div className="flex items-center gap-3">
                {failedOutbox.length > 0 && (
                  <button
                    onClick={() => repostOutboxItem(failedOutbox[0].id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[4px] font-medium cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Re-post Top Item
                  </button>
                )}
                <button
                  onClick={() => navigate({ screenId: 'f1077-outbox' })}
                  className="inline-flex items-center gap-1.5 text-[#4db1ff] hover:text-white font-medium cursor-pointer"
                >
                  Inspect Outbox
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <section>
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#161c22] border border-[#2e3742] rounded-[8px] w-fit">
          {categoryTabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-[6px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0070F2] text-white'
                    : 'text-[#9fb0c2] hover:text-white hover:bg-[#232b33]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Ordered S/4HANA Space Groups & KPI Tiles */}
        <div className="mt-5 space-y-7">
          {visibleGroups.map((groupKey) => {
            const groupTiles = tiles.filter((t) => t.group === groupKey);
            const heading = groupTiles[0]?.groupTitle ?? '';
            return (
              <div key={groupKey}>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-semibold text-white">{heading}</h2>
                  <span className="text-xs font-mono text-[#7d90a3]">
                    {groupTiles.length} Apps
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                  {groupTiles.map((tile) => (
                    <button
                      key={tile.id}
                      onClick={() =>
                        navigate({ screenId: tile.screenId, subTab: tile.subTab })
                      }
                      className="bg-[#1c2228] hover:bg-[#222a32] border border-[#2e3742] hover:border-[#4db1ff]/50 rounded-lg p-4 text-left flex flex-col justify-between min-h-[158px] transition-colors group cursor-pointer"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-[13.5px] font-semibold text-white group-hover:text-[#4db1ff] transition-colors leading-snug">
                            {tile.title}
                          </h3>
                        </div>
                        <p className="text-xs text-[#8fa1b3] mt-1 leading-snug">
                          {tile.subtitle}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#2e3742]/80">
                        <div className="flex items-baseline justify-between gap-2 mb-2.5">
                          <span className="font-mono text-xl font-bold text-white tabular-nums">
                            {tile.kpiValue}
                          </span>
                          <span className="text-[11px] text-[#8fa1b3] truncate">
                            {tile.kpiUnit}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-[#7d90a3] truncate">
                            {tile.code}
                          </span>
                          <ClassificationTag type={tile.classification} />
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

const QualityTechnicianOverview: React.FC = () => {
  const { lots, splits, navigate } = useQM();

  const byOrigin = (origin: '01' | '03' | '04' | '06') =>
    lots.filter((l) => l.origin === origin);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl font-bold text-white">Quality Technician Overview</h1>
            <ClassificationTag type="SAP S/4HANA Native" />
          </div>
          <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
            Fiori App F2360 · Inspection Lot Queue, Cavity Execution & Shift Workload
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate({ screenId: 'f2343-lots' })}
            className="px-3.5 py-2 text-xs font-medium bg-[#232b33] hover:bg-[#2c3640] text-white border border-[#2e3742] rounded-[6px] cursor-pointer"
          >
            Open Lot Worklist (F2343)
          </button>
          <button
            onClick={() => navigate({ screenId: 'f1685-results' })}
            className="px-3.5 py-2 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] cursor-pointer"
          >
            Record Results (F1685)
          </button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Origin 01 · ICI Lots', val: byOrigin('01').length, sub: 'Incoming Fabric / Raw', origin: '01' },
          { label: 'Origin 03 · SQI / IPI Lots', val: byOrigin('03').length, sub: 'Machine & Canopy In-Process', origin: '03' },
          { label: 'Origin 04 · FGI Lots', val: byOrigin('04').length, sub: 'Finished Goods Final AQL', origin: '04' },
          { label: 'Origin 06 · SRI Lots', val: byOrigin('06').length, sub: 'Customer Returns Grading', origin: '06' },
        ].map((card) => (
          <button
            key={card.origin}
            onClick={() => navigate({ screenId: 'f2343-lots', subTab: card.origin })}
            className="bg-[#1c2228] hover:bg-[#222a32] border border-[#2e3742] rounded-lg p-5 text-left transition-colors cursor-pointer"
          >
            <div className="text-xs text-[#8fa1b3]">{card.label}</div>
            <div className="font-mono text-3xl font-bold text-white tabular-nums mt-2">
              {card.val}
            </div>
            <div className="text-xs text-[#4db1ff] mt-2 flex items-center justify-between">
              <span>{card.sub}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>
        ))}
      </div>

      {/* Priority Lots + Active Splits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-[#1c2228] border border-[#2e3742] rounded-lg p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#4db1ff]" />
              Active Lots Awaiting Results Recording
            </h2>
            <span className="text-xs text-[#8fa1b3] font-mono">Click row to inspect</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left">
                  <th className="py-2 pr-3 font-medium">Lot ID</th>
                  <th className="py-2 pr-3 font-medium">Origin / Type</th>
                  <th className="py-2 pr-3 font-medium">Material</th>
                  <th className="py-2 pr-3 font-medium text-right">Qty</th>
                  <th className="py-2 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2e3742]/60">
                {lots.map((lot) => (
                  <tr
                    key={lot.lotId}
                    onClick={() => navigate({ screenId: 'f1685-results', lotId: lot.lotId })}
                    className="hover:bg-[#232b33] cursor-pointer"
                  >
                    <td className="py-2.5 pr-3 font-mono text-[#4db1ff]">{lot.lotId}</td>
                    <td className="py-2.5 pr-3 font-mono">
                      {lot.origin} · {lot.qcType}
                    </td>
                    <td className="py-2.5 pr-3 text-white">{lot.materialDesc}</td>
                    <td className="py-2.5 pr-3 text-right font-mono tabular-nums">
                      {lot.lotQty.toLocaleString()} {lot.uom}
                    </td>
                    <td className="py-2.5 text-right">
                      <ObjectStatus
                        label={lot.status}
                        tone={lot.status === 'UD_DONE' ? 'positive' : lot.status === 'UD_PENDING' ? 'warning' : 'info'}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
            <ClipboardCheck className="w-4 h-4 text-[#4db1ff]" />
            Recent Server-Clocked Batch Splits
          </h2>
          <div className="space-y-3">
            {splits.slice(0, 4).map((sp) => (
              <div
                key={sp.id}
                className="p-3 bg-[#161c22] border border-[#2e3742] rounded-[6px] text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-white">{sp.inspectorName}</span>
                  <span className="font-mono text-[#4db1ff] tabular-nums">
                    {sp.assignedQty} pcs
                  </span>
                </div>
                <div className="text-[#8fa1b3] mt-1 font-mono text-[11px]">
                  Lot {sp.lotId} · {sp.gate}
                </div>
                <div className="text-[#7d90a3] mt-1 font-mono text-[11px]">
                  Clock: {sp.serverStartTime}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const QualityEngineerOverview: React.FC = () => {
  const { lots, inbox, capas, gateLot, performanceRows, navigate } = useQM();

  const udPending = lots.filter((l) => l.status === 'UD_PENDING').length;
  const pendingWf = inbox.filter((i) => i.status === 'Pending').length;
  const totalEscaped = performanceRows.reduce((acc, r) => acc + r.escapedDefects, 0);
  const totalInspected = performanceRows.reduce((acc, r) => acc + r.inspectedQty, 0);
  const escapeRatePct = ((totalEscaped / Math.max(1, totalInspected)) * 100).toFixed(2);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl font-bold text-white">Quality Engineer Overview</h1>
            <ClassificationTag type="SAP S/4HANA Native" />
          </div>
          <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
            Fiori App F2361 · Usage Decisions, 8D CAPA, Final AQL Dispatch Lock & Escape Rates
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate({ screenId: 'qa11-inbox' })}
            className="px-3.5 py-2 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] cursor-pointer"
          >
            Usage Decisions & Inbox (QA11)
          </button>
          <button
            onClick={() => navigate({ screenId: 'qm01-capa' })}
            className="px-3.5 py-2 text-xs font-medium bg-[#232b33] hover:bg-[#2c3640] text-white border border-[#2e3742] rounded-[6px] cursor-pointer"
          >
            8D CAPA Hub (F4536)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5">
          <div className="text-xs text-[#8fa1b3]">Usage Decisions Pending (QA11)</div>
          <div className="font-mono text-3xl font-bold text-white tabular-nums mt-2">{udPending}</div>
          <div className="text-xs text-[#fbbf24] mt-2">Requires QE / QA Manager role</div>
        </div>
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5">
          <div className="text-xs text-[#8fa1b3]">Sequential WF 103–122 Pending</div>
          <div className="font-mono text-3xl font-bold text-white tabular-nums mt-2">{pendingWf}</div>
          <div className="text-xs text-[#4db1ff] mt-2">Includes WF 121 AQL Override</div>
        </div>
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5">
          <div className="text-xs text-[#8fa1b3]">Active 8D CAPA Notifications</div>
          <div className="font-mono text-3xl font-bold text-white tabular-nums mt-2">{capas.length}</div>
          <div className="text-xs text-[#9fb0c2] mt-2">FK-linked NCR + CAR + RCA</div>
        </div>
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5">
          <div className="text-xs text-[#8fa1b3]">Cross-Gate Escape Rate</div>
          <div className="font-mono text-3xl font-bold text-white tabular-nums mt-2">{escapeRatePct}%</div>
          <div className="text-xs text-[#34d399] mt-2">Threshold ≤ 1.50% (WF 122)</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Final AQL Dispatch Lock Card */}
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                <GitBranch className="w-4 h-4 text-[#fbbf24]" />
                4-Gate Final AQL Dispatch Governance
              </h2>
              <ObjectStatus
                label={gateLot.finalAql.dispatchLocked ? 'DISPATCH LOCKED' : 'DISPATCH RELEASED'}
                tone={gateLot.finalAql.dispatchLocked ? 'negative' : 'positive'}
              />
            </div>
            <p className="text-xs text-[#9fb0c2]">
              Trace <span className="font-mono text-white">{gateLot.traceId}</span> ({gateLot.materialDesc}) — ISO 2859-1 Code {gateLot.finalAql.codeLetter}, Sample n={gateLot.finalAql.sampleSize}, Ac={gateLot.finalAql.ac} / Re={gateLot.finalAql.re}. Found{' '}
              <span className="font-mono text-white font-semibold">{gateLot.finalAql.defectsFound} defects</span>.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-[#2e3742] flex justify-end">
            <button
              onClick={() => navigate({ screenId: 'zqc-gate-lot' })}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4db1ff] hover:text-white cursor-pointer"
            >
              Open 4-Gate Traceability & WF 121
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Active 8D CAPA Summary */}
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#4db1ff]" />
              8D CAPA Tracker Snapshot
            </h2>
            <button
              onClick={() => navigate({ screenId: 'qm01-capa' })}
              className="text-xs text-[#4db1ff] hover:text-white cursor-pointer"
            >
              View All
            </button>
          </div>
          <div className="space-y-2.5">
            {capas.map((c) => (
              <div
                key={c.notifId}
                className="p-3 bg-[#161c22] border border-[#2e3742] rounded-[6px] flex items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0">
                  <div className="font-mono text-[#4db1ff]">
                    {c.notifId} · {c.ncrNo} · Lot {c.linkedLotId}
                  </div>
                  <div className="text-white font-medium truncate mt-0.5">{c.defectGroup}</div>
                </div>
                <ObjectStatus label={`Stage ${c.currentStage}`} tone="warning" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
