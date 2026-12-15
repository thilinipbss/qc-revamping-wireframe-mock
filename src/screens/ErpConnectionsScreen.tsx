import React, { useMemo, useState } from 'react';
import {
  Plug,
  Database,
  Server,
  Cloud,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronRight,
  Play,
  RotateCcw,
  Save,
  CheckCircle2,
  Copy,
  ShieldCheck,
  Clock,
  Lock,
} from 'lucide-react';
import { useQM } from '../context/QMContext';
import { ClassificationTag, ObjectStatus } from '../components/BadgeTag';
import {
  BudgetApiEndpoint,
  ErpAdapterId,
  ErpConnectionsConfig,
  S4AuthMode,
} from '../types/qm';

interface EndpointMeta {
  value: BudgetApiEndpoint;
  method: 'GET' | 'POST';
  path: string;
  dbProc: string;
  category: 'Existing Budget API' | 'NEW QC-to-Budget';
  summary: string;
}

const BUDGET_ENDPOINTS: EndpointMeta[] = [
  {
    value: 'GET /api/damage-qty',
    method: 'GET',
    path: '/api/damage-qty',
    dbProc: 'SP_damageQty',
    category: 'Existing Budget API',
    summary: 'Supplier damaged quantity ledger reconciled against WH-REJ postings',
  },
  {
    value: 'GET /api/return-qty',
    method: 'GET',
    path: '/api/return-qty',
    dbProc: 'SP_returnQty',
    category: 'Existing Budget API',
    summary: 'Vendor & customer return quantities mapped to Origin 06 SRI / Mvt 651',
  },
  {
    value: 'GET /api/qc-inspection-summary',
    method: 'GET',
    path: '/api/qc-inspection-summary',
    dbProc: 'SP_qcInspectionSummary',
    category: 'NEW QC-to-Budget',
    summary: 'Aggregated ICI / SQI / IPI / FGI pass/reject lot volumes for budget variance',
  },
  {
    value: 'GET /api/qc-copq-cost',
    method: 'GET',
    path: '/api/qc-copq-cost',
    dbProc: 'SP_qcCopqCost',
    category: 'NEW QC-to-Budget',
    summary: 'Cost of Poor Quality (Scrap + Rework + 8D CAPA containment) by supplier & plant',
  },
  {
    value: 'GET /api/qc-incentive-budget',
    method: 'GET',
    path: '/api/qc-incentive-budget',
    dbProc: 'SP_qcIncentiveBudget',
    category: 'NEW QC-to-Budget',
    summary: '18-Column reconciled QC inspector incentive payout vs. monthly WF 122 budget cap',
  },
  {
    value: 'POST /api/budget-qc-hold-sync',
    method: 'POST',
    path: '/api/budget-qc-hold-sync',
    dbProc: 'SP_budgetQcHoldSync',
    category: 'NEW QC-to-Budget',
    summary: 'Pushes active WH-QI quarantine & Final AQL Dispatch Lock holds to Budget AP commitment',
  },
];

// Deterministic lightweight SHA-256-like display fingerprint for UI preview (no secrets leaked)
function sha256PreviewHex(input: string): string {
  let h1 = 0xdeadbeef ^ input.length;
  let h2 = 0x41c6ce57 ^ input.length;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  const part1 = ((h1 >>> 0).toString(16).padStart(8, '0') + (h2 >>> 0).toString(16).padStart(8, '0')).repeat(4);
  return part1.slice(0, 64);
}

