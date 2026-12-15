export type ClassificationBadge =
  | 'SAP S/4HANA Native'
  | 'SAP ERP Native'
  | 'Clean-Core Custom (Z-RAP)';

export type SpaceId =
  | 'space-0'
  | 'space-1'
  | 'space-2'
  | 'space-3'
  | 'space-4'
  | 'space-5'
  | 'space-6';

export type ScreenId =
  // Space 0
  | 'shell-home'
  | 'f2360-tech-overview'
  | 'f2361-eng-overview'
  // Space 1
  | 'qp03-plans'
  | 'qs23-mics'
  | 'qs41-catalogs'
  | 'qs51-selected-sets'
  | 'qdv2-sampling'
  | 'mm02-masters'
  // Space 2
  | 'migo-goods-movement'
  | 'f1077-outbox'
  // Space 3
  | 'f2343-lots'
  | 'f1685-results'
  // Space 4
  | 'qa11-inbox'
  | 'qm01-capa'
  // Space 5
  | 'zqc-gate-lot'
  | 'zqc-eval-setup'
  | 'zqc-perf-rpt'
  // Space 6
  | 'f1492-admin'
  | 'fit-gap-62'
  | 'sm59-erp-connections'
  | 'flp-appearance';

export interface RouteTarget {
  screenId: ScreenId;
  subTab?: string;
  lotId?: string;
}

export type UserRoleKey =
  | 'SAP_BR_QUALITY_TECHNICIAN'
  | 'SAP_BR_QUALITY_ENGINEER'
  | 'SAP_BR_QUALITY_MANAGER'
  | 'SAP_BR_ZQC_SUPERVISOR'
  | 'SAP_BR_ADMIN';

export interface UserProfile {
  id: string;
  empId: string;
  name: string;
  title: string;
  roleKey: UserRoleKey;
  roleLabel: string;
  plant: string;
  branch: string;
  initials: string;
}

export type LotOrigin = '01' | '03' | '04' | '06';

export interface InspectionPlan {
  id: string;
  planGroup: string;
  counter: string;
  name: string;
  qcType: 'ICI' | 'SQI' | 'IPI' | 'FGI' | 'SRI';
  lotOrigin: LotOrigin;
  materialGroup: string;
  usage: string;
  status: 'Released' | 'In Revision';
  isDefaultActive: boolean;
  characteristicCount: number;
  samplingProc: string;
  updatedAt: string;
}

export interface QcTypeMapping {
  qcType: 'ICI' | 'SQI' | 'IPI' | 'FGI' | 'SRI';
  legacyName: string;
  sapLotOrigin: LotOrigin;
  sapInspType: string;
  autoLotTrigger: string;
  defaultPlanGroup: string;
}

export interface MasterCharacteristic {
  id: string;
  code: string;
  title: string;
  category: 'QC Parameter' | 'Machine Parameter';
  type: 'Quantitative' | 'Qualitative';
  unit: string;
  target: string;
  lsl?: number;
  usl?: number;
  selectedSet?: string;
  controlIndicators: string;
  status: 'Released' | 'Locked';
}

export interface CatalogCodeItem {
  id: string;
  catalog: '9' | 'D' | 'E' | '2' | '8';
  catalogLabel: string;
  codeGroup: string;
  code: string;
  description: string;
  severity?: 'Critical' | 'Major' | 'Minor' | 'Info';
  active: boolean;
}

export interface SelectedSetValue {
  id: string;
  selectedSet: string;
  codeGroup: string;
  code: string;
  description: string;
  valuation: 'PASS' | 'FAIL' | 'INFO';
  defectClass: string;
}

export interface MaterialQmItem {
  material: string;
  description: string;
  materialType: string;
  plant: string;
  inspTypes: string[];
  postToInspStock: boolean;
  defaultSloc: string;
  inspPlan: string;
}

export interface StorageLocationMap {
  plant: string;
  sloc: string;
  description: string;
  stockType: 'Quality Inspection (QI)' | 'Unrestricted (FG)' | 'Blocked / Reject' | 'Rework Holding';
  autoTransferTarget: string;
  mrpRelevant: boolean;
}

export interface EquipmentMoldItem {
  equipId: string;
  name: string;
  type: 'Injection Machine' | 'Mold PRT' | 'Testing Gauge';
  workCenter: string;
  cavities?: number;
  shotsCompleted?: number;
  maxShots?: number;
  calibrationDue: string;
  status: 'Operational' | 'PM Scheduled' | 'Calibration Due';
}

export interface FormulationRecipe {
  recipeId: string;
  material: string;
  name: string;
  baseQty: string;
  components: { item: string; ratioPct: number; tolerance: string }[];
  status: 'Approved' | 'Draft';
}

export interface ShiftDefinition {
  shiftCode: string;
  name: string;
  startTime: string;
  endTime: string;
  crossesMidnight: boolean;
  breakMinutes: number;
  netMinutes: number;
}

