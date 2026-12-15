import React, { useEffect, useState } from 'react';
import {
  Plus,
  CheckCircle2,
  ShieldCheck,
  Database,
  Clock,
  Calculator,
  Ban,
} from 'lucide-react';
import { useQM } from '../context/QMContext';
import { ClassificationTag, ObjectStatus } from '../components/BadgeTag';
import {
  calculateIso2859,
  EQUIPMENT_MOLDS,
  FORMULATION_RECIPES,
  MATERIAL_QM_ITEMS,
  QC_TYPE_MAPPINGS,
  SHIFT_DEFINITIONS,
  SLOC_MAPPINGS,
} from '../data/seedData';
import { LotOrigin } from '../types/qm';

export const Space1MasterData: React.FC = () => {
  const { route } = useQM();
  switch (route.screenId) {
    case 'qp03-plans':
      return <InspectionPlansScreen initialTab={route.subTab} />;
    case 'qs23-mics':
      return <MicMasterScreen initialTab={route.subTab} />;
    case 'qs41-catalogs':
      return <CatalogsScreen initialTab={route.subTab} />;
    case 'qs51-selected-sets':
      return <SelectedSetsScreen />;
    case 'qdv2-sampling':
      return <SamplingAqlScreen initialTab={route.subTab} />;
    case 'mm02-masters':
      return <MaterialMoldShiftScreen initialTab={route.subTab} />;
    default:
      return <InspectionPlansScreen />;
  }
};

