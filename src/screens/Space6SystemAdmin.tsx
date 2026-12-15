import React, { useEffect, useState } from 'react';
import {
  KeyRound,
  Hash,
  FileDiff,
  Search,
  ExternalLink,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { useQM } from '../context/QMContext';
import { ClassificationTag, ObjectStatus } from '../components/BadgeTag';
import { FEATURE_MAP_62 } from '../data/featureMap62';
import { ClassificationBadge, SpaceId } from '../types/qm';
import { ErpConnectionsScreen } from './ErpConnectionsScreen';
import { AppearanceStudioScreen } from './AppearanceStudioScreen';

export const Space6SystemAdmin: React.FC = () => {
  const { route } = useQM();
  if (route.screenId === 'fit-gap-62') {
    return <FitGapMap62Screen />;
  }
  if (route.screenId === 'sm59-erp-connections') {
    return <ErpConnectionsScreen />;
  }
  if (route.screenId === 'flp-appearance') {
    return <AppearanceStudioScreen />;
  }
  return <AdminRolesSnroSlg1Screen initialTab={route.subTab} />;
};

/* ---------- 6.1 F1492 / SNRO / SLG1 System Administration ---------- */
const AdminRolesSnroSlg1Screen: React.FC<{ initialTab?: string }> = ({ initialTab }) => {
  const {
    businessRoles,
    toggleRolePermission,
    numberSeries,
    generateNextNumber,
    auditLogs,
  } = useQM();

  const [tab, setTab] = useState<'roles' | 'snro' | 'slg1'>(
    initialTab === 'snro' ? 'snro' : initialTab === 'slg1' ? 'slg1' : 'roles'
  );
  const [selectedAuditId, setSelectedAuditId] = useState(auditLogs[0]?.id ?? '');
  const [lastAllocated, setLastAllocated] = useState<string | null>(null);

  useEffect(() => {
    if (initialTab === 'roles' || initialTab === 'snro' || initialTab === 'slg1') {
      setTab(initialTab);
    }
  }, [initialTab]);

  const activeAudit = auditLogs.find((a) => a.id === selectedAuditId) ?? auditLogs[0];

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1 className="text-xl font-bold text-white">
            System Administration: Roles, SNRO & SLG1 Audit Diff
          </h1>
          <ClassificationTag type="SAP ERP Native" />
        </div>
        <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
          F1492 / SNRO / SLG1 · Maintain Business Roles, Concurrency-Safe UPDLOCK Number Ranges (ICI- Fixed) & JSON Audit Trail
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-1 p-1 bg-[#161c22] border border-[#2e3742] rounded-[8px] w-fit">
        <button
          onClick={() => setTab('roles')}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
            tab === 'roles' ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
          }`}
        >
          <KeyRound className="w-3.5 h-3.5" />
          Maintain Business Roles (F1492)
        </button>
        <button
          onClick={() => setTab('snro')}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
            tab === 'snro' ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
          }`}
        >
          <Hash className="w-3.5 h-3.5" />
          SNRO / UPDLOCK Series (ICI- Fix)
        </button>
        <button
          onClick={() => setTab('slg1')}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
            tab === 'slg1' ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
          }`}
        >
          <FileDiff className="w-3.5 h-3.5" />
          SLG1 Before/After JSON Diff ({auditLogs.length})
        </button>
      </div>

      {tab === 'roles' && (
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
          <div className="px-4 py-3 bg-[#161c22] border-b border-[#2e3742] text-xs text-[#9fb0c2]">
            Toggle permissions below to dynamically control live RBAC behavior in QA11, F0862 My Inbox, and WF 121 Dispatch Override.
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left">
                  <th className="py-2.5 px-4 font-medium">SAP Business Role</th>
                  <th className="py-2.5 px-3 font-medium text-center">Record F1685</th>
                  <th className="py-2.5 px-3 font-medium text-center">Post QA11 UD</th>
                  <th className="py-2.5 px-3 font-medium text-center">Approve WF 120</th>
                  <th className="py-2.5 px-3 font-medium text-center">Approve WF 121</th>
                  <th className="py-2.5 px-3 font-medium text-center">Verify SoD</th>
                  <th className="py-2.5 px-4 font-medium text-center">Admin F1492</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2e3742]/70">
                {businessRoles.map((r) => (
                  <tr key={r.roleKey} className="hover:bg-[#232b33]/70">
                    <td className="py-3 px-4">
                      <div className="font-mono text-[#4db1ff] font-semibold">{r.roleKey}</div>
                      <div className="text-white font-medium mt-0.5">{r.roleName}</div>
                      <div className="text-[11px] text-[#7d90a3]">{r.description}</div>
                    </td>
                    {(
                      [
                        'canRecordResults',
                        'canPostUd',
                        'canApproveWf120',
                        'canApproveWf121',
                        'canVerifyRejectsSoD',
                        'canManageAdmin',
                      ] as const
                    ).map((field) => (
                      <td key={field} className="py-3 px-3 text-center">
                        <button
                          onClick={() => toggleRolePermission(r.roleKey, field)}
                          className={`px-2.5 py-1 font-mono text-[11px] rounded-[4px] border cursor-pointer transition-colors ${
                            r[field]
                              ? 'bg-[#10b981]/15 text-[#34d399] border-[#10b981]/40'
                              : 'bg-[#161c22] text-[#6f8295] border-[#2e3742] hover:text-white'
                          }`}
                        >
                          {r[field] ? 'ALLOW' : 'DENY'}
                        </button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'snro' && (
        <div className="space-y-4">
          {lastAllocated && (
            <div className="p-3 bg-[#10261f] border border-[#10b981]/40 rounded-[6px] text-xs text-[#a7f3d0] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#34d399]" />
              <span>
                Allocated concurrency-safe UPDLOCK number: <strong className="font-mono text-white">{lastAllocated}</strong> (logged to SLG1).
              </span>
            </div>
          )}

          <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                    <th className="py-2.5 px-4 font-medium">SNRO Object</th>
                    <th className="py-2.5 px-3 font-medium">Prefix</th>
                    <th className="py-2.5 px-3 font-medium">Description & Fix Note</th>
                    <th className="py-2.5 px-3 font-medium">Lock Mode</th>
                    <th className="py-2.5 px-3 font-medium text-right">Current Seq</th>
                    <th className="py-2.5 px-4 font-medium text-right">Test Allocate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2e3742]/70">
                  {numberSeries.map((s) => (
                    <tr key={s.objectCode} className="hover:bg-[#232b33]/70">
                      <td className="py-3 px-4 font-mono text-[#4db1ff] font-semibold">{s.objectCode}</td>
                      <td className="py-3 px-3">
                        <ObjectStatus
                          label={s.prefix}
                          tone={s.prefix === 'ICI-' ? 'positive' : 'info'}
                        />
                      </td>
                      <td className="py-3 px-3">
                        <div className="text-white font-medium">{s.description}</div>
                        <div className="text-[11px] text-[#8fa1b3] mt-0.5">{s.legacyFixNote}</div>
                      </td>
                      <td className="py-3 px-3 font-mono text-[#34d399]">{s.lockMode}</td>
                      <td className="py-3 px-3 text-right font-mono font-bold tabular-nums text-white">
                        {s.prefix}{String(s.currentNumber).padStart(6, '0')}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => setLastAllocated(generateNextNumber(s.objectCode))}
                          className="px-2.5 py-1 text-[11px] font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[4px] cursor-pointer whitespace-nowrap"
                        >
                          Next (UPDLOCK)
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === 'slg1' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
            <div className="px-4 py-3 bg-[#161c22] border-b border-[#2e3742] text-xs font-semibold text-white">
              Immutable Audit Log Stream (SLG1)
            </div>
            <div className="divide-y divide-[#2e3742]/70 max-h-[540px] overflow-y-auto">
              {auditLogs.map((log) => (
                <button
                  key={log.id}
                  onClick={() => setSelectedAuditId(log.id)}
                  className={`w-full text-left px-4 py-3 text-xs transition-colors cursor-pointer ${
                    activeAudit?.id === log.id ? 'bg-[#0070F2]/15' : 'hover:bg-[#232b33]/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[#4db1ff]">{log.tcode} · {log.entity}</span>
                    <ObjectStatus
                      label={log.action}
                      tone={
                        log.action === 'BLOCK_403'
                          ? 'negative'
                          : log.action === 'APPROVE' || log.action === 'VERIFY'
                          ? 'positive'
                          : 'info'
                      }
                    />
                  </div>
                  <div className="text-white font-medium mt-1 line-clamp-2">{log.summary}</div>
                  <div className="font-mono text-[10.5px] text-[#7d90a3] mt-1">
                    {log.actor} · {log.timestamp}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {activeAudit && (
            <div className="lg:col-span-7 bg-[#1c2228] border border-[#2e3742] rounded-lg p-5 space-y-4">
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#2e3742]">
                <div>
                  <div className="font-mono text-xs text-[#4db1ff]">
                    {activeAudit.id} · {activeAudit.tcode} · Entity {activeAudit.entity}
                  </div>
                  <h2 className="text-sm font-bold text-white mt-1">{activeAudit.summary}</h2>
                  <div className="text-[11px] font-mono text-[#8fa1b3] mt-0.5">
                    Actor: {activeAudit.actor} ({activeAudit.role}) · {activeAudit.timestamp}
                  </div>
                </div>
                <ObjectStatus
                  label={activeAudit.action}
                  tone={activeAudit.action === 'BLOCK_403' ? 'negative' : 'info'}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="text-xs font-mono font-semibold text-[#f87171] mb-2">
                    Before Snapshot (JSON)
                  </div>
                  <pre className="p-3.5 bg-[#12171c] border border-[#ef4444]/30 rounded-[6px] text-[11px] font-mono text-[#fecaca] overflow-x-auto leading-relaxed min-h-[180px]">
                    {JSON.stringify(activeAudit.beforeJson, null, 2)}
                  </pre>
                </div>
                <div>
                  <div className="text-xs font-mono font-semibold text-[#34d399] mb-2">
                    After Snapshot (JSON)
                  </div>
                  <pre className="p-3.5 bg-[#12171c] border border-[#10b981]/30 rounded-[6px] text-[11px] font-mono text-[#a7f3d0] overflow-x-auto leading-relaxed min-h-[180px]">
                    {JSON.stringify(activeAudit.afterJson, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* ---------- 6.2 FIT_GAP_62: Complete 62-Feature S/4HANA Fit/Gap Map ---------- */
const FitGapMap62Screen: React.FC = () => {
  const { navigate } = useQM();
  const [query, setQuery] = useState('');
  const [classFilter, setClassFilter] = useState<'ALL' | ClassificationBadge>('ALL');
  const [spaceFilter, setSpaceFilter] = useState<'ALL' | SpaceId>('ALL');

  const counts = {
    total: FEATURE_MAP_62.length,
    s4Native: FEATURE_MAP_62.filter((f) => f.classification === 'SAP S/4HANA Native').length,
    erpNative: FEATURE_MAP_62.filter((f) => f.classification === 'SAP ERP Native').length,
    customZRap: FEATURE_MAP_62.filter((f) => f.classification === 'Clean-Core Custom (Z-RAP)').length,
  };

  const filtered = FEATURE_MAP_62.filter((row) => {
    const matchClass = classFilter === 'ALL' || row.classification === classFilter;
    const matchSpace = spaceFilter === 'ALL' || row.spaceId === spaceFilter;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      String(row.no).includes(q) ||
      row.legacyScreen.toLowerCase().includes(q) ||
      row.sapTarget.toLowerCase().includes(q) ||
      row.legacyModule.toLowerCase().includes(q) ||
      row.notes.toLowerCase().includes(q);
    return matchClass && matchSpace && matchQuery;
  });

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1 className="text-xl font-bold text-white">Complete 62-Feature S/4HANA Fit/Gap Map</h1>
          <ClassificationTag type="Clean-Core Custom (Z-RAP)" />
        </div>
        <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
          FIT_GAP_62 · Every Legacy QC Screen Mapped to SAP S/4HANA Target with Direct Click-to-Open Navigation
        </p>
      </div>

      {/* Summary Counts */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <button
          onClick={() => setClassFilter('ALL')}
          className={`p-4 rounded-lg border text-left cursor-pointer transition-colors ${
            classFilter === 'ALL' ? 'bg-[#1c2228] border-[#0070F2]' : 'bg-[#1c2228] border-[#2e3742]'
          }`}
        >
          <div className="text-xs text-[#8fa1b3]">Total Legacy Screens Mapped</div>
          <div className="font-mono text-2xl font-bold text-white tabular-nums mt-1">{counts.total} / 62</div>
        </button>
        <button
          onClick={() => setClassFilter('SAP S/4HANA Native')}
          className={`p-4 rounded-lg border text-left cursor-pointer transition-colors ${
            classFilter === 'SAP S/4HANA Native' ? 'bg-[#1c2228] border-[#0070F2]' : 'bg-[#1c2228] border-[#2e3742]'
          }`}
        >
          <div className="text-xs text-[#4db1ff]">SAP S/4HANA Native (Fiori)</div>
          <div className="font-mono text-2xl font-bold text-white tabular-nums mt-1">{counts.s4Native}</div>
        </button>
        <button
          onClick={() => setClassFilter('SAP ERP Native')}
          className={`p-4 rounded-lg border text-left cursor-pointer transition-colors ${
            classFilter === 'SAP ERP Native' ? 'bg-[#1c2228] border-[#0070F2]' : 'bg-[#1c2228] border-[#2e3742]'
          }`}
        >
          <div className="text-xs text-[#c5d0dc]">SAP ERP Native (GUI / T-Code)</div>
          <div className="font-mono text-2xl font-bold text-white tabular-nums mt-1">{counts.erpNative}</div>
        </button>
        <button
          onClick={() => setClassFilter('Clean-Core Custom (Z-RAP)')}
          className={`p-4 rounded-lg border text-left cursor-pointer transition-colors ${
            classFilter === 'Clean-Core Custom (Z-RAP)' ? 'bg-[#1c2228] border-[#f59e0b]' : 'bg-[#1c2228] border-[#2e3742]'
          }`}
        >
          <div className="text-xs text-[#fbbf24]">Clean-Core Custom (Z-RAP)</div>
          <div className="font-mono text-2xl font-bold text-white tabular-nums mt-1">{counts.customZRap}</div>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative w-72">
            <Search className="w-3.5 h-3.5 text-[#7d90a3] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search screen #, legacy name, T-Code..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#1c2228] border border-[#2e3742] focus:border-[#0070F2] rounded-[6px] text-white outline-none"
            />
          </div>
          <select
            value={spaceFilter}
            onChange={(e) => setSpaceFilter(e.target.value as 'ALL' | SpaceId)}
            className="px-3 py-1.5 text-xs bg-[#1c2228] border border-[#2e3742] rounded-[6px] text-white"
          >
            <option value="ALL">All Spaces (0–6)</option>
            <option value="space-0">0. My Home & Overviews</option>
            <option value="space-1">1. QM Master Data & Planning</option>
            <option value="space-2">2. Goods Movement & Lots</option>
            <option value="space-3">3. Tech Execution</option>
            <option value="space-4">4. Engineer, Inbox & CAPA</option>
            <option value="space-5">5. Custom Z-RAP Extensions</option>
            <option value="space-6">6. System Admin & Map</option>
          </select>
        </div>
        <span className="text-xs font-mono text-[#8fa1b3]">
          Showing {filtered.length} of 62 features
        </span>
      </div>

      {/* 62-Row Interactive Table */}
      <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                <th className="py-2.5 px-3 font-medium w-12">#</th>
                <th className="py-2.5 px-3 font-medium">Legacy QC Screen</th>
                <th className="py-2.5 px-3 font-medium">Fit / Gap Classification</th>
                <th className="py-2.5 px-3 font-medium">S/4HANA Target App / T-Code</th>
                <th className="py-2.5 px-3 font-medium">Space & Architectural Notes</th>
                <th className="py-2.5 px-4 font-medium text-right">Navigate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2e3742]/70">
              {filtered.map((row) => (
                <tr key={row.no} className="hover:bg-[#232b33]/70">
                  <td className="py-2.5 px-3 font-mono text-[#7d90a3] tabular-nums">
                    {String(row.no).padStart(2, '0')}
                  </td>
                  <td className="py-2.5 px-3">
                    <div className="font-medium text-white">{row.legacyScreen}</div>
                    <div className="text-[11px] text-[#7d90a3]">{row.legacyModule}</div>
                  </td>
                  <td className="py-2.5 px-3">
                    <ClassificationTag type={row.classification} />
                  </td>
                  <td className="py-2.5 px-3 font-mono text-[#4db1ff]">{row.sapTarget}</td>
                  <td className="py-2.5 px-3">
                    <div className="text-[#c5d0dc]">{row.notes}</div>
                    <div className="text-[11px] text-[#7d90a3] font-mono mt-0.5">{row.spaceLabel}</div>
                  </td>
                  <td className="py-2.5 px-4 text-right">
                    <button
                      onClick={() => navigate(row.route)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium bg-[#232b33] hover:bg-[#0070F2] text-white border border-[#2e3742] rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Open
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
