import React from 'react';
import { Printer, X, FileCheck2 } from 'lucide-react';
import { useQM } from '../context/QMContext';

export const CoaPdfModal: React.FC = () => {
  const { coaLotId, closeCoaModal, lots, activeUser } = useQM();
  if (!coaLotId) return null;

  const lot = lots.find((l) => l.lotId === coaLotId);
  if (!lot) return null;

  const overallPass = lot.processResults.every((r) => r.autoLineStatus === 'PASS');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Certificate of Analysis PDF Preview"
    >
      <div className="w-full max-w-3xl bg-[#1c2228] border border-[#2e3742] rounded-lg shadow-2xl overflow-hidden my-auto">
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#161c22] border-b border-[#2e3742]">
          <div className="flex items-center gap-2.5">
            <FileCheck2 className="w-4 h-4 text-[#4db1ff]" />
            <span className="text-sm font-semibold text-white">
              Certificate of Analysis (COA) · Lot {lot.lotId}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              onClick={closeCoaModal}
              className="p-1.5 text-[#9fb0c2] hover:text-white hover:bg-[#232b33] rounded-[6px] transition-colors cursor-pointer"
              aria-label="Close COA preview"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 max-h-[80vh] overflow-y-auto bg-[#0f1318]">
          {/* Printable white document sheet */}
          <div
            id="coa-printable-area"
            className="bg-white text-[#111827] rounded-md p-7 shadow-lg border border-slate-200"
          >
            <div className="flex items-start justify-between border-b-2 border-slate-900 pb-4 mb-5">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#0070F2]">
                  PERFECT BUSINESS MANUFACTURING · SAP S/4HANA QM
                </p>
                <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                  Certificate of Analysis (COA)
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  Plant 1000 · Colombo Main Quality Assurance Laboratory · ISO 9001:2015
                </p>
              </div>
              <div className="text-right font-mono text-xs space-y-1">
                <div className="font-semibold text-slate-900">DOC: COA-{lot.lotId}</div>
                <div className="text-slate-600">Issued: {new Date().toISOString().slice(0, 10)}</div>
                <div
                  className={`inline-block px-2 py-0.5 font-semibold rounded-[4px] border ${
                    overallPass
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : 'bg-red-50 text-red-800 border-red-300'
                  }`}
                >
                  VERDICT: {overallPass ? 'CONFORMING (PASS)' : 'DEVIATION / HOLD (FAIL)'}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs mb-6 bg-slate-50 p-3.5 rounded border border-slate-200">
              <div>
                <div className="text-slate-500">Inspection Lot</div>
                <div className="font-mono font-semibold text-slate-900">{lot.lotId}</div>
              </div>
              <div>
                <div className="text-slate-500">Material Code</div>
                <div className="font-mono font-semibold text-slate-900">{lot.material}</div>
              </div>
              <div>
                <div className="text-slate-500">Batch / Origin</div>
                <div className="font-mono font-semibold text-slate-900">
                  {lot.batch} · Orig {lot.origin} ({lot.qcType})
                </div>
              </div>
              <div>
                <div className="text-slate-500">Lot / Sample Qty</div>
                <div className="font-mono font-semibold text-slate-900 tabular-nums">
                  {lot.lotQty.toLocaleString()} {lot.uom} (n={lot.sampleQty})
                </div>
              </div>
              <div className="col-span-2">
                <div className="text-slate-500">Material Description</div>
                <div className="font-semibold text-slate-900">{lot.materialDesc}</div>
              </div>
              <div className="col-span-2">
                <div className="text-slate-500">Sampling Scheme / Reference</div>
                <div className="font-mono text-slate-800">
                  {lot.aqlLevel} · {lot.vendorOrOrder}
                </div>
              </div>
            </div>

            <h3 className="text-xs font-bold text-slate-700 mb-2">
              Recorded Inspection Characteristics (QE51N / F1685)
            </h3>
            <table className="w-full text-xs border-collapse mb-6">
              <thead>
                <tr className="bg-slate-100 text-slate-700 border-y border-slate-300">
                  <th className="text-left py-2 px-2.5 font-semibold">MIC</th>
                  <th className="text-left py-2 px-2.5 font-semibold">Characteristic</th>
                  <th className="text-left py-2 px-2.5 font-semibold">Specification</th>
                  <th className="text-right py-2 px-2.5 font-semibold">Measured</th>
                  <th className="text-right py-2 px-2.5 font-semibold">Defects</th>
                  <th className="text-right py-2 px-2.5 font-semibold">Valuation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {lot.processResults.map((res) => (
                  <tr key={res.micCode}>
                    <td className="py-2 px-2.5 font-mono text-slate-700">{res.micCode}</td>
                    <td className="py-2 px-2.5 font-medium text-slate-900">{res.title}</td>
                    <td className="py-2 px-2.5 font-mono text-slate-600">
                      {res.type === 'Quantitative'
                        ? `${res.lsl ?? '-'} – ${res.usl ?? '-'} ${res.unit}`
                        : 'Selected Set PASS'}
                    </td>
                    <td className="py-2 px-2.5 text-right font-mono font-semibold tabular-nums">
                      {res.measuredValue} {res.type === 'Quantitative' ? res.unit : ''}
                    </td>
                    <td className="py-2 px-2.5 text-right font-mono tabular-nums">
                      {res.defectsFound} / {res.maxAllowedDefects}
                    </td>
                    <td className="py-2 px-2.5 text-right font-mono font-semibold">
                      <span
                        className={
                          res.autoLineStatus === 'PASS' ? 'text-emerald-700' : 'text-red-700'
                        }
                      >
                        {res.autoLineStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="grid grid-cols-3 gap-3 text-xs border-t border-slate-200 pt-4 mb-6">
              <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                <div className="text-slate-500">Unrestricted (WH-FG)</div>
                <div className="font-mono font-bold text-slate-900 tabular-nums mt-0.5">
                  {lot.stockSplit.unrestricted.toLocaleString()} {lot.uom}
                </div>
              </div>
              <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                <div className="text-slate-500">Blocked / Reject (WH-REJ)</div>
                <div className="font-mono font-bold text-slate-900 tabular-nums mt-0.5">
                  {lot.stockSplit.blocked.toLocaleString()} {lot.uom}
                </div>
              </div>
              <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                <div className="text-slate-500">Rework Holding (WH-RWK)</div>
                <div className="font-mono font-bold text-slate-900 tabular-nums mt-0.5">
                  {lot.stockSplit.rework.toLocaleString()} {lot.uom}
                </div>
              </div>
            </div>

            <div className="flex items-end justify-between border-t border-slate-300 pt-4 text-xs">
              <div>
                <div className="text-slate-500">Authorized Quality Sign-Off</div>
                <div className="font-semibold text-slate-900 mt-1">{activeUser.name}</div>
                <div className="text-slate-600">{activeUser.title} · {activeUser.roleKey}</div>
              </div>
              <div className="text-right font-mono text-slate-600">
                <div>Usage Decision: {lot.udCode ? `${lot.udCode} (Posted)` : 'Pending QA11'}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  Generated by SAP S/4HANA QM · Clean-Core Certificate Engine
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