export interface DeltaSyncRun {
  runId: string;
  timestamp: string;
  sourceEvent: string;
  movementType: '101' | '501' | '651' | '101-PP';
  docsProcessed: number;
  lotsGenerated: number;
  latencyMs: number;
  status: 'Success' | 'Warning';
}

export interface OutboxTransferItem {
  id: string;
  matDoc: string;
  transferNote: string;
  lotId: string;
  material: string;
  fromSloc: string;
  toSloc: string;
  qty: number;
  uom: string;
  createdAt: string;
  retries: number;
  status: 'Failed' | 'Posted' | 'Queued';
  errorMessage?: string;
}

export interface ProcessCharResult {
  micCode: string;
  title: string;
  type: 'Quantitative' | 'Qualitative';
  unit: string;
  lsl?: number;
  usl?: number;
  measuredValue: string;
  defectsFound: number;
  maxAllowedDefects: number;
  autoLineStatus: 'PASS' | 'FAIL';
}

export interface CavityInspectionRow {
  cavityNo: number;
  weightG: number;
  wallMm: number;
  visualStatus: 'PASS' | 'FAIL' | 'INFO';
  notes: string;
}

export interface InspectionLot {
  lotId: string;
  origin: LotOrigin;
  qcType: 'ICI' | 'SQI' | 'IPI' | 'FGI' | 'SRI';
  material: string;
  materialDesc: string;
  batch: string;
  vendorOrOrder: string;
  plant: string;
  lotQty: number;
  sampleQty: number;
  uom: string;
  openCount: number;
  recordedCount: number;
  acceptedCount: number;
  status: 'REL' | 'INSP' | 'UD_PENDING' | 'UD_DONE';
  udCode?: 'A1' | 'A2' | 'R1';
  createdAt: string;
  aqlLevel: string;
  processResults: ProcessCharResult[];
  machineParams: {
    machineId: string;
    moldId: string;
    barrelTempC: number;
    injectionBar: number;
    cycleTimeSec: number;
    sapValuationEnum: 'PASS' | 'FAIL' | 'INFO';
  };
  cavities: CavityInspectionRow[];
  stockSplit: {
    unrestricted: number;
    blocked: number;
    rework: number;
  };
}

export interface InspectorSplitRecord {
  id: string;
  lotId: string;
  inspectorId: string;
  inspectorName: string;
  gate: string;
  assignedQty: number;
  inspectedQty: number;
  rejectsLogged: number;
  serverStartTime: string;
  serverEndTime: string;
  clockSource: 'SAP_SERVER_UTC';
}

export interface WorkflowInboxItem {
  id: string;
  wfNumber: number;
  wfTitle: string;
  lotId: string;
  referenceDoc: string;
  materialDesc: string;
  requestedBy: string;
  requestedAt: string;
  requiredRoles: UserRoleKey[];
  priority: 'Critical' | 'High' | 'Normal';
  summary: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  decisionComment?: string;
  decidedBy?: string;
}

export interface CapaNotification {
  notifId: string;
  ncrNo: string;
  carNo: string;
  linkedLotId: string;
  material: string;
  defectGroup: string;
  severity: 'Critical' | 'Major' | 'Minor';
  currentStage: 'D1' | 'D2' | 'D3' | 'D4' | 'D5' | 'D6' | 'D7' | 'D8';
  status: 'Open' | 'In Containment' | 'Verification' | 'Closed';
  owner: string;
  dueDate: string;
  d1Team: string;
  d2Problem: string;
  d3Containment: string;
  d4RootCause: string;
  d5CorrectiveAction: string;
  d6Verification: string;
  d7PreventiveAction: string;
  d8ClosureNotes: string;
}

export interface GateLotRecord {
  traceId: string;
  productionOrder: string;
  material: string;
  materialDesc: string;
  productType: string;
  lotQty: number;
  cutPanelBatch: string;
  iciLotId: string;
  iciVendorRoll: string;
  canopyStation: string;
  canopyServerClock: string;
  canopyDisposition: 'Released to End Line' | 'Partial Rework' | 'Hold';
  canopyPassed: number;
  canopyRejected: number;
  endLinePassed: number;
  endLineRejected: number;
  fgiLotId: string;
  finalAql: {
    codeLetter: string;
    sampleSize: number;
    aql: number;
    ac: number;
    re: number;
    defectsFound: number;
    dispatchLocked: boolean;
    overrideApprovedWf121: boolean;
    overrideReason?: string;
  };
}

export interface DefectGenealogyItem {
  sampleNo: number;
  serialTag: string;
  finalAqlDefect: string;
  endLineStation: string;
  endLineInspector: string;
  canopyOperator: string;
  canopyServerTimestamp: string;
  cutPanelBundle: string;
  iciLotId: string;
  fabricRollNo: string;
  vendorName: string;
}

export interface RejectVerificationItem {
  id: string;
  lotId: string;
  gate: 'Gate 1: ICI' | 'Gate 2: Canopy' | 'Gate 3: End Line' | 'Gate 4: FGI';
  material: string;
  inspectorId: string;
  inspectorName: string;
  defectCode: string;
  defectDesc: string;
  reportedQty: number;
  verifiedQty: number;
  loggedAt: string;
  status: 'Pending Verification' | 'Verified' | 'Disputed';
  verifiedBy?: string;
}

