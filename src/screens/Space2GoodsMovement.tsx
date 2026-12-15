import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  RefreshCw,
  ShieldCheck,
  AlertTriangle,
  Archive,
  Send,
} from 'lucide-react';
import { useQM } from '../context/QMContext';
import { ClassificationTag, ObjectStatus } from '../components/BadgeTag';
import { MATERIAL_QM_ITEMS } from '../data/seedData';

export const Space2GoodsMovement: React.FC = () => {
  const { route } = useQM();
  if (route.screenId === 'f1077-outbox') {
    return <MaterialDocsOutboxScreen />;
  }
  return <MigoAutoLotScreen />;
};

const MigoAutoLotScreen: React.FC = () => {
  const { deltaSyncs, postMigoMovement, navigate } = useQM();
  const [movementType, setMovementType] = useState<'101' | '101-PP' | '501' | '651'>('101');
  const [selectedMat, setSelectedMat] = useState(MATERIAL_QM_ITEMS[0].material);
  const [qty, setQty] = useState(1200);
  const [reference, setReference] = useState('PO 4500019288');
  const [lastCreatedLotId, setLastCreatedLotId] = useState<string | null>(null);

  const handleMovementChange = (mvt: '101' | '101-PP' | '501' | '651') => {
    setMovementType(mvt);
    if (mvt === '101') {
      setSelectedMat('MAT-FAB-190T-NVY');
      setReference('PO 4500019288');
    } else if (mvt === '101-PP') {
      setSelectedMat('MAT-UMB-AUTO-23');
      setReference('PRD 10004855');
    } else if (mvt === '501') {
      setSelectedMat('MAT-FAB-190T-NVY');
      setReference('INIT-STK-2026');
    } else {
      setSelectedMat('MAT-UMB-FOLD-21');
      setReference('RET 60001499');
    }
  };

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    const mat = MATERIAL_QM_ITEMS.find((m) => m.material === selectedMat) ?? MATERIAL_QM_ITEMS[0];
    const lot = postMigoMovement({
      movementType,
      material: mat.material,
      materialDesc: mat.description,
      qty: Math.max(1, qty),
      uom: mat.materialType === 'ROH' ? 'M' : 'EA',
      reference,
    });
    setLastCreatedLotId(lot.lotId);
  };

  const retiredScreens = [
    { legacy: 'GRPO Manual Sync', replacement: 'MIGO · Mvt 101 → Auto Origin 01 (ICI)' },
    { legacy: 'Prod Order Manual Sync', replacement: 'CO01 Release → Auto Origin 03 (SQI/IPI)' },
    { legacy: 'RFP Manual Sync', replacement: 'MIGO · Mvt 101-PP → Auto Origin 04 (FGI)' },
    { legacy: 'Sales Return Manual Sync', replacement: 'MIGO · Mvt 651 → Auto Origin 06 (SRI)' },
  ];

  const udfHealthChecks = [
    { object: 'ZQC_LOT_EXT (Append QALS)', legacy: 'SAP B1 @QC_HDR UDFs', status: 'Synced · 0 Drift', fields: '14 Clean-Core Fields' },
    { object: 'ZQC_GATE_LOG (RAP Entity)', legacy: 'SAP B1 @QC_GATE UDO', status: 'Synced · 0 Drift', fields: '4-Gate Genealogy FK' },
    { object: 'ZQC_SPLIT_REC (RAP Entity)', legacy: 'SAP B1 @QC_SPLIT UDO', status: 'Synced · 0 Drift', fields: 'Server Clock UTC Enforced' },
    { object: 'OWTR_OUTBOX (Idempotent Queue)', legacy: 'Legacy OWTR Batch Sync', status: 'Active · 2 Retries', fields: 'BAPI_GOODSMVT_CREATE' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1 className="text-xl font-bold text-white">Post Goods Movement & Auto-Lot Sync</h1>
          <ClassificationTag type="SAP ERP Native" />
        </div>
        <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
          MIGO · Movements 101 / 501 / 651 · Event-Driven Inspection Lot Generation, Delta Sync Runs & UDF/UDO Health Check
        </p>
      </div>

      {/* Retired Manual Sync Banner */}
      <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-white mb-3">
          <Archive className="w-4 h-4 text-[#4db1ff]" />
          4 Legacy Manual Sync Screens Retired — Replaced by Native MIGO Movement Triggers
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {retiredScreens.map((r) => (
            <div key={r.legacy} className="p-3 bg-[#161c22] border border-[#2e3742] rounded-[6px]">
              <div className="text-[#8fa1b3] line-through">{r.legacy}</div>
              <div className="font-mono text-[#34d399] mt-1">{r.replacement}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive MIGO Posting Form */}
      <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5">
        <h2 className="text-sm font-semibold text-white mb-4">
          Simulate Goods Movement (MIGO) → Live Auto-Lot Generation
        </h2>
        <form onSubmit={handlePost} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          <div>
            <label className="block text-[11px] text-[#8fa1b3] mb-1">Movement Type</label>
            <select
              value={movementType}
              onChange={(e) => handleMovementChange(e.target.value as typeof movementType)}
              className="w-full px-3 py-2 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
            >
              <option value="101">101 · GR for PO (→ Orig 01 ICI)</option>
              <option value="101-PP">101-PP · GR from Prod (→ Orig 04 FGI)</option>
              <option value="501">501 · Receipt w/o PO (→ Orig 01 ICI)</option>
              <option value="651">651 · Sales Return (→ Orig 06 SRI)</option>
            </select>
          </div>
          <div className="lg:col-span-2">
            <label className="block text-[11px] text-[#8fa1b3] mb-1">Material (Plant 1000 · WH-QI)</label>
            <select
              value={selectedMat}
              onChange={(e) => setSelectedMat(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
            >
              {MATERIAL_QM_ITEMS.map((m) => (
                <option key={m.material} value={m.material}>
                  {m.material} — {m.description}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] text-[#8fa1b3] mb-1">Qty & Reference Doc</label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(Number(e.target.value) || 1)}
                className="w-full px-2.5 py-2 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white tabular-nums"
              />
              <input
                type="text"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                className="w-full px-2.5 py-2 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
              />
            </div>
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            Post MIGO & Spawn Lot
          </button>
        </form>

        {lastCreatedLotId && (
          <div className="mt-4 p-3 bg-[#10b981]/10 border border-[#10b981]/35 rounded-[6px] flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-[#a7f3d0]">
              <CheckCircle2 className="w-4 h-4 text-[#34d399]" />
              <span>
                Inspection Lot <span className="font-mono font-bold text-white">{lastCreatedLotId}</span> automatically spawned in WH-QI.
              </span>
            </div>
            <button
              onClick={() => navigate({ screenId: 'f1685-results', lotId: lastCreatedLotId })}
              className="inline-flex items-center gap-1 text-[#4db1ff] hover:text-white font-medium cursor-pointer"
            >
              Inspect Lot in F1685
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Delta Sync Runs & UDF/UDO Health Check */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
          <div className="px-4 py-3 bg-[#161c22] border-b border-[#2e3742] flex items-center justify-between">
            <h3 className="text-xs font-semibold text-white">Automated Delta Sync Runs</h3>
            <span className="font-mono text-[11px] text-[#8fa1b3]">S/4HANA Event Mesh</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left">
                  <th className="py-2 px-3 font-medium">Run ID</th>
                  <th className="py-2 px-2 font-medium">Mvt</th>
                  <th className="py-2 px-2 font-medium text-right">Lots</th>
                  <th className="py-2 px-2 font-medium text-right">Latency</th>
                  <th className="py-2 px-3 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2e3742]/60">
                {deltaSyncs.map((s) => (
                  <tr key={s.runId} className="hover:bg-[#232b33]/70">
                    <td className="py-2.5 px-3">
                      <div className="font-mono text-[#4db1ff]">{s.runId}</div>
                      <div className="text-[11px] text-[#7d90a3]">{s.timestamp}</div>
                    </td>
                    <td className="py-2.5 px-2 font-mono text-white">{s.movementType}</td>
                    <td className="py-2.5 px-2 text-right font-mono tabular-nums text-white">{s.lotsGenerated}</td>
                    <td className="py-2.5 px-2 text-right font-mono tabular-nums text-[#9fb0c2]">{s.latencyMs}ms</td>
                    <td className="py-2.5 px-3 text-right">
                      <ObjectStatus label={s.status} tone={s.status === 'Success' ? 'positive' : 'warning'} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
          <div className="px-4 py-3 bg-[#161c22] border-b border-[#2e3742] flex items-center justify-between">
            <h3 className="text-xs font-semibold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#34d399]" />
              UDF / UDO Clean-Core Schema Health Check
            </h3>
            <ObjectStatus label="4 / 4 VALID" tone="positive" />
          </div>
          <div className="divide-y divide-[#2e3742]/70">
            {udfHealthChecks.map((u) => (
              <div key={u.object} className="px-4 py-3 flex items-center justify-between gap-3 text-xs">
                <div>
                  <div className="font-mono font-semibold text-white">{u.object}</div>
                  <div className="text-[11px] text-[#8fa1b3] mt-0.5">
                    Migrated from {u.legacy} · {u.fields}
                  </div>
                </div>
                <ObjectStatus label={u.status} tone={u.status.includes('Retries') ? 'warning' : 'positive'} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const MaterialDocsOutboxScreen: React.FC = () => {
  const { outbox, repostOutboxItem } = useQM();
  const [filter, setFilter] = useState<'ALL' | 'Failed' | 'Posted'>('ALL');
  const [selectedId, setSelectedId] = useState<string>(outbox[0]?.id ?? '');

  const rows = outbox.filter((o) => filter === 'ALL' || o.status === filter);
  const selected = outbox.find((o) => o.id === selectedId) ?? rows[0];
  const failedCount = outbox.filter((o) => o.status === 'Failed').length;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-xl font-bold text-white">Material Docs & QC Transfer Outbox</h1>
            <ClassificationTag type="SAP S/4HANA Native" />
          </div>
          <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
            F1077 / OWTR · Unified Stock Transfers & Idempotent Transfer Notes Retry Queue
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#161c22] border border-[#2e3742] rounded-[8px]">
          {(['ALL', 'Failed', 'Posted'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
                filter === f ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
              }`}
            >
              {f === 'ALL' ? `All (${outbox.length})` : f === 'Failed' ? `Failed (${failedCount})` : 'Posted'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                  <th className="py-2.5 px-4 font-medium">Transfer Note / MatDoc</th>
                  <th className="py-2.5 px-3 font-medium">Lot / Material</th>
                  <th className="py-2.5 px-3 font-medium">SLOC Transfer</th>
                  <th className="py-2.5 px-3 font-medium text-right">Qty</th>
                  <th className="py-2.5 px-3 font-medium text-right">Status</th>
                  <th className="py-2.5 px-4 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2e3742]/70">
                {rows.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedId(item.id)}
                    className={`cursor-pointer ${
                      selected?.id === item.id ? 'bg-[#0070F2]/12' : 'hover:bg-[#232b33]/70'
                    }`}
                  >
                    <td className="py-3 px-4">
                      <div className="font-mono font-semibold text-white">{item.transferNote}</div>
                      <div className="font-mono text-[11px] text-[#4db1ff]">{item.matDoc}</div>
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-mono text-white">{item.lotId}</div>
                      <div className="text-[11px] text-[#8fa1b3]">{item.material}</div>
                    </td>
                    <td className="py-3 px-3 font-mono text-[#c5d0dc]">
                      {item.fromSloc} → {item.toSloc}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-white">
                      {item.qty.toLocaleString()} {item.uom}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <ObjectStatus
                        label={item.status === 'Failed' ? `Failed (${item.retries}×)` : 'Posted'}
                        tone={item.status === 'Failed' ? 'negative' : 'positive'}
                      />
                    </td>
                    <td className="py-3 px-4 text-right">
                      {item.status === 'Failed' ? (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            repostOutboxItem(item.id);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[4px] cursor-pointer whitespace-nowrap"
                        >
                          <RefreshCw className="w-3 h-3" />
                          Re-post Now
                        </button>
                      ) : (
                        <span className="font-mono text-[11px] text-[#34d399]">Synced</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Outbox Diagnostic Inspector */}
        {selected && (
          <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">Outbox Payload Inspector</h3>
              <ObjectStatus label={selected.status} tone={selected.status === 'Failed' ? 'negative' : 'positive'} />
            </div>

            {selected.errorMessage && (
              <div className="p-3 bg-[#2a1518] border border-[#ef4444]/40 rounded-[6px] text-xs text-[#fecaca] flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-[#f87171] shrink-0 mt-0.5" />
                <span>{selected.errorMessage}</span>
              </div>
            )}

            <pre className="p-3 bg-[#12171c] border border-[#2e3742] rounded-[6px] text-[11px] font-mono text-[#c5d0dc] overflow-x-auto leading-relaxed">
{JSON.stringify(
  {
    outboxId: selected.id,
    transferNote: selected.transferNote,
    sapMaterialDoc: selected.matDoc,
    inspectionLot: selected.lotId,
    material: selected.material,
    movementType: '321 · QI Stock Transfer',
    fromSloc: selected.fromSloc,
    toSloc: selected.toSloc,
    quantity: selected.qty,
    uom: selected.uom,
    retryCount: selected.retries,
  },
  null,
  2
)}
            </pre>

            {selected.status === 'Failed' && (
              <button
                onClick={() => repostOutboxItem(selected.id)}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Re-post Now (Idempotent BAPI Retry)
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
