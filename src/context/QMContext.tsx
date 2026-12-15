import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AuditLogEntry,
  BusinessRolePermission,
  CapaNotification,
  CatalogCodeItem,
  DeltaSyncRun,
  GateLotRecord,
  InspectionLot,
  InspectionPlan,
  InspectorSplitRecord,
  LotOrigin,
  MasterCharacteristic,
  NumberSeriesItem,
  OutboxTransferItem,
  PerformanceReportRow,
  QcRateItem,
  RejectVerificationItem,
  RouteTarget,
  ScreenId,
  SelectedSetValue,
  UserProfile,
  WorkflowInboxItem,
} from '../types/qm';
import {
  INITIAL_AUDIT_LOGS,
  INITIAL_BUSINESS_ROLES,
  INITIAL_CAPAS,
  INITIAL_CATALOG_CODES,
  INITIAL_DELTA_SYNCS,
  INITIAL_GATE_LOT,
  INITIAL_INBOX,
  INITIAL_LOTS,
  INITIAL_MICS,
  INITIAL_NUMBER_SERIES,
  INITIAL_OUTBOX,
  INITIAL_PERFORMANCE_ROWS,
  INITIAL_PLANS,
  INITIAL_QC_RATES,
  INITIAL_REJECT_VERIFICATIONS,
  INITIAL_SELECTED_SETS,
  INITIAL_SPLITS,
  USER_PROFILES,
} from '../data/seedData';

interface QMContextValue {
  route: RouteTarget;
  navigate: (target: RouteTarget) => void;
  activeUser: UserProfile;
  setActiveUserById: (id: string) => void;
  users: UserProfile[];

  // Toast feedback
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;

  // Space 1 Master Data
  plans: InspectionPlan[];
  toggleDefaultActivePlan: (planId: string) => void;
  addInspectionPlan: (plan: Omit<InspectionPlan, 'id' | 'updatedAt'>) => void;
  mics: MasterCharacteristic[];
  addMic: (mic: Omit<MasterCharacteristic, 'id'>) => void;
  catalogCodes: CatalogCodeItem[];
  addCatalogCode: (item: Omit<CatalogCodeItem, 'id'>) => void;
  selectedSets: SelectedSetValue[];
  addSelectedSetValue: (val: Omit<SelectedSetValue, 'id'>) => void;

  // Space 2 Goods Movement & Outbox
  deltaSyncs: DeltaSyncRun[];
  postMigoMovement: (params: {
    movementType: '101' | '101-PP' | '501' | '651';
    material: string;
    materialDesc: string;
    qty: number;
    uom: string;
    reference: string;
  }) => InspectionLot;
  outbox: OutboxTransferItem[];
  repostOutboxItem: (id: string) => void;

  // Space 3 Inspection Lots & Execution
  lots: InspectionLot[];
  selectedLotId: string;
  setSelectedLotId: (lotId: string) => void;
  updateLot: (lotId: string, updater: (lot: InspectionLot) => InspectionLot, auditSummary?: string) => void;
  splits: InspectorSplitRecord[];
  addSplitRecord: (rec: Omit<InspectorSplitRecord, 'id'>) => void;

  // Space 4 Usage Decisions, Inbox & 8D CAPA
  inbox: WorkflowInboxItem[];
  decideWorkflowItem: (id: string, decision: 'Approved' | 'Rejected', comment: string) => boolean;
  postUsageDecision: (lotId: string, udCode: 'A1' | 'A2' | 'R1') => boolean;
  capas: CapaNotification[];
  updateCapa: (notifId: string, patch: Partial<CapaNotification>) => void;
  createCapa: (capa: Omit<CapaNotification, 'notifId' | 'ncrNo' | 'carNo'>) => void;

  // Space 5 Custom Z-RAP
  gateLot: GateLotRecord;
  updateGateLot: (updater: (g: GateLotRecord) => GateLotRecord, auditSummary?: string) => void;
  requestAqlOverrideWf121: (reason: string) => void;
  qcRates: QcRateItem[];
  duplicateQcRate: (id: string) => void;
  addQcRate: (rate: Omit<QcRateItem, 'id'>) => void;
  rejectVerifications: RejectVerificationItem[];
  verifyRejectItem: (
    id: string,
    action: 'Verified' | 'Disputed',
    verifiedQty: number,
    verifierName: string,
    verifierEmpId: string
  ) => { ok: boolean; error403?: string };
  performanceRows: PerformanceReportRow[];