export const ErpConnectionsScreen: React.FC = () => {
  const { erpConnections, saveErpConnections, lots, gateLot, performanceRows, showToast } = useQM();

  const [draft, setDraft] = useState<ErpConnectionsConfig>(erpConnections);
  const [showApiKey, setShowApiKey] = useState(false);
  const [showB1Pass, setShowB1Pass] = useState(false);
  const [showS4Secret, setShowS4Secret] = useState(false);
  const [advancedOpen, setAdvancedOpen] = useState(false);

  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    adapter: ErpAdapterId;
    statusCode: number;
    statusText: string;
    latencyMs: number;
    requestLine: string;
    testedAt: string;
    payload: Record<string, unknown>;
  } | null>(null);

  const isDirty = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(erpConnections),
    [draft, erpConnections]
  );

  const selectedEndpointMeta =
    BUDGET_ENDPOINTS.find((e) => e.value === draft.budgetApi.endpoint) ?? BUDGET_ENDPOINTS[0];

  const apiKeyHash = useMemo(
    () => sha256PreviewHex(draft.budgetApi.apiKey || ''),
    [draft.budgetApi.apiKey]
  );

  const buildSimulatedPayload = (): {
    requestLine: string;
    payload: Record<string, unknown>;
  } => {
    const nowIso = new Date().toISOString();
    if (draft.activeAdapter === 'budget-api') {
      const { baseUrl, endpoint, supplierCode, fromDate, toDate, pgDatabase, useApiKeyHeader } =
        draft.budgetApi;
      const cleanBase = baseUrl.replace(/\/+$/, '');
      const qs = `?supplierCode=${encodeURIComponent(supplierCode)}&from=${fromDate}&to=${toDate}`;
      const epMeta = selectedEndpointMeta;

      const totalBlocked = lots.reduce((s, l) => s + l.stockSplit.blocked, 0);
      const totalRework = lots.reduce((s, l) => s + l.stockSplit.rework, 0);
      const totalIncentive = performanceRows.reduce(
        (s, r) => s + Math.max(0, Math.round(r.inspectedQty * r.baseRateLkr - r.escapedDefects * 350)),
        0
      );

      let dataBlock: Record<string, unknown> = {};
      switch (endpoint) {
        case 'GET /api/damage-qty':
          dataBlock = {
            storedProcedure: 'SP_damageQty',
            supplierCode,
            period: { from: fromDate, to: toDate },
            totalDamageQty: totalBlocked,
            uom: 'EA/M',
            warehouses: ['WH-REJ'],
            rows: [
              { lotId: '01000004812', material: 'MAT-FAB-190T-NVY', defectCode: 'F01', damageQty: 45, uom: 'M', estValueLkr: 58500 },
              { lotId: '03000006305', material: 'MAT-PLM-HDL-BLK', defectCode: 'M01', damageQty: 60, uom: 'EA', estValueLkr: 21600 },
              { lotId: '04000008914', material: 'MAT-UMB-AUTO-23', defectCode: 'S02', damageQty: 12, uom: 'EA', estValueLkr: 28800 },
            ],
          };
          break;
        case 'GET /api/return-qty':
          dataBlock = {
            storedProcedure: 'SP_returnQty',
            supplierCode,
            period: { from: fromDate, to: toDate },
            totalReturnQty: 180,
            sapMovementType: '651',
            rows: [
              { lotId: '06000001108', returnDoc: 'RET-60001482', material: 'MAT-UMB-FOLD-21', returnedQty: 180, gradedOk: 144, reworkQty: 20, scrapQty: 16 },
            ],
          };
          break;
        case 'GET /api/qc-inspection-summary':
          dataBlock = {
            storedProcedure: 'SP_qcInspectionSummary',
            supplierCode,
            period: { from: fromDate, to: toDate },
            activeLotsCount: lots.length,
            byOrigin: {
              '01_ICI': lots.filter((l) => l.origin === '01').length,
              '03_SQI_IPI': lots.filter((l) => l.origin === '03').length,
              '04_FGI': lots.filter((l) => l.origin === '04').length,
              '06_SRI': lots.filter((l) => l.origin === '06').length,
            },
            firstPassYieldPct: 96.4,
            budgetVarianceFlag: 'WITHIN_TOLERANCE',
          };
          break;
        case 'GET /api/qc-copq-cost':
          dataBlock = {
            storedProcedure: 'SP_qcCopqCost',
            supplierCode,
            period: { from: fromDate, to: toDate },
            currency: 'LKR',
            copqBreakdown: {
              internalScrapCost: 108900,
              reworkLabourOverhead: totalRework * 420,
              eightDCapaContainmentCost: 46500,
              totalCopqLkr: 155400 + totalRework * 420,
              monthlyBudgetAllowanceLkr: 250000,
              utilizationPct: Number((((155400 + totalRework * 420) / 250000) * 100).toFixed(1)),
            },
          };
          break;
        case 'GET /api/qc-incentive-budget':
          dataBlock = {
            storedProcedure: 'SP_qcIncentiveBudget',
            period: { from: fromDate, to: toDate },
            wf122ApprovalState: 'Pending Sign-off',
            reconciledInspectors: performanceRows.length,
            totalIncentivePayoutLkr: totalIncentive,
            allocatedBudgetLkr: 24000,
            remainingHeadroomLkr: Math.max(0, 24000 - totalIncentive),
            sourceReport: 'ZQC_PERF_RPT_18COL',
          };
          break;
        case 'POST /api/budget-qc-hold-sync':
          dataBlock = {
            storedProcedure: 'SP_budgetQcHoldSync',
            syncDirection: 'SAP_S4_QM -> BUDGET_POSTGRES',
            traceId: gateLot.traceId,
            fgiLotId: gateLot.fgiLotId,
            dispatchLocked: gateLot.finalAql.dispatchLocked,
            wf121OverrideApproved: gateLot.finalAql.overrideApprovedWf121,
            quarantinedStockValueLkr: gateLot.finalAql.dispatchLocked ? 2880000 : 0,
            apPaymentHoldStatus: gateLot.finalAql.dispatchLocked ? 'HOLD_ENGAGED' : 'RELEASED',
            rowsUpserted: 1,
          };
          break;
      }

      return {
        requestLine: `${epMeta.method} ${cleanBase}${epMeta.path}${epMeta.method === 'GET' ? qs : ''}`,
        payload: {
          status: 'Connected ✓',
          httpStatus: 200,
          service: 'supplier-portal-api (Express 5.3.0)',
          database: `${pgDatabase} · Schema ${draft.budgetApi.pgSchemaPrefix}`,
          authVerification: useApiKeyHeader
            ? `x-api-key verified via crypto.timingSafeEqual(SHA-256:${apiKeyHash.slice(0, 12)}…)`
            : 'x-api-key disabled (dev loopback only)',
          timeoutSec: draft.advanced.timeoutSec,
          timestamp: nowIso,
          data: dataBlock,
        },
      };
    }

    if (draft.activeAdapter === 'sap-b1') {
      const { serviceLayerUrl, companyDb, entitySet, sessionCookieSticky } = draft.sapB1;
      const cleanUrl = serviceLayerUrl.replace(/\/+$/, '');
      return {
        requestLine: `GET ${cleanUrl}/${entitySet}?$top=3`,
        payload: {
          status: 'Connected ✓',
          httpStatus: 200,
          adapter: 'SAP Business One Service Layer (/b1s/v1)',
          companyDB: companyDb,
          sessionId: 'b1s-84f2c90a-3e11-4d91-a21c-99812fe0',
          routeId: sessionCookieSticky ? '.node1 (Sticky)' : 'Round-Robin',
          odataMetadata: `${cleanUrl}/$metadata#${entitySet}`,
          value: [
            { DocEntry: 8421, DocNum: 4900018244, FromWarehouse: 'WH-QI', ToWarehouse: 'WH-FG', U_QC_LotId: '04000008914', Quantity: 1180 },
            { DocEntry: 8419, DocNum: 4900018241, FromWarehouse: 'WH-QI', ToWarehouse: 'WH-REJ', U_QC_LotId: '01000004812', Quantity: 45 },
          ],
          timestamp: nowIso,
        },
      };
    }

    // SAP S/4HANA OData V4
    const { odataBaseUrl, sapClient, authMode } = draft.sapS4;
    const cleanUrl = odataBaseUrl.replace(/\/+$/, '');
    return {
      requestLine: `GET ${cleanUrl}/A_InspectionLot?$top=2&sap-client=${sapClient}`,
      payload: {
        status: 'Connected ✓',
        httpStatus: 200,
        adapter: 'SAP S/4HANA OData V4 (Clean-Core C1 API)',
        sapClient,
        authentication:
          authMode === 'OAuth 2.0'
            ? `OAuth 2.0 Client Credentials (${draft.sapS4.oauthClientId}) · Bearer Token Active`
            : authMode === 'X.509 Cert'
            ? `mTLS X.509 Client Certificate (${draft.sapS4.x509Alias})`
            : `HTTP Basic Auth (${draft.sapS4.basicUsername})`,
        '@odata.context': '$metadata#A_InspectionLot',
        value: lots.slice(0, 2).map((l) => ({
          InspectionLot: l.lotId,
          InspectionLotOrigin: l.origin,
          Material: l.material,
          Plant: l.plant,
          InspectionLotQuantity: l.lotQty,
          InspectionLotQuantityUnit: l.uom,
          UsageDecisionCode: l.udCode ?? null,
        })),
        timestamp: nowIso,
      },
    };
  };

  const handleTestConnection = () => {
    setTesting(true);
    setTimeout(() => {
      const { requestLine, payload } = buildSimulatedPayload();
      const latencyMs = Math.floor(38 + Math.random() * 88);
      setTestResult({
        adapter: draft.activeAdapter,
        statusCode: 200,
        statusText: 'Connected ✓',
        latencyMs,
        requestLine,
        testedAt: new Date().toISOString().replace('T', ' ').slice(11, 19) + ' UTC',
        payload,
      });
      setTesting(false);
      showToast(`Connection test succeeded (200 OK · ${latencyMs} ms)`, 'success');
    }, 320);
  };

  const handleDiscard = () => {
    setDraft(erpConnections);
    showToast('Discarded unsaved ERP connection changes', 'info');
  };

  const handleSave = () => {
    saveErpConnections(draft);
  };

  const handleCopyJson = () => {
    if (!testResult) return;
    navigator.clipboard?.writeText(JSON.stringify(testResult.payload, null, 2));
    showToast('Copied JSON response payload to clipboard', 'info');
  };

  const adapterCards: {
    id: ErpAdapterId;
    title: string;
    subtitle: string;
    badge: string;
    icon: React.FC<{ className?: string }>;
  }[] = [
    {
      id: 'budget-api',
      title: 'Budget Module API',
      subtitle: 'supplier-portal-api · Express 5.3 + PostgreSQL (SP_*)',
      badge: 'REST / SHA-256',
      icon: Database,
    },
    {
      id: 'sap-b1',
      title: 'SAP Business One',
      subtitle: 'Service Layer /b1s/v1 · Legacy OWTR Bridge',
      badge: 'OData / B1SL',
      icon: Server,
    },
    {
      id: 'sap-s4hana',
      title: 'SAP S/4HANA',
      subtitle: 'OData V4 · Basic / OAuth 2.0 / X.509 Cert',
      badge: 'Clean-Core V4',
      icon: Cloud,
    },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-xl font-bold text-white">ERP Connections</h1>
            <ClassificationTag type="Clean-Core Custom (Z-RAP)" />
            {isDirty && <ObjectStatus label="UNSAVED CHANGES" tone="warning" />}
          </div>
          <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
            SM59 / Z_BUDGET_API · External Budget Module API (supplier-portal-api), SAP Business One & SAP S/4HANA OData V4 Destinations
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleTestConnection}
            disabled={testing}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#232b33] hover:bg-[#2c3640] text-white border border-[#2e3742] rounded-[6px] cursor-pointer whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5 text-[#4db1ff]" />
            {testing ? 'Testing...' : 'Test Connection'}
          </button>
          <button
            onClick={handleDiscard}
            disabled={!isDirty}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-[6px] border whitespace-nowrap ${
              isDirty
                ? 'bg-[#232b33] hover:bg-[#2c3640] text-white border-[#2e3742] cursor-pointer'
                : 'bg-[#161c22] text-[#6f8295] border-[#2e3742] cursor-not-allowed'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Discard
          </button>
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] cursor-pointer whitespace-nowrap fiori-btn-primary"
          >
            <Save className="w-3.5 h-3.5" />
            Save Connection
          </button>
        </div>
      </div>

      {/* Two-Column Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: Configuration Card */}
        <div className="xl:col-span-7 bg-[#1c2228] border border-[#2e3742] rounded-lg p-5 space-y-5">
          <div>
            <h2 className="text-sm font-semibold text-white mb-1">1. Select Connection Adapter</h2>
            <p className="text-xs text-[#8fa1b3] mb-3">
              Choose the active RFC / HTTP destination profile used for QC-to-Budget reconciliation and ERP stock synchronization.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {adapterCards.map((card) => {
                const Icon = card.icon;
                const active = draft.activeAdapter === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setDraft((prev) => ({ ...prev, activeAdapter: card.id }))}
                    className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer flex flex-col justify-between gap-2 ${
                      active
                        ? 'bg-[#222a33] border-[#0070F2]'
                        : 'bg-[#161c22] border-[#2e3742] hover:border-[#4db1ff]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Icon className={`w-4 h-4 ${active ? 'text-[#4db1ff]' : 'text-[#8fa1b3]'}`} />
                      <span className="font-mono text-[10px] text-[#8fa1b3]">{card.badge}</span>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">{card.title}</div>
                      <div className="text-[11px] text-[#8fa1b3] mt-0.5 leading-snug">
                        {card.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[#2e3742] pt-5 space-y-4">
            {/* (a) Budget Module API Adapter */}
            {draft.activeAdapter === 'budget-api' && (
              <>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Budget Module API (<span className="font-mono text-[#4db1ff]">supplier-portal-api</span>)
                    </h3>
                    <p className="text-xs text-[#8fa1b3]">
                      Express 5.3 REST bridge backed by PostgreSQL <code className="font-mono text-white">SP_*</code> stored procedures.
                    </p>
                  </div>
                  <ObjectStatus label="PostgreSQL SP_* DB" tone="info" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">Base URL</label>
                    <input
                      type="text"
                      value={draft.budgetApi.baseUrl}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          budgetApi: { ...p.budgetApi, baseUrl: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] focus:border-[#0070F2] rounded-[6px] text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">
                      PostgreSQL Target Database (SP_*)
                    </label>
                    <input
                      type="text"
                      value={draft.budgetApi.pgDatabase}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          budgetApi: { ...p.budgetApi, pgDatabase: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] focus:border-[#0070F2] rounded-[6px] text-white outline-none"
                    />
                  </div>
                </div>

                {/* x-api-key SHA-256 timingSafeEqual section */}
                <div className="p-3.5 bg-[#161c22] border border-[#2e3742] rounded-lg space-y-3 text-xs">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#34d399]" />
                      <div>
                        <div className="font-semibold text-white">
                          Require <code className="font-mono text-[#4db1ff]">x-api-key</code> Header · SHA-256 (<code className="font-mono">timingSafeEqual</code>)
                        </div>
                        <div className="text-[11px] text-[#8fa1b3]">
                          Constant-time cryptographic digest verification against PostgreSQL portal key vault
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((p) => ({
                          ...p,
                          budgetApi: {
                            ...p.budgetApi,
                            useApiKeyHeader: !p.budgetApi.useApiKeyHeader,
                          },
                        }))
                      }
                      className={`px-3 py-1 font-mono text-[11px] rounded-[4px] border cursor-pointer shrink-0 ${
                        draft.budgetApi.useApiKeyHeader
                          ? 'bg-[#10b981]/15 text-[#34d399] border-[#10b981]/40'
                          : 'bg-[#232b33] text-[#8fa1b3] border-[#2e3742]'
                      }`}
                    >
                      {draft.budgetApi.useApiKeyHeader ? 'ENABLED' : 'DISABLED'}
                    </button>
                  </div>

                  {draft.budgetApi.useApiKeyHeader && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <input
                          type={showApiKey ? 'text' : 'password'}
                          value={draft.budgetApi.apiKey}
                          onChange={(e) =>
                            setDraft((p) => ({
                              ...p,
                              budgetApi: { ...p.budgetApi, apiKey: e.target.value },
                            }))
                          }
                          className="flex-1 px-3 py-1.5 font-mono text-xs bg-[#12171c] border border-[#2e3742] focus:border-[#0070F2] rounded-[6px] text-white outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowApiKey((v) => !v)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs bg-[#232b33] hover:bg-[#2c3640] text-white border border-[#2e3742] rounded-[6px] cursor-pointer whitespace-nowrap"
                        >
                          {showApiKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          {showApiKey ? 'Hide' : 'Show'}
                        </button>
                      </div>
                      <div className="font-mono text-[10.5px] text-[#7d90a3] truncate">
                        SHA-256 Digest (timingSafeEqual): {apiKeyHash}
                      </div>
                    </div>
                  )}
                </div>

                {/* Endpoint Selector (2 existing + 4 NEW QC-to-Budget) */}
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-semibold text-[#8fa1b3]">
                      Endpoint Selector (2 Existing + 4 NEW QC-to-Budget Endpoints)
                    </label>
                    <ObjectStatus
                      label={selectedEndpointMeta.category}
                      tone={selectedEndpointMeta.category.startsWith('NEW') ? 'warning' : 'info'}
                    />
                  </div>
                  <select
                    value={draft.budgetApi.endpoint}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        budgetApi: {
                          ...p.budgetApi,
                          endpoint: e.target.value as BudgetApiEndpoint,
                        },
                      }))
                    }
                    className="w-full px-3 py-2 font-mono text-xs bg-[#12171c] border border-[#2e3742] focus:border-[#0070F2] rounded-[6px] text-white outline-none"
                  >
                    <optgroup label="Existing Budget Module Endpoints">
                      <option value="GET /api/damage-qty">GET /api/damage-qty · (SP_damageQty)</option>
                      <option value="GET /api/return-qty">GET /api/return-qty · (SP_returnQty)</option>
                    </optgroup>
                    <optgroup label="NEW QC-to-Budget Endpoints">
                      <option value="GET /api/qc-inspection-summary">GET /api/qc-inspection-summary · (SP_qcInspectionSummary)</option>
                      <option value="GET /api/qc-copq-cost">GET /api/qc-copq-cost · (SP_qcCopqCost)</option>
                      <option value="GET /api/qc-incentive-budget">GET /api/qc-incentive-budget · (SP_qcIncentiveBudget)</option>
                      <option value="POST /api/budget-qc-hold-sync">POST /api/budget-qc-hold-sync · (SP_budgetQcHoldSync)</option>
                    </optgroup>
                  </select>
                  <p className="text-[11px] text-[#8fa1b3]">
                    Procedure: <code className="font-mono text-[#4db1ff]">{selectedEndpointMeta.dbProc}</code> — {selectedEndpointMeta.summary}
                  </p>
                </div>

                {/* Supplier Code & YYYY-MM-DD Date Filters */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">Supplier Code</label>
                    <input
                      type="text"
                      value={draft.budgetApi.supplierCode}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          budgetApi: { ...p.budgetApi, supplierCode: e.target.value },
                        }))
                      }
                      placeholder="SUP-LANKATEX-01"
                      className="w-full px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">From Date (YYYY-MM-DD)</label>
                    <input
                      type="date"
                      value={draft.budgetApi.fromDate}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          budgetApi: { ...p.budgetApi, fromDate: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">To Date (YYYY-MM-DD)</label>
                    <input
                      type="date"
                      value={draft.budgetApi.toDate}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          budgetApi: { ...p.budgetApi, toDate: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white outline-none"
                    />
                  </div>
                </div>
              </>
            )}

            {/* (b) SAP Business One Adapter */}
            {draft.activeAdapter === 'sap-b1' && (
              <>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      SAP Business One (<span className="font-mono text-[#4db1ff]">Service Layer /b1s/v1</span>)
                    </h3>
                    <p className="text-xs text-[#8fa1b3]">
                      Co-existence adapter for legacy OWTR stock transfers and transitional B1 HANA entities.
                    </p>
                  </div>
                  <ObjectStatus label="B1SL /b1s/v1" tone="neutral" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">Service Layer Base URL</label>
                    <input
                      type="text"
                      value={draft.sapB1.serviceLayerUrl}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          sapB1: { ...p.sapB1, serviceLayerUrl: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">Company DB</label>
                    <input
                      type="text"
                      value={draft.sapB1.companyDb}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          sapB1: { ...p.sapB1, companyDb: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">Target Entity Set</label>
                    <select
                      value={draft.sapB1.entitySet}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          sapB1: { ...p.sapB1, entitySet: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                    >
                      <option value="InventoryTransferRequests">InventoryTransferRequests (OWTR)</option>
                      <option value="PurchaseDeliveryNotes">PurchaseDeliveryNotes (GRPO)</option>
                      <option value="Items">Items (OITM)</option>
                      <option value="U_QC_GATE_LOG">U_QC_GATE_LOG (Legacy UDO)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">B1 Service User</label>
                    <input
                      type="text"
                      value={draft.sapB1.username}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          sapB1: { ...p.sapB1, username: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">Password</label>
                    <div className="flex gap-2">
                      <input
                        type={showB1Pass ? 'text' : 'password'}
                        value={draft.sapB1.password}
                        onChange={(e) =>
                          setDraft((p) => ({
                            ...p,
                            sapB1: { ...p.sapB1, password: e.target.value },
                          }))
                        }
                        className="flex-1 px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                      />
                      <button
                        type="button"
                        onClick={() => setShowB1Pass((v) => !v)}
                        className="px-2.5 bg-[#232b33] border border-[#2e3742] rounded-[6px] text-white cursor-pointer"
                      >
                        {showB1Pass ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* (c) SAP S/4HANA OData V4 Adapter */}
            {draft.activeAdapter === 'sap-s4hana' && (
              <>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      SAP S/4HANA (<span className="font-mono text-[#4db1ff]">OData V4</span>)
                    </h3>
                    <p className="text-xs text-[#8fa1b3]">
                      Clean-Core C1 released API_INSPECTIONLOT destination with Basic, OAuth 2.0, or X.509 mTLS auth.
                    </p>
                  </div>
                  <ObjectStatus label="OData V4 · C1" tone="positive" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">OData V4 Service Root URL</label>
                    <input
                      type="text"
                      value={draft.sapS4.odataBaseUrl}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          sapS4: { ...p.sapS4, odataBaseUrl: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#8fa1b3] mb-1">SAP Client</label>
                    <input
                      type="text"
                      value={draft.sapS4.sapClient}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          sapS4: { ...p.sapS4, sapClient: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                    />
                  </div>
                </div>

                {/* Auth Mode Switcher */}
                <div className="space-y-3 text-xs">
                  <label className="block text-[11px] text-[#8fa1b3]">Authentication Method</label>
                  <div className="flex flex-wrap gap-1.5 p-1 bg-[#161c22] border border-[#2e3742] rounded-[8px] w-fit">
                    {(['Basic', 'OAuth 2.0', 'X.509 Cert'] as S4AuthMode[]).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() =>
                          setDraft((p) => ({ ...p, sapS4: { ...p.sapS4, authMode: m } }))
                        }
                        className={`px-3 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
                          draft.sapS4.authMode === m
                            ? 'bg-[#0070F2] text-white fiori-btn-primary'
                            : 'text-[#9fb0c2] hover:text-white'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>

                  {draft.sapS4.authMode === 'Basic' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-[#8fa1b3] mb-1">RFC / Communication User</label>
                        <input
                          type="text"
                          value={draft.sapS4.basicUsername}
                          onChange={(e) =>
                            setDraft((p) => ({
                              ...p,
                              sapS4: { ...p.sapS4, basicUsername: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#8fa1b3] mb-1">Password</label>
                        <div className="flex gap-2">
                          <input
                            type={showS4Secret ? 'text' : 'password'}
                            value={draft.sapS4.basicPassword}
                            onChange={(e) =>
                              setDraft((p) => ({
                                ...p,
                                sapS4: { ...p.sapS4, basicPassword: e.target.value },
                              }))
                            }
                            className="flex-1 px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                          />
                          <button
                            type="button"
                            onClick={() => setShowS4Secret((v) => !v)}
                            className="px-2.5 bg-[#232b33] border border-[#2e3742] rounded-[6px] text-white cursor-pointer"
                          >
                            {showS4Secret ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {draft.sapS4.authMode === 'OAuth 2.0' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] text-[#8fa1b3] mb-1">OAuth 2.0 Token URL</label>
                        <input
                          type="text"
                          value={draft.sapS4.oauthTokenUrl}
                          onChange={(e) =>
                            setDraft((p) => ({
                              ...p,
                              sapS4: { ...p.sapS4, oauthTokenUrl: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#8fa1b3] mb-1">Client ID</label>
                        <input
                          type="text"
                          value={draft.sapS4.oauthClientId}
                          onChange={(e) =>
                            setDraft((p) => ({
                              ...p,
                              sapS4: { ...p.sapS4, oauthClientId: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#8fa1b3] mb-1">Client Secret</label>
                        <div className="flex gap-2">
                          <input
                            type={showS4Secret ? 'text' : 'password'}
                            value={draft.sapS4.oauthClientSecret}
                            onChange={(e) =>
                              setDraft((p) => ({
                                ...p,
                                sapS4: { ...p.sapS4, oauthClientSecret: e.target.value },
                              }))
                            }
                            className="flex-1 px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                          />
                          <button
                            type="button"
                            onClick={() => setShowS4Secret((v) => !v)}
                            className="px-2.5 bg-[#232b33] border border-[#2e3742] rounded-[6px] text-white cursor-pointer"
                          >
                            {showS4Secret ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {draft.sapS4.authMode === 'X.509 Cert' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-[#8fa1b3] mb-1">STRUST / Keystore Cert Alias</label>
                        <input
                          type="text"
                          value={draft.sapS4.x509Alias}
                          onChange={(e) =>
                            setDraft((p) => ({
                              ...p,
                              sapS4: { ...p.sapS4, x509Alias: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#8fa1b3] mb-1">SHA-256 Thumbprint</label>
                        <input
                          type="text"
                          value={draft.sapS4.x509Thumbprint}
                          onChange={(e) =>
                            setDraft((p) => ({
                              ...p,
                              sapS4: { ...p.sapS4, x509Thumbprint: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Shared Collapsible Advanced Section */}
          <div className="border-t border-[#2e3742] pt-4">
            <button
              type="button"
              onClick={() => setAdvancedOpen((v) => !v)}
              className="w-full flex items-center justify-between text-xs font-semibold text-white cursor-pointer py-1"
            >
              <span className="inline-flex items-center gap-1.5">
                {advancedOpen ? <ChevronDown className="w-4 h-4 text-[#4db1ff]" /> : <ChevronRight className="w-4 h-4 text-[#8fa1b3]" />}
                Advanced Transport & TLS Settings
              </span>
              <span className="font-mono text-[11px] text-[#8fa1b3]">
                Timeout {draft.advanced.timeoutSec}s · SSL {draft.advanced.allowSelfSignedSsl ? 'Self-Signed Allowed' : 'Strict CA'}
              </span>
            </button>

            {advancedOpen && (
              <div className="mt-3 p-4 bg-[#161c22] border border-[#2e3742] rounded-lg space-y-4 text-xs">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-[#c5d0dc] font-medium">Request Timeout (5–120 seconds)</label>
                    <span className="font-mono font-bold text-[#4db1ff] tabular-nums">
                      {draft.advanced.timeoutSec}s
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min={5}
                      max={120}
                      value={draft.advanced.timeoutSec}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          advanced: {
                            ...p.advanced,
                            timeoutSec: Math.min(120, Math.max(5, Number(e.target.value) || 30)),
                          },
                        }))
                      }
                      className="flex-1 accent-[#0070F2] cursor-pointer"
                    />
                    <input
                      type="number"
                      min={5}
                      max={120}
                      value={draft.advanced.timeoutSec}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          advanced: {
                            ...p.advanced,
                            timeoutSec: Math.min(120, Math.max(5, Number(e.target.value) || 30)),
                          },
                        }))
                      }
                      className="w-20 px-2 py-1 text-right font-mono tabular-nums bg-[#12171c] border border-[#2e3742] rounded-[4px] text-white"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#2e3742]">
                  <div>
                    <div className="font-medium text-white">Allow self-signed SSL certificates</div>
                    <div className="text-[11px] text-[#8fa1b3]">
                      Enable only for internal lab / sandbox HANA or local Express endpoints
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        advanced: {
                          ...p.advanced,
                          allowSelfSignedSsl: !p.advanced.allowSelfSignedSsl,
                        },
                      }))
                    }
                    className={`px-3 py-1 font-mono text-[11px] rounded-[4px] border cursor-pointer shrink-0 ${
                      draft.advanced.allowSelfSignedSsl
                        ? 'bg-[#f59e0b]/15 text-[#fbbf24] border-[#f59e0b]/40'
                        : 'bg-[#232b33] text-[#8fa1b3] border-[#2e3742]'
                    }`}
                  >
                    {draft.advanced.allowSelfSignedSsl ? 'ALLOWED' : 'STRICT TLS'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Stacked Connection Test + Saved Settings */}
        <div className="xl:col-span-5 space-y-5">
          {/* Card 1: Connection Test & JSON Payload Preview */}
          <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
            <div className="px-4 py-3 bg-[#161c22] border-b border-[#2e3742] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Plug className="w-4 h-4 text-[#4db1ff]" />
                <h2 className="text-xs font-semibold text-white">
                  Connection Test & JSON Payload Preview
                </h2>
              </div>
              {testResult && (
                <ObjectStatus label={`${testResult.statusText} (${testResult.latencyMs}ms)`} tone="positive" />
              )}
            </div>

            <div className="p-4 space-y-3.5">
              {testResult ? (
                <>
                  <div className="p-3 bg-[#10261f] border border-[#10b981]/40 rounded-[6px] text-xs flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#34d399] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-[#a7f3d0]">
                          {testResult.statusText} — HTTP {testResult.statusCode} OK
                        </div>
                        <div className="font-mono text-[11px] text-[#a7f3d0]/85 break-all mt-0.5">
                          {testResult.requestLine}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={handleCopyJson}
                      className="p-1.5 text-[#a7f3d0] hover:text-white rounded cursor-pointer shrink-0"
                      title="Copy JSON Payload"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <pre className="p-3.5 bg-[#12171c] border border-[#2e3742] rounded-[6px] text-[11px] font-mono text-[#c5d0dc] overflow-x-auto max-h-[340px] leading-relaxed">
                    {JSON.stringify(testResult.payload, null, 2)}
                  </pre>

                  <div className="flex items-center justify-between text-[11px] font-mono text-[#7d90a3]">
                    <span>Tested at {testResult.testedAt}</span>
                    <span>Adapter: {testResult.adapter}</span>
                  </div>
                </>
              ) : (
                <div className="py-10 px-4 text-center space-y-3 bg-[#161c22] border border-[#2e3742] rounded-[6px]">
                  <div className="text-xs font-semibold text-white">
                    Ready to verify live endpoint handshake
                  </div>
                  <p className="text-xs text-[#8fa1b3] max-w-sm mx-auto">
                    Click <strong className="text-white">Test Connection</strong> to execute a live probe against{' '}
                    <span className="font-mono text-[#4db1ff]">
                      {draft.activeAdapter === 'budget-api'
                        ? draft.budgetApi.endpoint
                        : draft.activeAdapter === 'sap-b1'
                        ? `B1SL/${draft.sapB1.entitySet}`
                        : `S/4 OData V4 (${draft.sapS4.authMode})`}
                    </span>{' '}
                    and inspect the returned JSON payload.
                  </p>
                  <button
                    onClick={handleTestConnection}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] cursor-pointer fiori-btn-primary"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Run Connection Test
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Card 2: Saved Settings Summary */}
          <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
            <div className="px-4 py-3 bg-[#161c22] border-b border-[#2e3742] flex items-center justify-between">
              <h2 className="text-xs font-semibold text-white">Saved Settings</h2>
              <ObjectStatus label="PERSISTED" tone="positive" />
            </div>

            <div className="p-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between py-1.5 border-b border-[#2e3742]">
                <span className="text-[#8fa1b3]">Active Adapter</span>
                <span className="font-mono font-semibold text-[#4db1ff]">
                  {erpConnections.activeAdapter === 'budget-api'
                    ? 'Budget Module API (supplier-portal-api)'
                    : erpConnections.activeAdapter === 'sap-b1'
                    ? 'SAP Business One (/b1s/v1)'
                    : 'SAP S/4HANA (OData V4)'}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-[#2e3742] gap-2">
                <span className="text-[#8fa1b3] shrink-0">Destination URL</span>
                <span className="font-mono text-white truncate">
                  {erpConnections.activeAdapter === 'budget-api'
                    ? erpConnections.budgetApi.baseUrl
                    : erpConnections.activeAdapter === 'sap-b1'
                    ? erpConnections.sapB1.serviceLayerUrl
                    : erpConnections.sapS4.odataBaseUrl}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-[#2e3742]">
                <span className="text-[#8fa1b3]">Active Endpoint / Auth</span>
                <span className="font-mono text-white">
                  {erpConnections.activeAdapter === 'budget-api'
                    ? erpConnections.budgetApi.endpoint
                    : erpConnections.activeAdapter === 'sap-b1'
                    ? erpConnections.sapB1.entitySet
                    : `${erpConnections.sapS4.authMode} · Client ${erpConnections.sapS4.sapClient}`}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-[#2e3742]">
                <span className="text-[#8fa1b3]">Security & Transport</span>
                <span className="font-mono text-[#c5d0dc] inline-flex items-center gap-1.5">
                  <Lock className="w-3 h-3 text-[#34d399]" />
                  {erpConnections.budgetApi.useApiKeyHeader ? 'SHA-256 x-api-key' : 'Open'} · {erpConnections.advanced.timeoutSec}s ·{' '}
                  {erpConnections.advanced.allowSelfSignedSsl ? 'Self-Signed SSL' : 'Strict TLS'}
                </span>
              </div>
              <div className="flex items-center justify-between pt-1 text-[11px] font-mono text-[#7d90a3]">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Saved {erpConnections.lastSavedAt ?? 'Just now'}
                </span>
                <span>By {erpConnections.lastSavedBy ?? 'Admin'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
