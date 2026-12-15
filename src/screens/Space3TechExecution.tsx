import React, { useEffect, useState } from 'react';
import {
  Search,
  FileText,
  Clock,
  Split,
  CheckCircle2,
  AlertTriangle,
  Save,
  Lock,
  Cpu,
  FlaskConical,
  PanelRightOpen,
  PanelRightClose,
} from 'lucide-react';
import { useQM } from '../context/QMContext';
import { ClassificationTag, ObjectStatus } from '../components/BadgeTag';
import { LotOrigin } from '../types/qm';

export const Space3TechExecution: React.FC = () => {
  const { route } = useQM();
  if (route.screenId === 'f1685-results') {
    return <RecordInspectionResultsScreen initialMode={route.subTab} />;
  }
  return <ManageInspectionLotsScreen initialOrigin={route.subTab} />;
};

/* ---------- 3.1 F2343 Manage Inspection Lots ---------- */
const ManageInspectionLotsScreen: React.FC<{ initialOrigin?: string }> = ({ initialOrigin }) => {
  const { lots, navigate, openCoaModal } = useQM();
  const [originFilter, setOriginFilter] = useState<'ALL' | LotOrigin>(
    initialOrigin === '01' || initialOrigin === '03' || initialOrigin === '04' || initialOrigin === '06'
      ? initialOrigin
      : 'ALL'
  );
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (
      initialOrigin === '01' ||
      initialOrigin === '03' ||
      initialOrigin === '04' ||
      initialOrigin === '06'
    ) {
      setOriginFilter(initialOrigin);
    }
  }, [initialOrigin]);

  const filtered = lots.filter((l) => {
    const matchOrigin = originFilter === 'ALL' || l.origin === originFilter;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      l.lotId.toLowerCase().includes(q) ||
      l.material.toLowerCase().includes(q) ||
      l.materialDesc.toLowerCase().includes(q) ||
      l.batch.toLowerCase().includes(q);
    return matchOrigin && matchQuery;
  });

  const originButtons: { id: 'ALL' | LotOrigin; label: string }[] = [
    { id: 'ALL', label: `All Origins (${lots.length})` },
    { id: '01', label: '01 · ICI (Incoming)' },
    { id: '03', label: '03 · SQI / IPI (In-Process)' },
    { id: '04', label: '04 · FGI (Finished Goods)' },
    { id: '06', label: '06 · SRI (Sales Return)' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-xl font-bold text-white">Manage Inspection Lots</h1>
            <ClassificationTag type="SAP S/4HANA Native" />
          </div>
          <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
            Fiori App F2343 · Unified Lot Worklist by Origin (01 / 03 / 04 / 06) with Segmented O/R/A Progress
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-[#7d90a3] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Lot, Material, Batch..."
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#1c2228] border border-[#2e3742] focus:border-[#0070F2] rounded-[6px] text-white outline-none"
          />
        </div>
      </div>

      {/* Origin Filter Bar */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-[#161c22] border border-[#2e3742] rounded-[8px] w-fit">
        {originButtons.map((btn) => (
          <button
            key={btn.id}
            onClick={() => setOriginFilter(btn.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-[6px] whitespace-nowrap cursor-pointer ${
              originFilter === btn.id ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Legend for O/R/A */}
      <div className="flex flex-wrap items-center gap-4 text-xs text-[#8fa1b3]">
        <span>Segmented O/R/A Characteristic Progress:</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#64748b]" /> O = Open
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#0070F2]" /> R = Recorded
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#10b981]" /> A = Accepted
        </span>
      </div>

      {/* Lots Table */}
      <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                <th className="py-2.5 px-4 font-medium">Inspection Lot</th>
                <th className="py-2.5 px-3 font-medium">Origin / QC Type</th>
                <th className="py-2.5 px-3 font-medium">Material & Batch</th>
                <th className="py-2.5 px-3 font-medium text-right">Lot / Sample Qty</th>
                <th className="py-2.5 px-3 font-medium min-w-[200px]">Segmented O / R / A Progress</th>
                <th className="py-2.5 px-3 font-medium">Status</th>
                <th className="py-2.5 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2e3742]/70">
              {filtered.map((lot) => {
                const total = Math.max(1, lot.openCount + lot.recordedCount + lot.acceptedCount);
                const oPct = (lot.openCount / total) * 100;
                const rPct = (lot.recordedCount / total) * 100;
                const aPct = (lot.acceptedCount / total) * 100;
                return (
                  <tr key={lot.lotId} className="hover:bg-[#232b33]/70">
                    <td className="py-3 px-4">
                      <button
                        onClick={() => navigate({ screenId: 'f1685-results', lotId: lot.lotId })}
                        className="font-mono font-semibold text-[#4db1ff] hover:underline cursor-pointer"
                      >
                        {lot.lotId}
                      </button>
                      <div className="text-[11px] text-[#7d90a3]">{lot.createdAt}</div>
                    </td>
                    <td className="py-3 px-3 font-mono">
                      <span className="text-white font-semibold">Origin {lot.origin}</span>
                      <div className="text-[11px] text-[#8fa1b3]">{lot.qcType}</div>
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-medium text-white">{lot.materialDesc}</div>
                      <div className="font-mono text-[11px] text-[#8fa1b3]">
                        {lot.material} · {lot.batch}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums">
                      <div className="text-white font-semibold">
                        {lot.lotQty.toLocaleString()} {lot.uom}
                      </div>
                      <div className="text-[11px] text-[#8fa1b3]">n = {lot.sampleQty}</div>
                    </td>
                    <td className="py-3 px-3">
                      <div className="w-full h-2.5 bg-[#12171c] rounded-[3px] overflow-hidden flex border border-[#2e3742]">
                        {lot.acceptedCount > 0 && (
                          <div style={{ width: `${aPct}%` }} className="bg-[#10b981] h-full" />
                        )}
                        {lot.recordedCount > 0 && (
                          <div style={{ width: `${rPct}%` }} className="bg-[#0070F2] h-full" />
                        )}
                        {lot.openCount > 0 && (
                          <div style={{ width: `${oPct}%` }} className="bg-[#64748b] h-full" />
                        )}
                      </div>
                      <div className="font-mono text-[11px] text-[#9fb0c2] tabular-nums mt-1">
                        O:{lot.openCount} · R:{lot.recordedCount} · A:{lot.acceptedCount}
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <ObjectStatus
                        label={lot.udCode ? `${lot.status} (${lot.udCode})` : lot.status}
                        tone={
                          lot.status === 'UD_DONE'
                            ? 'positive'
                            : lot.status === 'UD_PENDING'
                            ? 'warning'
                            : 'info'
                        }
                      />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          onClick={() => openCoaModal(lot.lotId)}
                          className="px-2.5 py-1 text-[11px] bg-[#232b33] hover:bg-[#2c3640] text-[#c5d0dc] border border-[#2e3742] rounded-[4px] cursor-pointer"
                        >
                          COA
                        </button>
                        <button
                          onClick={() =>
                            navigate({
                              screenId: 'f1685-results',
                              lotId: lot.lotId,
                              subTab: lot.qcType === 'SQI' ? 'machine' : 'process',
                            })
                          }
                          className="px-2.5 py-1 text-[11px] font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[4px] cursor-pointer"
                        >
                          Inspect
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ---------- 3.2 F1685 / QE51N Record Inspection Results ---------- */
const RecordInspectionResultsScreen: React.FC<{ initialMode?: string }> = ({ initialMode }) => {
  const {
    lots,
    selectedLotId,
    setSelectedLotId,
    updateLot,
    openCoaModal,
    splits,
    addSplitRecord,
    showToast,
  } = useQM();

  const [mode, setMode] = useState<'process' | 'machine'>(
    initialMode === 'machine' ? 'machine' : 'process'
  );
  const [sidePanelOpen, setSidePanelOpen] = useState(true);
  const [serverNow, setServerNow] = useState(() => new Date());
  const [timerRunning, setTimerRunning] = useState(true);
  const [splitStartStamp, setSplitStartStamp] = useState(() =>
    new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC'
  );
  const [splitInspector, setSplitInspector] = useState('EMP-3081|Ruwan Fernando');
  const [splitGate, setSplitGate] = useState('Gate 4: FGI / Final AQL');
  const [splitQty, setSplitQty] = useState(400);
  const [splitRejects, setSplitRejects] = useState(3);

  useEffect(() => {
    if (initialMode === 'machine' || initialMode === 'process') setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    const id = setInterval(() => setServerNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const lot = lots.find((l) => l.lotId === selectedLotId) ?? lots[0];

  const stockSum =
    lot.stockSplit.unrestricted + lot.stockSplit.blocked + lot.stockSplit.rework;
  const stockDelta = lot.lotQty - stockSum;
  const stockValid = stockDelta === 0;

  const updateProcessLine = (index: number, patch: { measuredValue?: string; defectsFound?: number }) => {
    updateLot(lot.lotId, (curr) => {
      const nextResults = curr.processResults.map((row, i) => {
        if (i !== index) return row;
        const measuredValue = patch.measuredValue ?? row.measuredValue;
        const defectsFound = patch.defectsFound ?? row.defectsFound;

        let autoLineStatus: 'PASS' | 'FAIL' = 'PASS';
        if (row.type === 'Quantitative') {
          const num = parseFloat(measuredValue);
          if (
            Number.isNaN(num) ||
            (row.lsl !== undefined && num < row.lsl) ||
            (row.usl !== undefined && num > row.usl) ||
            defectsFound > row.maxAllowedDefects
          ) {
            autoLineStatus = 'FAIL';
          }
        } else {
          if (measuredValue.toUpperCase() === 'FAIL' || defectsFound > row.maxAllowedDefects) {
            autoLineStatus = 'FAIL';
          }
        }
        return { ...row, measuredValue, defectsFound, autoLineStatus };
      });
      return { ...curr, processResults: nextResults };
    });
  };

  const updateStockSplit = (field: 'unrestricted' | 'blocked' | 'rework', val: number) => {
    const safe = Math.max(0, val);
    updateLot(lot.lotId, (curr) => ({
      ...curr,
      stockSplit: { ...curr.stockSplit, [field]: safe },
    }));
  };

  const handleSaveProcessResults = () => {
    if (!stockValid) {
      showToast(
        `Warehouse stock split mismatch by ${stockDelta} ${lot.uom}. Reconcile Unrestricted + Blocked + Rework = ${lot.lotQty} before saving.`,
        'error'
      );
      return;
    }
    const passCount = lot.processResults.filter((r) => r.autoLineStatus === 'PASS').length;
    updateLot(
      lot.lotId,
      (curr) => ({
        ...curr,
        status: 'UD_PENDING',
        openCount: 0,
        recordedCount: curr.processResults.length - passCount,
        acceptedCount: passCount,
      }),
      `Saved Process QC results & validated warehouse split (${lot.stockSplit.unrestricted}/${lot.stockSplit.blocked}/${lot.stockSplit.rework})`
    );
    showToast(`Process QC results saved for Lot ${lot.lotId} — ready for QA11 Usage Decision`, 'success');
  };

  const updateCavity = (
    cavityNo: number,
    patch: Partial<{ weightG: number; wallMm: number; visualStatus: 'PASS' | 'FAIL' | 'INFO'; notes: string }>
  ) => {
    updateLot(lot.lotId, (curr) => ({
      ...curr,
      cavities: curr.cavities.map((c) => (c.cavityNo === cavityNo ? { ...c, ...patch } : c)),
    }));
  };

  const handleSaveMachineQc = () => {
    updateLot(
      lot.lotId,
      (curr) => ({ ...curr, status: 'UD_PENDING' }),
      `Saved Machine QC (SAP Enum '${lot.machineParams.sapValuationEnum}') & ${lot.cavities.length}-cavity matrix`
    );
    showToast(`Machine QC & ${lot.cavities.length}-cavity inspection saved for Lot ${lot.lotId}`, 'success');
  };

  const handleRecordSplit = (e: React.FormEvent) => {
    e.preventDefault();
    const [inspectorId, inspectorName] = splitInspector.split('|');
    const serverEnd = serverNow.toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
    addSplitRecord({
      lotId: lot.lotId,
      inspectorId,
      inspectorName,
      gate: splitGate,
      assignedQty: Math.max(1, splitQty),
      inspectedQty: Math.max(1, splitQty),
      rejectsLogged: Math.max(0, splitRejects),
      serverStartTime: splitStartStamp,
      serverEndTime: serverEnd,
      clockSource: 'SAP_SERVER_UTC',
    });
    setSplitStartStamp(serverEnd);
  };

  const lotSplits = splits.filter((s) => s.lotId === lot.lotId);
  const splitAllocatedTotal = lotSplits.reduce((acc, s) => acc + s.assignedQty, 0);
  const cavityPassCount = lot.cavities.filter((c) => c.visualStatus === 'PASS').length;
  const cavityYieldPct = ((cavityPassCount / Math.max(1, lot.cavities.length)) * 100).toFixed(1);

  return (
    <div className="space-y-5">
      {/* Header & Lot Picker */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-xl font-bold text-white">Record Inspection Results</h1>
            <ClassificationTag type="SAP S/4HANA Native" />
          </div>
          <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
            F1685 / QE51N · Process QC Auto-Valuation, Machine QC Cavity Matrix & Clean-Core Batch-Split Side-Panel
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={lot.lotId}
            onChange={(e) => setSelectedLotId(e.target.value)}
            className="px-3 py-1.5 text-xs font-mono bg-[#1c2228] border border-[#2e3742] rounded-[6px] text-white outline-none cursor-pointer"
          >
            {lots.map((l) => (
              <option key={l.lotId} value={l.lotId}>
                Lot {l.lotId} · Orig {l.origin} ({l.qcType}) · {l.material}
              </option>
            ))}
          </select>

          <button
            onClick={() => openCoaModal(lot.lotId)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#232b33] hover:bg-[#2c3640] text-white border border-[#2e3742] rounded-[6px] cursor-pointer whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5 text-[#4db1ff]" />
            Preview / Print COA PDF
          </button>

          <button
            onClick={() => setSidePanelOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#f59e0b]/15 hover:bg-[#f59e0b]/25 text-[#fbbf24] border border-[#f59e0b]/40 rounded-[6px] cursor-pointer whitespace-nowrap"
          >
            {sidePanelOpen ? <PanelRightClose className="w-3.5 h-3.5" /> : <PanelRightOpen className="w-3.5 h-3.5" />}
            {sidePanelOpen ? 'Hide Batch-Split Panel' : 'Open Batch-Split & Clock'}
          </button>
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#1c2228] border border-[#2e3742] rounded-lg px-4 py-3">
        <div className="flex items-center gap-1 p-1 bg-[#12171c] border border-[#2e3742] rounded-[8px]">
          <button
            onClick={() => setMode('process')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
              mode === 'process' ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
            }`}
          >
            <FlaskConical className="w-3.5 h-3.5" />
            Process QC (Auto Line Status & Stock Split)
          </button>
          <button
            onClick={() => setMode('machine')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
              mode === 'machine' ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            Machine QC (Fixed SAP Enum & Cavities)
          </button>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-[#9fb0c2]">
          <span>Material: <strong className="text-white">{lot.material}</strong></span>
          <span>Lot Qty: <strong className="text-white tabular-nums">{lot.lotQty.toLocaleString()} {lot.uom}</strong></span>
          <span>AQL: <strong className="text-[#4db1ff]">{lot.aqlLevel}</strong></span>
        </div>
      </div>

      {/* Main Content + Embedded Clean-Core Side Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className={sidePanelOpen ? 'xl:col-span-8 space-y-5' : 'xl:col-span-12 space-y-5'}>
          {mode === 'process' ? (
            <>
              {/* Process QC Characteristic Grid */}
              <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
                <div className="px-4 py-3 bg-[#161c22] border-b border-[#2e3742] flex items-center justify-between">
                  <h2 className="text-xs font-semibold text-white">
                    Process QC Characteristics — Real-Time Server Auto Line Status
                  </h2>
                  <ObjectStatus
                    label={
                      lot.processResults.every((r) => r.autoLineStatus === 'PASS')
                        ? 'OVERALL: PASS'
                        : 'OVERALL: FAIL / HOLD'
                    }
                    tone={
                      lot.processResults.every((r) => r.autoLineStatus === 'PASS')
                        ? 'positive'
                        : 'negative'
                    }
                  />
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left">
                        <th className="py-2.5 px-4 font-medium">MIC</th>
                        <th className="py-2.5 px-3 font-medium">Spec Tolerance</th>
                        <th className="py-2.5 px-3 font-medium">Measured Value</th>
                        <th className="py-2.5 px-3 font-medium">Defects (Max)</th>
                        <th className="py-2.5 px-4 font-medium text-right">Server Auto Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2e3742]/70">
                      {lot.processResults.map((row, idx) => (
                        <tr key={row.micCode} className="hover:bg-[#232b33]/50">
                          <td className="py-3 px-4">
                            <div className="font-mono text-[#4db1ff]">{row.micCode}</div>
                            <div className="text-white font-medium mt-0.5">{row.title}</div>
                          </td>
                          <td className="py-3 px-3 font-mono text-[#9fb0c2]">
                            {row.type === 'Quantitative'
                              ? `${row.lsl} – ${row.usl} ${row.unit}`
                              : 'PASS / FAIL (VAL-STD)'}
                          </td>
                          <td className="py-3 px-3">
                            {row.type === 'Quantitative' ? (
                              <input
                                type="number"
                                step="0.1"
                                value={row.measuredValue}
                                onChange={(e) => updateProcessLine(idx, { measuredValue: e.target.value })}
                                className="w-24 px-2 py-1 text-xs font-mono tabular-nums bg-[#12171c] border border-[#2e3742] focus:border-[#0070F2] rounded-[4px] text-white outline-none"
                              />
                            ) : (
                              <select
                                value={row.measuredValue}
                                onChange={(e) => updateProcessLine(idx, { measuredValue: e.target.value })}
                                className="w-24 px-2 py-1 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[4px] text-white"
                              >
                                <option value="PASS">PASS</option>
                                <option value="FAIL">FAIL</option>
                                <option value="INFO">INFO</option>
                              </select>
                            )}
                          </td>
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-1.5">
                              <input
                                type="number"
                                min={0}
                                value={row.defectsFound}
                                onChange={(e) =>
                                  updateProcessLine(idx, { defectsFound: Math.max(0, Number(e.target.value) || 0) })
                                }
                                className="w-16 px-2 py-1 text-xs font-mono tabular-nums bg-[#12171c] border border-[#2e3742] rounded-[4px] text-white"
                              />
                              <span className="font-mono text-[#7d90a3]">/ {row.maxAllowedDefects}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <ObjectStatus
                              label={row.autoLineStatus}
                              tone={row.autoLineStatus === 'PASS' ? 'positive' : 'negative'}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Warehouse Stock Split Validation */}
              <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5 space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Warehouse Stock Split Validation
                    </h3>
                    <p className="text-xs text-[#8fa1b3]">
                      Sum of Unrestricted (WH-FG) + Blocked (WH-REJ) + Rework (WH-RWK) must equal Lot Qty ({lot.lotQty.toLocaleString()} {lot.uom}).
                    </p>
                  </div>
                  <ObjectStatus
                    label={stockValid ? 'RECONCILED (0 DELTA)' : `MISMATCH (${stockDelta > 0 ? `+${stockDelta}` : stockDelta} ${lot.uom})`}
                    tone={stockValid ? 'positive' : 'negative'}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-3.5 bg-[#161c22] border border-[#2e3742] rounded-[6px]">
                    <label className="block text-[11px] text-[#34d399] font-mono mb-1.5">
                      Unrestricted → WH-FG ({lot.uom})
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={lot.stockSplit.unrestricted}
                      onChange={(e) => updateStockSplit('unrestricted', Number(e.target.value) || 0)}
                      className="w-full px-3 py-1.5 text-sm font-mono tabular-nums bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                    />
                  </div>
                  <div className="p-3.5 bg-[#161c22] border border-[#2e3742] rounded-[6px]">
                    <label className="block text-[11px] text-[#f87171] font-mono mb-1.5">
                      Blocked / Reject → WH-REJ ({lot.uom})
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={lot.stockSplit.blocked}
                      onChange={(e) => updateStockSplit('blocked', Number(e.target.value) || 0)}
                      className="w-full px-3 py-1.5 text-sm font-mono tabular-nums bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                    />
                  </div>
                  <div className="p-3.5 bg-[#161c22] border border-[#2e3742] rounded-[6px]">
                    <label className="block text-[11px] text-[#fbbf24] font-mono mb-1.5">
                      Rework Holding → WH-RWK ({lot.uom})
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={lot.stockSplit.rework}
                      onChange={(e) => updateStockSplit('rework', Number(e.target.value) || 0)}
                      className="w-full px-3 py-1.5 text-sm font-mono tabular-nums bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                    />
                  </div>
                </div>

                {!stockValid && (
                  <div className="p-3 bg-[#2a1518] border border-[#ef4444]/40 rounded-[6px] text-xs text-[#fecaca] flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#f87171] shrink-0" />
                    <span>
                      Allocated total is <strong className="font-mono">{stockSum.toLocaleString()}</strong> vs. Lot Qty{' '}
                      <strong className="font-mono">{lot.lotQty.toLocaleString()}</strong>. Adjust quantities so delta is 0 to enable Save.
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    onClick={() => openCoaModal(lot.lotId)}
                    className="px-3.5 py-2 text-xs font-medium bg-[#232b33] hover:bg-[#2c3640] text-white border border-[#2e3742] rounded-[6px] cursor-pointer"
                  >
                    Printable COA PDF
                  </button>
                  <button
                    onClick={handleSaveProcessResults}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Process QC & Queue UD
                  </button>
                </div>
              </div>
            </>
          ) : (
            /* Machine QC (SQI / IPI) + Fixed SAP Enum + Editable Cavity Matrix */
            <div className="space-y-5">
              <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-semibold text-white">
                      Machine QC Parameters (SQI / IPI) — Fixed SAP Valuation Enum
                    </h2>
                    <p className="text-xs text-[#8fa1b3] mt-0.5">
                      Legacy string bug fixed: valuation strictly persists SAP enum <code className="font-mono text-[#34d399]">PASS → &apos;PASS&apos;</code>, <code className="font-mono text-[#f87171]">&apos;FAIL&apos;</code>, or <code className="font-mono text-[#4db1ff]">&apos;INFO&apos;</code>.
                    </p>
                  </div>
                  <ObjectStatus
                    label={`SAP ENUM: '${lot.machineParams.sapValuationEnum}'`}
                    tone={
                      lot.machineParams.sapValuationEnum === 'PASS'
                        ? 'positive'
                        : lot.machineParams.sapValuationEnum === 'FAIL'
                        ? 'negative'
                        : 'info'
                    }
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
                  <div className="p-3 bg-[#161c22] border border-[#2e3742] rounded-[6px]">
                    <div className="text-[#8fa1b3] mb-1">Machine / Mold PRT</div>
                    <div className="font-mono font-semibold text-white">
                      {lot.machineParams.machineId} / {lot.machineParams.moldId}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">Barrel Temp (°C)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={lot.machineParams.barrelTempC}
                      onChange={(e) =>
                        updateLot(lot.lotId, (curr) => ({
                          ...curr,
                          machineParams: { ...curr.machineParams, barrelTempC: Number(e.target.value) || 0 },
                        }))
                      }
                      className="w-full px-2.5 py-2 font-mono tabular-nums bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">Holding Press (bar)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={lot.machineParams.injectionBar}
                      onChange={(e) =>
                        updateLot(lot.lotId, (curr) => ({
                          ...curr,
                          machineParams: { ...curr.machineParams, injectionBar: Number(e.target.value) || 0 },
                        }))
                      }
                      className="w-full px-2.5 py-2 font-mono tabular-nums bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">Cycle Time (sec)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={lot.machineParams.cycleTimeSec}
                      onChange={(e) =>
                        updateLot(lot.lotId, (curr) => ({
                          ...curr,
                          machineParams: { ...curr.machineParams, cycleTimeSec: Number(e.target.value) || 0 },
                        }))
                      }
                      className="w-full px-2.5 py-2 font-mono tabular-nums bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#4db1ff] mb-1">SAP Enum Valuation</label>
                    <select
                      value={lot.machineParams.sapValuationEnum}
                      onChange={(e) =>
                        updateLot(lot.lotId, (curr) => ({
                          ...curr,
                          machineParams: {
                            ...curr.machineParams,
                            sapValuationEnum: e.target.value as 'PASS' | 'FAIL' | 'INFO',
                          },
                        }))
                      }
                      className="w-full px-2.5 py-2 font-mono bg-[#12171c] border border-[#0070F2]/60 rounded-[6px] text-white"
                    >
                      <option value="PASS">&apos;PASS&apos;</option>
                      <option value="FAIL">&apos;FAIL&apos;</option>
                      <option value="INFO">&apos;INFO&apos;</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Editable Cavity Matrix */}
              <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
                <div className="px-4 py-3 bg-[#161c22] border-b border-[#2e3742] flex items-center justify-between">
                  <h3 className="text-xs font-semibold text-white">
                    Editable Cavity Inspection Matrix ({lot.cavities.length} Cavities · Spec: 41.5–43.5 g)
                  </h3>
                  <span className="font-mono text-xs text-[#4db1ff] tabular-nums">
                    Cavity Yield: {cavityYieldPct}% ({cavityPassCount}/{lot.cavities.length} PASS)
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left">
                        <th className="py-2.5 px-4 font-medium">Cavity #</th>
                        <th className="py-2.5 px-3 font-medium">Shot Weight (g)</th>
                        <th className="py-2.5 px-3 font-medium">Wall Thickness (mm)</th>
                        <th className="py-2.5 px-3 font-medium">Visual Enum</th>
                        <th className="py-2.5 px-4 font-medium">Inspection Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2e3742]/70">
                      {lot.cavities.map((cav) => {
                        const outOfTol = cav.weightG < 41.5 || cav.weightG > 43.5;
                        return (
                          <tr key={cav.cavityNo} className={cav.visualStatus === 'FAIL' || outOfTol ? 'bg-[#ef4444]/8' : ''}>
                            <td className="py-2.5 px-4 font-mono font-semibold text-white">
                              CAV-{String(cav.cavityNo).padStart(2, '0')}
                            </td>
                            <td className="py-2.5 px-3">
                              <input
                                type="number"
                                step="0.1"
                                value={cav.weightG}
                                onChange={(e) => {
                                  const w = Number(e.target.value) || 0;
                                  updateCavity(cav.cavityNo, {
                                    weightG: w,
                                    visualStatus: w < 41.5 || w > 43.5 ? 'FAIL' : 'PASS',
                                  });
                                }}
                                className="w-24 px-2 py-1 font-mono tabular-nums bg-[#12171c] border border-[#2e3742] rounded-[4px] text-white"
                              />
                            </td>
                            <td className="py-2.5 px-3">
                              <input
                                type="number"
                                step="0.01"
                                value={cav.wallMm}
                                onChange={(e) =>
                                  updateCavity(cav.cavityNo, { wallMm: Number(e.target.value) || 0 })
                                }
                                className="w-24 px-2 py-1 font-mono tabular-nums bg-[#12171c] border border-[#2e3742] rounded-[4px] text-white"
                              />
                            </td>
                            <td className="py-2.5 px-3">
                              <select
                                value={cav.visualStatus}
                                onChange={(e) =>
                                  updateCavity(cav.cavityNo, {
                                    visualStatus: e.target.value as 'PASS' | 'FAIL' | 'INFO',
                                  })
                                }
                                className={`px-2 py-1 font-mono rounded-[4px] border bg-[#12171c] ${
                                  cav.visualStatus === 'PASS'
                                    ? 'border-[#10b981]/50 text-[#34d399]'
                                    : cav.visualStatus === 'FAIL'
                                    ? 'border-[#ef4444]/50 text-[#f87171]'
                                    : 'border-[#0070F2]/50 text-[#4db1ff]'
                                }`}
                              >
                                <option value="PASS">&apos;PASS&apos;</option>
                                <option value="FAIL">&apos;FAIL&apos;</option>
                                <option value="INFO">&apos;INFO&apos;</option>
                              </select>
                            </td>
                            <td className="py-2.5 px-4">
                              <input
                                type="text"
                                value={cav.notes}
                                onChange={(e) => updateCavity(cav.cavityNo, { notes: e.target.value })}
                                className="w-full px-2.5 py-1 text-xs bg-[#12171c] border border-[#2e3742] rounded-[4px] text-white"
                              />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <div className="p-4 border-t border-[#2e3742] flex justify-end">
                  <button
                    onClick={handleSaveMachineQc}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Machine QC & Cavities
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Embedded Clean-Core Side-Panel: QC Inspector Batch-Split & Server Clock Popup */}
        {sidePanelOpen && (
          <aside className="xl:col-span-4 bg-[#1c2228] border border-[#f59e0b]/40 rounded-lg overflow-hidden">
            <div className="px-4 py-3 bg-[#161c22] border-b border-[#2e3742] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Split className="w-4 h-4 text-[#fbbf24]" />
                <span className="text-xs font-semibold text-white">
                  Clean-Core Side-Panel: Batch-Split & Clock
                </span>
              </div>
              <ClassificationTag type="Clean-Core Custom (Z-RAP)" />
            </div>

            <div className="p-4 space-y-4">
              {/* Authoritative Server Clock */}
              <div className="p-3.5 bg-[#12171c] border border-[#2e3742] rounded-[6px]">
                <div className="flex items-center justify-between text-[11px] text-[#8fa1b3]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#4db1ff]" />
                    SAP Authoritative Server Clock
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#34d399] font-mono">
                    <Lock className="w-3 h-3" /> Anti-Tamper
                  </span>
                </div>
                <div className="font-mono text-lg font-bold text-white tabular-nums mt-1.5">
                  {serverNow.toISOString().replace('T', ' ').slice(0, 19)} UTC
                </div>
                <div className="flex items-center justify-between mt-2 text-[11px] font-mono text-[#7d90a3]">
                  <span>Session Start: {splitStartStamp.slice(11)}</span>
                  <button
                    onClick={() => {
                      setTimerRunning((r) => !r);
                      if (!timerRunning) {
                        setSplitStartStamp(serverNow.toISOString().replace('T', ' ').slice(0, 19) + ' UTC');
                      }
                    }}
                    className="text-[#4db1ff] hover:text-white cursor-pointer"
                  >
                    {timerRunning ? 'Capture Stamp' : 'Resume Clock'}
                  </button>
                </div>
              </div>

              {/* Add Batch-Split Form */}
              <form onSubmit={handleRecordSplit} className="space-y-3 text-xs">
                <div>
                  <label className="block text-[11px] text-[#8fa1b3] mb-1">QC Inspector</label>
                  <select
                    value={splitInspector}
                    onChange={(e) => setSplitInspector(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                  >
                    <option value="EMP-3081|Ruwan Fernando">EMP-3081 · Ruwan Fernando</option>
                    <option value="EMP-3094|Sanduni Wijesinghe">EMP-3094 · Sanduni Wijesinghe</option>
                    <option value="EMP-3102|Chathura Madushan">EMP-3102 · Chathura Madushan</option>
                    <option value="EMP-3118|Ishara Lakmali">EMP-3118 · Ishara Lakmali</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-[#8fa1b3] mb-1">Quality Gate</label>
                  <select
                    value={splitGate}
                    onChange={(e) => setSplitGate(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                  >
                    <option>Gate 1: ICI / SQI</option>
                    <option>Gate 2: Canopy</option>
                    <option>Gate 3: End Line</option>
                    <option>Gate 4: FGI / Final AQL</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">Split Qty ({lot.uom})</label>
                    <input
                      type="number"
                      min={1}
                      value={splitQty}
                      onChange={(e) => setSplitQty(Number(e.target.value) || 0)}
                      className="w-full px-2.5 py-1.5 font-mono tabular-nums bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">Rejects Logged</label>
                    <input
                      type="number"
                      min={0}
                      value={splitRejects}
                      onChange={(e) => setSplitRejects(Number(e.target.value) || 0)}
                      className="w-full px-2.5 py-1.5 font-mono tabular-nums bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-2 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] cursor-pointer"
                >
                  Log Server-Clocked Batch Split
                </button>
              </form>

              {/* Current Lot Splits Summary */}
              <div className="pt-3 border-t border-[#2e3742]">
                <div className="flex items-center justify-between text-[11px] text-[#8fa1b3] mb-2">
                  <span>Splits for Lot {lot.lotId}</span>
                  <span className="font-mono text-white tabular-nums">
                    {splitAllocatedTotal.toLocaleString()} / {lot.lotQty.toLocaleString()} {lot.uom}
                  </span>
                </div>
                {lotSplits.length === 0 ? (
                  <p className="text-xs text-[#7d90a3] py-2">No inspector splits recorded yet for this lot.</p>
                ) : (
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {lotSplits.map((sp) => (
                      <div key={sp.id} className="p-2.5 bg-[#161c22] border border-[#2e3742] rounded-[6px] text-[11px]">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-white">{sp.inspectorName}</span>
                          <span className="font-mono text-[#4db1ff] tabular-nums">{sp.assignedQty} {lot.uom}</span>
                        </div>
                        <div className="text-[#8fa1b3] font-mono mt-0.5">
                          {sp.gate} · Rej: {sp.rejectsLogged} · {sp.serverEndTime.slice(11, 19)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
