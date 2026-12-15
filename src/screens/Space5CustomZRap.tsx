import React, { useEffect, useState } from 'react';
import {
  Lock,
  Unlock,
  GitBranch,
  Search,
  Copy,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Download,
  X,
  ArrowRight,
  Clock,
  Calculator,
  Plus,
} from 'lucide-react';
import { useQM } from '../context/QMContext';
import { ClassificationTag, ObjectStatus } from '../components/BadgeTag';
import { DEFECT_GENEALOGY_5 } from '../data/seedData';

export const Space5CustomZRap: React.FC = () => {
  const { route } = useQM();
  if (route.screenId === 'zqc-eval-setup') {
    return <EvalSetupSuiteScreen initialTab={route.subTab} />;
  }
  if (route.screenId === 'zqc-perf-rpt') {
    return <PerformanceAndSoDScreen initialTab={route.subTab} />;
  }
  return <FourGateTraceabilityScreen />;
};

/* ---------- 5.1 ZQC_GATE_LOT: 4-Gate Traceability & Final AQL ---------- */
const FourGateTraceabilityScreen: React.FC = () => {
  const { gateLot, updateGateLot, requestAqlOverrideWf121, activeUser, businessRoles } = useQM();
  const [traceModalOpen, setTraceModalOpen] = useState(false);
  const [overrideReason, setOverrideReason] = useState(
    '100% containment sort completed; 12 defective runner units removed to WH-REJ. Re-audit sample n=80 passed with 0 defects.'
  );
  const [activeGateDetail, setActiveGateDetail] = useState<'g1' | 'g2' | 'g3' | 'g4'>('g4');

  const canApprove121 = Boolean(
    businessRoles.find((r) => r.roleKey === activeUser.roleKey)?.canApproveWf121
  );

  const handleDefectSlider = (val: number) => {
    const locked = val >= gateLot.finalAql.re;
    updateGateLot((curr) => ({
      ...curr,
      finalAql: {
        ...curr.finalAql,
        defectsFound: val,
        dispatchLocked: locked,
        overrideApprovedWf121: locked ? false : curr.finalAql.overrideApprovedWf121,
      },
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-xl font-bold text-white">4-Gate Lot Traceability & Final AQL</h1>
            <ClassificationTag type="Clean-Core Custom (Z-RAP)" />
          </div>
          <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
            ZQC_GATE_LOT · Cut Panel ← ICI → Canopy (Server Clock + Disp) → End Line → FGI / Final AQL Dispatch Lock
          </p>
        </div>
        <button
          onClick={() => setTraceModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] whitespace-nowrap cursor-pointer"
        >
          <GitBranch className="w-3.5 h-3.5" />
          Trace 5 Random Defects (Backward Genealogy)
        </button>
      </div>

      {/* Lot Header Strip */}
      <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-4 grid grid-cols-2 sm:grid-cols-5 gap-4 text-xs">
        <div>
          <div className="text-[#8fa1b3]">Trace ID</div>
          <div className="font-mono font-bold text-[#4db1ff] mt-0.5">{gateLot.traceId}</div>
        </div>
        <div>
          <div className="text-[#8fa1b3]">Production Order</div>
          <div className="font-mono font-semibold text-white mt-0.5">{gateLot.productionOrder}</div>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <div className="text-[#8fa1b3]">Product</div>
          <div className="font-medium text-white mt-0.5 truncate">{gateLot.productType}</div>
        </div>
        <div>
          <div className="text-[#8fa1b3]">Lot Quantity</div>
          <div className="font-mono font-bold text-white tabular-nums mt-0.5">
            {gateLot.lotQty.toLocaleString()} EA
          </div>
        </div>
        <div className="text-right">
          <div className="text-[#8fa1b3] mb-1">PGI Dispatch Gate</div>
          <ObjectStatus
            label={gateLot.finalAql.dispatchLocked ? 'DISPATCH LOCKED' : 'PGI RELEASED'}
            tone={gateLot.finalAql.dispatchLocked ? 'negative' : 'positive'}
          />
        </div>
      </div>

      {/* Visual 4-Gate Chain */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3.5">
        {[
          {
            id: 'g1' as const,
            step: 'Gate 1 · Cut Panel ← ICI',
            title: `ICI Lot ${gateLot.iciLotId}`,
            metric: `Bundle ${gateLot.cutPanelBatch}`,
            sub: gateLot.iciVendorRoll,
            status: 'VERIFIED',
            tone: 'positive' as const,
          },
          {
            id: 'g2' as const,
            step: 'Gate 2 · Canopy Station',
            title: `${gateLot.canopyPassed} Pass / ${gateLot.canopyRejected} Rej`,
            metric: gateLot.canopyDisposition,
            sub: `Server Clock: ${gateLot.canopyServerClock}`,
            status: 'CLOCK LOCKED',
            tone: 'info' as const,
          },
          {
            id: 'g3' as const,
            step: 'Gate 3 · End Line QC',
            title: `${gateLot.endLinePassed} Pass / ${gateLot.endLineRejected} Rej`,
            metric: 'Yield 99.3%',
            sub: 'Escapes tracked to Gate 2 operators',
            status: 'PASSED',
            tone: 'positive' as const,
          },
          {
            id: 'g4' as const,
            step: 'Gate 4 · FGI & Final AQL',
            title: `Code ${gateLot.finalAql.codeLetter} · n=${gateLot.finalAql.sampleSize}`,
            metric: `Defects: ${gateLot.finalAql.defectsFound} (Ac ${gateLot.finalAql.ac} / Re ${gateLot.finalAql.re})`,
            sub: gateLot.finalAql.overrideApprovedWf121
              ? 'WF 121 Override Approved'
              : gateLot.finalAql.dispatchLocked
              ? 'PGI Blocked by ISO 2859-1 Lock'
              : 'Conforms to AQL 1.5',
            status: gateLot.finalAql.dispatchLocked ? 'AQL LOCKED' : 'AQL CLEAR',
            tone: gateLot.finalAql.dispatchLocked ? ('negative' as const) : ('positive' as const),
          },
        ].map((g) => (
          <button
            key={g.id}
            onClick={() => setActiveGateDetail(g.id)}
            className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
              activeGateDetail === g.id
                ? 'bg-[#222a33] border-[#0070F2]'
                : 'bg-[#1c2228] border-[#2e3742] hover:border-[#4db1ff]/50'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-mono text-[11px] text-[#4db1ff]">{g.step}</span>
              <ObjectStatus label={g.status} tone={g.tone} />
            </div>
            <div className="text-sm font-bold text-white font-mono tabular-nums">{g.title}</div>
            <div className="text-xs text-[#c5d0dc] mt-1">{g.metric}</div>
            <div className="text-[11px] text-[#8fa1b3] mt-2 font-mono truncate">{g.sub}</div>
          </button>
        ))}
      </div>

      {/* Final AQL Dispatch Lock & WF 121 Override Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              {gateLot.finalAql.dispatchLocked ? (
                <Lock className="w-4 h-4 text-[#f87171]" />
              ) : (
                <Unlock className="w-4 h-4 text-[#34d399]" />
              )}
              ISO 2859-1 Final AQL Dispatch Lock Simulation
            </h2>
            <span className="font-mono text-xs text-[#9fb0c2]">
              AQL {gateLot.finalAql.aql} · Ac ≤ {gateLot.finalAql.ac} / Re ≥ {gateLot.finalAql.re}
            </span>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-[#9fb0c2]">Final AQL Sample Defects Found (n = {gateLot.finalAql.sampleSize})</span>
              <span className="font-mono font-bold text-white tabular-nums">
                {gateLot.finalAql.defectsFound} defects
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={10}
              value={gateLot.finalAql.defectsFound}
              onChange={(e) => handleDefectSlider(Number(e.target.value))}
              className="w-full accent-[#0070F2] cursor-pointer"
            />
          </div>

          <div
            className={`p-3.5 rounded-[6px] border text-xs ${
              gateLot.finalAql.dispatchLocked
                ? 'bg-[#2a1518] border-[#ef4444]/40 text-[#fecaca]'
                : 'bg-[#10261f] border-[#10b981]/40 text-[#a7f3d0]'
            }`}
          >
            {gateLot.finalAql.dispatchLocked
              ? `PGI Dispatch Lock ENGAGED: ${gateLot.finalAql.defectsFound} defects ≥ Reject Threshold (${gateLot.finalAql.re}). Delivery VL02N is blocked until QA Manager approves WF 121 Override.`
              : gateLot.finalAql.overrideApprovedWf121
              ? `Dispatch Lock RELEASED via WF 121 Override: "${gateLot.finalAql.overrideReason}"`
              : `Dispatch CLEAR: ${gateLot.finalAql.defectsFound} defects ≤ Acceptance Threshold (${gateLot.finalAql.ac}). Ready for outbound shipping.`}
          </div>
        </div>

        {/* WF 121 Override Workflow */}
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">AQL Override Workflow (WF 121)</h2>
            <ObjectStatus
              label={canApprove121 ? 'DIRECT QA MGR APPROVAL' : 'ROUTES TO F0862 INBOX'}
              tone={canApprove121 ? 'positive' : 'warning'}
            />
          </div>
          <p className="text-xs text-[#9fb0c2]">
            Active User: <strong className="text-white">{activeUser.name}</strong> ({activeUser.roleLabel}).{' '}
            {canApprove121
              ? 'Your role holds direct WF 121 override authority to unlock PGI immediately.'
              : 'Submitting routes a WF 121 approval task to QA Manager in My Inbox (F0862).'}
          </p>
          <textarea
            rows={3}
            value={overrideReason}
            onChange={(e) => setOverrideReason(e.target.value)}
            className="w-full p-2.5 text-xs bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
          />
          <div className="flex items-center justify-end gap-2">
            <button
              onClick={() => setTraceModalOpen(true)}
              className="px-3 py-2 text-xs bg-[#232b33] hover:bg-[#2c3640] text-white border border-[#2e3742] rounded-[6px] cursor-pointer"
            >
              Trace 5 Random Defects
            </button>
            <button
              disabled={!gateLot.finalAql.dispatchLocked}
              onClick={() => requestAqlOverrideWf121(overrideReason)}
              className={`px-4 py-2 text-xs font-medium rounded-[6px] cursor-pointer ${
                gateLot.finalAql.dispatchLocked
                  ? 'bg-[#0070F2] hover:bg-[#005ec9] text-white'
                  : 'bg-[#232b33] text-[#6f8295] cursor-not-allowed'
              }`}
            >
              {canApprove121 ? 'Approve WF 121 & Unlock Dispatch' : 'Submit WF 121 Override Request'}
            </button>
          </div>
        </div>
      </div>

      {/* Trace 5 Random Defects Backward Genealogy Modal */}
      {traceModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-5xl bg-[#1c2228] border border-[#2e3742] rounded-lg shadow-2xl overflow-hidden">
            <div className="px-5 py-3.5 bg-[#161c22] border-b border-[#2e3742] flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">
                  Backward Genealogy: Trace 5 Random Defects (Gate 4 → Gate 3 → Gate 2 → Cut Panel → Gate 1 ICI)
                </h3>
                <p className="text-[11px] font-mono text-[#8fa1b3] mt-0.5">
                  Trace {gateLot.traceId} · FGI Lot {gateLot.fgiLotId} · Authoritative Server-Clocked Lineage
                </p>
              </div>
              <button
                onClick={() => setTraceModalOpen(false)}
                className="p-1.5 text-[#9fb0c2] hover:text-white hover:bg-[#232b33] rounded-[6px] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 overflow-x-auto max-h-[75vh]">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                    <th className="py-2.5 px-3 font-medium"># / Unit Tag</th>
                    <th className="py-2.5 px-3 font-medium">Gate 4: Final AQL Defect</th>
                    <th className="py-2.5 px-3 font-medium">Gate 3: End Line</th>
                    <th className="py-2.5 px-3 font-medium">Gate 2: Canopy (Server Clock)</th>
                    <th className="py-2.5 px-3 font-medium">Cut Panel Bundle</th>
                    <th className="py-2.5 px-3 font-medium">Gate 1: ICI Fabric Roll & Vendor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2e3742]/70">
                  {DEFECT_GENEALOGY_5.map((d) => (
                    <tr key={d.sampleNo} className="hover:bg-[#232b33]/70">
                      <td className="py-2.5 px-3 font-mono text-[#4db1ff] whitespace-nowrap">
                        #{d.sampleNo} · {d.serialTag}
                      </td>
                      <td className="py-2.5 px-3 text-[#f87171] font-medium">{d.finalAqlDefect}</td>
                      <td className="py-2.5 px-3">
                        <div className="font-mono text-white">{d.endLineStation}</div>
                        <div className="text-[11px] text-[#8fa1b3]">{d.endLineInspector}</div>
                      </td>
                      <td className="py-2.5 px-3">
                        <div className="text-white">{d.canopyOperator}</div>
                        <div className="font-mono text-[11px] text-[#34d399]">{d.canopyServerTimestamp}</div>
                      </td>
                      <td className="py-2.5 px-3 font-mono text-[#c5d0dc]">{d.cutPanelBundle}</td>
                      <td className="py-2.5 px-3">
                        <div className="font-mono text-white">{d.iciLotId} · {d.fabricRollNo}</div>
                        <div className="text-[11px] text-[#8fa1b3]">{d.vendorName}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------- 5.2 ZQC_EVAL_SETUP: 11-Tab Workforce & Setup Suite ---------- */
type SetupTab =
  | 'inspectors'
  | 'groups'
  | 'branches'
  | 'designations'
  | 'product-types'
  | 'gate-rules'
  | 'shift-lock'
  | 'standards'
  | 'target-calc'
  | 'rates'
  | 'splits';

const EvalSetupSuiteScreen: React.FC<{ initialTab?: string }> = ({ initialTab }) => {
  const { qcRates, duplicateQcRate, splits, showToast } = useQM();
  const [tab, setTab] = useState<SetupTab>((initialTab as SetupTab) || 'inspectors');

  // Local interactive states for setup tables
  const [inspectors, setInspectors] = useState([
    { empId: 'EMP-3081', name: 'Ruwan Fernando', group: 'GRP-FGI-01', branch: 'Colombo Plant A', designation: 'Senior QC Inspector', shift: 'SH-A', active: true },
    { empId: 'EMP-3094', name: 'Sanduni Wijesinghe', group: 'GRP-FGI-01', branch: 'Colombo Plant A', designation: 'QC Inspector Gr-II', shift: 'SH-A', active: true },
    { empId: 'EMP-3102', name: 'Chathura Madushan', group: 'GRP-CAN-02', branch: 'Colombo Plant A', designation: 'QC Inspector Gr-I', shift: 'SH-B', active: true },
    { empId: 'EMP-3118', name: 'Ishara Lakmali', group: 'GRP-END-01', branch: 'Gampaha Plant B', designation: 'Night QC Specialist', shift: 'SH-C', active: true },
  ]);
  const [newInspName, setNewInspName] = useState('');

  // Shift-Gate 1:1 Lock interactive state
  const [shiftLocks, setShiftLocks] = useState([
    { id: 'LK-1', empId: 'EMP-3081', inspector: 'Ruwan Fernando', shift: 'SH-A (06:00–14:00)', gate: 'Gate 4: FGI' },
    { id: 'LK-2', empId: 'EMP-3094', inspector: 'Sanduni Wijesinghe', shift: 'SH-A (06:00–14:00)', gate: 'Gate 4: FGI' },
    { id: 'LK-3', empId: 'EMP-3102', inspector: 'Chathura Madushan', shift: 'SH-B (14:00–22:00)', gate: 'Gate 2: Canopy' },
    { id: 'LK-4', empId: 'EMP-3118', inspector: 'Ishara Lakmali', shift: 'SH-C (22:00–06:00)', gate: 'Gate 3: End Line' },
  ]);
  const [lockEmp, setLockEmp] = useState('EMP-3081|Ruwan Fernando');
  const [lockShift, setLockShift] = useState('SH-A (06:00–14:00)');
  const [lockGate, setLockGate] = useState('Gate 2: Canopy');
  const [lockConflict, setLockConflict] = useState<string | null>(null);

  // Target Calc interactive state
  const [calcNetMins, setCalcNetMins] = useState(450);
  const [calcStdPerHr, setCalcStdPerHr] = useState(80);
  const [calcComplexity, setCalcComplexity] = useState(1.0);
  const computedTarget = Math.round((calcNetMins / 60) * calcStdPerHr * calcComplexity);

  useEffect(() => {
    if (initialTab) setTab(initialTab as SetupTab);
  }, [initialTab]);

  const handleAssignLock = (e: React.FormEvent) => {
    e.preventDefault();
    const [empId, inspector] = lockEmp.split('|');
    const existing = shiftLocks.find((l) => l.empId === empId && l.shift === lockShift);
    if (existing) {
      const msg = `1:1 Shift-Gate Lock Violation: ${inspector} (${empId}) is already locked to ${existing.gate} on ${lockShift}. Release existing lock first.`;
      setLockConflict(msg);
      showToast('1:1 Shift-Gate Lock conflict blocked', 'error');
      return;
    }
    setLockConflict(null);
    setShiftLocks((prev) => [
      { id: `LK-${Date.now().toString().slice(-3)}`, empId, inspector, shift: lockShift, gate: lockGate },
      ...prev,
    ]);
    showToast(`Locked ${inspector} to ${lockGate} for ${lockShift}`, 'success');
  };

  const tabs: { id: SetupTab; label: string }[] = [
    { id: 'inspectors', label: '1. Inspectors' },
    { id: 'groups', label: '2. Groups' },
    { id: 'branches', label: '3. Branches' },
    { id: 'designations', label: '4. Designations' },
    { id: 'product-types', label: '5. Product Types' },
    { id: 'gate-rules', label: '6. Gate Type Rules' },
    { id: 'shift-lock', label: '7. Shift-Gate 1:1 Lock' },
    { id: 'standards', label: '8. Standards WF 120' },
    { id: 'target-calc', label: '9. Target Calc' },
    { id: 'rates', label: '10. QC Rate Master' },
    { id: 'splits', label: '11. Split Records' },
  ];

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1 className="text-xl font-bold text-white">QC Evaluation Workforce & Setup Suite</h1>
          <ClassificationTag type="Clean-Core Custom (Z-RAP)" />
        </div>
        <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
          ZQC_EVAL_SETUP · 11 Clean-Core RAP Modules for Workforce, Shift-Gate 1:1 Locks, WF 120 Standards, Rates & Split Ledger
        </p>
      </div>

      {/* 11 Interactive Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1.5 bg-[#161c22] border border-[#2e3742] rounded-[8px]">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-2.5 py-1.5 text-[11.5px] font-medium rounded-[5px] whitespace-nowrap cursor-pointer transition-colors ${
              tab === t.id ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white hover:bg-[#232b33]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {tab === 'inspectors' && (
        <div className="space-y-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newInspName.trim()) return;
              setInspectors((prev) => [
                {
                  empId: `EMP-${Math.floor(3200 + Math.random() * 700)}`,
                  name: newInspName.trim(),
                  group: 'GRP-CAN-02',
                  branch: 'Colombo Plant A',
                  designation: 'QC Inspector Gr-I',
                  shift: 'SH-A',
                  active: true,
                },
                ...prev,
              ]);
              setNewInspName('');
              showToast('Added inspector to ZQC_EVAL_SETUP roster', 'success');
            }}
            className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-4 flex flex-wrap gap-3 items-end"
          >
            <div className="flex-1 min-w-[220px]">
              <label className="block text-[11px] text-[#8fa1b3] mb-1">Add New QC Inspector</label>
              <input
                type="text"
                value={newInspName}
                onChange={(e) => setNewInspName(e.target.value)}
                placeholder="Full Name (e.g. Kavinda Rathnayake)"
                className="w-full px-3 py-1.5 text-xs bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Inspector
            </button>
          </form>

          <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                  <th className="py-2.5 px-4 font-medium">Emp ID</th>
                  <th className="py-2.5 px-3 font-medium">Inspector Name</th>
                  <th className="py-2.5 px-3 font-medium">Group / Branch</th>
                  <th className="py-2.5 px-3 font-medium">Designation</th>
                  <th className="py-2.5 px-3 font-medium">Default Shift</th>
                  <th className="py-2.5 px-4 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2e3742]/70">
                {inspectors.map((i) => (
                  <tr key={i.empId} className="hover:bg-[#232b33]/70">
                    <td className="py-2.5 px-4 font-mono text-[#4db1ff]">{i.empId}</td>
                    <td className="py-2.5 px-3 text-white font-medium">{i.name}</td>
                    <td className="py-2.5 px-3 text-[#c5d0dc]">{i.group} · {i.branch}</td>
                    <td className="py-2.5 px-3 text-[#9fb0c2]">{i.designation}</td>
                    <td className="py-2.5 px-3 font-mono text-white">{i.shift}</td>
                    <td className="py-2.5 px-4 text-right">
                      <ObjectStatus label={i.active ? 'ACTIVE' : 'INACTIVE'} tone="positive" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'groups' && (
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                <th className="py-2.5 px-4 font-medium">Group Code</th>
                <th className="py-2.5 px-3 font-medium">Group Name</th>
                <th className="py-2.5 px-3 font-medium">Supervisor</th>
                <th className="py-2.5 px-4 font-medium text-right">Headcount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2e3742]/70">
              {[
                { code: 'GRP-FGI-01', name: 'Final AQL & Packing Inspection', sup: 'Nimali Silva', count: 8 },
                { code: 'GRP-CAN-02', name: 'Canopy Stitching Inline QC', sup: 'Nimali Silva', count: 12 },
                { code: 'GRP-END-01', name: 'End Line Assembly QC', sup: 'S. Gunasekara', count: 10 },
                { code: 'GRP-SQI-01', name: 'Injection Molding Cavity QC', sup: 'M. Jayasinghe', count: 6 },
              ].map((g) => (
                <tr key={g.code}>
                  <td className="py-2.5 px-4 font-mono text-[#4db1ff]">{g.code}</td>
                  <td className="py-2.5 px-3 text-white font-medium">{g.name}</td>
                  <td className="py-2.5 px-3 text-[#c5d0dc]">{g.sup}</td>
                  <td className="py-2.5 px-4 text-right font-mono tabular-nums text-white">{g.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'branches' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { code: 'BR-CMB-A', name: 'Colombo Plant A (Main Assembly)', plant: 'SAP Plant 1000', lines: '14 Lines · 4 Gates' },
            { code: 'BR-GMP-B', name: 'Gampaha Plant B (Molding & Folding)', plant: 'SAP Plant 1100', lines: '8 Lines · 16 Injection Presses' },
            { code: 'BR-KTY-C', name: 'Katunayake Export Consolidation', plant: 'SAP Plant 1200', lines: 'Final AQL & Container Audit' },
          ].map((b) => (
            <div key={b.code} className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-4 text-xs">
              <div className="font-mono text-[#4db1ff]">{b.code} · {b.plant}</div>
              <div className="text-sm font-semibold text-white mt-1">{b.name}</div>
              <div className="text-[#8fa1b3] mt-2">{b.lines}</div>
            </div>
          ))}
        </div>
      )}

      {tab === 'designations' && (
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                <th className="py-2.5 px-4 font-medium">Grade</th>
                <th className="py-2.5 px-3 font-medium">Designation</th>
                <th className="py-2.5 px-3 font-medium">Eligible Gates</th>
                <th className="py-2.5 px-4 font-medium text-right">Night Allowance (LKR)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2e3742]/70">
              {[
                { grade: 'QC-G1', title: 'QC Trainee / Junior Inspector', gates: 'Gate 2 (Canopy)', allow: '450' },
                { grade: 'QC-G2', title: 'QC Inspector Grade I', gates: 'Gate 1, Gate 2, Gate 3', allow: '650' },
                { grade: 'QC-G3', title: 'Senior Final AQL Inspector', gates: 'All 4 Gates + Final AQL', allow: '850' },
                { grade: 'QC-SUP', title: 'QC Floor Supervisor (SoD Verifier)', gates: 'Reject Verification & WF 120', allow: '1,200' },
              ].map((d) => (
                <tr key={d.grade}>
                  <td className="py-2.5 px-4 font-mono text-[#4db1ff]">{d.grade}</td>
                  <td className="py-2.5 px-3 text-white font-medium">{d.title}</td>
                  <td className="py-2.5 px-3 text-[#c5d0dc]">{d.gates}</td>
                  <td className="py-2.5 px-4 text-right font-mono tabular-nums text-white">{d.allow}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'product-types' && (
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                <th className="py-2.5 px-4 font-medium">Product Type</th>
                <th className="py-2.5 px-3 font-medium">Complexity Factor</th>
                <th className="py-2.5 px-3 font-medium">Default Final AQL</th>
                <th className="py-2.5 px-4 font-medium text-right">Mandatory Gates</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2e3742]/70">
              {[
                { pt: 'Executive Auto-Open 23"', factor: '1.00×', aql: 'ISO GII · AQL 1.5', gates: 'ICI → Canopy → End Line → FGI' },
                { pt: '3-Fold Compact 21"', factor: '1.15×', aql: 'ISO GII · AQL 1.5', gates: 'ICI → Canopy → End Line → FGI' },
                { pt: 'Golf Double-Canopy 30"', factor: '1.35×', aql: 'ISO GIII · AQL 1.0', gates: 'ICI → Canopy → End Line → FGI' },
                { pt: 'Injection Handle Sub-Assy', factor: '0.75×', aql: 'FIXED-100 (8-Cav)', gates: 'SQI Machine QC' },
              ].map((p) => (
                <tr key={p.pt}>
                  <td className="py-2.5 px-4 text-white font-medium">{p.pt}</td>
                  <td className="py-2.5 px-3 font-mono text-[#4db1ff]">{p.factor}</td>
                  <td className="py-2.5 px-3 font-mono text-[#c5d0dc]">{p.aql}</td>
                  <td className="py-2.5 px-4 text-right font-mono text-[#9fb0c2]">{p.gates}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'gate-rules' && (
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                <th className="py-2.5 px-4 font-medium">Gate</th>
                <th className="py-2.5 px-3 font-medium">Server Clock Mandatory</th>
                <th className="py-2.5 px-3 font-medium">SoD Reject Verify</th>
                <th className="py-2.5 px-4 font-medium">Dispatch / Downstream Lock Rule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2e3742]/70">
              {[
                { gate: 'Gate 1: ICI / Cut Panel', clock: 'Required', sod: 'Yes (HTTP 403)', rule: 'Blocks fabric issue to cutting if GSM/Hydro fails' },
                { gate: 'Gate 2: Canopy Station', clock: 'Required (Anti-Tamper)', sod: 'Yes (HTTP 403)', rule: 'Logs operator disposition & tracks escapes to Gate 3' },
                { gate: 'Gate 3: End Line', clock: 'Required', sod: 'Yes (HTTP 403)', rule: 'Captures escaped canopy defects for Escape Rate KPI' },
                { gate: 'Gate 4: FGI / Final AQL', clock: 'Required', sod: 'Yes (HTTP 403)', rule: 'Engages ISO 2859-1 Dispatch Lock (WF 121 override req)' },
              ].map((r) => (
                <tr key={r.gate}>
                  <td className="py-2.5 px-4 font-mono text-[#4db1ff]">{r.gate}</td>
                  <td className="py-2.5 px-3 text-[#34d399] font-mono">{r.clock}</td>
                  <td className="py-2.5 px-3 text-white font-mono">{r.sod}</td>
                  <td className="py-2.5 px-4 text-[#c5d0dc]">{r.rule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'shift-lock' && (
        <div className="space-y-4">
          <form
            onSubmit={handleAssignLock}
            className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-4 grid grid-cols-1 md:grid-cols-4 gap-3 items-end"
          >
            <div>
              <label className="block text-[11px] text-[#8fa1b3] mb-1">Inspector</label>
              <select
                value={lockEmp}
                onChange={(e) => setLockEmp(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
              >
                <option value="EMP-3081|Ruwan Fernando">EMP-3081 · Ruwan Fernando</option>
                <option value="EMP-3094|Sanduni Wijesinghe">EMP-3094 · Sanduni Wijesinghe</option>
                <option value="EMP-3102|Chathura Madushan">EMP-3102 · Chathura Madushan</option>
                <option value="EMP-3118|Ishara Lakmali">EMP-3118 · Ishara Lakmali</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] text-[#8fa1b3] mb-1">Shift</label>
              <select
                value={lockShift}
                onChange={(e) => setLockShift(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
              >
                <option>SH-A (06:00–14:00)</option>
                <option>SH-B (14:00–22:00)</option>
                <option>SH-C (22:00–06:00)</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] text-[#8fa1b3] mb-1">Target Gate (1:1 Lock)</label>
              <select
                value={lockGate}
                onChange={(e) => setLockGate(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
              >
                <option>Gate 1: ICI</option>
                <option>Gate 2: Canopy</option>
                <option>Gate 3: End Line</option>
                <option>Gate 4: FGI</option>
              </select>
            </div>
            <button
              type="submit"
              className="px-3 py-1.5 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] cursor-pointer"
            >
              Enforce 1:1 Lock
            </button>
          </form>

          {lockConflict && (
            <div className="p-3.5 bg-[#2a1518] border border-[#ef4444]/40 rounded-[6px] text-xs text-[#fecaca] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#f87171] shrink-0" />
              <span>{lockConflict}</span>
            </div>
          )}

          <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                  <th className="py-2.5 px-4 font-medium">Inspector</th>
                  <th className="py-2.5 px-3 font-medium">Shift</th>
                  <th className="py-2.5 px-3 font-medium">Locked Gate (1:1)</th>
                  <th className="py-2.5 px-4 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2e3742]/70">
                {shiftLocks.map((l) => (
                  <tr key={l.id}>
                    <td className="py-2.5 px-4 text-white font-medium">
                      <span className="font-mono text-[#4db1ff] mr-2">{l.empId}</span>
                      {l.inspector}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[#c5d0dc]">{l.shift}</td>
                    <td className="py-2.5 px-3">
                      <ObjectStatus label={`LOCKED · ${l.gate}`} tone="info" />
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <button
                        onClick={() => setShiftLocks((prev) => prev.filter((x) => x.id !== l.id))}
                        className="text-[11px] text-[#f87171] hover:underline cursor-pointer"
                      >
                        Release Lock
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'standards' && (
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                <th className="py-2.5 px-4 font-medium">Standard Code</th>
                <th className="py-2.5 px-3 font-medium">Product & Gate</th>
                <th className="py-2.5 px-3 font-medium text-right">Standard Pcs / Hr</th>
                <th className="py-2.5 px-4 font-medium text-right">WF 120 Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2e3742]/70">
              {[
                { code: 'ZQC_STD_CANOPY_23', label: 'Executive 23" · Gate 2 Canopy', rate: 78, status: 'Pending WF 120' },
                { code: 'ZQC_STD_ENDLINE_23', label: 'Executive 23" · Gate 3 End Line', rate: 84, status: 'Approved (WF 120)' },
                { code: 'ZQC_STD_FGI_23', label: 'Executive 23" · Gate 4 Final AQL', rate: 80, status: 'Approved (WF 120)' },
                { code: 'ZQC_STD_SQI_HDL', label: 'PP J-Handle · Gate 1 SQI', rate: 180, status: 'Approved (WF 120)' },
              ].map((s) => (
                <tr key={s.code}>
                  <td className="py-2.5 px-4 font-mono text-[#4db1ff]">{s.code}</td>
                  <td className="py-2.5 px-3 text-white font-medium">{s.label}</td>
                  <td className="py-2.5 px-3 text-right font-mono tabular-nums text-white">{s.rate} pcs/hr</td>
                  <td className="py-2.5 px-4 text-right">
                    <ObjectStatus label={s.status} tone={s.status.includes('Approved') ? 'positive' : 'warning'} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'target-calc' && (
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5 max-w-3xl space-y-4">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <Calculator className="w-4 h-4 text-[#4db1ff]" />
            Interactive Daily Quota Target Calculator (OP4A × WF 120)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block text-[#8fa1b3] mb-1">OP4A Net Shift Minutes</label>
              <input
                type="number"
                value={calcNetMins}
                onChange={(e) => setCalcNetMins(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 font-mono tabular-nums bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
              />
            </div>
            <div>
              <label className="block text-[#8fa1b3] mb-1">WF 120 Standard (pcs/hr)</label>
              <input
                type="number"
                value={calcStdPerHr}
                onChange={(e) => setCalcStdPerHr(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 font-mono tabular-nums bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
              />
            </div>
            <div>
              <label className="block text-[#8fa1b3] mb-1">Product Complexity Factor</label>
              <select
                value={calcComplexity}
                onChange={(e) => setCalcComplexity(Number(e.target.value))}
                className="w-full px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
              >
                <option value={0.75}>0.75× (Simple Sub-Assy)</option>
                <option value={1.0}>1.00× (Executive 23&quot;)</option>
                <option value={1.15}>1.15× (3-Fold Compact)</option>
                <option value={1.35}>1.35× (Golf Double-Canopy)</option>
              </select>
            </div>
          </div>
          <div className="p-4 bg-[#161c22] border border-[#0070F2]/50 rounded-[6px] flex items-center justify-between">
            <div className="text-xs text-[#9fb0c2]">
              Formula: ({calcNetMins}m / 60) × {calcStdPerHr} pcs/hr × {calcComplexity}×
            </div>
            <div className="font-mono text-2xl font-bold text-[#4db1ff] tabular-nums">
              {computedTarget.toLocaleString()} pcs / shift
            </div>
          </div>
        </div>
      )}

      {tab === 'rates' && (
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                  <th className="py-2.5 px-4 font-medium">Rate ID</th>
                  <th className="py-2.5 px-3 font-medium">Product Type / Gate</th>
                  <th className="py-2.5 px-3 font-medium">Shift</th>
                  <th className="py-2.5 px-3 font-medium text-right">Base Rate (LKR/pc)</th>
                  <th className="py-2.5 px-3 font-medium text-right">Escape Penalty (LKR)</th>
                  <th className="py-2.5 px-3 font-medium">Status</th>
                  <th className="py-2.5 px-4 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2e3742]/70">
                {qcRates.map((r) => (
                  <tr key={r.id} className="hover:bg-[#232b33]/70">
                    <td className="py-2.5 px-4 font-mono text-[#4db1ff]">{r.id}</td>
                    <td className="py-2.5 px-3">
                      <div className="text-white font-medium">{r.productType}</div>
                      <div className="text-[11px] text-[#8fa1b3]">{r.gate}</div>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[#c5d0dc]">{r.shiftType}</td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-white">
                      {r.baseRateLkr.toFixed(2)}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[#f87171]">
                      -{r.escapePenaltyLkr}
                    </td>
                    <td className="py-2.5 px-3">
                      <ObjectStatus label={r.status} tone={r.status === 'Active' ? 'positive' : 'warning'} />
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <button
                        onClick={() => duplicateQcRate(r.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium bg-[#232b33] hover:bg-[#0070F2] text-white border border-[#2e3742] rounded-[4px] cursor-pointer transition-colors"
                      >
                        <Copy className="w-3 h-3" />
                        Duplicate
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'splits' && (
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
          <div className="px-4 py-3 bg-[#161c22] border-b border-[#2e3742] text-xs text-[#9fb0c2] flex items-center justify-between">
            <span>Live QC Inspector Split Records (synced directly from F1685 Clean-Core Side-Panel)</span>
            <span className="font-mono text-[#4db1ff]">{splits.length} Records</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left">
                  <th className="py-2.5 px-4 font-medium">Split ID / Lot</th>
                  <th className="py-2.5 px-3 font-medium">Inspector</th>
                  <th className="py-2.5 px-3 font-medium">Gate</th>
                  <th className="py-2.5 px-3 font-medium text-right">Assigned / Inspected</th>
                  <th className="py-2.5 px-3 font-medium text-right">Rejects</th>
                  <th className="py-2.5 px-4 font-medium">Authoritative Server Clock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2e3742]/70">
                {splits.map((s) => (
                  <tr key={s.id} className="hover:bg-[#232b33]/70">
                    <td className="py-2.5 px-4 font-mono">
                      <div className="text-[#4db1ff]">{s.id}</div>
                      <div className="text-[11px] text-[#8fa1b3]">Lot {s.lotId}</div>
                    </td>
                    <td className="py-2.5 px-3 text-white font-medium">
                      {s.inspectorName}
                      <div className="font-mono text-[11px] text-[#7d90a3]">{s.inspectorId}</div>
                    </td>
                    <td className="py-2.5 px-3 text-[#c5d0dc]">{s.gate}</td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-white">
                      {s.assignedQty} / {s.inspectedQty}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[#f87171]">
                      {s.rejectsLogged}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-[11px] text-[#34d399]">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {s.serverStartTime}
                      </div>
                      <div className="text-[#8fa1b3]">→ {s.serverEndTime}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------- 5.3 ZQC_PERF_RPT: Verify Rejects (SoD 403), Escape Rate & 18-Col Report ---------- */
const PerformanceAndSoDScreen: React.FC<{ initialTab?: string }> = ({ initialTab }) => {
  const { rejectVerifications, verifyRejectItem, performanceRows, activeUser, users, showToast } = useQM();
  const [tab, setTab] = useState<'verify' | 'escape' | 'report18'>(
    initialTab === 'report18' ? 'report18' : initialTab === 'escape' ? 'escape' : 'verify'
  );
  const [verifierKey, setVerifierKey] = useState(`${activeUser.empId}|${activeUser.name}`);
  const [sodError, setSodError] = useState<string | null>(null);
  const [verifiedQtys, setVerifiedQtys] = useState<Record<string, number>>({});
  const [branchFilter, setBranchFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setVerifierKey(`${activeUser.empId}|${activeUser.name}`);
  }, [activeUser]);

  useEffect(() => {
    if (initialTab === 'verify' || initialTab === 'escape' || initialTab === 'report18') {
      setTab(initialTab);
    }
  }, [initialTab]);

  const handleVerifyClick = (id: string, action: 'Verified' | 'Disputed', fallbackQty: number) => {
    const [verifierEmpId, verifierName] = verifierKey.split('|');
    const qty = verifiedQtys[id] ?? fallbackQty;
    const res = verifyRejectItem(id, action, qty, verifierName, verifierEmpId);
    if (!res.ok && res.error403) {
      setSodError(res.error403);
    } else {
      setSodError(null);
    }
  };

  // Compute 18-column reconciled rows
  const reconciled18 = performanceRows
    .filter((r) => branchFilter === 'ALL' || r.branch === branchFilter)
    .filter(
      (r) =>
        !searchTerm.trim() ||
        r.inspector.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.empId.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .map((r, idx) => {
      const targetPct = (r.inspectedQty / Math.max(1, r.targetQty)) * 100;
      const accuracyPct = r.reportedRej > 0 ? (r.verifiedRej / r.reportedRej) * 100 : 100;
      const escapeRatePct = (r.escapedDefects / Math.max(1, r.inspectedQty)) * 100;
      const escapeScore = Math.max(0, 100 - escapeRatePct * 40);
      const weightedScore =
        accuracyPct * 0.4 + Math.min(110, targetPct) * 0.3 + escapeScore * 0.2 + 95 * 0.1;
      const payoutLkr = Math.max(
        0,
        Math.round(r.inspectedQty * r.baseRateLkr - r.escapedDefects * 350)
      );
      return {
        rowNo: idx + 1,
        ...r,
        targetPct,
        escapeRatePct,
        weightedScore,
        payoutLkr,
      };
    });

  const exportCsv = () => {
    const headers = [
      'No', 'EmpID', 'Inspector', 'Branch', 'Group', 'Shift', 'Gate', 'ProductType',
      'InspectedQty', 'TargetQty', 'TargetPct', 'ReportedRej', 'VerifiedRej', 'FalseRej',
      'EscapedDefects', 'EscapeRatePct', 'WeightedScore', 'IncentivePayoutLKR',
    ];
    const lines = reconciled18.map((r) =>
      [
        r.rowNo, r.empId, `"${r.inspector}"`, `"${r.branch}"`, r.group, r.shift, `"${r.gate}"`, `"${r.productType}"`,
        r.inspectedQty, r.targetQty, r.targetPct.toFixed(1), r.reportedRej, r.verifiedRej, r.falseRej,
        r.escapedDefects, r.escapeRatePct.toFixed(2), r.weightedScore.toFixed(1), r.payoutLkr,
      ].join(',')
    );
    const blob = new Blob([[headers.join(','), ...lines].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ZQC_PERF_RPT_18Col_Reconciled.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported 18-Column Reconciled Performance Report CSV', 'success');
  };

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1 className="text-xl font-bold text-white">
            Verify Rejects (SoD), Escape Rate & 18-Col Scorecard
          </h1>
          <ClassificationTag type="Clean-Core Custom (Z-RAP)" />
        </div>
        <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
          ZQC_PERF_RPT · Active Segregation of Duties (HTTP 403), Cross-Gate Escape Rate (WF 122) & 18-Column Reconciled Payroll Report
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-1 p-1 bg-[#161c22] border border-[#2e3742] rounded-[8px] w-fit">
        <button
          onClick={() => setTab('verify')}
          className={`px-3 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
            tab === 'verify' ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
          }`}
        >
          Supervisor Reject Verification (SoD 403)
        </button>
        <button
          onClick={() => setTab('escape')}
          className={`px-3 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
            tab === 'escape' ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
          }`}
        >
          Cross-Gate Escape Rate & Scorecard (WF 122)
        </button>
        <button
          onClick={() => setTab('report18')}
          className={`px-3 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
            tab === 'report18' ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
          }`}
        >
          18-Column Reconciled Performance Report
        </button>
      </div>

      {tab === 'verify' && (
        <div className="space-y-4">
          {/* Active Verifier Identity Selector to easily test SoD 403 */}
          <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div>
              <div className="font-semibold text-white">
                Segregation of Duties (SoD) Guard Active
              </div>
              <div className="text-[#8fa1b3] mt-0.5">
                Select <strong className="text-[#fbbf24]">Ruwan Fernando (EMP-3081)</strong> or <strong className="text-[#fbbf24]">Nimali Silva (EMP-2019)</strong> and try verifying their own logged row to trigger the real HTTP 403 SoD block.
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[#8fa1b3]">Acting Verifier:</span>
              <select
                value={verifierKey}
                onChange={(e) => {
                  setVerifierKey(e.target.value);
                  setSodError(null);
                }}
                className="px-2.5 py-1.5 font-mono bg-[#12171c] border border-[#0070F2]/60 rounded-[6px] text-white"
              >
                {users.map((u) => (
                  <option key={u.id} value={`${u.empId}|${u.name}`}>
                    {u.empId} · {u.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {sodError && (
            <div className="p-4 bg-[#2a1518] border border-[#ef4444]/60 rounded-lg text-xs text-[#fecaca] flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#f87171] shrink-0 mt-0.5" />
              <div>
                <div className="font-mono font-bold text-[#f87171]">HTTP 403 FORBIDDEN — SOD_SELF_VERIFICATION_BLOCKED</div>
                <p className="mt-1">{sodError}</p>
              </div>
            </div>
          )}

          <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                    <th className="py-2.5 px-4 font-medium">ID / Lot</th>
                    <th className="py-2.5 px-3 font-medium">Recording Inspector</th>
                    <th className="py-2.5 px-3 font-medium">Gate & Defect</th>
                    <th className="py-2.5 px-3 font-medium text-right">Reported</th>
                    <th className="py-2.5 px-3 font-medium text-right">Verified Qty</th>
                    <th className="py-2.5 px-3 font-medium">Status</th>
                    <th className="py-2.5 px-4 font-medium text-right">SoD Verification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2e3742]/70">
                  {rejectVerifications.map((r) => {
                    const isSameUser = verifierKey.startsWith(r.inspectorId);
                    return (
                      <tr key={r.id} className="hover:bg-[#232b33]/70">
                        <td className="py-3 px-4 font-mono">
                          <div className="text-[#4db1ff]">{r.id}</div>
                          <div className="text-[11px] text-[#8fa1b3]">Lot {r.lotId}</div>
                        </td>
                        <td className="py-3 px-3">
                          <div className="text-white font-medium">{r.inspectorName}</div>
                          <div className="font-mono text-[11px] text-[#7d90a3]">
                            {r.inspectorId} {isSameUser && '· (Same as Verifier!)'}
                          </div>
                        </td>
                        <td className="py-3 px-3">
                          <div className="text-white">{r.defectCode} · {r.defectDesc}</div>
                          <div className="font-mono text-[11px] text-[#8fa1b3]">{r.gate} · {r.loggedAt}</div>
                        </td>
                        <td className="py-3 px-3 text-right font-mono tabular-nums text-white">{r.reportedQty}</td>
                        <td className="py-3 px-3 text-right">
                          <input
                            type="number"
                            min={0}
                            max={r.reportedQty}
                            disabled={r.status !== 'Pending Verification'}
                            value={verifiedQtys[r.id] ?? r.verifiedQty}
                            onChange={(e) =>
                              setVerifiedQtys((prev) => ({ ...prev, [r.id]: Number(e.target.value) || 0 }))
                            }
                            className="w-16 px-2 py-1 text-right font-mono tabular-nums bg-[#12171c] border border-[#2e3742] rounded-[4px] text-white"
                          />
                        </td>
                        <td className="py-3 px-3">
                          <ObjectStatus
                            label={r.status}
                            tone={r.status === 'Verified' ? 'positive' : r.status === 'Disputed' ? 'negative' : 'warning'}
                          />
                        </td>
                        <td className="py-3 px-4 text-right">
                          {r.status === 'Pending Verification' ? (
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                onClick={() => handleVerifyClick(r.id, 'Verified', r.verifiedQty)}
                                className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded-[4px] cursor-pointer ${
                                  isSameUser
                                    ? 'bg-[#ef4444]/15 text-[#f87171] border border-[#ef4444]/40'
                                    : 'bg-[#0070F2] hover:bg-[#005ec9] text-white'
                                }`}
                              >
                                <CheckCircle2 className="w-3 h-3" />
                                Verify
                              </button>
                              <button
                                onClick={() => handleVerifyClick(r.id, 'Disputed', r.verifiedQty)}
                                className="inline-flex items-center gap-1 px-2 py-1 text-[11px] bg-[#232b33] hover:bg-[#2c3640] text-[#c5d0dc] border border-[#2e3742] rounded-[4px] cursor-pointer"
                              >
                                <XCircle className="w-3 h-3" />
                                Dispute
                              </button>
                            </div>
                          ) : (
                            <span className="text-[11px] font-mono text-[#8fa1b3]">
                              By {r.verifiedBy}
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === 'escape' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 bg-[#1c2228] border border-[#2e3742] rounded-lg p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white">
                Cross-Gate Escape Attribution & Weighted Scorecard (WF 122)
              </h2>
              <ObjectStatus label="WF 122 THRESHOLD ≤ 1.50%" tone="positive" />
            </div>
            <div className="space-y-3">
              {reconciled18.map((r) => (
                <div key={r.empId} className="p-3.5 bg-[#161c22] border border-[#2e3742] rounded-[6px] text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="font-semibold text-white">{r.inspector}</span>
                      <span className="font-mono text-[#8fa1b3] ml-2">
                        {r.empId} · {r.gate}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 font-mono tabular-nums">
                      <span className={r.escapeRatePct > 0.6 ? 'text-[#fbbf24]' : 'text-[#34d399]'}>
                        Escape: {r.escapeRatePct.toFixed(2)}% ({r.escapedDefects})
                      </span>
                      <span className="text-[#4db1ff] font-bold">
                        Score: {r.weightedScore.toFixed(1)}
                      </span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-[#12171c] rounded-[3px] overflow-hidden mt-2 border border-[#2e3742]">
                    <div
                      style={{ width: `${Math.min(100, r.weightedScore)}%` }}
                      className="h-full bg-[#0070F2]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5 flex flex-col justify-between space-y-4 text-xs">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-white">WF 122 Weighting Formula</h3>
              <div className="space-y-2 text-[#9fb0c2]">
                <div className="flex justify-between py-1.5 border-b border-[#2e3742]">
                  <span>Verified Reject Accuracy (SoD)</span>
                  <span className="font-mono text-white">40%</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#2e3742]">
                  <span>Shift Target Attainment (WF 120)</span>
                  <span className="font-mono text-white">30%</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#2e3742]">
                  <span>Cross-Gate Escape Control</span>
                  <span className="font-mono text-white">20%</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span>Server-Clock & 1:1 Compliance</span>
                  <span className="font-mono text-white">10%</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => showToast('Weighted Scorecard Batch submitted to QA Manager (WF 122)', 'success')}
              className="w-full py-2 font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] cursor-pointer"
            >
              Submit Reconciled Scorecard to WF 122
            </button>
          </div>
        </div>
      )}

      {tab === 'report18' && (
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative w-56">
                <Search className="w-3.5 h-3.5 text-[#7d90a3] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter inspector or ID..."
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#1c2228] border border-[#2e3742] rounded-[6px] text-white outline-none"
                />
              </div>
              <select
                value={branchFilter}
                onChange={(e) => setBranchFilter(e.target.value)}
                className="px-3 py-1.5 text-xs bg-[#1c2228] border border-[#2e3742] rounded-[6px] text-white"
              >
                <option value="ALL">All Branches</option>
                <option value="Colombo Plant A">Colombo Plant A</option>
                <option value="Gampaha Plant B">Gampaha Plant B</option>
              </select>
            </div>
            <button
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export 18-Column CSV
            </button>
          </div>

          <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-[11.5px] whitespace-nowrap">
                <thead>
                  <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                    <th className="py-2.5 px-3 font-medium">1. #</th>
                    <th className="py-2.5 px-3 font-medium">2. Emp ID</th>
                    <th className="py-2.5 px-3 font-medium">3. Inspector</th>
                    <th className="py-2.5 px-3 font-medium">4. Branch</th>
                    <th className="py-2.5 px-3 font-medium">5. Group</th>
                    <th className="py-2.5 px-3 font-medium">6. Shift</th>
                    <th className="py-2.5 px-3 font-medium">7. Gate</th>
                    <th className="py-2.5 px-3 font-medium">8. Product Type</th>
                    <th className="py-2.5 px-3 font-medium text-right">9. Insp Qty</th>
                    <th className="py-2.5 px-3 font-medium text-right">10. Target</th>
                    <th className="py-2.5 px-3 font-medium text-right">11. Tgt %</th>
                    <th className="py-2.5 px-3 font-medium text-right">12. Rep Rej</th>
                    <th className="py-2.5 px-3 font-medium text-right">13. Ver Rej</th>
                    <th className="py-2.5 px-3 font-medium text-right">14. False Rej</th>
                    <th className="py-2.5 px-3 font-medium text-right">15. Escaped</th>
                    <th className="py-2.5 px-3 font-medium text-right">16. Esc %</th>
                    <th className="py-2.5 px-3 font-medium text-right">17. Score</th>
                    <th className="py-2.5 px-3 font-medium text-right">18. Payout (LKR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2e3742]/70 font-mono tabular-nums">
                  {reconciled18.map((r) => (
                    <tr key={r.empId} className="hover:bg-[#232b33]/70">
                      <td className="py-2.5 px-3 text-[#7d90a3]">{r.rowNo}</td>
                      <td className="py-2.5 px-3 text-[#4db1ff]">{r.empId}</td>
                      <td className="py-2.5 px-3 font-sans font-medium text-white">{r.inspector}</td>
                      <td className="py-2.5 px-3 font-sans text-[#c5d0dc]">{r.branch}</td>
                      <td className="py-2.5 px-3 text-[#9fb0c2]">{r.group}</td>
                      <td className="py-2.5 px-3 text-[#c5d0dc]">{r.shift}</td>
                      <td className="py-2.5 px-3 font-sans text-[#c5d0dc]">{r.gate}</td>
                      <td className="py-2.5 px-3 font-sans text-[#9fb0c2]">{r.productType}</td>
                      <td className="py-2.5 px-3 text-right text-white">{r.inspectedQty}</td>
                      <td className="py-2.5 px-3 text-right text-[#9fb0c2]">{r.targetQty}</td>
                      <td className="py-2.5 px-3 text-right text-[#34d399]">{r.targetPct.toFixed(1)}%</td>
                      <td className="py-2.5 px-3 text-right text-white">{r.reportedRej}</td>
                      <td className="py-2.5 px-3 text-right text-[#34d399]">{r.verifiedRej}</td>
                      <td className="py-2.5 px-3 text-right text-[#fbbf24]">{r.falseRej}</td>
                      <td className="py-2.5 px-3 text-right text-[#f87171]">{r.escapedDefects}</td>
                      <td className="py-2.5 px-3 text-right text-[#f87171]">{r.escapeRatePct.toFixed(2)}%</td>
                      <td className="py-2.5 px-3 text-right font-bold text-[#4db1ff]">{r.weightedScore.toFixed(1)}</td>
                      <td className="py-2.5 px-3 text-right font-bold text-white">
                        {r.payoutLkr.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
