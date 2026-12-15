import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Lock,
  FileText,
  Plus,
  Link2,
  ShieldAlert,
  ArrowRight,
} from 'lucide-react';
import { useQM } from '../context/QMContext';
import { ClassificationTag, ObjectStatus } from '../components/BadgeTag';
import { CapaNotification } from '../types/qm';

export const Space4EngineerCapa: React.FC = () => {
  const { route } = useQM();
  if (route.screenId === 'qm01-capa') {
    return <EightDCapaHubScreen />;
  }
  return <UsageDecisionInboxScreen initialTab={route.subTab} />;
};

/* ---------- 4.1 QA11 / F0862 Usage Decisions & My Inbox ---------- */
const UsageDecisionInboxScreen: React.FC<{ initialTab?: string }> = ({ initialTab }) => {
  const {
    inbox,
    decideWorkflowItem,
    lots,
    postUsageDecision,
    activeUser,
    businessRoles,
    openCoaModal,
  } = useQM();
  const [tab, setTab] = useState<'inbox' | 'ud'>(initialTab === 'ud' ? 'ud' : 'inbox');
  const [comments, setComments] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialTab === 'ud' || initialTab === 'inbox') setTab(initialTab);
  }, [initialTab]);

  const rolePerm = businessRoles.find((r) => r.roleKey === activeUser.roleKey);
  const canPostUd = Boolean(rolePerm?.canPostUd);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-xl font-bold text-white">Manage Usage Decisions & My Inbox</h1>
            <ClassificationTag type="SAP S/4HANA Native" />
          </div>
          <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
            QA11 / F0862 · Sequential Flexible Approvals (WF 103–122) with Active RBAC Role Enforcement & Printable COA
          </p>
        </div>
        <div className="text-xs font-mono bg-[#1c2228] border border-[#2e3742] rounded-[6px] px-3 py-2 text-[#9fb0c2]">
          Active Role: <strong className="text-[#4db1ff]">{activeUser.roleKey}</strong>
        </div>
      </div>

      <div className="flex items-center gap-1 p-1 bg-[#161c22] border border-[#2e3742] rounded-[8px] w-fit">
        <button
          onClick={() => setTab('inbox')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
            tab === 'inbox' ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
          }`}
        >
          My Inbox Approvals · WF 103–122 ({inbox.filter((i) => i.status === 'Pending').length} Pending)
        </button>
        <button
          onClick={() => setTab('ud')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
            tab === 'ud' ? 'bg-[#0070F2] text-white' : 'text-[#9fb0c2] hover:text-white'
          }`}
        >
          Record Usage Decisions · QA11 ({lots.filter((l) => l.status !== 'UD_DONE').length})
        </button>
      </div>

      {tab === 'inbox' ? (
        <div className="space-y-3.5">
          {inbox.map((item) => {
            const authorized = item.requiredRoles.includes(activeUser.roleKey);
            return (
              <div
                key={item.id}
                className="bg-[#1c2228] border border-[#2e3742] rounded-lg p-5 space-y-3.5"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-semibold text-[#4db1ff]">
                        WF {item.wfNumber}
                      </span>
                      <span className="text-[#566677]">·</span>
                      <h3 className="text-sm font-semibold text-white">{item.wfTitle}</h3>
                      <ObjectStatus
                        label={item.status}
                        tone={
                          item.status === 'Approved'
                            ? 'positive'
                            : item.status === 'Rejected'
                            ? 'negative'
                            : item.priority === 'Critical'
                            ? 'warning'
                            : 'info'
                        }
                      />
                    </div>
                    <div className="text-xs font-mono text-[#8fa1b3] mt-1">
                      Ref: {item.referenceDoc} · Lot {item.lotId} · Requested by {item.requestedBy} ({item.requestedAt})
                    </div>
                    <p className="text-xs text-[#c5d0dc] mt-2 max-w-3xl leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="text-right shrink-0 space-y-1">
                    <div className="text-[11px] text-[#8fa1b3]">RBAC Authorization Check</div>
                    {authorized ? (
                      <ObjectStatus label="AUTHORIZED FOR ROLE" tone="positive" />
                    ) : (
                      <ObjectStatus label="LOCKED — HIGHER ROLE REQ" tone="negative" />
                    )}
                    <div className="text-[10.5px] font-mono text-[#7d90a3]">
                      Requires: {item.requiredRoles.join(' / ')}
                    </div>
                  </div>
                </div>

                {item.status === 'Pending' ? (
                  <div className="pt-3 border-t border-[#2e3742] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <input
                      type="text"
                      value={comments[item.id] ?? ''}
                      onChange={(e) => setComments((c) => ({ ...c, [item.id]: e.target.value }))}
                      placeholder="Enter approval / rejection justification note..."
                      className="flex-1 px-3 py-1.5 text-xs bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white outline-none focus:border-[#0070F2]"
                    />
                    <div className="flex items-center gap-2 shrink-0">
                      {!authorized && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#f87171] mr-1">
                          <Lock className="w-3.5 h-3.5" /> Switch user in top bar
                        </span>
                      )}
                      <button
                        onClick={() => decideWorkflowItem(item.id, 'Rejected', comments[item.id] ?? '')}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-[6px] border cursor-pointer ${
                          authorized
                            ? 'bg-[#ef4444]/15 hover:bg-[#ef4444]/25 text-[#f87171] border-[#ef4444]/40'
                            : 'bg-[#232b33] text-[#6f8295] border-[#2e3742]'
                        }`}
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Reject
                      </button>
                      <button
                        onClick={() => decideWorkflowItem(item.id, 'Approved', comments[item.id] ?? '')}
                        className={`inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-medium rounded-[6px] cursor-pointer ${
                          authorized
                            ? 'bg-[#0070F2] hover:bg-[#005ec9] text-white'
                            : 'bg-[#232b33] text-[#6f8295] border border-[#2e3742]'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Approve WF {item.wfNumber}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="pt-3 border-t border-[#2e3742] text-xs text-[#9fb0c2] flex items-center justify-between">
                    <span>
                      Decision by <strong className="text-white">{item.decidedBy}</strong>: {item.decisionComment}
                    </span>
                    <span className="font-mono text-[11px] text-[#7d90a3]">Logged to SLG1</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-[#1c2228] border border-[#2e3742] rounded-lg overflow-hidden">
          {!canPostUd && (
            <div className="px-4 py-3 bg-[#2a1518] border-b border-[#ef4444]/40 text-xs text-[#fecaca] flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#f87171] shrink-0" />
              <span>
                RBAC Enforcement Active: Current role <strong>{activeUser.roleLabel}</strong> cannot post QA11 Usage Decisions. Switch to Quality Engineer or QA Manager in the top shell bar.
              </span>
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#2e3742] text-[#8fa1b3] text-left bg-[#161c22]">
                  <th className="py-2.5 px-4 font-medium">Inspection Lot</th>
                  <th className="py-2.5 px-3 font-medium">Material</th>
                  <th className="py-2.5 px-3 font-medium text-right">Stock Split (FG / REJ / RWK)</th>
                  <th className="py-2.5 px-3 font-medium">Current UD</th>
                  <th className="py-2.5 px-4 font-medium text-right">QA11 Decision & COA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2e3742]/70">
                {lots.map((lot) => (
                  <tr key={lot.lotId} className="hover:bg-[#232b33]/70">
                    <td className="py-3 px-4">
                      <div className="font-mono font-semibold text-[#4db1ff]">{lot.lotId}</div>
                      <div className="font-mono text-[11px] text-[#8fa1b3]">
                        Orig {lot.origin} · {lot.qcType}
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <div className="text-white font-medium">{lot.materialDesc}</div>
                      <div className="font-mono text-[11px] text-[#7d90a3]">{lot.aqlLevel}</div>
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-[#c5d0dc]">
                      {lot.stockSplit.unrestricted} / {lot.stockSplit.blocked} / {lot.stockSplit.rework} {lot.uom}
                    </td>
                    <td className="py-3 px-3">
                      <ObjectStatus
                        label={lot.udCode ? `UD ${lot.udCode}` : lot.status}
                        tone={lot.udCode === 'A1' ? 'positive' : lot.udCode === 'R1' ? 'negative' : 'warning'}
                      />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => openCoaModal(lot.lotId)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] bg-[#232b33] hover:bg-[#2c3640] text-white border border-[#2e3742] rounded-[4px] cursor-pointer"
                        >
                          <FileText className="w-3 h-3 text-[#4db1ff]" />
                          COA PDF
                        </button>
                        <button
                          onClick={() => postUsageDecision(lot.lotId, 'A1')}
                          className="px-2 py-1 text-[11px] font-mono bg-[#10b981]/15 hover:bg-[#10b981]/25 text-[#34d399] border border-[#10b981]/35 rounded-[4px] cursor-pointer"
                        >
                          A1 Accept
                        </button>
                        <button
                          onClick={() => postUsageDecision(lot.lotId, 'A2')}
                          className="px-2 py-1 text-[11px] font-mono bg-[#f59e0b]/15 hover:bg-[#f59e0b]/25 text-[#fbbf24] border border-[#f59e0b]/35 rounded-[4px] cursor-pointer"
                        >
                          A2 Dev
                        </button>
                        <button
                          onClick={() => postUsageDecision(lot.lotId, 'R1')}
                          className="px-2 py-1 text-[11px] font-mono bg-[#ef4444]/15 hover:bg-[#ef4444]/25 text-[#f87171] border border-[#ef4444]/35 rounded-[4px] cursor-pointer"
                        >
                          R1 Reject
                        </button>
                      </div>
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

/* ---------- 4.2 QM01 / F4536 Quality Notifications & 8D CAPA Hub ---------- */
const STAGES: CapaNotification['currentStage'][] = ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8'];

const EightDCapaHubScreen: React.FC = () => {
  const { capas, updateCapa, createCapa, lots, activeUser } = useQM();
  const [selectedNotifId, setSelectedNotifId] = useState(capas[0]?.notifId ?? '');
  const [showCreate, setShowCreate] = useState(false);
  const [newLotId, setNewLotId] = useState(lots[0]?.lotId ?? '');
  const [newDefect, setNewDefect] = useState('');
  const [newProblem, setNewProblem] = useState('');

  const active = capas.find((c) => c.notifId === selectedNotifId) ?? capas[0];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDefect.trim() || !newProblem.trim()) return;
    const lot = lots.find((l) => l.lotId === newLotId) ?? lots[0];
    createCapa({
      linkedLotId: lot.lotId,
      material: lot.material,
      defectGroup: newDefect.trim(),
      severity: 'Major',
      currentStage: 'D2',
      status: 'Open',
      owner: activeUser.name,
      dueDate: '2026-12-28',
      d1Team: `${activeUser.name} (QE Lead), QC Supervisor, Production Lead`,
      d2Problem: newProblem.trim(),
      d3Containment: 'Quarantine suspect batch in WH-QI pending 100% sort.',
      d4RootCause: '',
      d5CorrectiveAction: '',
      d6Verification: '',
      d7PreventiveAction: '',
      d8ClosureNotes: '',
    });
    setNewDefect('');
    setNewProblem('');
    setShowCreate(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-xl font-bold text-white">Quality Notifications & 8D CAPA Hub</h1>
            <ClassificationTag type="SAP S/4HANA Native" />
          </div>
          <p className="text-xs text-[#9fb0c2] mt-1 font-mono">
            QM01 / F4536 · Consolidates NCR (D1–D2), ICA (D3), RCA (D4) & CAR (D5–D8) into One FK-Linked 8D Tracker
          </p>
        </div>
        <button
          onClick={() => setShowCreate((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#0070F2] hover:bg-[#005ec9] text-white rounded-[6px] whitespace-nowrap cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          New FK-Linked 8D Notification
        </button>
      </div>

      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="bg-[#1c2228] border border-[#0070F2]/50 rounded-lg p-4 grid grid-cols-1 md:grid-cols-4 gap-3 items-end"
        >
          <div>
            <label className="block text-[11px] text-[#8fa1b3] mb-1">Foreign Key Inspection Lot</label>
            <select
              value={newLotId}
              onChange={(e) => setNewLotId(e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
            >
              {lots.map((l) => (
                <option key={l.lotId} value={l.lotId}>
                  {l.lotId} · {l.material}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] text-[#8fa1b3] mb-1">Catalog 9 Defect Group</label>
            <input
              type="text"
              required
              value={newDefect}
              onChange={(e) => setNewDefect(e.target.value)}
              placeholder="REJ-MOLD · Handle Cavity Flash"
              className="w-full px-2.5 py-1.5 text-xs bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
            />
          </div>
          <div>
            <label className="block text-[11px] text-[#8fa1b3] mb-1">D2 Problem Statement (NCR)</label>
            <input
              type="text"
              required
              value={newProblem}
              onChange={(e) => setNewProblem(e.target.value)}
              placeholder="Describe non-conformance details..."
              className="w-full px-2.5 py-1.5 text-xs bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 px-3 py-1.5 text-xs font-medium bg-[#0070F2] text-white rounded-[6px] cursor-pointer"
            >
              Create 8D
            </button>
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="px-3 py-1.5 text-xs bg-[#232b33] text-[#9fb0c2] rounded-[6px] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left List of FK-Linked Notifications */}
        <div className="lg:col-span-4 space-y-3">
          {capas.map((c) => {
            const isSel = active?.notifId === c.notifId;
            return (
              <button
                key={c.notifId}
                onClick={() => setSelectedNotifId(c.notifId)}
                className={`w-full text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                  isSel
                    ? 'bg-[#1c2228] border-[#0070F2]'
                    : 'bg-[#1c2228] border-[#2e3742] hover:border-[#4db1ff]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#4db1ff]">{c.notifId}</span>
                  <ObjectStatus
                    label={`${c.currentStage} · ${c.status}`}
                    tone={c.status === 'Closed' ? 'positive' : c.severity === 'Critical' ? 'negative' : 'warning'}
                  />
                </div>
                <div className="text-xs font-semibold text-white mt-1.5">{c.defectGroup}</div>
                <div className="text-[11px] font-mono text-[#8fa1b3] mt-1.5 flex items-center gap-1.5">
                  <Link2 className="w-3 h-3 text-[#4db1ff]" />
                  FK: Lot {c.linkedLotId} → {c.ncrNo} → {c.carNo}
                </div>
                <div className="text-[11px] text-[#7d90a3] mt-1">
                  Owner: {c.owner} · Due {c.dueDate}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right 8D Workbench */}
        {active && (
          <div className="lg:col-span-8 bg-[#1c2228] border border-[#2e3742] rounded-lg p-5 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#2e3742]">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-[#4db1ff]">
                  <span>{active.notifId}</span>
                  <ArrowRight className="w-3 h-3 text-[#566677]" />
                  <span>{active.ncrNo}</span>
                  <ArrowRight className="w-3 h-3 text-[#566677]" />
                  <span>{active.carNo}</span>
                </div>
                <h2 className="text-base font-bold text-white mt-1">{active.defectGroup}</h2>
                <div className="text-xs text-[#8fa1b3] mt-0.5 font-mono">
                  Linked Inspection Lot: {active.linkedLotId} · Material {active.material}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={active.currentStage}
                  onChange={(e) => {
                    const st = e.target.value as CapaNotification['currentStage'];
                    updateCapa(active.notifId, {
                      currentStage: st,
                      status: st === 'D8' ? 'Closed' : st === 'D6' || st === 'D7' ? 'Verification' : 'In Containment',
                    });
                  }}
                  className="px-2.5 py-1.5 text-xs font-mono bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white"
                >
                  {STAGES.map((st) => (
                    <option key={st} value={st}>
                      Active Stage: {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 8D Stage Stepper */}
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
              {STAGES.map((st, idx) => {
                const currentIdx = STAGES.indexOf(active.currentStage);
                const done = idx < currentIdx;
                const curr = idx === currentIdx;
                return (
                  <button
                    key={st}
                    onClick={() => updateCapa(active.notifId, { currentStage: st })}
                    className={`py-2 px-1 rounded-[5px] text-center font-mono text-xs border transition-colors cursor-pointer ${
                      curr
                        ? 'bg-[#0070F2] text-white border-[#0070F2] font-bold'
                        : done
                        ? 'bg-[#10b981]/15 text-[#34d399] border-[#10b981]/35'
                        : 'bg-[#161c22] text-[#7d90a3] border-[#2e3742] hover:text-white'
                    }`}
                  >
                    {st}
                  </button>
                );
              })}
            </div>

            {/* 8D Consolidated Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-semibold text-[#4db1ff] block">D1–D2 · Team & NCR Problem Statement</label>
                <textarea
                  rows={3}
                  value={active.d2Problem}
                  onChange={(e) => updateCapa(active.notifId, { d2Problem: e.target.value })}
                  className="w-full p-2.5 bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white leading-relaxed"
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-semibold text-[#fbbf24] block">D3 · Interim Containment Action (ICA)</label>
                <textarea
                  rows={3}
                  value={active.d3Containment}
                  onChange={(e) => updateCapa(active.notifId, { d3Containment: e.target.value })}
                  className="w-full p-2.5 bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white leading-relaxed"
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-semibold text-[#f87171] block">D4 · Root Cause Analysis (RCA / 5-Why)</label>
                <textarea
                  rows={3}
                  value={active.d4RootCause}
                  onChange={(e) => updateCapa(active.notifId, { d4RootCause: e.target.value })}
                  placeholder="Document verified root cause..."
                  className="w-full p-2.5 bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white leading-relaxed"
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-semibold text-[#34d399] block">D5–D7 · Permanent Corrective & Preventive Actions (CAR)</label>
                <textarea
                  rows={3}
                  value={active.d5CorrectiveAction}
                  onChange={(e) => updateCapa(active.notifId, { d5CorrectiveAction: e.target.value })}
                  placeholder="Document permanent CAR & preventive controls..."
                  className="w-full p-2.5 bg-[#12171c] border border-[#2e3742] rounded-[6px] text-white leading-relaxed"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#2e3742] text-xs">
              <span className="text-[#8fa1b3]">D1 Cross-Functional Team: {active.d1Team}</span>
              <button
                onClick={() =>
                  updateCapa(active.notifId, {
                    currentStage: 'D8',
                    status: 'Closed',
                    d8ClosureNotes: `Closed by ${activeUser.name} after verification`,
                  })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 font-medium bg-[#10b981]/15 hover:bg-[#10b981]/25 text-[#34d399] border border-[#10b981]/40 rounded-[6px] cursor-pointer"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                Verify & Close 8D (D8)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