  // Space 6 Admin
  businessRoles: BusinessRolePermission[];
  toggleRolePermission: (roleKey: BusinessRolePermission['roleKey'], field: keyof BusinessRolePermission) => void;
  numberSeries: NumberSeriesItem[];
  generateNextNumber: (objectCode: string) => string;
  auditLogs: AuditLogEntry[];
  appendAudit: (entry: Omit<AuditLogEntry, 'id' | 'timestamp'>) => void;

  // COA Modal global trigger
  coaLotId: string | null;
  openCoaModal: (lotId: string) => void;
  closeCoaModal: () => void;
}

const QMContext = createContext<QMContextValue | null>(null);

function nowUtcString() {
  const d = new Date();
  return d.toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
}

export const QMProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RouteTarget>({ screenId: 'shell-home' });
  const [activeUser, setActiveUser] = useState<UserProfile>(USER_PROFILES[0]);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const [plans, setPlans] = useState<InspectionPlan[]>(INITIAL_PLANS);
  const [mics, setMics] = useState<MasterCharacteristic[]>(INITIAL_MICS);
  const [catalogCodes, setCatalogCodes] = useState<CatalogCodeItem[]>(INITIAL_CATALOG_CODES);
  const [selectedSets, setSelectedSets] = useState<SelectedSetValue[]>(INITIAL_SELECTED_SETS);
  const [deltaSyncs, setDeltaSyncs] = useState<DeltaSyncRun[]>(INITIAL_DELTA_SYNCS);
  const [outbox, setOutbox] = useState<OutboxTransferItem[]>(INITIAL_OUTBOX);
  const [lots, setLots] = useState<InspectionLot[]>(INITIAL_LOTS);
  const [selectedLotId, setSelectedLotId] = useState<string>(INITIAL_LOTS[0].lotId);
  const [splits, setSplits] = useState<InspectorSplitRecord[]>(INITIAL_SPLITS);
  const [inbox, setInbox] = useState<WorkflowInboxItem[]>(INITIAL_INBOX);
  const [capas, setCapas] = useState<CapaNotification[]>(INITIAL_CAPAS);
  const [gateLot, setGateLot] = useState<GateLotRecord>(INITIAL_GATE_LOT);
  const [qcRates, setQcRates] = useState<QcRateItem[]>(INITIAL_QC_RATES);
  const [rejectVerifications, setRejectVerifications] = useState<RejectVerificationItem[]>(INITIAL_REJECT_VERIFICATIONS);
  const [performanceRows, setPerformanceRows] = useState<PerformanceReportRow[]>(INITIAL_PERFORMANCE_ROWS);
  const [businessRoles, setBusinessRoles] = useState<BusinessRolePermission[]>(INITIAL_BUSINESS_ROLES);
  const [numberSeries, setNumberSeries] = useState<NumberSeriesItem[]>(INITIAL_NUMBER_SERIES);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [coaLotId, setCoaLotId] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ message, type });
  };

  const navigate = (target: RouteTarget) => {
    if (target.lotId) {
      setSelectedLotId(target.lotId);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const setActiveUserById = (id: string) => {
    const found = USER_PROFILES.find((u) => u.id === id);
    if (found) {
      setActiveUser(found);
      showToast(`Switched active SAP user to ${found.name} (${found.roleLabel})`, 'info');
    }
  };

  const appendAudit = (entry: Omit<AuditLogEntry, 'id' | 'timestamp'>) => {
    const next: AuditLogEntry = {
      ...entry,
      id: `AUD-${Math.floor(90500 + Math.random() * 9000)}`,
      timestamp: nowUtcString(),
    };
    setAuditLogs((prev) => [next, ...prev]);
  };

  // Space 1 actions
  const toggleDefaultActivePlan = (planId: string) => {
    const target = plans.find((p) => p.id === planId);
    if (!target) return;
    setPlans((prev) =>
      prev.map((p) => {
        if (p.qcType === target.qcType && p.materialGroup === target.materialGroup) {
          return { ...p, isDefaultActive: p.id === planId, updatedAt: nowUtcString().slice(0, 16) };
        }
        return p;
      })
    );
    appendAudit({
      actor: activeUser.name,
      role: activeUser.roleKey,
      tcode: 'QP03 / F3788',
      entity: target.planGroup,
      action: 'UPDATE',
      summary: `Set ${target.planGroup} as single default active plan for ${target.qcType} / ${target.materialGroup}`,
      beforeJson: { planGroup: target.planGroup, isDefaultActive: target.isDefaultActive },
      afterJson: { planGroup: target.planGroup, isDefaultActive: true, singleDefaultConstraint: 'ENFORCED' },
    });
    showToast(`Default active inspection plan updated to ${target.planGroup}`, 'success');
  };

  const addInspectionPlan = (plan: Omit<InspectionPlan, 'id' | 'updatedAt'>) => {
    const newPlan: InspectionPlan = {
      ...plan,
      id: `PLN-${Date.now().toString().slice(-4)}`,
      updatedAt: nowUtcString().slice(0, 16),
    };
    setPlans((prev) => {
      const normalized = newPlan.isDefaultActive
        ? prev.map((p) =>
            p.qcType === newPlan.qcType && p.materialGroup === newPlan.materialGroup
              ? { ...p, isDefaultActive: false }
              : p
          )
        : prev;
      return [newPlan, ...normalized];
    });
    appendAudit({
      actor: activeUser.name,
      role: activeUser.roleKey,
      tcode: 'QP03 / F3788',
      entity: newPlan.planGroup,
      action: 'CREATE',
      summary: `Created inspection plan ${newPlan.planGroup} (${newPlan.name})`,
      beforeJson: {},
      afterJson: { planGroup: newPlan.planGroup, qcType: newPlan.qcType, isDefaultActive: newPlan.isDefaultActive },
    });
    showToast(`Inspection Plan ${newPlan.planGroup} created`, 'success');
  };

  const addMic = (mic: Omit<MasterCharacteristic, 'id'>) => {
    const next: MasterCharacteristic = { ...mic, id: `MIC-${Date.now().toString().slice(-4)}` };
    setMics((prev) => [next, ...prev]);
    appendAudit({
      actor: activeUser.name,
      role: activeUser.roleKey,
      tcode: 'QS23 / F2654',
      entity: next.code,
      action: 'CREATE',
      summary: `Added ${next.category} MIC ${next.code}`,
      beforeJson: {},
      afterJson: { code: next.code, title: next.title, type: next.type, unit: next.unit },
    });
    showToast(`Master Inspection Characteristic ${next.code} saved`, 'success');
  };

  const addCatalogCode = (item: Omit<CatalogCodeItem, 'id'>) => {
    const next: CatalogCodeItem = { ...item, id: `CAT-${Date.now().toString().slice(-4)}` };
    setCatalogCodes((prev) => [next, ...prev]);
    showToast(`Catalog ${next.catalog} code ${next.code} added`, 'success');
  };

  const addSelectedSetValue = (val: Omit<SelectedSetValue, 'id'>) => {
    const next: SelectedSetValue = { ...val, id: `SS-${Date.now().toString().slice(-4)}` };
    setSelectedSets((prev) => [next, ...prev]);
    appendAudit({
      actor: activeUser.name,
      role: activeUser.roleKey,
      tcode: 'QS51',
      entity: `${next.selectedSet}/${next.code}`,
      action: 'CREATE',
      summary: `Added Selected Set valuation ${next.code} → ${next.valuation}`,
      beforeJson: {},
      afterJson: { selectedSet: next.selectedSet, code: next.code, valuation: next.valuation },
    });
    showToast(`Selected Set value ${next.code} (${next.valuation}) added`, 'success');
  };

  // Space 2 actions
  const postMigoMovement = (params: {
    movementType: '101' | '101-PP' | '501' | '651';
    material: string;
    materialDesc: string;
    qty: number;
    uom: string;
    reference: string;
  }) => {
    const originMap: Record<typeof params.movementType, { origin: LotOrigin; qcType: InspectionLot['qcType']; prefix: string }> = {
      '101': { origin: '01', qcType: 'ICI', prefix: '0100000' },
      '501': { origin: '01', qcType: 'ICI', prefix: '0100000' },
      '101-PP': { origin: '04', qcType: 'FGI', prefix: '0400000' },
      '651': { origin: '06', qcType: 'SRI', prefix: '0600000' },
    };
    const mapped = originMap[params.movementType];
    const seq = Math.floor(4900 + Math.random() * 4000);
    const newLotId = `${mapped.prefix}${seq}`;
    const matDoc = `49000${Math.floor(18300 + Math.random() * 900)}`;

    const newLot: InspectionLot = {
      lotId: newLotId,
      origin: mapped.origin,
      qcType: mapped.qcType,
      material: params.material,
      materialDesc: params.materialDesc,
      batch: `B2612-${mapped.qcType}-${seq.toString().slice(-2)}`,
      vendorOrOrder: `${params.reference} · MatDoc ${matDoc}`,
      plant: '1000',
      lotQty: params.qty,
      sampleQty: Math.min(params.qty, Math.max(8, Math.round(params.qty * 0.08))),
      uom: params.uom,
      openCount: 3,
      recordedCount: 0,
      acceptedCount: 0,
      status: 'REL',
      createdAt: nowUtcString().slice(0, 16),
      aqlLevel: 'GII · AQL 2.5 (Auto-Assigned)',
      processResults: [
        { micCode: 'MIC-GSM-190', title: 'Primary Dimensional / Weight Check', type: 'Quantitative', unit: 'g/m²', lsl: 69, usl: 75, measuredValue: '72.0', defectsFound: 0, maxAllowedDefects: 5, autoLineStatus: 'PASS' },
        { micCode: 'MIC-VIS-SHADE', title: 'Visual Appearance & Packaging Check', type: 'Qualitative', unit: 'CODE', measuredValue: 'PASS', defectsFound: 0, maxAllowedDefects: 5, autoLineStatus: 'PASS' },
        { micCode: 'MIC-OPEN-CYC', title: 'Functional Cycle Inspection', type: 'Qualitative', unit: 'CODE', measuredValue: 'PASS', defectsFound: 0, maxAllowedDefects: 5, autoLineStatus: 'PASS' },
      ],
      machineParams: {
        machineId: 'EQ-INJ-01',
        moldId: 'PRT-MLD-801',
        barrelTempC: 215.0,
        injectionBar: 85.0,
        cycleTimeSec: 24.5,
        sapValuationEnum: 'PASS',
      },
      cavities: [
        { cavityNo: 1, weightG: 42.5, wallMm: 2.15, visualStatus: 'PASS', notes: 'Initial' },
        { cavityNo: 2, weightG: 42.5, wallMm: 2.15, visualStatus: 'PASS', notes: 'Initial' },
        { cavityNo: 3, weightG: 42.5, wallMm: 2.15, visualStatus: 'PASS', notes: 'Initial' },
        { cavityNo: 4, weightG: 42.5, wallMm: 2.15, visualStatus: 'PASS', notes: 'Initial' },
      ],
      stockSplit: { unrestricted: params.qty, blocked: 0, rework: 0 },
    };

    setLots((prev) => [newLot, ...prev]);
    setDeltaSyncs((prev) => [
      {
        runId: `SYN-20261214-${Math.floor(100 + Math.random() * 899)}`,
        timestamp: nowUtcString().slice(0, 19),
        sourceEvent: `MIGO Movement ${params.movementType} → Auto-Lot`,
        movementType: params.movementType,
        docsProcessed: 1,
        lotsGenerated: 1,
        latencyMs: Math.floor(110 + Math.random() * 90),
        status: 'Success',
      },
      ...prev,
    ]);
    appendAudit({
      actor: activeUser.name,
      role: activeUser.roleKey,
      tcode: `MIGO (${params.movementType})`,
      entity: newLotId,
      action: 'CREATE',
      summary: `Posted Material Doc ${matDoc} (Mvt ${params.movementType}) → Auto-generated Lot ${newLotId} (Origin ${mapped.origin})`,
      beforeJson: { material: params.material, stockInQI: 0 },
      afterJson: { matDoc, lotId: newLotId, origin: mapped.origin, qty: params.qty, sloc: 'WH-QI' },
    });
    showToast(`MatDoc ${matDoc} posted — Inspection Lot ${newLotId} created automatically`, 'success');
    return newLot;
  };

  const repostOutboxItem = (id: string) => {
    const item = outbox.find((o) => o.id === id);
    if (!item) return;
    const newDoc = `49000${Math.floor(18400 + Math.random() * 599)}`;
    setOutbox((prev) =>
      prev.map((o) =>
        o.id === id
          ? {
              ...o,
              matDoc: newDoc,
              retries: o.retries + 1,
              status: 'Posted',
              errorMessage: undefined,
            }
          : o
      )
    );
    appendAudit({
      actor: activeUser.name,
      role: activeUser.roleKey,
      tcode: 'F1077 / OWTR',
      entity: id,
      action: 'RETRY',
      summary: `Re-posted OWTR transfer ${item.transferNote} → SAP MatDoc ${newDoc}`,
      beforeJson: { status: item.status, retries: item.retries, matDoc: item.matDoc },
      afterJson: { status: 'Posted', retries: item.retries + 1, matDoc: newDoc, toSloc: item.toSloc },
    });
    showToast(`Transfer ${item.transferNote} re-posted successfully (MatDoc ${newDoc})`, 'success');
  };

  // Space 3 actions
  const updateLot = (lotId: string, updater: (lot: InspectionLot) => InspectionLot, auditSummary?: string) => {
    const before = lots.find((l) => l.lotId === lotId);
    setLots((prev) => prev.map((l) => (l.lotId === lotId ? updater(l) : l)));
    if (auditSummary && before) {
      const after = updater(before);
      appendAudit({
        actor: activeUser.name,
        role: activeUser.roleKey,
        tcode: 'F1685 / QE51N',
        entity: lotId,
        action: 'UPDATE',
        summary: auditSummary,
        beforeJson: { status: before.status, stockSplit: before.stockSplit, sapValuationEnum: before.machineParams.sapValuationEnum },
        afterJson: { status: after.status, stockSplit: after.stockSplit, sapValuationEnum: after.machineParams.sapValuationEnum },
      });
    }
  };

  const addSplitRecord = (rec: Omit<InspectorSplitRecord, 'id'>) => {
    const next: InspectorSplitRecord = {
      ...rec,
      id: `SPL-${Math.floor(810 + Math.random() * 180)}`,
    };
    setSplits((prev) => [next, ...prev]);
    appendAudit({
      actor: activeUser.name,
      role: activeUser.roleKey,
      tcode: 'F1685 / ZQC_SPLIT',
      entity: next.id,
      action: 'CREATE',
      summary: `Recorded inspector batch-split of ${next.assignedQty} pcs for ${next.inspectorName} on Lot ${next.lotId}`,
      beforeJson: {},
      afterJson: { ...next },
    });
    showToast(`Batch-split saved (${next.inspectorName}: ${next.assignedQty} pcs)`, 'success');
  };

  // Space 4 actions
  const decideWorkflowItem = (id: string, decision: 'Approved' | 'Rejected', comment: string) => {
    const item = inbox.find((w) => w.id === id);
    if (!item) return false;
    if (!item.requiredRoles.includes(activeUser.roleKey)) {
      showToast(`RBAC Denied: WF ${item.wfNumber} requires ${item.requiredRoles.join(' or ')}`, 'error');
      return false;
    }

    setInbox((prev) =>
      prev.map((w) =>
        w.id === id
          ? { ...w, status: decision, decisionComment: comment || `${decision} via F0862 My Inbox`, decidedBy: activeUser.name }
          : w
      )
    );

    if (item.wfNumber === 121 && decision === 'Approved') {
      setGateLot((prev) => ({
        ...prev,
        finalAql: {
          ...prev.finalAql,
          dispatchLocked: false,
          overrideApprovedWf121: true,
          overrideReason: comment || `Approved by ${activeUser.name} via WF 121`,
        },
      }));
    }

    appendAudit({
      actor: activeUser.name,
      role: activeUser.roleKey,
      tcode: 'F0862 · My Inbox',
      entity: item.id,
      action: 'APPROVE',
      summary: `${decision} WF ${item.wfNumber} (${item.referenceDoc})`,
      beforeJson: { status: item.status, wfNumber: item.wfNumber },
      afterJson: { status: decision, decidedBy: activeUser.name, comment },
    });
    showToast(`WF ${item.wfNumber} marked ${decision}`, decision === 'Approved' ? 'success' : 'info');
    return true;
  };

  const postUsageDecision = (lotId: string, udCode: 'A1' | 'A2' | 'R1') => {
    const rolePerm = businessRoles.find((r) => r.roleKey === activeUser.roleKey);
    if (!rolePerm?.canPostUd) {
      showToast(`RBAC Denied: Role ${activeUser.roleLabel} is not authorized to post QA11 Usage Decisions`, 'error');
      return false;
    }
    const before = lots.find((l) => l.lotId === lotId);
    setLots((prev) =>
      prev.map((l) =>
        l.lotId === lotId ? { ...l, status: 'UD_DONE', udCode } : l
      )
    );
    appendAudit({
      actor: activeUser.name,
      role: activeUser.roleKey,
      tcode: 'QA11',
      entity: lotId,
      action: 'APPROVE',
      summary: `Posted Usage Decision ${udCode} for Inspection Lot ${lotId}`,
      beforeJson: { status: before?.status, udCode: before?.udCode ?? null },
      afterJson: { status: 'UD_DONE', udCode },
    });
    showToast(`Usage Decision ${udCode} posted for Lot ${lotId}`, 'success');
    return true;
  };

  const updateCapa = (notifId: string, patch: Partial<CapaNotification>) => {
    const before = capas.find((c) => c.notifId === notifId);
    setCapas((prev) => prev.map((c) => (c.notifId === notifId ? { ...c, ...patch } : c)));
    if (before) {
      appendAudit({
        actor: activeUser.name,
        role: activeUser.roleKey,
        tcode: 'QM01 / F4536',
        entity: notifId,
        action: 'UPDATE',
        summary: `Updated 8D CAPA ${notifId} (${patch.currentStage ?? before.currentStage})`,
        beforeJson: { stage: before.currentStage, status: before.status },
        afterJson: { stage: patch.currentStage ?? before.currentStage, status: patch.status ?? before.status },
      });
    }
    showToast(`8D CAPA ${notifId} updated`, 'success');
  };

  const createCapa = (capa: Omit<CapaNotification, 'notifId' | 'ncrNo' | 'carNo'>) => {
    const seq = Math.floor(190 + Math.random() * 800);
    const next: CapaNotification = {
      ...capa,
      notifId: `QN-20000${seq}`,
      ncrNo: `NCR-2026-0${seq}`,
      carNo: `CAR-2026-0${seq - 90}`,
    };
    setCapas((prev) => [next, ...prev]);
    appendAudit({
      actor: activeUser.name,
      role: activeUser.roleKey,
      tcode: 'QM01 / F4536',
      entity: next.notifId,
      action: 'CREATE',
      summary: `Created FK-linked 8D Notification ${next.notifId} for Lot ${next.linkedLotId}`,
      beforeJson: {},
      afterJson: { notifId: next.notifId, ncrNo: next.ncrNo, linkedLotId: next.linkedLotId },
    });
    showToast(`Created 8D Quality Notification ${next.notifId}`, 'success');
  };

  // Space 5 actions
  const updateGateLot = (updater: (g: GateLotRecord) => GateLotRecord, auditSummary?: string) => {
    setGateLot((prev) => {
      const next = updater(prev);
      if (auditSummary) {
        appendAudit({
          actor: activeUser.name,
          role: activeUser.roleKey,
          tcode: 'ZQC_GATE_LOT',
          entity: prev.traceId,
          action: 'UPDATE',
          summary: auditSummary,
          beforeJson: { finalAql: prev.finalAql },
          afterJson: { finalAql: next.finalAql },
        });
      }
      return next;
    });
  };

  const requestAqlOverrideWf121 = (reason: string) => {
    const rolePerm = businessRoles.find((r) => r.roleKey === activeUser.roleKey);
    if (rolePerm?.canApproveWf121) {
      setGateLot((prev) => ({
        ...prev,
        finalAql: {
          ...prev.finalAql,
          dispatchLocked: false,
          overrideApprovedWf121: true,
          overrideReason: reason,
        },
      }));
      setInbox((prev) =>
        prev.map((w) =>
          w.wfNumber === 121 ? { ...w, status: 'Approved', decidedBy: activeUser.name, decisionComment: reason } : w
        )
      );
      appendAudit({
        actor: activeUser.name,
        role: activeUser.roleKey,
        tcode: 'ZQC_GATE_LOT / WF 121',
        entity: gateLot.traceId,
        action: 'APPROVE',
        summary: `Approved WF 121 Final AQL Override & Released PGI Dispatch Lock`,
        beforeJson: { dispatchLocked: true, overrideApprovedWf121: false },
        afterJson: { dispatchLocked: false, overrideApprovedWf121: true, reason },
      });
      showToast('WF 121 Override approved — Dispatch Lock released', 'success');
    } else {
      const newWf: WorkflowInboxItem = {
        id: `WI-121-${Date.now().toString().slice(-3)}`,
        wfNumber: 121,
        wfTitle: 'WF 121 · Final AQL Dispatch Lock Override',
        lotId: gateLot.fgiLotId,
        referenceDoc: gateLot.traceId,
        materialDesc: gateLot.materialDesc,
        requestedBy: `${activeUser.name} (${activeUser.roleLabel})`,
        requestedAt: nowUtcString().slice(0, 16),
        requiredRoles: ['SAP_BR_QUALITY_MANAGER', 'SAP_BR_ADMIN'],
        priority: 'Critical',
        summary: reason,
        status: 'Pending',
      };
      setInbox((prev) => [newWf, ...prev]);
      showToast('Submitted WF 121 Override request to QA Manager Inbox (F0862)', 'info');
    }
  };

  const duplicateQcRate = (id: string) => {
    const src = qcRates.find((r) => r.id === id);
    if (!src) return;
    const copy: QcRateItem = {
      ...src,
      id: `RT-${Math.floor(10 + Math.random() * 89)}`,
      shiftType: src.shiftType === 'Day' ? 'Night' : 'Day',
      status: 'Draft',
    };
    setQcRates((prev) => [copy, ...prev]);
    appendAudit({
      actor: activeUser.name,
      role: activeUser.roleKey,
      tcode: 'ZQC_EVAL_SETUP',
      entity: copy.id,
      action: 'CREATE',
      summary: `Duplicated QC Rate ${src.id} → ${copy.id} (${copy.productType})`,
      beforeJson: { sourceId: src.id },
      afterJson: { ...copy },
    });
    showToast(`Duplicated rate ${src.id} as draft ${copy.id}`, 'success');
  };

  const addQcRate = (rate: Omit<QcRateItem, 'id'>) => {
    const next: QcRateItem = { ...rate, id: `RT-${Math.floor(10 + Math.random() * 89)}` };
    setQcRates((prev) => [next, ...prev]);
    showToast(`Added QC Rate ${next.id}`, 'success');
  };

  const verifyRejectItem = (
    id: string,
    action: 'Verified' | 'Disputed',
    verifiedQty: number,
    verifierName: string,
    verifierEmpId: string
  ) => {
    const target = rejectVerifications.find((r) => r.id === id);
    if (!target) return { ok: false };

    // Strict Segregation of Duties (SoD) Check: HTTP 403 block if verifier == inspector
    if (verifierEmpId === target.inspectorId || verifierName.toLowerCase() === target.inspectorName.toLowerCase()) {
      const error403 = `HTTP 403 Forbidden — Segregation of Duties (SoD) Violation: Verifier (${verifierName} / ${verifierEmpId}) cannot verify rejects originally logged by the same Inspector (${target.inspectorName} / ${target.inspectorId}).`;
      appendAudit({
        actor: verifierName,
        role: activeUser.roleKey,
        tcode: 'ZQC_PERF_RPT (SoD)',
        entity: id,
        action: 'BLOCK_403',
        summary: `Blocked self-verification attempt on ${id} (HTTP 403 SoD)`,
        beforeJson: { inspectorId: target.inspectorId, status: target.status },
        afterJson: { httpStatus: 403, attemptedVerifierId: verifierEmpId, blocked: true },
      });
      showToast('HTTP 403 Blocked: Verifier cannot be the same user as the Inspector (SoD)', 'error');
      return { ok: false, error403 };
    }

    setRejectVerifications((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: action, verifiedQty, verifiedBy: verifierName } : r
      )
    );

    // Reflect reconciled rejects in the 18-column report
    setPerformanceRows((prev) =>
      prev.map((row) =>
        row.empId === target.inspectorId
          ? {
              ...row,
              verifiedRej: row.verifiedRej + (action === 'Verified' ? Math.max(0, verifiedQty - target.verifiedQty) : 0),
              falseRej: row.falseRej + Math.max(0, target.reportedQty - verifiedQty),
            }
          : row
      )
    );

    appendAudit({
      actor: verifierName,
      role: activeUser.roleKey,
      tcode: 'ZQC_PERF_RPT',
      entity: id,
      action: 'VERIFY',
      summary: `${action} reject record ${id} (Reported: ${target.reportedQty}, Verified: ${verifiedQty})`,
      beforeJson: { status: target.status, verifiedQty: target.verifiedQty },
      afterJson: { status: action, verifiedQty, verifiedBy: verifierName, sodPassed: true },
    });
    showToast(`Reject ${id} marked ${action} by ${verifierName}`, 'success');
    return { ok: true };
  };

  // Space 6 actions
  const toggleRolePermission = (roleKey: BusinessRolePermission['roleKey'], field: keyof BusinessRolePermission) => {
    setBusinessRoles((prev) =>
      prev.map((r) => {
        if (r.roleKey !== roleKey) return r;
        const currentVal = r[field];
        if (typeof currentVal !== 'boolean') return r;
        return { ...r, [field]: !currentVal };
      })
    );
    showToast(`Updated RBAC permission matrix for ${roleKey}`, 'info');
  };

  const generateNextNumber = (objectCode: string) => {
    let generated = '';
    setNumberSeries((prev) =>
      prev.map((s) => {
        if (s.objectCode !== objectCode) return s;
        const nextNum = s.currentNumber + 1;
        generated = `${s.prefix}${String(nextNum).padStart(6, '0')}`;
        return { ...s, currentNumber: nextNum };
      })
    );
    appendAudit({
      actor: activeUser.name,
      role: activeUser.roleKey,
      tcode: 'SNRO / UPDLOCK',
      entity: objectCode,
      action: 'UPDATE',
      summary: `Allocated concurrency-safe UPDLOCK number ${generated}`,
      beforeJson: { objectCode },
      afterJson: { objectCode, allocatedNumber: generated, lockMode: 'UPDLOCK (Serializable)' },
    });
    showToast(`SNRO UPDLOCK allocated: ${generated}`, 'success');
    return generated;
  };

  return (
    <QMContext.Provider
      value={{
        route,
        navigate,
        activeUser,
        setActiveUserById,
        users: USER_PROFILES,
        toast,
        showToast,
        plans,
        toggleDefaultActivePlan,
        addInspectionPlan,
        mics,
        addMic,
        catalogCodes,
        addCatalogCode,
        selectedSets,
        addSelectedSetValue,
        deltaSyncs,
        postMigoMovement,
        outbox,
        repostOutboxItem,
        lots,
        selectedLotId,
        setSelectedLotId,
        updateLot,
        splits,
        addSplitRecord,
        inbox,
        decideWorkflowItem,
        postUsageDecision,
        capas,
        updateCapa,
        createCapa,
        gateLot,
        updateGateLot,
        requestAqlOverrideWf121,
        qcRates,
        duplicateQcRate,
        addQcRate,
        rejectVerifications,
        verifyRejectItem,
        performanceRows,
        businessRoles,
        toggleRolePermission,
        numberSeries,
        generateNextNumber,
        auditLogs,
        appendAudit,
        coaLotId,
        openCoaModal: (lotId) => setCoaLotId(lotId),
        closeCoaModal: () => setCoaLotId(null),
      }}
    >
      {children}
    </QMContext.Provider>
  );
};

export function useQM() {
  const ctx = useContext(QMContext);
  if (!ctx) throw new Error('useQM must be used inside QMProvider');
  return ctx;
}