export interface QcRateItem {
  id: string;
  productType: string;
  gate: string;
  shiftType: 'Day' | 'Night';
  baseRateLkr: number;
  bonusPerPctLkr: number;
  escapePenaltyLkr: number;
  effectiveFrom: string;
  status: 'Active' | 'Draft';
}

export interface PerformanceReportRow {
  empId: string;
  inspector: string;
  branch: string;
  group: string;
  shift: string;
  gate: string;
  productType: string;
  inspectedQty: number;
  targetQty: number;
  reportedRej: number;
  verifiedRej: number;
  falseRej: number;
  escapedDefects: number;
  baseRateLkr: number;
}

export interface NumberSeriesItem {
  objectCode: string;
  prefix: string;
  description: string;
  rangeFrom: string;
  rangeTo: string;
  currentNumber: number;
  lockMode: 'UPDLOCK (Serializable)';
  legacyFixNote: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  tcode: string;
  entity: string;
  action: 'CREATE' | 'UPDATE' | 'APPROVE' | 'RETRY' | 'VERIFY' | 'BLOCK_403';
  summary: string;
  beforeJson: Record<string, unknown>;
  afterJson: Record<string, unknown>;
}

export interface BusinessRolePermission {
  roleKey: UserRoleKey;
  roleName: string;
  description: string;
  canRecordResults: boolean;
  canPostUd: boolean;
  canApproveWf120: boolean;
  canApproveWf121: boolean;
  canVerifyRejectsSoD: boolean;
  canManageAdmin: boolean;
}

export interface FeatureMapRow {
  no: number;
  legacyScreen: string;
  legacyModule: string;
  classification: ClassificationBadge;
  sapTarget: string;
  spaceLabel: string;
  spaceId: SpaceId;
  notes: string;
  route: RouteTarget;
}

/* ---------- Space 6: ERP Connections (SM59 / Z_BUDGET_API) ---------- */
export type ErpAdapterId = 'budget-api' | 'sap-b1' | 'sap-s4hana';

export type BudgetApiEndpoint =
  | 'GET /api/damage-qty'
  | 'GET /api/return-qty'
  | 'GET /api/qc-inspection-summary'
  | 'GET /api/qc-copq-cost'
  | 'GET /api/qc-incentive-budget'
  | 'POST /api/budget-qc-hold-sync';

export type S4AuthMode = 'Basic' | 'OAuth 2.0' | 'X.509 Cert';

export interface ErpConnectionsConfig {
  activeAdapter: ErpAdapterId;
  budgetApi: {
    baseUrl: string;
    pgDatabase: string;
    pgSchemaPrefix: string;
    useApiKeyHeader: boolean;
    apiKey: string;
    endpoint: BudgetApiEndpoint;
    supplierCode: string;
    fromDate: string;
    toDate: string;
  };
  sapB1: {
    serviceLayerUrl: string;
    companyDb: string;
    username: string;
    password: string;
    entitySet: string;
    sessionCookieSticky: boolean;
  };
  sapS4: {
    odataBaseUrl: string;
    sapClient: string;
    authMode: S4AuthMode;
    basicUsername: string;
    basicPassword: string;
    oauthTokenUrl: string;
    oauthClientId: string;
    oauthClientSecret: string;
    oauthScope: string;
    x509Alias: string;
    x509Thumbprint: string;
  };
  advanced: {
    timeoutSec: number;
    allowSelfSignedSsl: boolean;
  };
  lastSavedAt?: string;
  lastSavedBy?: string;
}

/* ---------- Space 6: Appearance Studio (FLP_THEME) ---------- */
export type ThemeMode = 'dark' | 'light' | 'system';
export type FontPreset = 'horizon' | 'public' | 'sap72' | 'ibm';
export type LoginLayoutStyle = 'split' | 'centered' | 'minimal';
export type BgPatternStyle = 'none' | 'grid' | 'dots' | 'diagonals' | 'mesh';
export type LogoBadgeStyle = 'filled' | 'outlined' | 'rounded';

export interface AppearanceSettings {
  themeMode: ThemeMode;
  brandAccent: string;
  leftMenuColor: string;
  fontPreset: FontPreset;
  fontScalePct: number; // 85 to 125
  companyName: string;
  menuTitle: string;
  logoCode: string;
  logoBadgeStyle: LogoBadgeStyle;
  loginLayout: LoginLayoutStyle;
  loginHeadline: string;
  loginSubheadline: string;
  loginCtaLabel: string;
  loginShowSso: boolean;
  loginFooterNotice: string;
  bgPattern: BgPatternStyle;
  bgOverlayOpacity: number; // 0 to 80
  hiddenMenuScreens: ScreenId[];
  lastSavedAt?: string;
  lastSavedBy?: string;
}