/* ---------- 1.1 QP03 / F3788 Manage Inspection Plans ---------- */
const InspectionPlansScreen: React.FC<{ initialTab?: string }> = ({ initialTab }) => {
  const { plans, toggleDefaultActivePlan, addInspectionPlan } = useQM();
  const [tab, setTab] = useState<'plans' | 'mapping'>(initialTab === 'mapping' ? 'mapping' : 'plans');
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [qcType, setQcType] = useState<'ICI' | 'SQI' | 'IPI' | 'FGI' | 'SRI'>('ICI');
  const [matGroup, setMatGroup] = useState('FAB-PON');
  const [samplingProc, setSamplingProc] = useState('ISO-2859-GII-2.5');

  useEffect(() => {
    if (initialTab === 'mapping' || initialTab === 'plans') setTab(initialTab);
  }, [initialTab]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const originMap: Record<typeof qcType, LotOrigin> = {
      ICI: '01',
      SQI: '03',
      IPI: '03',
      FGI: '04',
      SRI: '06',
    };
    addInspectionPlan({
      planGroup: `50000${Math.floor(700 + Math.random() * 290)}`,
      counter: '01',
      name: name.trim(),
      qcType,
      lotOrigin: originMap[qcType],
      materialGroup: matGroup,
      usage: qcType === 'SQI' || qcType === 'IPI' ? '3 · Production' : '5 · Goods Receipt',
      status: 'Released',
      isDefaultActive: false,
      characteristicCount: 5,
      samplingProc,
    });
    setName('');
    setShowAdd(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-xl font-bold text-white">Manage Inspection Plans</h1>
            <ClassificationTag type="SAP S/4HANA Native" />
          </div>
          <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
            QP03 / F3788 · QC Templates, Single Default Active Toggle & QC Type Origin Mapping
          </p>
        </div>
        <button
          onClick={() => setShowAdd((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          New Inspection Plan
        </button>
      </div>

      <div className="flex items-center gap-1 p-1 bg-[#161c22] border border-[#2e3742] rounded-[8px] w-fit">
        <button
          onClick={() => setTab('plans')}
          className={`px-3 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
            tab === 'plans' ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
          }`}
        >
          QC Templates & Default Toggle ({plans.length})
        </button>
        <button
          onClick={() => setTab('mapping')}
          className={`px-3 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
            tab === 'mapping' ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
          }`}
        >
          QC Type Master & SAP Origin Mapping
        </button>
      </div>

      {showAdd && (
        <form
          onSubmit={handleAdd}
          className="bg-[#1c2228] border border-[#0070F2]/50 rounded-lg p-4 grid grid-cols-1 md:grid-cols-5 gap-3 items-end"
        >
          <div className="md:col-span-2">
            <label className="block text-[11px] text-[#8fa1b3] mb-1">Plan / Template Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Incoming Rib Steel Rod ICI"
              className="w-full px-3 py-1.5 text-xs bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white outline-none focus:border-[#0070F2]"
            />
          </div>
          <div>
            <label className="block text-[11px] text-[#8fa1b3] mb-1">QC Type</label>
            <select
              value={qcType}
              onChange={(e) => setQcType(e.target.value as typeof qcType)}
              className="w-full px-2.5 py-1.5 text-xs bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white outline-none"
            >
              <option value="ICI">ICI (Origin 01)</option>
              <option value="SQI">SQI (Origin 03)</option>
              <option value="IPI">IPI (Origin 03)</option>
              <option value="FGI">FGI (Origin 04)</option>
              <option value="SRI">SRI (Origin 06)</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] text-[#8fa1b3] mb-1">Material Group</label>
            <input
              type="text"
              value={matGroup}
              onChange={(e) => setMatGroup(e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="flex-1 px-3 py-1.5 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] cursor-pointer"
            >
              Create Plan
            </button>
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="px-3 py-1.5 text-xs bg-[#232b33] text-[#9fb0c2] hover:text-white rounded-[6px] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {tab === 'plans' ? (
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
          <div className="px-4 py-3 bg-[#161c22] border-b border-[#2e3742] flex items-center justify-between text-xs">
            <span className="text-[#9fb0c2]">
              Single Default Active constraint: toggling a plan active automatically deactivates competing defaults for the same QC Type + Material Group.
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]/50">
                  <th className="py-2.5 px-4 font-medium">Plan Group</th>
                  <th className="py-2.5 px-3 font-medium">Template Description</th>
                  <th className="py-2.5 px-3 font-medium">QC Type / Origin</th>
                  <th className="py-2.5 px-3 font-medium">Mat Group</th>
                  <th className="py-2.5 px-3 font-medium">Sampling</th>
                  <th className="py-2.5 px-3 font-medium text-right">MICs</th>
                  <th className="py-2.5 px-4 font-medium text-right">Default Active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2e3742]/70">
                {plans.map((p) => (
                  <tr key={p.id} className="hover:bg-[#232b33]/70">
                    <td className="py-3 px-4 font-mono text-[#4db1ff]">
                      {p.planGroup}/{p.counter}
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-medium text-white">{p.name}</div>
                      <div className="text-[11px] text-[#7d90a3]">{p.usage} · Updated {p.updatedAt}</div>
                    </td>
                    <td className="py-3 px-3 font-mono">
                      {p.qcType} · Orig {p.lotOrigin}
                    </td>
                    <td className="py-3 px-3 font-mono text-[#c5d0dc]">{p.materialGroup}</td>
                    <td className="py-3 px-3 font-mono text-[#9fb0c2]">{p.samplingProc}</td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums">{p.characteristicCount}</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => toggleDefaultActivePlan(p.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono rounded-[4px] border transition-colors cursor-pointer ${
                          p.isDefaultActive
                            ? 'bg-[#10b981]/15 text-[#34d399] border-[#10b981]/40'
                            : 'bg-[#232b33] text-[#8fa1b3] border-[#2e3742] hover:text-white'
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        {p.isDefaultActive ? 'DEFAULT ACTIVE' : 'Set Default'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                  <th className="py-2.5 px-4 font-medium">QC Type</th>
                  <th className="py-2.5 px-3 font-medium">Legacy QC Module Term</th>
                  <th className="py-2.5 px-3 font-medium">SAP Lot Origin</th>
                  <th className="py-2.5 px-3 font-medium">SAP Inspection Type</th>
                  <th className="py-2.5 px-3 font-medium">Auto-Lot Event Trigger</th>
                  <th className="py-2.5 px-4 font-medium text-right">Default Plan Group</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2e3742]/70">
                {QC_TYPE_MAPPINGS.map((m) => (
                  <tr key={m.qcType} className="hover:bg-[#232b33]/70">
                    <td className="py-3 px-4 font-mono font-semibold text-[#4db1ff]">{m.qcType}</td>
                    <td className="py-3 px-3 text-white">{m.legacyName}</td>
                    <td className="py-3 px-3 font-mono">Origin {m.sapLotOrigin}</td>
                    <td className="py-3 px-3 text-[#c5d0dc]">{m.sapInspType}</td>
                    <td className="py-3 px-3 font-mono text-[#9fb0c2]">{m.autoLotTrigger}</td>
                    <td className="py-3 px-4 text-right font-mono text-[#34d399]">{m.defaultPlanGroup}</td>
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

/* ---------- 1.2 QS23 / F2654 Master Inspection Characteristics ---------- */
const MicMasterScreen: React.FC<{ initialTab?: string }> = ({ initialTab }) => {
  const { mics, addMic } = useQM();
  const [catFilter, setCatFilter] = useState<'ALL' | 'QC Parameter' | 'Machine Parameter'>(
    initialTab === 'machine' ? 'Machine Parameter' : initialTab === 'qc' ? 'QC Parameter' : 'ALL'
  );
  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'QC Parameter' | 'Machine Parameter'>('QC Parameter');
  const [type, setType] = useState<'Quantitative' | 'Qualitative'>('Quantitative');
  const [unit, setUnit] = useState('mm');
  const [lsl, setLsl] = useState('10');
  const [usl, setUsl] = useState('12');

  const filtered = mics.filter((m) => catFilter === 'ALL' || m.category === catFilter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !title.trim()) return;
    addMic({
      code: code.trim().toUpperCase(),
      title: title.trim(),
      category,
      type,
      unit: type === 'Qualitative' ? 'CODE' : unit,
      target: type === 'Qualitative' ? 'PASS' : String(((Number(lsl) + Number(usl)) / 2).toFixed(1)),
      lsl: type === 'Quantitative' ? Number(lsl) : undefined,
      usl: type === 'Quantitative' ? Number(usl) : undefined,
      selectedSet: type === 'Qualitative' ? 'VAL-STD' : undefined,
      controlIndicators: type === 'Quantitative' ? 'LSL + USL + Measured' : 'Selected Set Valuation',
      status: 'Released',
    });
    setCode('');
    setTitle('');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-xl font-bold text-white">Master Inspection Characteristics</h1>
            <ClassificationTag type="SAP S/4HANA Native" />
          </div>
          <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
            QS23 / F2654 · Unified Catalog of QC Parameters & Injection Machine Parameters
          </p>
        </div>
        <div className="flex items-center gap-1 p-1 bg-[#161c22] border border-[#2e3742] rounded-[8px]">
          {(['ALL', 'QC Parameter', 'Machine Parameter'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setCatFilter(f)}
              className={`px-3 py-1.5 text-xs font-medium rounded-[6px] whitespace-nowrap cursor-pointer ${
                catFilter === f ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
              }`}
            >
              {f === 'ALL' ? `All (${mics.length})` : `${f}s`}
            </button>
          ))}
        </div>
      </div>

      {/* Add MIC inline bar */}
      <form
        onSubmit={handleSubmit}
        className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3 items-end"
      >
        <div>
          <label className="block text-[11px] text-[#8fa1b3] mb-1">MIC Code</label>
          <input
            type="text"
            required
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="MIC-RIB-TNS"
            className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white outline-none focus:border-[#0070F2]"
          />
        </div>
        <div className="lg:col-span-2">
          <label className="block text-[11px] text-[#8fa1b3] mb-1">Characteristic Description</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Rib Flexural Tensile Load"
            className="w-full px-2.5 py-1.5 text-xs bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white outline-none focus:border-[#0070F2]"
          />
        </div>
        <div>
          <label className="block text-[11px] text-[#8fa1b3] mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as typeof category)}
            className="w-full px-2.5 py-1.5 text-xs bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white outline-none"
          >
            <option value="QC Parameter">QC Parameter</option>
            <option value="Machine Parameter">Machine Parameter</option>
          </select>
        </div>
        <div>
          <label className="block text-[11px] text-[#8fa1b3] mb-1">Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as typeof type)}
            className="w-full px-2.5 py-1.5 text-xs bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white outline-none"
          >
            <option value="Quantitative">Quantitative</option>
            <option value="Qualitative">Qualitative</option>
          </select>
        </div>
        {type === 'Quantitative' ? (
          <div className="grid grid-cols-3 gap-1.5">
            <div>
              <label className="block text-[11px] text-[#8fa1b3] mb-1">LSL</label>
              <input
                type="number"
                step="0.1"
                value={lsl}
                onChange={(e) => setLsl(e.target.value)}
                className="w-full px-1.5 py-1.5 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#8fa1b3] mb-1">USL</label>
              <input
                type="number"
                step="0.1"
                value={usl}
                onChange={(e) => setUsl(e.target.value)}
                className="w-full px-1.5 py-1.5 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#8fa1b3] mb-1">Unit</label>
              <input
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full px-1.5 py-1.5 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
              />
            </div>
          </div>
        ) : (
          <div>
            <label className="block text-[11px] text-[#8fa1b3] mb-1">Selected Set</label>
            <div className="px-2.5 py-1.5 text-xs font-mono bg-[#161c22] border border-[#2e3742] rounded-[6px] text-[#4db1ff]">
              VAL-STD
            </div>
          </div>
        )}
        <button
          type="submit"
          className="px-3 py-1.5 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] cursor-pointer"
        >
          Add MIC
        </button>
      </form>

      <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                <th className="py-2.5 px-4 font-medium">MIC Code</th>
                <th className="py-2.5 px-3 font-medium">Description</th>
                <th className="py-2.5 px-3 font-medium">Category</th>
                <th className="py-2.5 px-3 font-medium">Type</th>
                <th className="py-2.5 px-3 font-medium text-right">Target / Tolerance</th>
                <th className="py-2.5 px-3 font-medium">Control Indicators</th>
                <th className="py-2.5 px-4 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2e3742]/70">
              {filtered.map((m) => (
                <tr key={m.id} className="hover:bg-[#232b33]/70">
                  <td className="py-3 px-4 font-mono text-[#4db1ff]">{m.code}</td>
                  <td className="py-3 px-3 text-white font-medium">{m.title}</td>
                  <td className="py-3 px-3 text-[#c5d0dc]">{m.category}</td>
                  <td className="py-3 px-3 font-mono text-[#9fb0c2]">{m.type}</td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-white">
                    {m.type === 'Quantitative'
                      ? `${m.target} ${m.unit} (${m.lsl}–${m.usl})`
                      : `${m.target} · ${m.selectedSet}`}
                  </td>
                  <td className="py-3 px-3 text-[#8fa1b3]">{m.controlIndicators}</td>
                  <td className="py-3 px-4 text-right">
                    <ObjectStatus label={m.status} tone="positive" />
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

/* ---------- 1.3 QS41 Edit Code Groups & Catalogs ---------- */
const CatalogsScreen: React.FC<{ initialTab?: string }> = ({ initialTab }) => {
  const { catalogCodes, addCatalogCode } = useQM();
  const [tab, setTab] = useState<'cat9' | 'ncr' | 'cds'>(
    initialTab === 'ncr' ? 'ncr' : initialTab === 'cds' ? 'cds' : 'cat9'
  );
  const [codeGroup, setCodeGroup] = useState('REJ-FAB');
  const [code, setCode] = useState('');
  const [desc, setDesc] = useState('');
  const [selectedCds, setSelectedCds] = useState('I_InspectionLot');

  useEffect(() => {
    if (initialTab === 'cat9' || initialTab === 'ncr' || initialTab === 'cds') {
      setTab(initialTab);
    }
  }, [initialTab]);

  const cat9Rows = catalogCodes.filter((c) => c.catalog === '9');
  const ncrRows = catalogCodes.filter((c) => c.catalog !== '9');

  const curatedViews = [
    {
      name: 'I_InspectionLot',
      release: 'C1 Released (Clean-Core)',
      purpose: 'Header worklist for Origin 01/03/04/06 lots & O/R/A counts',
      sampleCols: 'InspectionLot, InspectionLotOrigin, Material, Batch, InspectionLotQuantity',
    },
    {
      name: 'I_InspPlanOperation',
      release: 'C1 Released (Clean-Core)',
      purpose: 'Inspection plan operations, MIC tolerances & sampling links',
      sampleCols: 'InspectionPlanGroup, InspectionPlanInternalVersion, MasterInspectionCharacteristic',
    },
    {
      name: 'ZQC_I_GateTrace',
      release: 'Custom RAP CDS View',
      purpose: '4-Gate genealogy linking Cut Panel ← ICI → Canopy → End Line → FGI',
      sampleCols: 'TraceId, IciLotId, CanopyServerClock, FinalAqlLock, Wf121Status',
    },
    {
      name: 'I_QualityNotification',
      release: 'C1 Released (Clean-Core)',
      purpose: '8D CAPA foreign-key graph (NCR, CAR, RCA D4, ICA D5–D7)',
      sampleCols: 'QualityNotification, InspectionLot, NotificationType, CreationDate',
    },
  ];

  const handleAddCat9 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !desc.trim()) return;
    addCatalogCode({
      catalog: '9',
      catalogLabel: 'Cat 9 · Reject Reasons',
      codeGroup,
      code: code.trim().toUpperCase(),
      description: desc.trim(),
      severity: 'Major',
      active: true,
    });
    setCode('');
    setDesc('');
  };

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1 className="text-xl font-bold text-white">Edit Code Groups & Catalogs</h1>
          <ClassificationTag type="SAP ERP Native" />
        </div>
        <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
          QS41 · Reject Reasons (Cat 9), NCR Coding / Tasks (Cat D / E / 2 / 8) & Curated CDS Data Sources
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-1 p-1 bg-[#161c22] border border-[#2e3742] rounded-[8px] w-fit">
        <button
          onClick={() => setTab('cat9')}
          className={`px-3 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
            tab === 'cat9' ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
          }`}
        >
          Reject Reasons (Cat 9)
        </button>
        <button
          onClick={() => setTab('ncr')}
          className={`px-3 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
            tab === 'ncr' ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
          }`}
        >
          NCR Types & CAPA Actions (Cat D / E / 2 / 8)
        </button>
        <button
          onClick={() => setTab('cds')}
          className={`px-3 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
            tab === 'cds' ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
          }`}
        >
          Curated Data Sources (Raw SQL Removed)
        </button>
      </div>

      {tab === 'cat9' && (
        <div className="space-y-4">
          <form
            onSubmit={handleAddCat9}
            className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-4 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
          >
            <div>
              <label className="block text-[11px] text-[#8fa1b3] mb-1">Code Group (Cat 9)</label>
              <select
                value={codeGroup}
                onChange={(e) => setCodeGroup(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
              >
                <option value="REJ-FAB">REJ-FAB (Fabric)</option>
                <option value="REJ-STCH">REJ-STCH (Stitching)</option>
                <option value="REJ-MOLD">REJ-MOLD (Molding)</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] text-[#8fa1b3] mb-1">Defect Code</label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="F03"
                className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#8fa1b3] mb-1">Reject Reason Description</label>
              <input
                type="text"
                required
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="UV Coating Uneven Streak"
                className="w-full px-2.5 py-1.5 text-xs bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
              />
            </div>
            <button
              type="submit"
              className="px-3 py-1.5 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] cursor-pointer"
            >
              Add Cat 9 Code
            </button>
          </form>

          <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                  <th className="py-2.5 px-4 font-medium">Catalog</th>
                  <th className="py-2.5 px-3 font-medium">Code Group</th>
                  <th className="py-2.5 px-3 font-medium">Code</th>
                  <th className="py-2.5 px-3 font-medium">Reject Reason</th>
                  <th className="py-2.5 px-4 font-medium text-right">Severity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2e3742]/70">
                {cat9Rows.map((c) => (
                  <tr key={c.id} className="hover:bg-[#232b33]/70">
                    <td className="py-2.5 px-4 font-mono text-[#9fb0c2]">Cat {c.catalog}</td>
                    <td className="py-2.5 px-3 font-mono text-[#4db1ff]">{c.codeGroup}</td>
                    <td className="py-2.5 px-3 font-mono font-semibold text-white">{c.code}</td>
                    <td className="py-2.5 px-3 text-white">{c.description}</td>
                    <td className="py-2.5 px-4 text-right">
                      <ObjectStatus
                        label={c.severity ?? 'Major'}
                        tone={c.severity === 'Critical' ? 'negative' : c.severity === 'Major' ? 'warning' : 'neutral'}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'ncr' && (
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                <th className="py-2.5 px-4 font-medium">Catalog</th>
                <th className="py-2.5 px-3 font-medium">Code Group</th>
                <th className="py-2.5 px-3 font-medium">Code</th>
                <th className="py-2.5 px-4 font-medium">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2e3742]/70">
              {ncrRows.map((c) => (
                <tr key={c.id} className="hover:bg-[#232b33]/70">
                  <td className="py-2.5 px-4 font-mono text-[#4db1ff]">{c.catalogLabel}</td>
                  <td className="py-2.5 px-3 font-mono text-[#c5d0dc]">{c.codeGroup}</td>
                  <td className="py-2.5 px-3 font-mono font-semibold text-white">{c.code}</td>
                  <td className="py-2.5 px-4 text-white">{c.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'cds' && (
        <div className="space-y-4">
          <div className="bg-[#23191b] border border-[#ef4444]/40 rounded-lg p-4 flex items-start gap-3">
            <Ban className="w-5 h-5 text-[#f87171] shrink-0 mt-0.5" />
            <div className="text-xs">
              <div className="font-semibold text-[#fecaca]">
                Legacy Raw SQL Endpoint (`/api/exec-query`) Permanently Removed
              </div>
              <p className="text-[#fca5a5]/90 mt-1">
                Arbitrary SQL execution violated Clean-Core security and SAP BTP audit rules. All dropdowns, inspection lookups, and reports now consume whitelisted C1-Released SAP CDS Views and RAP Projection Views below.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {curatedViews.map((v) => (
              <button
                key={v.name}
                onClick={() => setSelectedCds(v.name)}
                className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                  selectedCds === v.name
                    ? 'bg-[#1c2228] border-[#0070F2]'
                    : 'bg-[#1c2228] border-[#2e3742] hover:border-[#4db1ff]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-semibold text-[#4db1ff]">{v.name}</span>
                  <ObjectStatus label={v.release} tone="positive" />
                </div>
                <p className="text-xs text-white mt-2">{v.purpose}</p>
                <div className="mt-2.5 text-[11px] font-mono text-[#8fa1b3] bg-[#12171c] p-2 rounded border border-[#2e3742]">
                  SELECT {v.sampleCols}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------- 1.4 QS51 Edit Selected Sets ---------- */
const SelectedSetsScreen: React.FC = () => {
  const { selectedSets, addSelectedSetValue } = useQM();
  const [selectedSet, setSelectedSet] = useState('VAL-STD');
  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');
  const [valuation, setValuation] = useState<'PASS' | 'FAIL' | 'INFO'>('PASS');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !description.trim()) return;
    addSelectedSetValue({
      selectedSet,
      codeGroup: selectedSet === 'VAL-MACH' ? 'SQI-CAV' : 'QM-VAL',
      code: code.trim().toUpperCase(),
      description: description.trim(),
      valuation,
      defectClass: valuation === 'FAIL' ? 'Major Defect' : valuation === 'INFO' ? 'Info Only' : 'None',
    });
    setCode('');
    setDescription('');
  };

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1 className="text-xl font-bold text-white">Edit Selected Sets</h1>
          <ClassificationTag type="SAP ERP Native" />
        </div>
        <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
          QS51 · Explicit PASS / FAIL / INFO Valuation List Values (Zero Ambiguous Legacy Codes)
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-4 grid grid-cols-1 sm:grid-cols-5 gap-3 items-end"
      >
        <div>
          <label className="block text-[11px] text-[#8fa1b3] mb-1">Selected Set</label>
          <select
            value={selectedSet}
            onChange={(e) => setSelectedSet(e.target.value)}
            className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
          >
            <option value="VAL-STD">VAL-STD</option>
            <option value="VAL-MACH">VAL-MACH</option>
            <option value="VAL-AQL">VAL-AQL</option>
          </select>
        </div>
        <div>
          <label className="block text-[11px] text-[#8fa1b3] mb-1">Code Value</label>
          <input
            type="text"
            required
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="COND-OK"
            className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
          />
        </div>
        <div>
          <label className="block text-[11px] text-[#8fa1b3] mb-1">Description</label>
          <input
            type="text"
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Conditional Pass w/ Deviation"
            className="w-full px-2.5 py-1.5 text-xs bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
          />
        </div>
        <div>
          <label className="block text-[11px] text-[#8fa1b3] mb-1">Explicit Valuation</label>
          <select
            value={valuation}
            onChange={(e) => setValuation(e.target.value as 'PASS' | 'FAIL' | 'INFO')}
            className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
          >
            <option value="PASS">PASS (Accepted)</option>
            <option value="FAIL">FAIL (Rejected)</option>
            <option value="INFO">INFO (Observation)</option>
          </select>
        </div>
        <button
          type="submit"
          className="px-3 py-1.5 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] cursor-pointer"
        >
          Add Valuation
        </button>
      </form>

      <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
              <th className="py-2.5 px-4 font-medium">Selected Set</th>
              <th className="py-2.5 px-3 font-medium">Code Group</th>
              <th className="py-2.5 px-3 font-medium">Code</th>
              <th className="py-2.5 px-3 font-medium">Description</th>
              <th className="py-2.5 px-3 font-medium">Defect Class</th>
              <th className="py-2.5 px-4 font-medium text-right">SAP Valuation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2e3742]/70">
            {selectedSets.map((s) => (
              <tr key={s.id} className="hover:bg-[#232b33]/70">
                <td className="py-2.5 px-4 font-mono text-[#4db1ff]">{s.selectedSet}</td>
                <td className="py-2.5 px-3 font-mono text-[#9fb0c2]">{s.codeGroup}</td>
                <td className="py-2.5 px-3 font-mono font-semibold text-white">{s.code}</td>
                <td className="py-2.5 px-3 text-white">{s.description}</td>
                <td className="py-2.5 px-3 text-[#8fa1b3]">{s.defectClass}</td>
                <td className="py-2.5 px-4 text-right">
                  <ObjectStatus
                    label={s.valuation}
                    tone={s.valuation === 'PASS' ? 'positive' : s.valuation === 'FAIL' ? 'negative' : 'info'}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ---------- 1.5 QDV2 / QDP1 Sampling Procedure & ISO 2859-1 AQL ---------- */
const SamplingAqlScreen: React.FC<{ initialTab?: string }> = ({ initialTab }) => {
  const [mode, setMode] = useState<'aql' | 'pct' | 'fixed'>(initialTab === 'calc' ? 'pct' : 'aql');
  const [lotSize, setLotSize] = useState(1200);
  const [pctRate, setPctRate] = useState(10);
  const [fixedQty, setFixedQty] = useState(32);
  const [inspLevel, setInspLevel] = useState<'GI' | 'GII' | 'GIII' | 'S1' | 'S2' | 'S3' | 'S4'>('GII');
  const [severity, setSeverity] = useState<'Normal' | 'Tightened' | 'Reduced'>('Normal');
  const [aql, setAql] = useState('1.5');
  const [defectsFound, setDefectsFound] = useState(2);

  const iso = calculateIso2859(lotSize, inspLevel, aql, severity);
  const pctSample = Math.min(lotSize, Math.max(1, Math.ceil((lotSize * pctRate) / 100)));
  const fixedSample = Math.min(lotSize, Math.max(1, fixedQty));

  const activeSample = mode === 'aql' ? iso.sampleSize : mode === 'pct' ? pctSample : fixedSample;
  const activeAc = mode === 'aql' ? iso.ac : Math.floor(activeSample * 0.025);
  const activeRe = activeAc + 1;
  const isPass = defectsFound <= activeAc;

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1 className="text-xl font-bold text-white">
            Sampling Procedure & ISO 2859-1 AQL Calculator
          </h1>
          <ClassificationTag type="SAP ERP Native" />
        </div>
        <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
          QDV2 / QDP1 · Interactive Comparison: Percentage (200) vs. Fixed Quantity (100) vs. ISO 2859-1 AQL Scheme
        </p>
      </div>

      {/* Mode Selector */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-[#161c22] border border-[#2e3742] rounded-[8px] w-fit">
        <button
          onClick={() => setMode('aql')}
          className={`px-3 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
            mode === 'aql' ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
          }`}
        >
          ISO 2859-1 AQL Scheme (QDP1 / 300)
        </button>
        <button
          onClick={() => setMode('pct')}
          className={`px-3 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
            mode === 'pct' ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
          }`}
        >
          Percentage Sample (QDV2 · 200)
        </button>
        <button
          onClick={() => setMode('fixed')}
          className={`px-3 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
            mode === 'fixed' ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
          }`}
        >
          Fixed Quantity (QDV2 · 100)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Controls */}
        <div className="lg:col-span-2 bg-[#1c2228] border border-[#2e3742] rounded-lg p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-[#9fb0c2] mb-1.5">Inspection Lot Size (N)</label>
              <input
                type="number"
                min={2}
                max={600000}
                value={lotSize}
                onChange={(e) => setLotSize(Math.max(2, Number(e.target.value) || 2))}
                className="w-full px-3 py-2 text-sm font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white tabular-nums outline-none focus:border-[#0070F2]"
              />
            </div>

            {mode === 'pct' && (
              <div>
                <label className="block text-xs text-[#9fb0c2] mb-1.5">Sampling Percentage (%)</label>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={pctRate}
                  onChange={(e) => setPctRate(Math.min(100, Math.max(1, Number(e.target.value) || 1)))}
                  className="w-full px-3 py-2 text-sm font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white tabular-nums outline-none focus:border-[#0070F2]"
                />
              </div>
            )}

            {mode === 'fixed' && (
              <div>
                <label className="block text-xs text-[#9fb0c2] mb-1.5">Fixed Sample Quantity (n)</label>
                <input
                  type="number"
                  min={1}
                  max={5000}
                  value={fixedQty}
                  onChange={(e) => setFixedQty(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full px-3 py-2 text-sm font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white tabular-nums outline-none focus:border-[#0070F2]"
                />
              </div>
            )}

            {mode === 'aql' && (
              <>
                <div>
                  <label className="block text-xs text-[#9fb0c2] mb-1.5">Inspection Level</label>
                  <select
                    value={inspLevel}
                    onChange={(e) => setInspLevel(e.target.value as typeof inspLevel)}
                    className="w-full px-3 py-2 text-sm font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white outline-none"
                  >
                    <option value="GI">General Level I (GI)</option>
                    <option value="GII">General Level II (GII · Standard)</option>
                    <option value="GIII">General Level III (GIII · Strict)</option>
                    <option value="S1">Special S1</option>
                    <option value="S2">Special S2</option>
                    <option value="S3">Special S3</option>
                    <option value="S4">Special S4</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#9fb0c2] mb-1.5">AQL (Acceptance Quality Limit)</label>
                  <select
                    value={aql}
                    onChange={(e) => setAql(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white outline-none"
                  >
                    {['0.65', '1.0', '1.5', '2.5', '4.0', '6.5'].map((v) => (
                      <option key={v} value={v}>
                        AQL {v}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#9fb0c2] mb-1.5">Inspection Severity</label>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value as typeof severity)}
                    className="w-full px-3 py-2 text-sm font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white outline-none"
                  >
                    <option value="Normal">Normal Inspection</option>
                    <option value="Tightened">Tightened Inspection</option>
                    <option value="Reduced">Reduced Inspection</option>
                  </select>
                </div>
              </>
            )}
          </div>

          <div className="pt-4 border-t border-[#2e3742]">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-[#9fb0c2]">Simulate Defects Found in Sample</span>
              <span className="font-mono font-bold text-white tabular-nums">{defectsFound} defects</span>
            </div>
            <input
              type="range"
              min={0}
              max={Math.max(15, activeRe + 6)}
              value={defectsFound}
              onChange={(e) => setDefectsFound(Number(e.target.value))}
              className="w-full accent-[#0070F2] cursor-pointer"
            />
          </div>

          {/* Side-by-side comparison table */}
          <div className="pt-3 border-t border-[#2e3742]">
            <div className="text-xs font-semibold text-white mb-2.5">
              Live Procedure Comparison for Lot Size N = {lotSize.toLocaleString()}
            </div>
            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-[#161c22] border border-[#2e3742] rounded-[6px]">
                <div className="text-[#8fa1b3]">Fixed Qty (100)</div>
                <div className="font-mono text-lg font-bold text-white tabular-nums mt-1">
                  n = {fixedSample}
                </div>
                <div className="text-[11px] text-[#7d90a3] mt-0.5">Static sample count</div>
              </div>
              <div className="p-3 bg-[#161c22] border border-[#2e3742] rounded-[6px]">
                <div className="text-[#8fa1b3]">Percentage (200 · {pctRate}%)</div>
                <div className="font-mono text-lg font-bold text-white tabular-nums mt-1">
                  n = {pctSample}
                </div>
                <div className="text-[11px] text-[#7d90a3] mt-0.5">Linear scaling</div>
              </div>
              <div className="p-3 bg-[#161c22] border border-[#0070F2]/50 rounded-[6px]">
                <div className="text-[#4db1ff]">ISO 2859-1 ({inspLevel} / {aql})</div>
                <div className="font-mono text-lg font-bold text-white tabular-nums mt-1">
                  n = {iso.sampleSize} (Code {iso.codeLetter})
                </div>
                <div className="text-[11px] text-[#9fb0c2] font-mono mt-0.5">
                  Ac {iso.ac} / Re {iso.re}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Verdict Panel */}
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-[#9fb0c2]">Live Sampling Verdict</span>
              <ObjectStatus label={isPass ? 'LOT ACCEPTED' : 'LOT REJECTED'} tone={isPass ? 'positive' : 'negative'} />
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-2 border-b border-[#2e3742]">
                <span className="text-[#8fa1b3]">SAP Sampling Type</span>
                <span className="font-mono text-white">
                  {mode === 'aql' ? '300 · ISO 2859-1' : mode === 'pct' ? '200 · Percentage' : '100 · Fixed Qty'}
                </span>
              </div>
              {mode === 'aql' && (
                <div className="flex justify-between py-2 border-b border-[#2e3742]">
                  <span className="text-[#8fa1b3]">Sample Size Code Letter</span>
                  <span className="font-mono font-bold text-[#4db1ff] text-base">{iso.codeLetter}</span>
                </div>
              )}
              <div className="flex justify-between py-2 border-b border-[#2e3742]">
                <span className="text-[#8fa1b3]">Calculated Sample (n)</span>
                <span className="font-mono font-bold text-white tabular-nums text-base">
                  {activeSample.toLocaleString()} pcs
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#2e3742]">
                <span className="text-[#8fa1b3]">Accept / Reject (Ac / Re)</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  Ac ≤ {activeAc} · Re ≥ {activeRe}
                </span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-[#8fa1b3]">Simulated Defects</span>
                <span className={`font-mono font-bold tabular-nums ${isPass ? 'text-[#34d399]' : 'text-[#f87171]'}`}>
                  {defectsFound}
                </span>
              </div>
            </div>
          </div>

          <div
            className={`mt-5 p-3.5 rounded-[6px] border text-xs ${
              isPass
                ? 'bg-[#10b981]/10 border-[#10b981]/35 text-[#a7f3d0]'
                : 'bg-[#ef4444]/10 border-[#ef4444]/35 text-[#fecaca]'
            }`}
          >
            {isPass
              ? `Defects (${defectsFound}) ≤ Ac (${activeAc}). Lot passes ${mode === 'aql' ? `ISO 2859-1 AQL ${aql}` : 'rule'} — eligible for automatic UD release.`
              : `Defects (${defectsFound}) ≥ Re (${activeRe}). Triggers Final AQL Dispatch Lock in ZQC_GATE_LOT & requires WF 121 QA Manager override or 100% containment sort.`}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------- 1.6 MM02 / IE01 / CR01 / OP4A / C201 Master Consolidation ---------- */
const MaterialMoldShiftScreen: React.FC<{ initialTab?: string }> = ({ initialTab }) => {
  const [tab, setTab] = useState<'material' | 'sloc' | 'equipment' | 'recipes' | 'shifts'>(
    (initialTab as 'material' | 'sloc' | 'equipment' | 'recipes' | 'shifts') || 'material'
  );

  // Overnight shift calculator state
  const [shiftStart, setShiftStart] = useState('22:00');
  const [shiftEnd, setShiftEnd] = useState('06:00');
  const [breakMins, setBreakMins] = useState(45);
  const [eventTimestamp, setEventTimestamp] = useState('01:35');
  const [calendarDate, setCalendarDate] = useState('2026-12-15');

  useEffect(() => {
    if (
      initialTab === 'material' ||
      initialTab === 'sloc' ||
      initialTab === 'equipment' ||
      initialTab === 'recipes' ||
      initialTab === 'shifts'
    ) {
      setTab(initialTab);
    }
  }, [initialTab]);

  const toMinutes = (hhmm: string) => {
    const [h, m] = hhmm.split(':').map(Number);
    return (h || 0) * 60 + (m || 0);
  };

  const startMin = toMinutes(shiftStart);
  const endMin = toMinutes(shiftEnd);
  const crossesMidnight = endMin <= startMin;
  const grossMins = crossesMidnight ? 1440 - startMin + endMin : endMin - startMin;
  const netMins = Math.max(0, grossMins - breakMins);

  const evtMin = toMinutes(eventTimestamp);
  const rollsBackDay = crossesMidnight && evtMin < endMin;
  const attributedDate = (() => {
    const d = new Date(`${calendarDate}T00:00:00Z`);
    if (rollsBackDay) d.setUTCDate(d.getUTCDate() - 1);
    return d.toISOString().slice(0, 10);
  })();

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1 className="text-xl font-bold text-white">
            Material, Machine, Mold & Shift Master
          </h1>
          <ClassificationTag type="SAP ERP Native" />
        </div>
        <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
          MM02 / IE01 / CR01 / OP4A / C201 · Consolidated Plant QM Master Data & Overnight Shift Calculator
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-1 p-1 bg-[#161c22] border border-[#2e3742] rounded-[8px] w-fit">
        {[
          { id: 'material', label: 'Item QM View (MM02)' },
          { id: 'sloc', label: 'Storage Locations' },
          { id: 'equipment', label: 'Equipment & Molds PRT (IE01)' },
          { id: 'recipes', label: 'Formulation Recipes (C201)' },
          { id: 'shifts', label: 'Overnight Shift Calc (OP4A)' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as typeof tab)}
            className={`px-3 py-1.5 text-xs font-medium rounded-[6px] whitespace-nowrap cursor-pointer ${
              tab === t.id ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'material' && (
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                  <th className="py-2.5 px-4 font-medium">Material</th>
                  <th className="py-2.5 px-3 font-medium">Description</th>
                  <th className="py-2.5 px-3 font-medium">Type</th>
                  <th className="py-2.5 px-3 font-medium">Active Insp. Types</th>
                  <th className="py-2.5 px-3 font-medium">Post to QI Stock</th>
                  <th className="py-2.5 px-3 font-medium">Default SLOC</th>
                  <th className="py-2.5 px-4 font-medium text-right">Assigned Plan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2e3742]/70">
                {MATERIAL_QM_ITEMS.map((m) => (
                  <tr key={m.material} className="hover:bg-[#232b33]/70">
                    <td className="py-2.5 px-4 font-mono text-[#4db1ff]">{m.material}</td>
                    <td className="py-2.5 px-3 text-white font-medium">{m.description}</td>
                    <td className="py-2.5 px-3 font-mono text-[#9fb0c2]">{m.materialType}</td>
                    <td className="py-2.5 px-3 font-mono text-white">{m.inspTypes.join(', ')}</td>
                    <td className="py-2.5 px-3">
                      <ObjectStatus label={m.postToInspStock ? 'YES (QI)' : 'NO'} tone={m.postToInspStock ? 'info' : 'neutral'} />
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[#c5d0dc]">{m.defaultSloc}</td>
                    <td className="py-2.5 px-4 text-right font-mono text-[#34d399]">{m.inspPlan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'sloc' && (
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                <th className="py-2.5 px-4 font-medium">Plant / SLOC</th>
                <th className="py-2.5 px-3 font-medium">Warehouse Zone</th>
                <th className="py-2.5 px-3 font-medium">Stock Category</th>
                <th className="py-2.5 px-3 font-medium">Auto-Transfer Trigger</th>
                <th className="py-2.5 px-4 font-medium text-right">MRP Relevant</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2e3742]/70">
              {SLOC_MAPPINGS.map((s) => (
                <tr key={s.sloc} className="hover:bg-[#232b33]/70">
                  <td className="py-2.5 px-4 font-mono text-[#4db1ff]">
                    {s.plant} / {s.sloc}
                  </td>
                  <td className="py-2.5 px-3 text-white font-medium">{s.description}</td>
                  <td className="py-2.5 px-3 text-[#c5d0dc]">{s.stockType}</td>
                  <td className="py-2.5 px-3 font-mono text-[#9fb0c2]">{s.autoTransferTarget}</td>
                  <td className="py-2.5 px-4 text-right">
                    <ObjectStatus label={s.mrpRelevant ? 'MRP ACTIVE' : 'EXCLUDED'} tone={s.mrpRelevant ? 'positive' : 'neutral'} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'equipment' && (
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                  <th className="py-2.5 px-4 font-medium">Equipment / PRT</th>
                  <th className="py-2.5 px-3 font-medium">Asset Name</th>
                  <th className="py-2.5 px-3 font-medium">Work Center</th>
                  <th className="py-2.5 px-3 font-medium text-right">Cavities / Shots</th>
                  <th className="py-2.5 px-3 font-medium">Calibration Due</th>
                  <th className="py-2.5 px-4 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2e3742]/70">
                {EQUIPMENT_MOLDS.map((eq) => (
                  <tr key={eq.equipId} className="hover:bg-[#232b33]/70">
                    <td className="py-2.5 px-4 font-mono text-[#4db1ff]">{eq.equipId}</td>
                    <td className="py-2.5 px-3 text-white font-medium">
                      {eq.name}
                      <div className="text-[11px] text-[#7d90a3]">{eq.type}</div>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[#c5d0dc]">{eq.workCenter}</td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-white">
                      {eq.cavities ? `${eq.cavities} cav` : '—'}
                      {eq.shotsCompleted ? ` · ${(eq.shotsCompleted / 1000).toFixed(1)}k/${(eq.maxShots! / 1000)}k` : ''}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[#9fb0c2]">{eq.calibrationDue}</td>
                    <td className="py-2.5 px-4 text-right">
                      <ObjectStatus
                        label={eq.status}
                        tone={eq.status === 'Operational' ? 'positive' : 'warning'}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'recipes' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {FORMULATION_RECIPES.map((r) => (
            <div key={r.recipeId} className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5">
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <div className="font-mono text-xs text-[#4db1ff]">
                    {r.recipeId} · {r.material}
                  </div>
                  <h3 className="text-sm font-semibold text-white mt-0.5">{r.name}</h3>
                </div>
                <ObjectStatus label={r.status} tone="positive" />
              </div>
              <table className="w-full text-xs mt-3">
                <thead>
                  <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left">
                    <th className="py-1.5 font-medium">Component</th>
                    <th className="py-1.5 text-right font-medium">Ratio %</th>
                    <th className="py-1.5 text-right font-medium">Tol</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2e3742]/50">
                  {r.components.map((c) => (
                    <tr key={c.item}>
                      <td className="py-2 text-white">{c.item}</td>
                      <td className="py-2 text-right font-mono tabular-nums text-[#4db1ff]">{c.ratioPct.toFixed(1)}%</td>
                      <td className="py-2 text-right font-mono text-[#9fb0c2]">{c.tolerance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      )}

      {tab === 'shifts' && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          <div className="lg:col-span-3 bg-[#1c2228] border border-[#2e3742] rounded-lg p-5">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
              <Calculator className="w-4 h-4 text-[#4db1ff]" />
              Interactive Overnight Shift Calculator (OP4A)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-[11px] text-[#8fa1b3] mb-1">Shift Start</label>
                <input
                  type="time"
                  value={shiftStart}
                  onChange={(e) => setShiftStart(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#8fa1b3] mb-1">Shift End</label>
                <input
                  type="time"
                  value={shiftEnd}
                  onChange={(e) => setShiftEnd(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#8fa1b3] mb-1">Break Deduction (min)</label>
                <input
                  type="number"
                  min={0}
                  max={120}
                  value={breakMins}
                  onChange={(e) => setBreakMins(Number(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#2e3742]">
              <div>
                <label className="block text-[11px] text-[#8fa1b3] mb-1">Sample Inspection Calendar Date</label>
                <input
                  type="date"
                  value={calendarDate}
                  onChange={(e) => setCalendarDate(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#8fa1b3] mb-1">Server Clock Event Time</label>
                <input
                  type="time"
                  value={eventTimestamp}
                  onChange={(e) => setEventTimestamp(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-[#161c22] border border-[#2e3742] rounded-[6px]">
                <div className="text-[#8fa1b3]">Midnight Rollover</div>
                <div className="font-mono font-bold text-white mt-1">
                  {crossesMidnight ? 'YES (Overnight)' : 'NO (Same Day)'}
                </div>
              </div>
              <div className="p-3 bg-[#161c22] border border-[#2e3742] rounded-[6px]">
                <div className="text-[#8fa1b3]">Gross Duration</div>
                <div className="font-mono font-bold text-white tabular-nums mt-1">
                  {(grossMins / 60).toFixed(2)} hrs ({grossMins}m)
                </div>
              </div>
              <div className="p-3 bg-[#161c22] border border-[#2e3742] rounded-[6px]">
                <div className="text-[#8fa1b3]">Net Payable Mins</div>
                <div className="font-mono font-bold text-[#4db1ff] tabular-nums mt-1">
                  {netMins} min ({(netMins / 60).toFixed(2)}h)
                </div>
              </div>
              <div className="p-3 bg-[#161c22] border border-[#0070F2]/50 rounded-[6px]">
                <div className="text-[#4db1ff]">Attributed Shift Date</div>
                <div className="font-mono font-bold text-white mt-1">{attributedDate}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-[#1c2228] border border-[#2e3742] rounded-lg p-5">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-[#4db1ff]" />
              Active OP4A Plant Shift Sequences
            </h3>
            <div className="space-y-2.5">
              {SHIFT_DEFINITIONS.map((sh) => (
                <button
                  key={sh.shiftCode}
                  onClick={() => {
                    setShiftStart(sh.startTime);
                    setShiftEnd(sh.endTime);
                    setBreakMins(sh.breakMinutes);
                  }}
                  className="w-full text-left p-3 bg-[#161c22] hover:bg-[#232b33] border border-[#2e3742] rounded-[6px] text-xs cursor-pointer transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">{sh.name}</span>
                    <span className="font-mono text-[#4db1ff]">
                      {sh.startTime} → {sh.endTime}
                    </span>
                  </div>
                  <div className="text-[#8fa1b3] mt-1 font-mono text-[11px]">
                    {sh.shiftCode} · Break {sh.breakMinutes}m · Net {sh.netMinutes}m{' '}
                    {sh.crossesMidnight ? '· Crosses Midnight' : ''}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
