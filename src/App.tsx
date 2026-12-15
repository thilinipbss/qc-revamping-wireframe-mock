import React, { useState, useMemo } from 'react';


    /* -------------------- Minimal Lucide-Style SVG Icons -------------------- */
    const Icon: React.FC<{ name: string; className?: string }> = ({ name, className = "w-4 h-4" }) => {
      const p: Record<string, React.ReactNode> = {
        menu: <path d="M4 6h16M4 12h16M4 18h16" />,
        home: <><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></>,
        grid: <><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></>,
        search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>,
        bell: <><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></>,
        help: <><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></>,
        shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>,
        chevronDown: <path d="m6 9 6 6 6-6"/>,
        chevronRight: <path d="m9 18 6-6-6-6"/>,
        check: <path d="M20 6 9 17l-5-5"/>,
        x: <path d="M18 6 6 18M6 6l12 12"/>,
        clipboard: <><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></>,
        sliders: <><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></>,
        layers: <><path d="m12 2 10 5-10 5L2 7z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/></>,
        truck: <><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></>,
        alert: <><path d="m10.29 3.86-8.48 14.7A2 2 0 0 0 3.53 21h16.94a2 2 0 0 0 1.72-2.94L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></>,
        clock: <><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></>,
        gitBranch: <><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="9" r="3"/><path d="M6 9v6M18 12a9 9 0 0 1-9 6"/></>,
        award: <><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></>,
        printer: <><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></>,
        refresh: <><path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/></>,
        cpu: <><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></>,
        inbox: <><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></>,
        database: <><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></>,
        users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
        map: <><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></>,
        flask: <><path d="M9 3h6M10 3v5.4L4.7 17.5A2 2 0 0 0 6.4 20.5h11.2a2 2 0 0 0 1.7-3L14 8.4V3"/></>,
        qr: <><rect x="3" y="3" width="6" height="6"/><rect x="15" y="3" width="6" height="6"/><rect x="3" y="15" width="6" height="6"/><path d="M15 15h3v3h-3zM21 15v6h-6"/></>,
        phone: <><rect x="6" y="2" width="12" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></>,
        camera: <><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></>,
        chart: <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
      };
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
          {p[name] || p.clipboard}
        </svg>
      );
    };

    /* -------------------- SAP S/4HANA SPACES & EXACT FIORI ORDER -------------------- */
    const SPACES: any[] = [
      { id: 'home', label: 'My Home & Overviews', labelSi: 'මුල් පිටුව සහ සමාලෝචන' },
      { id: 'qm_plan', label: '1. QM Master Data & Calibration', labelSi: '1. මූලික දත්ත සහ ක්‍රමාංකනය' },
      { id: 'mm_move', label: '2. Goods Movement & Lots', labelSi: '2. භාණ්ඩ චලනය සහ කාණ්ඩ' },
      { id: 'qm_tech', label: '3. Quality Technician', labelSi: '3. තත්ත්ව පරීක්ෂණ ක්‍රියාත්මක කිරීම' },
      { id: 'qm_eng', label: '4. Batch Control, Approvals & CAPA', labelSi: '4. කාණ්ඩ පාලනය සහ 8D CAPA' },
      { id: 'lab_mgr', label: '5. Laboratory (QM-LAB ISO 17025)', labelSi: '5. රසායනාගාර පරීක්ෂණ (ISO 17025)' },
      { id: 'z_custom', label: '6. Shop-Floor, Textile & Eval Suite', labelSi: '6. නිෂ්පාදන ගේට්ටු සහ රෙදිපිළි QC' },
      { id: 'admin', label: '7. BI Analytics, ERP & Admin', labelSi: '7. විශ්ලේෂණ, ERP සහ පද්ධති පාලනය' },
    ];

    /* Ordered identically to SAP S/4HANA QM End-to-End Flow + Naturub Lab/Batch/Textile/Budget Extensions */
    const APPS: any[] = [
      { id: 'home', space: 'home', fit: 'SAP S/4HANA Native', title: 'Launchpad Home (Tiles)', titleSi: 'මුල් පුවරුව', sub: 'My Home · Overviews & To-Dos', code: 'Shell-home', icon: 'grid', kpi: '27 Apps', group: '0. Home & Role Overviews' },
      { id: 'tech_overview', space: 'home', fit: 'SAP S/4HANA Native', title: 'Quality Technician Overview', titleSi: 'තත්ත්ව පරීක්ෂක සමාලෝචනය', sub: 'Open Lots & Recording Queue', code: 'F2360', icon: 'clipboard', badge: 6, kpi: '6 Open Lots', group: '0. Home & Role Overviews' },
      { id: 'eng_overview', space: 'home', fit: 'SAP S/4HANA Native', title: 'Quality Engineer Overview', titleSi: 'තත්ත්ව ඉංජිනේරු සමාලෝචනය', sub: 'Pending UD, Inbox & Deviations', code: 'F2361', icon: 'award', badge: 4, kpi: '4 Pending', group: '0. Home & Role Overviews' },

      { id: 'qp03', space: 'qm_plan', fit: 'Native + 6-Lv Spec & SOPs', title: 'Plans, 6-Level Specs & SOP Library', titleSi: 'පිරිවිතර සහ SOP පුස්තකාලය', sub: 'QP03 · W07 6-Level Spec · W09 Overrides · W12 SOP Ack', code: 'QP03 / W07·W12', icon: 'layers', kpi: '6-Lv Spec', group: '1. QM Master Data, Specs & Calibration' },
      { id: 'qs23', space: 'qm_plan', fit: 'SAP S/4HANA Native', title: 'Master Inspection Characteristics', titleSi: 'පරීක්ෂණ ලක්ෂණ (MIC)', sub: 'QC, Machine & Lab MICs · Greyscale · ΔE', code: 'QS23 / F2654', icon: 'sliders', kpi: '22 MICs', group: '1. QM Master Data, Specs & Calibration' },
      { id: 'qs41', space: 'qm_plan', fit: 'SAP S/4HANA Native', title: 'Edit Code Groups & Catalogs', titleSi: 'දෝෂ සහ කේත කාණ්ඩ', sub: 'Defects · NCR Types/Reg/Actions · Sources', code: 'QS41 · Cat 1/2/5/8/9', icon: 'database', kpi: '24 Codes', group: '1. QM Master Data, Specs & Calibration' },
      { id: 'qs51', space: 'qm_plan', fit: 'SAP S/4HANA Native', title: 'Edit Selected Sets', titleSi: 'තෝරාගත් කේත කට්ටල', sub: 'Explicit PASS/FAIL/INFO Valuation', code: 'QS51 · R-MST-04', icon: 'check', kpi: '4 Sets', group: '1. QM Master Data, Specs & Calibration' },
      { id: 'qdv2', space: 'qm_plan', fit: 'SAP S/4HANA Native', title: 'Change Sampling Procedure & AQL', titleSi: 'නියැදි ක්‍රම සහ AQL', sub: 'Fixed/Pct Qty Map · ISO 2859-1 Plans', code: 'QDV2 / QDP1', icon: 'sliders', kpi: '15 Tiers', group: '1. QM Master Data, Specs & Calibration' },
      { id: 'mm02', space: 'qm_plan', fit: 'Native + Calibration Lock', title: 'Material, Machine & Gauge Calibration', titleSi: 'ද්‍රව්‍ය, යන්ත්‍ර සහ ක්‍රමාංකනය', sub: 'QMAT · OP4A Shift · CalStatus Hard Lock & Impact', code: 'MM02 / NQC_CAL', icon: 'cpu', kpi: '1 Overdue', badge: 1, group: '1. QM Master Data, Specs & Calibration' },

      { id: 'migo', space: 'mm_move', fit: 'SAP ERP Native (Auto-Lot)', title: 'Post Goods Movement & ERP Sync', titleSi: 'භාණ්ඩ චලනය සහ ERP සමමුහුර්තය', sub: '101 GRPO · 101 RFP · PO · 651 Return', code: 'MIGO · R-INT-06', icon: 'refresh', kpi: 'Auto 4m', group: '2. Goods Movement & ERP Triggers' },
      { id: 'f1077', space: 'mm_move', fit: 'SAP ERP Native + Outbox', title: 'Material Docs & Transfer Outbox', titleSi: 'භාණ්ඩ මාරු පෙට්ටිය', sub: 'GRN · Stock Transfers · QC Transfer Notes', code: 'F1077 · OWTR', icon: 'truck', badge: 1, kpi: '1 Retry', group: '2. Goods Movement & ERP Triggers' },

      { id: 'f2343', space: 'qm_tech', fit: 'SAP S/4HANA Native', title: 'Manage Inspection Lots', titleSi: 'පරීක්ෂණ කාණ්ඩ කළමනාකරණය', sub: 'Origins 01 (ICI), 03 (IPI/SQI), 04 (FGI), 06 (SRI)', code: 'F2343 / QA32', icon: 'clipboard', badge: 6, kpi: '6 Active', group: '3. Quality Technician (Execution)' },
      { id: 'f1685', space: 'qm_tech', fit: 'Native + Re-Test & Markup', title: 'Record Inspection Results', titleSi: 'පරීක්ෂණ ප්‍රතිඵල ඇතුළත් කිරීම', sub: 'Failed-Only Re-Test · Gauge Lock · Layer Markup · Split', code: 'F1685 / M06–M08', icon: 'check', kpi: 'Lot #100042', group: '3. Quality Technician (Execution)' },

      { id: 'qa11', space: 'qm_eng', fit: 'Native + Sequential WF', title: 'Usage Decisions, My Inbox & COA', titleSi: 'භාවිත තීරණ සහ අනුමැතිය', sub: 'QA11 UD · Sequential WF · Stock Split · COA', code: 'QA11 / F0862', icon: 'inbox', badge: 4, kpi: '4 Inbox', group: '4. Batch Control, Approvals & CAPA' },
      { id: 'z_batch', space: 'qm_eng', fit: 'Clean-Core Custom (Z-RAP)', title: 'Batch Control Console & Special Appr', titleSi: 'කාණ්ඩ පාලනය (P/A/S/C/H/R/Q)', sub: 'P/A/S/C/H/R/Q · SP-QC-04 Lock · TRF Overlap · 5-Member', code: 'W19–21·W34 / OBTN', icon: 'shield', badge: 3, kpi: '7 States', group: '4. Batch Control, Approvals & CAPA' },
      { id: 'qm01', space: 'qm_eng', fit: 'Native + Supplier Claims', title: '8D CAPA & Supplier Financial Claims', titleSi: '8D CAPA සහ සැපයුම්කරු හිමිකම්', sub: 'NCR · CAR · RCA · ICA · W22 Claims & GRN Warning', code: 'QM01 / W22·CMP', icon: 'alert', badge: 3, kpi: 'LKR 18k Claim', group: '4. Batch Control, Approvals & CAPA' },

      { id: 'l01_trf', space: 'lab_mgr', fit: 'Clean-Core Custom (Lab)', title: 'Lab Requests (TRF/TRX) & Sample Receipt', titleSi: 'රසායනාගාර ඉල්ලීම් (TRF/TRX)', sub: 'W14 TRF/TRX · W15 Inbox · Buyer Matrix · M19 Rack QR', code: 'W14–W15 / M19', icon: 'flask', badge: 2, kpi: '12 Open TRF', group: '5. Laboratory (QM-LAB ISO 17025)' },
      { id: 'l02_exec', space: 'lab_mgr', fit: 'Clean-Core Custom (Lab)', title: 'Lab HOD Assignment, Timer & Outsourced', titleSi: 'රසායනාගාර පැවරුම් සහ බාහිර පරීක්ෂණ', sub: 'W16 Split · M20 Temp/RH Timer · ΔE CSV · W17 OPRQ→OPCH', code: 'W16–W17 / M20–21', icon: 'clock', kpi: '24.2°C / 62%', group: '5. Laboratory (QM-LAB ISO 17025)' },
      { id: 'l03_dash', space: 'lab_mgr', fit: 'Clean-Core Custom (Lab)', title: 'Lab Review, SoD Release & Dashboard', titleSi: 'රසායනාගාර අනුමැතිය සහ දත්ත පුවරුව', sub: 'W18 Partial Release · Tester≠Approver · W27 TAT & Cost', code: 'W18 / W27 / R02', icon: 'award', kpi: '1.8d TAT', group: '5. Laboratory (QM-LAB ISO 17025)' },

      { id: 'z_gate', space: 'z_custom', fit: 'Clean-Core Custom (Z-RAP)', title: '4-Gate Traceability & Final AQL', titleSi: 'ගේට්ටු 4 පසු විපරම සහ AQL', sub: 'Panel→Canopy→End Line→AQL + Dispatch Lock', code: 'ZQC_GATE_LOT', icon: 'gitBranch', kpi: '42 Lots', group: '6. Shop-Floor, Textile & Eval Suite' },
      { id: 'z_textile', space: 'z_custom', fit: 'Clean-Core Custom (Textile)', title: 'Textile, Dye-House & Route Matrix', titleSi: 'රෙදිපිළි, ඩයි සහ යන්ත්‍ර QC', sub: '40×21 Routes · Swatches · WPY ±3% · Shade Boxes · Trials · RAF', code: 'W05·W23–33 / M10–25', icon: 'layers', badge: 2, kpi: '40×21 Matrix', group: '6. Shop-Floor, Textile & Eval Suite' },
      { id: 'z_setup', space: 'z_custom', fit: 'Clean-Core Custom (Z-RAP)', title: 'QC Eval Workforce & Setup Suite', titleSi: 'QC කාර්ය මණ්ඩලය සහ ගාස්තු', sub: '12 Custom Masters · Shift-Gate · Std WF120 · Rates', code: 'ZQC_EVAL_SETUP', icon: 'clock', kpi: '12 Modules', group: '6. Shop-Floor, Textile & Eval Suite' },
      { id: 'z_perf', space: 'z_custom', fit: 'Clean-Core Custom (Z-RAP)', title: 'Verify Rejects, Escape & Scorecard', titleSi: 'ප්‍රතික්ෂේප තහවුරු සහ ලකුණු පුවරුව', sub: 'SoD Verify · Escape · WF122 · 18-Col Report', code: 'ZQC_PERF_RPT', icon: 'award', kpi: '95.4% Avg', group: '6. Shop-Floor, Textile & Eval Suite' },

      { id: 'z_bi', space: 'admin', fit: 'Analytics & SAP B1 Hybrid', title: 'Allocation, RFT/DPMO BI & SAP B1 Monitor', titleSi: 'වෙන්කිරීම්, RFT සහ වාර්තා සාදන්නා', sub: 'W02 Alloc · W13 Alerts · W25 Builder · W28 RFT · B01–B06', code: 'W02·13·25·28 / B01–06', icon: 'chart', kpi: '96.2% RFT', group: '7. BI Analytics, ERP & System Admin' },
      { id: 'f1492', space: 'admin', fit: 'SAP Basis / Security', title: 'Roles, Number Series & Audit Log', titleSi: 'භූමිකා, අංක පෙළ සහ විගණන ලොග්', sub: 'F1492 · SNRO UPDLOCK · SLG1 Diffs', code: 'F1492 / SLG1', icon: 'users', kpi: 'Healthy', group: '7. BI Analytics, ERP & System Admin' },
      { id: 'erp_conn', space: 'admin', fit: 'SAP ERP + Budget API', title: 'ERP Connections', titleSi: 'ERP සහ අයවැය සම්බන්ධතා', sub: 'SAP B1 · S/4HANA · Budget Module API', code: 'SM59 / Z_BUDGET_API', icon: 'refresh', kpi: '3 Adapters', group: '7. BI Analytics, ERP & System Admin' },
      { id: 'appearance', space: 'admin', fit: 'Clean-Core Custom (Z-RAP)', title: 'Appearance & EN/SI Language', titleSi: 'පෙනුම සහ භාෂා සැකසුම්', sub: 'Theme · Accent · EN/Sinhala · Mobile View · Menu', code: 'FLP_THEME / EN·SI', icon: 'sliders', kpi: 'EN / සිංහල', group: '7. BI Analytics, ERP & System Admin' },
      { id: 's4_map', space: 'admin', fit: 'Governance Matrix', title: '62-Menu & 75-Screen SDD Coverage Map', titleSi: '62-මෙනු සහ 75-තිර ආවරණ සිතියම', sub: 'S/4HANA Order + 100% Naturub QC & Lab SDD Fit Map', code: 'Z_FIT_GAP_75', icon: 'map', kpi: '75 / 75 ✓', group: '7. BI Analytics, ERP & System Admin' },
    ];

    /* Complete 62-Menu Inventory Mapped Strictly to SAP S/4HANA Order */
    const MAP_62: any[] = [
      // Home & Overviews
      { n: 1, legacy: 'Dashboard (/forms/home/dashboard)', grp: 'Home', s4: 'Quality Technician / Engineer Overview (F2360 / F2361)', cat: 'SAP Native', appId: 'tech_overview' },
      { n: 2, legacy: 'Notifications / Approvals (/forms/home/notification)', grp: 'Home', s4: 'My Inbox — Flexible Workflow (F0862 · Doc 103–122)', cat: 'SAP Native', appId: 'qa11' },
      // 1. QM Master Data & Planning
      { n: 3, legacy: 'QC Template (/forms/admin/document-configuration)', grp: 'Masters', s4: 'Manage Inspection Plans (QP01 / QP03 / F3788)', cat: 'SAP Native', appId: 'qp03' },
      { n: 4, legacy: 'QC Type Mapping (/forms/admin/qc-type)', grp: 'Masters', s4: 'Material Assignment in Inspection Plan (QP02 / MAPL)', cat: 'SAP Native', appId: 'qp03' },
      { n: 5, legacy: 'QC Type Master (/forms/masters/qc-type-master)', grp: 'Masters', s4: 'Inspection Type / Usage Configuration (TQ30 / T416)', cat: 'SAP Native', appId: 'qp03' },
      { n: 6, legacy: 'QC Parameter (/forms/admin/qc-parameter-master)', grp: 'Masters', s4: 'Master Inspection Characteristics — MIC (QS21 / F2654)', cat: 'SAP Native', appId: 'qs23' },
      { n: 7, legacy: 'Machine Parameter (/forms/admin/machine-parameter)', grp: 'Masters', s4: 'In-Process Operation MICs & Measuring Pts (CA02 / IK01)', cat: 'SAP Native', appId: 'qs23' },
      { n: 8, legacy: 'Reject Reason Master (/qc-evaluation/reject-reason-master)', grp: 'QC Eval', s4: 'Defect Catalog — Catalog Type 9 (QS41 / F2918)', cat: 'SAP Native', appId: 'qs41' },
      { n: 9, legacy: 'NCR Type (/forms/admin/type)', grp: 'Masters', s4: 'Notification Coding & Types Q1/Q2/Q3 (QS41 Cat D)', cat: 'SAP Native', appId: 'qs41' },
      { n: 10, legacy: 'NCR Registration (/forms/admin/registration)', grp: 'Masters', s4: 'Defect Location & Origin Catalog (QS41 Cat E)', cat: 'SAP Native', appId: 'qs41' },
      { n: 11, legacy: 'NCR Actions (/forms/admin/actions)', grp: 'Masters', s4: 'Notification Tasks & Activities (QS41 Cat 2 & 8)', cat: 'SAP Native', appId: 'qs41' },
      { n: 12, legacy: 'QC List Value (/forms/admin/qc-list-value)', grp: 'Masters', s4: 'Selected Sets w/ Explicit Valuation A/R/I (QS51)', cat: 'SAP Native', appId: 'qs51' },
      { n: 13, legacy: 'QC Item Sample Qty Mapping (/qc-item-sample-qty-mapping)', grp: 'Masters', s4: 'Sampling Procedure Fixed 100 / Pct 200 (QDV1 / QDV2)', cat: 'SAP Native', appId: 'qdv2' },
      { n: 14, legacy: 'AQL Sampling Plan (/qc-evaluation/aql-sampling-plan)', grp: 'QC Eval', s4: 'ISO 2859-1 Sampling Scheme (QDP1 / QDP2)', cat: 'SAP Native', appId: 'qdv2' },
      { n: 15, legacy: 'AQL Master (/qc-evaluation/aql-master)', grp: 'QC Eval', s4: 'Material QM Inspection Setup View (MM02 · QMAT)', cat: 'SAP Native', appId: 'qdv2' },
      { n: 16, legacy: 'Item Master Sync (/sap-master/item)', grp: 'SAP Master', s4: 'Manage Product Master Data — QM View (MM02 / F1602)', cat: 'ERP Native', appId: 'mm02' },
      { n: 17, legacy: 'Warehouse Master (/sap-master/warehouse-stores)', grp: 'SAP Master', s4: 'Storage Locations & EWM Bins (OX09 / SCWM)', cat: 'ERP Native', appId: 'mm02' },
      { n: 18, legacy: 'Warehouse Mapping (/admin/warehouse-mapping)', grp: 'Masters', s4: 'Plant/SLoc + Movement Type QM Control (QMAT / OMJJ)', cat: 'SAP Native', appId: 'mm02' },
      { n: 19, legacy: 'Machine Master (/admin/machine-master)', grp: 'SAP Master', s4: 'PM Equipment & PP Work Center (IE01 / CR01)', cat: 'SAP Native', appId: 'mm02' },
      { n: 20, legacy: 'Mold Master (/admin/mould-master)', grp: 'SAP Master', s4: 'PP Production Resources / Tools — PRT (IE01 / CA02)', cat: 'SAP Native', appId: 'mm02' },
      { n: 21, legacy: 'Shift Master — Main (/admin/shift-master)', grp: 'Masters', s4: 'Shift Sequences & Overnight Definitions (OP4A)', cat: 'SAP Native', appId: 'mm02' },
      { n: 22, legacy: 'Formulation Master (/admin/formulation-master)', grp: 'Masters', s4: 'Master Recipe / BOM & Routing (C201 / CS01 / C223)', cat: 'SAP Native', appId: 'mm02' },
      // 2. Goods Movement & ERP Triggers
      { n: 23, legacy: 'GRPO Sync (/good-recevied-note-master-sap)', grp: 'SAP Tx', s4: 'Post Goods Receipt for PO — Auto Lot 01 (MIGO / F0843)', cat: 'ERP Native', appId: 'migo' },
      { n: 24, legacy: 'Production Order Sync (/production-order)', grp: 'SAP Tx', s4: 'Manage Production Orders — Auto Lot 03 (CO01 / F2336)', cat: 'ERP Native', appId: 'migo' },
      { n: 25, legacy: 'Receipt From Production Sync (/receipt-for-production)', grp: 'SAP Tx', s4: 'Post GR from Production — Auto Lot 04 (MIGO / F3110)', cat: 'ERP Native', appId: 'migo' },
      { n: 26, legacy: 'Sales Return Sync (/sales-return)', grp: 'SAP Tx', s4: 'Customer Returns — Auto Lot 06 (VL01N / F1708)', cat: 'ERP Native', appId: 'migo' },
      { n: 27, legacy: 'Stock Transfer Master (/sap-master/stock-transfer)', grp: 'SAP Master', s4: 'Material Documents Overview (F1077 / MIGO)', cat: 'ERP Native', appId: 'f1077' },
      { n: 28, legacy: 'Stock Transfers Tx (/qc-transaction/stock-transfer)', grp: 'Transactions', s4: 'Transfer Stock In-Plant (F1061 / MIGO 311/321/344)', cat: 'ERP Native', appId: 'f1077' },
      { n: 29, legacy: 'QC Transfer Notes (/qc-transaction/qc-transfer-notes)', grp: 'Transactions', s4: 'Atomic UD Stock Posting (QA11 Mvt 321/350/331) + Outbox', cat: 'ERP Native', appId: 'f1077' },
      // 3. Quality Technician (Execution)
      { n: 30, legacy: 'Incoming Inspection — ICI (/incomming-inspection)', grp: 'Transactions', s4: 'Inspection Lot Origin 01 Queue (F2343) + Results (F1685)', cat: 'SAP Native', appId: 'f2343' },
      { n: 31, legacy: 'In Process Inspection — IPI (/in-process-inspection)', grp: 'Transactions', s4: 'Inspection Lot Origin 03 Shift Points (F2343 / QE51N)', cat: 'SAP Native', appId: 'f2343' },
      { n: 32, legacy: 'Finish Goods Inspection — FGI (/finish-good-inspection)', grp: 'Transactions', s4: 'Inspection Lot Origin 04 Queue (F2343 / F1685)', cat: 'SAP Native', appId: 'f2343' },
      { n: 33, legacy: 'Sales Returns Inspection — SRI (/sales-returns-items-inspection)', grp: 'Transactions', s4: 'Inspection Lot Origin 06 / ARM (MSR_INSPWH / F2343)', cat: 'SAP Native', appId: 'f2343' },
      { n: 34, legacy: 'Start Up Quality Inspection — SQI (/start-up-quality-inspection)', grp: 'Transactions', s4: 'Op 0010 First-Piece Startup Lot 03 + PP Status Lock', cat: 'SAP Native', appId: 'f1685' },
      // 4. Quality Engineer & 8D CAPA
      { n: 35, legacy: 'Non Conformity Record — NCR (/non-conformity-record)', grp: 'Transactions', s4: 'Quality Notifications Q1/Q2/Q3 (QM01 / F2071)', cat: 'SAP Native', appId: 'qm01' },
      { n: 36, legacy: 'Corrective Action Request — CAR (/corrective-action-request)', grp: 'Transactions', s4: 'Manage Problem-Solving Process 8D / Tasks (F4536 / F2131)', cat: 'SAP Native', appId: 'qm01' },
      { n: 37, legacy: 'Root Cause Analysis — RCA (/root-cause-analysis)', grp: 'Transactions', s4: '8D Step D4 Root Cause & Causes Tab (F4536 / QM02)', cat: 'SAP Native', appId: 'qm01' },
      { n: 38, legacy: 'Initiative Corrective Action — ICA (/initiative-correction-action)', grp: 'Transactions', s4: '8D Steps D5–D7 Preventive Improvement (F4536)', cat: 'SAP Native', appId: 'qm01' },
      // 5. Custom Clean-Core Extensions (QC Evaluation + Popup)
      { n: 39, legacy: 'QC Evaluation Hub (/home/qc-evaluation)', grp: 'QC Eval', s4: 'S/4HANA Custom Space: Z_QC_* RAP Applications', cat: 'Clean-Core Custom', appId: 'z_gate' },
      { n: 40, legacy: 'Gate Lot Traceability (/qc-evaluation/gate-traceability)', grp: 'QC Eval', s4: 'ZQC_GATE_LOT + Delivery Block BAdI LE_SHP_DELIVERY_PROC', cat: 'Clean-Core Custom', appId: 'z_gate' },
      { n: 41, legacy: 'Inspector Registration (/inspector-registration)', grp: 'QC Eval', s4: 'ZQC_INSPECTOR (Linked to PERNR + Gate Assignment)', cat: 'Clean-Core Custom', appId: 'z_setup' },
      { n: 42, legacy: 'Gate Type Master (/gate-type-master)', grp: 'QC Eval', s4: 'ZQC_GATE_TYPE (Seq 1..4 + 5 Rule Flags)', cat: 'Clean-Core Custom', appId: 'z_setup' },
      { n: 43, legacy: 'Shift Master — QC Eval (/qc-evaluation/shift-master)', grp: 'QC Eval', s4: 'Consolidated into OP4A + Overnight Shift Link', cat: 'SAP Native', appId: 'z_setup' },
      { n: 44, legacy: 'Shift Management (/shift-management)', grp: 'QC Eval', s4: 'ZQC_SHIFT_ALLOC (1 Inspector = 1 Gate/Shift Lock)', cat: 'Clean-Core Custom', appId: 'z_setup' },
      { n: 45, legacy: 'Branch Master (/branch-master)', grp: 'QC Eval', s4: 'Plant / Business Place (OX10 / T001W)', cat: 'SAP Native', appId: 'z_setup' },
      { n: 46, legacy: 'Inspector Group Master (/inspector-group-master)', grp: 'QC Eval', s4: 'Manage Teams & Responsibilities (F2412) + ZQC_INSP_GRP', cat: 'Clean-Core Custom', appId: 'z_setup' },
      { n: 47, legacy: 'Designation Master (/designation-master)', grp: 'QC Eval', s4: 'HCM Job / Position (PO03) + ZQC_DESIG', cat: 'SAP Native', appId: 'z_setup' },
      { n: 48, legacy: 'Product Type Master (/product-type-master)', grp: 'QC Eval', s4: 'Product Hierarchy PRODH / Material Group MATKL', cat: 'SAP Native', appId: 'z_setup' },
      { n: 49, legacy: 'Inspection Standard (/inspection-standard)', grp: 'QC Eval', s4: 'ZQC_INSP_STD (Std Qty/Hr + Flexible Workflow WF 120)', cat: 'Clean-Core Custom', appId: 'z_setup' },
      { n: 50, legacy: 'Inspector Target Calculation (/inspector-target)', grp: 'QC Eval', s4: 'ZC_QC_TARGET Analytical CDS View + Manual Diff Audit', cat: 'Clean-Core Custom', appId: 'z_setup' },
      { n: 51, legacy: 'QC Rate Master (/qc-rate-master)', grp: 'QC Eval', s4: 'ZQC_RATE (User/Desig × Product Rate + 1-Click Clone)', cat: 'Clean-Core Custom', appId: 'z_setup' },
      { n: 52, legacy: 'QC Inspector Records (/qc-inspector-records)', grp: 'QC Eval', s4: 'ZQC_LINE_INSP (Embedded QE51N Split-Batch + Server Clock)', cat: 'Clean-Core Custom', appId: 'z_setup' },
      { n: 53, legacy: 'Rejection Verification (/rejection-verification)', grp: 'QC Eval', s4: 'ZQC_REJ_VERIFY (Strict Supervisor SoD + Accuracy %)', cat: 'Clean-Core Custom', appId: 'z_perf' },
      { n: 54, legacy: 'Escape Rate by Gate (/escape-rate)', grp: 'QC Eval', s4: 'ZTF_QC_ESCAPE_RATE (AMDP Proportional Gate Attribution)', cat: 'Clean-Core Custom', appId: 'z_perf' },
      { n: 55, legacy: 'Inspector Productivity (/inspector-productivity)', grp: 'QC Eval', s4: 'ZC_QC_INSP_PROD (Daily & Monthly Qty/Hr ALP)', cat: 'Clean-Core Custom', appId: 'z_perf' },
      { n: 56, legacy: 'Inspector Scorecard (/inspector-scorecard)', grp: 'QC Eval', s4: 'ZQC_INCENT_CRIT (Weighted 3-Pillar + WF 122 Eligibility)', cat: 'Clean-Core Custom', appId: 'z_perf' },
      { n: 57, legacy: 'QC Performance Report (/qc-performance-report)', grp: 'QC Eval', s4: 'ZC_QC_PERF_RPT (18-Col Reconciled ALP + Excel Export)', cat: 'Clean-Core Custom', appId: 'z_perf' },
      // 6. System Admin
      { n: 58, legacy: 'Approval Process (/admin/approval)', grp: 'Config', s4: 'Flexible Workflow Scenarios (SWDD_SCENARIO 103–122)', cat: 'SAP Native', appId: 'f1492' },
      { n: 59, legacy: 'Number Series (/admin/numberseries)', grp: 'Config', s4: 'Number Range Maintenance (SNRO · UPDLOCK HOLDLOCK)', cat: 'SAP Native', appId: 'f1492' },
      { n: 60, legacy: 'Administration Users/Auth (/admin/users)', grp: 'Admin', s4: 'Maintain Business Roles & Users (F1492 / PFCG / SU01)', cat: 'SAP Native', appId: 'f1492' },
      { n: 61, legacy: 'Helper (/admin/helper)', grp: 'Admin', s4: 'Application Logs & Health Probes (SLG1 / Audit Diff)', cat: 'SAP Native', appId: 'f1492' },
      { n: 62, legacy: 'About QC Module (/system/about)', grp: 'Admin', s4: 'Shell User Menu → About & Prerequisite Check', cat: 'SAP Native', appId: 'f1492' },
    ];

    const ROLES = [
      { id: 'ALL', label: 'All Roles (QA Admin)', user: 'Madhubashana', avatar: 'MA', desc: 'Unrestricted end-to-end simulation across S/4HANA & Z-RAP spaces' },
      { id: 'TECH', label: 'Quality Technician', user: 'Ravi Perera', avatar: 'RP', desc: 'Results entry & Gate logging allowed; Usage Decisions & SoD Verify locked' },
      { id: 'ENG', label: 'Quality Engineer / Approver', user: 'Buddhika Silva', avatar: 'BS', desc: 'Usage Decisions, My Inbox & SoD Verification enabled; Lab entry read-only' },
    ];

    /* -------------------- Seeded Operational State -------------------- */
    const INIT_INBOX: any[] = [
      { id: 'WF-901', docNo: 'ICI-00042', lot: '10000004201', type: 'Origin 01 · ICI (103)', orig: 'Ravi Perera', stage: 'Stage 1 of 2 (QA Engineers · Quorum 1/2)', summary: 'GRPO #5001 · RM-FAB-881 (950 Good / 30 Blocked / 15 Rwk / 5 Scrap)', failFlag: true, targetApp: 'f1685' },
      { id: 'WF-902', docNo: 'CON-261214-02', lot: '40000009102', type: 'ZWF_AQL_121 Override', orig: 'Kasun Fernando', stage: 'Stage 1 of 2 (QA Head)', summary: 'Final AQL 9 defects >= Re 6; 100% re-sort completed', failFlag: true, targetApp: 'z_gate' },
      { id: 'WF-903', docNo: 'STD-END-3F-v4', lot: '—', type: 'ZWF_STD_120 Standard', orig: 'Buddhika Silva', stage: 'Stage 1 of 1 (QA Director)', summary: 'End Line × 3-Fold Umbrella: 55 → 60 Qty/Hr (Eff. Dec 20)', failFlag: false, targetApp: 'z_setup' },
      { id: 'WF-904', docNo: 'CRIT-2026-v2', lot: '—', type: 'ZWF_CRIT_122 Criteria', orig: 'Madhubashana', stage: 'Stage 1 of 2 (QA / HR)', summary: 'Weights Prod 40% / Eff 35% / Acc 25%, Min Score 85%', failFlag: false, targetApp: 'z_perf' },
    ];

    const INIT_OUTBOX: any[] = [
      { id: 'OB-1041', tn: 'TN000041', docNo: 'ICI-00041', sapLot: '10000004108', target: 'UD 321 Unrestricted (MIGO / SL StockTransfers)', whs: 'RM-QC → RM-GOOD', qty: '500 M', status: 'POSTED', sapDoc: 'MATDOC 4900001401', attempts: 1, err: '—' },
      { id: 'OB-1042', tn: 'TN000042', docNo: 'FGI-00019', sapLot: '40000001902', target: 'UD 350 Blocked (RFPQR + StockTransfers REJ)', whs: 'FG-QC → REJ-WHS', qty: '18 PCS', status: 'POST_FAILED', sapDoc: '—', attempts: 2, err: 'SAP -5002: Storage Loc REJ-WHS locked during cycle count' },
      { id: 'OB-1043', tn: 'TN000043', docNo: 'IPI-00034', sapLot: '30000003401', target: 'Inspection Point (QCPORESULTS: Fixed PASS=PASS)', whs: 'WIP-QC → FG-GOOD', qty: '250 PCS', status: 'PENDING', sapDoc: 'Queued (Back-off 60s)', attempts: 0, err: '—' },
    ];

    const INIT_GATES: any[] = [
      { lotNo: 'PNL-261214-001', seq: 1, gate: 'Gate 1: Cut Panel (100%)', src: 'Lot 10000004201 (ICI-00042) · RM-FAB-881', insp: 'IN-001 Ravi', time: '07:10 – 08:40 (Srv)', rcv: 500, inspQty: 500, pass: 490, rej: 10, disp: 'Released to Canopy', fgiLink: 'PO #10482' },
      { lotNo: 'CNY-261214-001', seq: 2, gate: 'Gate 2: Canopy (100%)', src: '← PNL-261214-001 (Used: 490)', insp: 'IN-002 Nimali', time: '08:45 – 10:15 (Srv)', rcv: 490, inspQty: 490, pass: 482, rej: 8, disp: '5 Rework · 3 Return Panel', fgiLink: 'PO #10482' },
      { lotNo: 'END-261214-001', seq: 3, gate: 'Gate 3: End Line (100%)', src: '← CNY-261214-001 (Used: 482)', insp: 'IN-003 Kasun', time: '10:20 – 11:50 (Srv)', rcv: 482, inspQty: 482, pass: 475, rej: 7, disp: 'Packed → Lot 400000020 (FGI)', fgiLink: 'FGI-00020' },
      { lotNo: 'CON-261214-001', seq: 4, gate: 'Gate 4: Final AQL (2.5)', src: '← END-261214-001 (Size: 475)', insp: 'IN-004 Sithum', time: '12:05 – 12:35 (Srv)', rcv: 475, inspQty: 50, pass: 48, rej: 2, disp: 'ACCEPT (Ac 3 / Re 4) · Dispatch OK', fgiLink: 'Del 800192' },
      { lotNo: 'CON-261214-002', seq: 4, gate: 'Gate 4: Final AQL (2.5)', src: '← END-261214-002 (Size: 1200)', insp: 'IN-004 Sithum', time: '13:00 – 13:45 (Srv)', rcv: 1200, inspQty: 80, pass: 71, rej: 9, disp: 'REJECT (Ac 5 / Re 6) · PGI BLOCKED', fgiLink: 'Del 800195' },
    ];

    const INIT_REJECTS: any[] = [
      { id: 'RV-01', src: 'CNY-261214-001', insp: 'IN-002 Nimali', inspUser: 'Nimali', gate: 'Canopy', qty: 8, reason: 'DEF-STITCH (Open Seam)', status: 'Held', verifiedBy: null, verifiedAt: null },
      { id: 'RV-02', src: 'ICI-00042 (L2)', insp: 'IN-001 Ravi', inspUser: 'Ravi Perera', gate: 'Incoming (01)', qty: 30, reason: 'DEF-GSM (Below 185 GSM)', status: 'Held', verifiedBy: null, verifiedAt: null },
      { id: 'RV-03', src: 'END-261214-001', insp: 'IN-003 Kasun', inspUser: 'Buddhika Silva', gate: 'End Line', qty: 7, reason: 'DEF-RIB (Bent Frame)', status: 'Held', verifiedBy: null, verifiedAt: null },
    ];

    /* Naturub QC & Laboratory SDD Coverage Map (All 7 Gap Domains & 75 Screen Groups Mapped) */
    const SDD_GAP_MAP: any[] = [
      { gap: 'GAP-01', domain: 'Internal & Outsourced Lab (ISO 17025)', screens: 'W14–W18, W27, M19–M21, B05, R02/R04/R09', appId: 'l01_trf', target: 'Space 5: TRF/TRX Requests, M19 Rack QR, W16 HOD Split, M20 Temp/RH Timer, OPRQ→OPCH, ΔE CSV, Lab Dashboard', status: 'Filled ✓' },
      { gap: 'GAP-02', domain: '7-State Batch Console & Special Approvals', screens: 'W19–W21, W34, M14–M15, B04, R05/R10', appId: 'z_batch', target: 'Space 4: P/A/S/C/H/R/Q Console, SP-QC-04 Section Lock, ≤7d TRF Overlap, 5-Member Committee, R05/R10 PDF', status: 'Filled ✓' },
      { gap: 'GAP-03', domain: 'Gauge Calibration Lock & SOP Library', screens: 'Sec 5.27–28, W12, M07/M09/M20', appId: 'mm02', target: 'Space 1 & 3: OVERDUE Gauge Hard-Block, CALIBRATION_FAILED Impact Alert & W12/M09 AckRequired Gate', status: 'Filled ✓' },
      { gap: 'GAP-04', domain: 'Textile / Dye-House & Floor Workflows', screens: 'W05, W23–24, W32–33, M10–12, M17, M24–25, R03', appId: 'z_textile', target: 'Space 6: 40×21 Route Matrix, Continuity Card/Swatch, R03 Pass QR, WPY ±3%, Shade Boxes, Trials, RAF & Machine Board', status: 'Filled ✓' },
      { gap: 'GAP-05', domain: '6-Lv Spec Precedence, Failed-Only & Markup', screens: 'W07, W09, M06–M08, M16', appId: 'qp03', target: 'Space 1 & 3: 6-Level Spec Lookup, Item Overrides, Attempt n+1 Failed-Only Re-Test & Vector Image Markup', status: 'Filled ✓' },
      { gap: 'GAP-06', domain: 'Mobile 390×844, EN/SI, Allocation & Alerts', screens: 'M01–M25, W02, W13, W29–W31, R07', appId: 'z_bi', target: 'Header Toggle (Mobile 390×844 + Offline/QR), EN/සිංහල Appearance, W02 Allocation & 37-Event Alerts', status: 'Filled ✓' },
      { gap: 'GAP-07', domain: 'Supplier Claims, RFT/DPMO BI & SAP B1 Views', screens: 'W22, W25–28, B01–06, SP-QC-01..11, NQC_F_*', appId: 'qm01', target: 'Space 4 & 7: Financial Claims + GRN Warn, RFT/DPMO Heat Map, 12-View Builder, SAP B1 Forms & Phase-2 Six Sigma', status: 'Filled ✓' },
    ];

    /* -------------------- Shared UI Primitives -------------------- */
    const Pill: React.FC<{ tone?: string; children: React.ReactNode }> = ({ tone = 'info', children }) => {
      const styles = {
        ok: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
        warn: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
        err: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
        info: 'bg-[#0070F2]/20 text-[#4db1ff] border-[#0070F2]/50',
        purple: 'bg-purple-500/15 text-purple-300 border-purple-500/40',
        neutral: 'bg-[#232b34] text-[#C8D1DB] border-[#394759]',
      };
      return <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border whitespace-nowrap ${styles[tone] || styles.neutral}`}>{children}</span>;
    };

    const FitBadge: React.FC<{ fit: string }> = ({ fit }) => {
      if (fit.includes('Custom')) return <Pill tone="purple">{fit}</Pill>;
      if (fit.includes('ERP')) return <Pill tone="warn">{fit}</Pill>;
      return <Pill tone="info">{fit}</Pill>;
    };

    const SegBar: React.FC<{ o?: number; r?: number; a?: number; s?: number }> = ({ o = 0, r = 0, a = 0, s = 0 }) => {
      const tot = Math.max(1, o + r + a + s);
      return (
        <div className="flex items-center gap-2 min-w-[130px]">
          <div className="flex-1 h-2 bg-[#12171c] rounded-full overflow-hidden flex border border-[#2e3742]">
            {a > 0 && <div style={{ width: `${(a / tot) * 100}%` }} className="bg-emerald-500" title={`Accepted: ${a}`} />}
            {r > 0 && <div style={{ width: `${(r / tot) * 100}%` }} className="bg-rose-500" title={`Rejected: ${r}`} />}
            {o > 0 && <div style={{ width: `${(o / tot) * 100}%` }} className="bg-amber-400" title={`Open: ${o}`} />}
            {s > 0 && <div style={{ width: `${(s / tot) * 100}%` }} className="bg-slate-500" title={`Skipped: ${s}`} />}
          </div>
          <span className="font-mono-num text-[10.5px] text-[#98A6B5]">{a}/{tot}</span>
        </div>
      );
    };

    /* -------------------- Main S/4HANA Application -------------------- */
    export default function App() {
      const [activeApp, setActiveApp] = useState('home');
      const [railOpen, setRailOpen] = useState(true);
      const [plant, setPlant] = useState('1100 - Main Manufacturing Plant');
      const [role, setRole] = useState(ROLES[0]);
      const [searchQ, setSearchQ] = useState('');
      const [homeTab, setHomeTab] = useState('all');
      const [toast, setToast] = useState<any>(null);

      // Popovers & Modals
      const [switcherOpen, setSwitcherOpen] = useState(false);
      const [notifOpen, setNotifOpen] = useState(false);
      const [helpOpen, setHelpOpen] = useState(false);
      const [userOpen, setUserOpen] = useState(false);
      const [inspPopupOpen, setInspPopupOpen] = useState(false);
      const [traceModalOpen, setTraceModalOpen] = useState(false);
      const [coaModalOpen, setCoaModalOpen] = useState(false);

      // Operational Data States
      const [inbox, setInbox] = useState(INIT_INBOX);
      const [outbox, setOutbox] = useState(INIT_OUTBOX);
      const [gates, setGates] = useState(INIT_GATES);
      const [rejects, setRejects] = useState(INIT_REJECTS);
      const [serverTimer, setServerTimer] = useState<any>(null);

      // F1685 / QE51N Recording (Process + Machine QC)
      const [recMode, setRecMode] = useState('process');
      const [readings, setReadings] = useState([
        { id: 1, code: 'MIC-GSM', name: 'Fabric Weight (GSM)', type: 'Number', cond: 'BW 185–195', min: 185, max: 195, val: '191.2', uom: 'GSM', override: '' },
        { id: 2, code: 'MIC-WATER', name: 'Water Repellency Grade', type: 'List', cond: 'Selected Set PASS/FAIL', options: [{ label: 'Grade 5 (PASS)', res: 'PASS' }, { label: 'Grade 4 (PASS)', res: 'PASS' }, { label: 'Grade 2 (FAIL)', res: 'FAIL' }], val: 'Grade 5 (PASS)', uom: 'Grade', override: '' },
        { id: 3, code: 'MIC-STITCH', name: 'Seam Tensile Strength', type: 'Number', cond: '>= 120 N', min: 120, max: 999, val: '128', uom: 'N', override: '' },
      ]);
      const [lineQtys, setLineQtys] = useState({ received: 1000, qcQty: 1000, approved: 950, rejected: 30, rework: 15, damaged: 5 });
      const [mqcType, setMqcType] = useState('SQI');
      const [mqcStatus, setMqcStatus] = useState('PASS');
      const [mqcCavities, setMqcCavities] = useState([
        { cav: 'CAV-01', weight: '14.2 g', dim: 'OK', rej: 0, status: 'PASS' },
        { cav: 'CAV-02', weight: '14.1 g', dim: 'OK', rej: 0, status: 'PASS' },
        { cav: 'CAV-03', weight: '14.3 g', dim: 'OK', rej: 0, status: 'PASS' },
        { cav: 'CAV-04', weight: '14.2 g', dim: 'Flash', rej: 2, status: 'FAIL' },
      ]);
      const [inspSplits, setInspSplits] = useState([
        { sid: 'SES-101', inspector: 'IN-001 Ravi Perera', status: 'Confirm', start: '09:15:02 UTC', end: '10:05:41 UTC', qty: 600 },
        { sid: 'SES-102', inspector: 'IN-002 Nimali Silva', status: 'Hold', start: '10:12:18 UTC', end: 'Open Session', qty: 400 },
      ]);
      const [newSplitQty, setNewSplitQty] = useState('150');

      // QM Master Data states
      const [tplVer, setTplVer] = useState('v3');
      const [selVals, setSelVals] = useState([
        { id: 101, set: 'WATER-REP', label: 'Grade 5 (Spray 100)', val: 'PASS' },
        { id: 102, set: 'WATER-REP', label: 'Grade 4 (Spray 90)', val: 'PASS' },
        { id: 103, set: 'WATER-REP', label: 'Grade 2 (Wetting)', val: 'FAIL' },
        { id: 104, set: 'WATER-REP', label: 'Not Applicable (Ref)', val: 'INFO' },
      ]);
      const [newSelLabel, setNewSelLabel] = useState('');
      const [newSelVal, setNewSelVal] = useState('PASS');
      const [sampleMode, setSampleMode] = useState('Percentage (200)');
      const [sampleLot, setSampleLot] = useState(1000);
      const [sampleVal, setSampleVal] = useState(2);
      const [shiftStart, setShiftStart] = useState('22:00');
      const [shiftEnd, setShiftEnd] = useState('06:00');

      // Goods Movement & Sync
      const [syncRuns, setSyncRuns] = useState([
        { id: 'RUN-904', ts: '14:15:00 UTC', obj: 'MIGO 101 / CO01 / VL01N (OPDN/OWOR/OIGN/ORIN)', delta: '+14 lots', ms: '620ms', state: 'SYNCED' },
        { id: 'RUN-903', ts: '14:00:00 UTC', obj: 'OITM / OWHS (Material QM View QMAT)', delta: '+3 materials', ms: '410ms', state: 'SYNCED' },
      ]);
      const [lotFilter, setLotFilter] = useState('ALL');

      // CAPA 8D
      const [capaCases, setCapaCases] = useState([
        { id: '8D-26-011', type: 'NCR + CAR (Q3)', state: 'D4 Root Cause', source: 'CON-261214-002 (AQL Fail)', owner: 'Kasun Fernando', rca: '5-Why: Rib tension spring calibration drift Line 4', cost: 'LKR 42,500' },
        { id: '8D-26-012', type: 'NCR Vendor (Q2)', state: 'D5 Action Plan', source: 'Lot 10000004201 (ICI-00042)', owner: 'Ravi Perera', rca: 'Vendor dye lot variance at edge roll', cost: 'LKR 18,000' },
        { id: '8D-26-013', type: 'ICA Preventive', state: 'D7 Verification', source: 'Lot 30000003401 (IPI-00034)', owner: 'Buddhika Silva', rca: 'Proactive blade change interval reduced to 8h', cost: 'LKR 6,400' },
      ]);

      // Z_QC Custom Evaluation Sub-Tabs (covering all 12 custom masters & analytics)
      const [setupTab, setSetupTab] = useState('inspectors');
      const [perfTab, setPerfTab] = useState('verify');
      const [mapFilter, setMapFilter] = useState('ALL');
      const [mapSearch, setMapSearch] = useState('');
      const [selectedAuditId, setSelectedAuditId] = useState('AUD-4402');

      // ERP Connections State (SAP B1 + SAP S/4HANA + Budget Module supplier-portal-api)
      const [erpType, setErpType] = useState('budget');
      const [erpAdvOpen, setErpAdvOpen] = useState(true);
      const [erpShowPw, setErpShowPw] = useState(false);
      const [erpTimeout, setErpTimeout] = useState(30);
      const [erpSelfSigned, setErpSelfSigned] = useState(true);
      const [b1Form, setB1Form] = useState({ url: 'https://sapserver:50000/b1s/v1', db: 'PERFECT_QC_LIVE', user: 'qc_service', pw: '••••••••' });
      const [s4Form, setS4Form] = useState({ url: 'https://my435171.s4hana.cloud.sap', client: '100', authMode: 'oauth', tokenUrl: 'https://auth.hana.ondemand.com/oauth/token', cid: 'sb-qc-module!b1234', scope: 'QM_API_ALL', certName: '', pw: '••••••••' });
      const [budgetForm, setBudgetForm] = useState({ url: 'http://localhost:3000', db: 'supplier_portal_pg (SP_* Views)', apiKey: 'qc-budget-key-2026-sha256', requireKey: true, endpoint: '/api/qc-inspection-summary', supCode: 'SUP-1042', fromDate: '2026-12-01', toDate: '2026-12-15' });
      const [erpTestState, setErpTestState] = useState<any>({ status: 'idle', ts: null, payload: null, msg: 'Test connects to the selected adapter without modifying saved credentials.' });
      const [erpSavedMeta, setErpSavedMeta] = useState({ erp: 'SAP Business One', host: 'https://sapserver:50000/b1s/v1', db: 'PERFECT_QC_LIVE', auth: 'SAP Service Layer User', user: 'qc_service', timeout: 30, changedAt: '2026-12-14 09:40 UTC', changedBy: 'Madhubashana' });

      // Appearance Studio State (Live Theme, Accent, Language EN/SI & Mobile Frame)
      const DEF_APPEAR = { themeMode: 'dark', brandColor: '#0070F2', sidebarColor: '#161c22', fontFamily: 'Public Sans', fontScale: 100, companyName: 'Perfect Business', menuTitle: 'QM Launchpad', logoLetter: 'SAP', loginLayout: 'left', loginShow: 'text_img', loginWidth: '50', loginTitle: 'Welcome back', loginSub: 'Sign in to Perfect Business Quality Management.', loginHeadline: 'Zero defects from incoming batch to final dispatch.', bgPattern: 'grid', brandOverlay: 75, appOverlay: 85, hiddenIds: [] };
      const [ap, setAp] = useState<any>(DEF_APPEAR);
      const [apSaved, setApSaved] = useState<any>(DEF_APPEAR);
      const [apTab, setApTab] = useState('theme');
      const apDirty = JSON.stringify(ap) !== JSON.stringify(apSaved);
      const isLightTheme = ap.themeMode === 'light';

      // Bilingual EN/SI, Mobile 390x844 Preview, QR Scanner & Image Annotation
      const [lang, setLang] = useState('EN');
      const [mobileMode, setMobileMode] = useState(false);
      const [mobTab, setMobTab] = useState('myday');
      const [qrModalOpen, setQrModalOpen] = useState(false);
      const [qrScanCode, setQrScanCode] = useState('NQC-QR-TRF-2627-0018');
      const [markupModalOpen, setMarkupModalOpen] = useState(false);
      const [markupAnnotations, setMarkupAnnotations] = useState<any[]>([{ x: 96, y: 64, label: 'Shade Banding Zone A' }]);

      // GAP-01: Laboratory Module States (TRF/TRX, Instruments, Tester Run Timer, Outsourced PR, Review)
      const [labTab, setLabTab] = useState('requests');
      const [labExecTab, setLabExecTab] = useState('assign');
      const [labRequests, setLabRequests] = useState<any[]>([
        { id: 'TRF-2627-0018', kind: 'TRF', origin: 'ICI-00042 (GRPO #5001)', bp: 'C-SUP-104 (Colombo Yarn)', item: 'RM-FAB-881 · Dyed Pongee', category: 'CFAST / PHYS', method: 'ISO 105-C06 / X12', sampleStatus: 'Received (Rack B2 · Exp 2027-06)', tempRh: '24.2°C / 62% RH', state: 'RUNNING', performer: 'LAB_INT', tester: 'Nimali Silva', lightSource: 'D65 + TL84' },
        { id: 'TRX-2627-0004', kind: 'TRX (Ext)', origin: 'SMS Bulk SO-8841 (Buyer Next)', bp: 'C-BYR-201 (UK Apparel)', item: 'EL-25MM-BLK · Elastic Tape', category: 'CHEM (Azo)', method: 'EN ISO 14362-1 (USL <=30 mg/kg)', sampleStatus: 'Dispatched to SGS Lanka', tempRh: 'Ext Lab Accredited', state: 'PO_ISSUED (OPOR #7712)', performer: 'LAB_EXT', tester: 'SGS / Bureau Veritas', lightSource: 'D65' },
        { id: 'TRF-2627-0019', kind: 'TRF', origin: 'QCP-2627-0114 (Dye Lot D-88)', bp: 'Internal Dye House', item: 'TP-38MM-NVY · Woven Tape', category: 'COLOUR / GREYSCALE', method: 'Spectro dE <= 0.8 + ISO 105-A02', sampleStatus: 'Pending Receipt Scan (M19)', tempRh: 'Awaiting Start', state: 'PENDING_RECEIPT', performer: 'LAB_INT', tester: 'Unassigned', lightSource: 'D65' },
      ]);
      const [labTimerRunning, setLabTimerRunning] = useState(false);
      const [labElapsedSec, setLabElapsedSec] = useState(1420);
      const [labTemp, setLabTemp] = useState('24.2');
      const [labRh, setLabRh] = useState('62.0');
      const [labGreyscale, setLabGreyscale] = useState('4-5 (4.5)');
      const [labDeImport, setLabDeImport] = useState({ dE: 0.62, dVal: '98.4%', src: 'X-Rite Ci7800 CSV' });

      // GAP-02: 7-State Batch Control Console, Special Approval, Conditional Release & 5-Member Committee
      const [batchTab, setBatchTab] = useState('console');
      const [batches, setBatches] = useState<any[]>([
        { batch: 'RM-FAB-881-B01', item: '190T Pongee Navy', whs: 'RM-QC (RAW_QC)', qty: 1000, status: 'P', sapMirror: 'Locked (OBTN.Status=1)', lastDoc: 'ICI-00042', restriction: 'Pending UD / Lab TRF-0018', age: '0.4d' },
        { batch: 'DYE-LOT-D88', item: '38mm Elastic Tape', whs: 'FG-GOOD (GENERAL)', qty: 4800, status: 'S', sapMirror: 'Released (Restricted)', lastDoc: 'SPA-2627-0009', restriction: 'SP-QC-04: ONLY Weaving Sec W2', age: '1.2d' },
        { batch: 'RM-YRN-440-C2', item: 'Nylon 70D Textured', whs: 'WIP-DYE (PRODUCTION)', qty: 2400, status: 'C', sapMirror: 'Released (Cond <=7d)', lastDoc: 'CRL-2627-0003', restriction: 'TRF Overlap expires 2026-12-19', age: '2.0d' },
        { batch: 'FG-3F01-H12', item: '3-Fold Frame Lot', whs: 'REJ-WHS (REJECT)', qty: 30, status: 'R', sapMirror: 'Locked (Non-Issue)', lastDoc: 'FGI-00019', restriction: 'Requires 5-Member Committee (SP-QC-07)', age: '3.1d' },
      ]);

      // GAP-03 & GAP-05: Calibration Registry, Controlled SOP Docs, 6-Level Spec & Re-Test Attempts
      const [planTab, setPlanTab] = useState('plans');
      const [instruments, setInstruments] = useState<any[]>([
        { id: 'INST-SPEC-01', name: 'X-Rite Ci7800 Spectrophotometer', type: 'Colour / dE', range: '360-780 nm', status: 'VALID', due: '2027-03-15', impactedReadings: 0 },
        { id: 'INST-TENS-02', name: 'Instron 5kN Tensile Tester', type: 'Tensile / Seam', range: '0-5000 N', status: 'DUE', due: '2026-12-20', impactedReadings: 0 },
        { id: 'INST-GSM-03', name: 'Electronic Analytical Balance #3', type: 'GSM / WPY', range: '0.001-320 g', status: 'OVERDUE', due: '2026-12-01', impactedReadings: 0 },
      ]);
      const [selectedInst, setSelectedInst] = useState('INST-SPEC-01');
      const [sopDocs, setSopDocs] = useState<any[]>([
        { id: 'SOP-QC-014', title: 'ISO 2859-1 AQL & Defect Criticality Classification', rev: 'Rev 4.2', state: 'RELEASED', confidential: false, ackRequired: true, ackedByMe: false },
        { id: 'BUY-MNL-201', title: 'Customer Colour Fastness & Azo Method Protocol (UK Apparel)', rev: 'Rev 2.0', state: 'RELEASED', confidential: true, ackRequired: true, ackedByMe: true },
        { id: 'SOP-LAB-009', title: 'ISO 17025 Ambient Temp/RH & Impartiality Release Rule', rev: 'Rev 1.5', state: 'CONTROLLED', confidential: false, ackRequired: false, ackedByMe: true },
      ]);
      const [specLookupCtx, setSpecLookupCtx] = useState({ bp: 'C-BYR-201 (UK Apparel)', item: 'EL-25MM-BLK', grp: 'Elastic Narrow Fabric', sup: 'C-SUP-104' });
      const [testAttempt, setTestAttempt] = useState(1);
      const [failedOnlyMode, setFailedOnlyMode] = useState(false);

      // GAP-04: Textile, Dye-House, Swatches, WPY, Shade Boxes, Trials, Bulk Samples & Return Analysis
      const [texTab, setTexTab] = useState('routes');
      const [wpyInput, setWpyInput] = useState({ beam: 'BEAM-8812-A', lenYds: 120, netKg: 4.38, stdWpyGr: 35.0 });
      const [machineBoard, setMachineBoard] = useState<any[]>([
        { mc: 'LOOM-W01', sec: 'Weaving', job: 'OWOR #10841', status: 'OK', nextMin: 38, repeatDef: 0 },
        { mc: 'LOOM-W04', sec: 'Weaving', job: 'OWOR #10844', status: 'DUE_SOON', nextMin: 7, repeatDef: 1 },
        { mc: 'DYE-VAT-02', sec: 'Dye House', job: 'OWOR #10852 (CombRun)', status: 'REPEAT_ALERT', nextMin: -12, repeatDef: 3, resp: 'Pending Production Supervisor Response' },
      ]);

      // GAP-06 & GAP-07: Allocation, Claims, RFT/DPMO BI, Report Builder & SAP B1 Monitor
      const [biTab, setBiTab] = useState('alloc');
      const [capaTab, setCapaTab] = useState('capa8d');
      const [mapMode, setMapMode] = useState('legacy62');
      const [notifRules, setNotifRules] = useState<any[]>([
        { ev: 'LAB_RESULT_OOS_CRITICAL', sap: true, email: true, sms: true, push: true, sla: '15m Esc → QA HOD' },
        { ev: 'CALIBRATION_FAILED_IMPACT', sap: true, email: true, sms: false, push: true, sla: '30m Esc → Lab HOD' },
        { ev: 'REPEAT_INLINE_DEFECT (3x)', sap: true, email: false, sms: true, push: true, sla: '10m Esc → Prod Mgr' },
        { ev: 'COND_RELEASE_EXPIRY_WARN', sap: true, email: true, sms: true, push: false, sla: '2h Before Auto-Hold' },
      ]);

      const notifyToast = (msg: string, tone = 'info') => {
        setToast({ msg, tone });
        clearTimeout((window as any).__qcToast);
        (window as any).__qcToast = setTimeout(() => setToast(null), 4200);
      };

      const currentAppObj = APPS.find((a) => a.id === activeApp) || APPS[0];

      const evaluatedReadings = useMemo(() => readings.map((r) => {
        let calc = 'NOT_DONE';
        if (r.type === 'Number') {
          const n = parseFloat(r.val);
          if (!isNaN(n)) calc = n >= r.min && n <= r.max ? 'PASS' : 'FAIL';
        } else if (r.type === 'List') {
          const opt = r.options.find((o) => o.label === r.val);
          if (opt) calc = opt.res;
        }
        return { ...r, calc, finalRes: r.override || calc };
      }), [readings]);

      const autoLineStatus = useMemo(() => {
        if (evaluatedReadings.some((r) => r.finalRes === 'FAIL')) return 'FAIL';
        if (evaluatedReadings.some((r) => r.finalRes === 'NOT_DONE')) return 'NOT_DONE';
        return 'PASS';
      }, [evaluatedReadings]);

      const qtySum = Number(lineQtys.approved) + Number(lineQtys.rejected) + Number(lineQtys.rework) + Number(lineQtys.damaged);
      const qtyValid = qtySum <= Number(lineQtys.qcQty) && Number(lineQtys.qcQty) <= Number(lineQtys.received);

      const groupedNav = useMemo(() => { const g: Record<string, any[]> = {};
        APPS.filter((a) => a.id !== 'home').forEach((a) => {
          if (!g[a.group]) g[a.group] = [];
          g[a.group].push(a);
        });
        return g;
      }, []);

      const homeSections = useMemo(() => {
        const q = searchQ.trim().toLowerCase();
        const filterFn = (a: any) => {
          if (a.id === 'home' || ap.hiddenIds.includes(a.id)) return false;
          if (homeTab === 'exec' && !['home', 'qm_tech', 'qm_eng'].includes(a.space)) return false;
          if (homeTab === 'plan' && a.space !== 'qm_plan') return false;
          if (homeTab === 'move' && a.space !== 'mm_move') return false;
          if (homeTab === 'lab' && a.space !== 'lab_mgr') return false;
          if (homeTab === 'custom' && !['z_custom', 'admin'].includes(a.space)) return false;
          if (!q) return true;
          return a.title.toLowerCase().includes(q) || a.sub.toLowerCase().includes(q) || a.code.toLowerCase().includes(q);
        };
        const groups: Record<string, any[]> = {};
        APPS.filter(filterFn).forEach((a) => {
          if (!groups[a.group]) groups[a.group] = [];
          groups[a.group].push(a);
        });
        return groups;
      }, [searchQ, homeTab, ap.hiddenIds]);

      const handleInboxAction = (item: any, action: string) => {
        if (role.id === 'TECH') return notifyToast('RBAC Blocked (403): Quality Technician role cannot approve Usage Decisions or Workflows.', 'err');
        setInbox((prev) => prev.filter((x) => x.id !== item.id));
        if (action === 'Approve') notifyToast(`Approved ${item.docNo} via Flexible Workflow → Atomic Stock Split & Outbox enqueued!`, 'ok');
        else notifyToast(`Rejected ${item.docNo} with mandatory QA audit reason.`, 'warn');
      };

      const handleVerifyReject = (row: any, result: string) => {
        if (role.id === 'TECH') return notifyToast('RBAC Blocked (403): Only Quality Engineers with Z_QC_VERIF auth can verify rejections.', 'err');
        if (row.inspUser === role.user) return notifyToast(`SoD Blocked (403): ${role.user} cannot verify their own rejection (${row.src})!`, 'err');
        setRejects((prev) => prev.map((r) => r.id === row.id ? { ...r, status: result, verifiedBy: role.user, verifiedAt: new Date().toISOString().slice(11, 19) + ' UTC' } : r));
        notifyToast(`Rejection ${row.src} marked ${result} by ${role.user} (immutable timestamp saved).`, 'ok');
      };

      const handleRetryOutbox = (row: any) => {
        setOutbox((prev) => prev.map((x) => x.id === row.id ? { ...x, status: 'POSTED', sapDoc: 'MATDOC 490000' + Math.floor(1500 + Math.random() * 400), err: '—', attempts: x.attempts + 1 } : x));
        notifyToast(`Idempotency check passed (zero duplicate). ${row.tn} posted to SAP!`, 'ok');
      };

      const filteredMap62 = useMemo(() => {
        return MAP_62.filter((m) => {
          if (mapFilter !== 'ALL' && m.cat !== mapFilter) return false;
          if (!mapSearch.trim()) return true;
          const q = mapSearch.toLowerCase();
          return m.legacy.toLowerCase().includes(q) || m.s4.toLowerCase().includes(q) || m.grp.toLowerCase().includes(q);
        });
      }, [mapFilter, mapSearch]);

      return (
        <div style={{ fontSize: `${ap.fontScale}%`, fontFamily: `"${ap.fontFamily}", system-ui, sans-serif` }} className={`h-screen overflow-hidden flex flex-col ${isLightTheme ? 'bg-slate-100 text-slate-900' : 'bg-[#12171c] text-[#EAECEE]'}`}>
          {/* Thin Live S/4HANA System Info Stripe */}
          <div style={{ background: `linear-gradient(90deg, #10b981, ${ap.brandColor}, #4db1ff)` }} className="h-1 shrink-0" />

          {/* ==================== TOP FIORI HORIZON DARK SHELL BAR ==================== */}
          <header className={`h-14 border-b px-3 flex items-center justify-between gap-3 shrink-0 relative z-40 ${isLightTheme ? 'bg-white border-slate-200 text-slate-900' : 'bg-[#1c2228] border-[#2e3742]'}`}>
            <div className="flex items-center gap-2.5 min-w-0">
              <button aria-label="Toggle Navigation Rail" onClick={() => setRailOpen(!railOpen)} className="h-9 w-9 rounded-md flex items-center justify-center text-[#98A6B5] hover:bg-[#242d37] hover:text-white transition">
                <Icon name="menu" className="w-5 h-5" />
              </button>
              <button onClick={() => setActiveApp('home')} className="flex items-center gap-2 text-left group">
                <div style={{ backgroundColor: ap.brandColor }} className="h-7 px-2 rounded flex items-center justify-center font-display font-bold text-xs text-white tracking-wide shadow">{ap.logoLetter}</div>
                <span className={`font-display font-semibold text-sm transition whitespace-nowrap ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>{ap.companyName} · QM</span>
                <span style={{ borderColor: ap.brandColor }} className="hidden xl:inline-flex px-2 py-0.5 rounded text-[10px] font-semibold bg-[#0070F2]/15 text-[#4db1ff] border">S/4HANA + Budget</span>
              </button>
              <div className="h-5 w-px bg-[#2e3742] mx-1 hidden sm:block" />

              {/* Home / App Switcher */}
              <div className="relative">
                <button onClick={() => setSwitcherOpen(!switcherOpen)} className="h-9 px-3 rounded-md bg-[#232b34] border border-[#2e3742] hover:border-[#4db1ff] flex items-center gap-2 text-xs font-semibold text-[#EAECEE]">
                  <span className="truncate max-w-[175px]">{currentAppObj.title}</span>
                  <Icon name="chevronDown" className="w-3.5 h-3.5 text-[#98A6B5]" />
                </button>
                {switcherOpen && (
                  <div className="absolute left-0 mt-1.5 w-84 max-h-[70vh] overflow-y-auto bg-[#1c2228] border border-[#2e3742] rounded-lg shadow-2xl p-1.5 z-50">
                    {APPS.map((a) => (
                      <button key={a.id} onClick={() => { setActiveApp(a.id); setSwitcherOpen(false); }} className={`w-full flex items-center justify-between px-2.5 py-2 rounded-md text-left text-xs ${activeApp === a.id ? 'bg-[#0070F2]/20 text-[#4db1ff]' : 'hover:bg-[#242d37] text-[#DCE2E8]'}`}>
                        <span className="font-medium truncate pr-2">{a.title}</span>
                        <span className="font-mono-num text-[10.5px] text-[#7F91A4] shrink-0">{a.code}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Global Search Bar */}
            <div className="hidden md:flex flex-1 max-w-[260px] h-9 rounded-md bg-[#12171c] border border-[#2e3742] focus-within:border-[#4db1ff] overflow-hidden">
              <select aria-label="Search Scope" className="bg-[#1c2228] border-r border-[#2e3742] px-2.5 text-xs text-[#C8D1DB] outline-none">
                <option>Apps</option><option>62 Map</option><option>Lots</option>
              </select>
              <input value={searchQ} onChange={(e) => { setSearchQ(e.target.value); if (activeApp !== 'home') setActiveApp('home'); }} placeholder="Search Apps / Lots / Specs..." className="flex-1 bg-transparent px-3 text-xs text-[#EAECEE] placeholder-[#7F91A4] outline-none" />
              <button className="px-3 text-[#4db1ff] hover:bg-[#242d37]"><Icon name="search" className="w-4 h-4" /></button>
            </div>

            {/* Right Shell Controls */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button onClick={() => setQrModalOpen(true)} title="Universal QR & Code-128 Scanner (M04)" className="h-9 px-2.5 rounded-md bg-[#232b34] border border-[#2e3742] hover:border-[#4db1ff] text-xs text-[#EAECEE] flex items-center gap-1.5">
                <Icon name="qr" className="w-3.5 h-3.5 text-[#4db1ff]" />
                <span className="hidden xl:inline">QR Scan</span>
              </button>

              <button onClick={() => { setMobileMode(!mobileMode); notifyToast(!mobileMode ? 'Switched to Mobile Shop-Floor App (390×844 · Offline-Ready M01–M25)' : 'Switched to Desktop Fiori Horizon Shell'); }} className={`h-9 px-2.5 rounded-md border text-xs font-semibold flex items-center gap-1.5 transition ${mobileMode ? 'bg-[#0070F2] text-white border-[#0070F2]' : 'bg-[#232b34] text-[#EAECEE] border-[#2e3742] hover:border-[#4db1ff]'}`}>
                <Icon name="phone" className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{mobileMode ? 'Mobile 390×844' : 'Mobile App'}</span>
              </button>

              <button onClick={() => { const n = lang === 'EN' ? 'SI' : 'EN'; setLang(n); notifyToast(n === 'SI' ? 'Bilingual Mode: English + සිංහල Unicode active!' : 'Language switched to English (EN).'); }} className={`h-9 px-2.5 rounded-md border text-xs font-semibold ${lang === 'SI' ? 'bg-purple-600/30 border-purple-400 text-purple-200' : 'bg-[#232b34] border-[#2e3742] text-[#C8D1DB]'}`}>
                {lang === 'EN' ? 'EN' : 'EN/සිං'}
              </button>

              <select value={plant} onChange={(e) => { setPlant(e.target.value); notifyToast(`Plant context changed to ${e.target.value}`); }} className="hidden 2xl:block h-9 px-2 rounded-md bg-[#232b34] border border-[#2e3742] text-xs text-[#DCE2E8] outline-none">
                <option>1100 - Main Manufacturing Plant</option>
                <option>1200 - Assembly &amp; Packing Plant</option>
              </select>

              <div className="flex items-center h-9 rounded-md bg-[#232b34] border border-[#2e3742] px-2 gap-1.5">
                <Icon name="shield" className="w-3.5 h-3.5 text-[#4db1ff]" />
                <select value={role.id} onChange={(e) => { const r = ROLES.find((x) => x.id === e.target.value); setRole(r); notifyToast(`RBAC Business Role: ${r.label} (${r.user})`); }} className="bg-transparent text-xs text-[#EAECEE] outline-none cursor-pointer">
                  {ROLES.map((r) => <option key={r.id} value={r.id} className="bg-[#1c2228]">{r.label}</option>)}
                </select>
              </div>

              <div className="relative">
                <button aria-label="Notifications" onClick={() => setNotifOpen(!notifOpen)} className="h-9 w-9 rounded-md hover:bg-[#242d37] flex items-center justify-center text-[#C8D1DB] relative">
                  <Icon name="bell" className="w-4 h-4" />
                  {inbox.length > 0 && <span className="absolute -top-0.5 -right-0.5 px-1.5 rounded-full bg-[#FF5C77] text-white text-[10px] font-bold leading-4">{inbox.length}</span>}
                </button>
                {notifOpen && (
                  <div className="absolute right-0 mt-1.5 w-80 bg-[#1c2228] border border-[#2e3742] rounded-lg shadow-2xl p-3 z-50">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-semibold text-white">QM Alerts &amp; Approvals ({inbox.length})</span>
                      <button onClick={() => { setActiveApp('qa11'); setNotifOpen(false); }} className="text-[11px] text-[#4db1ff] hover:underline">Open My Inbox</button>
                    </div>
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {inbox.map((i) => (
                        <div key={i.id} onClick={() => { setActiveApp('qa11'); setNotifOpen(false); }} className="p-2 rounded bg-[#232b34] border border-[#2e3742] hover:border-[#4db1ff] cursor-pointer text-xs">
                          <div className="flex justify-between font-semibold text-white"><span>{i.docNo}</span><span className="text-[#4db1ff]">{i.type}</span></div>
                          <div className="text-[11px] text-[#98A6B5] mt-0.5">{i.summary}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="relative">
                <button aria-label="Help" onClick={() => setHelpOpen(!helpOpen)} className="h-9 w-9 rounded-md hover:bg-[#242d37] flex items-center justify-center text-[#C8D1DB]"><Icon name="help" className="w-4 h-4" /></button>
                {helpOpen && (
                  <div className="absolute right-0 mt-1.5 w-80 bg-[#1c2228] border border-[#2e3742] rounded-lg shadow-2xl p-3.5 z-50 text-xs">
                    <div className="font-display font-semibold text-white mb-2">SAP S/4HANA QM Process Order</div>
                    <ol className="space-y-1.5 text-[#C8D1DB] list-decimal pl-4">
                      <li><b>1. Plan (QP03/QS23/QS41/QS51/QDV2/MM02):</b> Inspection Plans, MICs, Catalogs, Selected Sets, AQL &amp; Materials.</li>
                      <li><b>2. Trigger (MIGO/F1077):</b> Goods Movements create Inspection Lots (01/03/04/06).</li>
                      <li><b>3. Execute (F2343/F1685):</b> Record Results + Embedded QC Inspector Batch Split Popup.</li>
                      <li><b>4. Decide &amp; CAPA (QA11/F0862/F4536):</b> Usage Decision Stock Split, COA PDF &amp; 8D Issues.</li>
                      <li><b>5. Custom (ZQC_*):</b> 4-Gate Traceability, Shift-Gate Lock, SoD Verify &amp; Scorecard.</li>
                    </ol>
                  </div>
                )}
              </div>

              <div className="relative">
                <button aria-label="User Profile" onClick={() => setUserOpen(!userOpen)} className="h-8 w-8 rounded-full bg-[#0070F2]/25 border border-[#4db1ff]/60 text-[#4db1ff] text-xs font-semibold flex items-center justify-center">{role.avatar}</button>
                {userOpen && (
                  <div className="absolute right-0 mt-1.5 w-64 bg-[#1c2228] border border-[#2e3742] rounded-lg shadow-2xl p-3 z-50 text-xs">
                    <div className="font-semibold text-white">{role.user}</div>
                    <div className="text-[#98A6B5] mt-0.5">{role.label}</div>
                    <div className="text-[#7F91A4] mt-1 font-mono-num text-[11px]">{plant}</div>
                    <button onClick={() => { setActiveApp('s4_map'); setUserOpen(false); }} className="mt-2.5 w-full py-1.5 rounded bg-[#0070F2] hover:bg-[#1B80F5] text-white font-semibold">View 62-Menu S/4HANA Map</button>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* ==================== S/4HANA HORIZONTAL SPACE STRIP (ORDERED BY PROCESS) ==================== */}
          <div className="bg-[#161c22] border-b border-[#2e3742] px-4 flex items-center gap-1 overflow-x-auto shrink-0">
            {SPACES.map((sp) => {
              const active = currentAppObj.space === sp.id;
              return (
                <button key={sp.id} onClick={() => { setMobileMode(false); const first = APPS.find((a) => a.space === sp.id); if (first) setActiveApp(first.id); }} className={`px-3 py-2 text-xs font-semibold border-b-2 whitespace-nowrap transition ${active ? 'border-[#4db1ff] text-[#4db1ff]' : 'border-transparent text-[#98A6B5] hover:text-white'}`}>
                  {lang === 'SI' ? sp.labelSi : sp.label}
                </button>
              );
            })}
          </div>

          {/* ==================== SHELL BODY: COLLAPSIBLE S/4HANA LEFT RAIL + WORKSPACE ==================== */}
          <div className="flex-1 flex overflow-hidden">
            {railOpen && (

              <aside style={{ backgroundColor: ap.sidebarColor }} className="w-68 border-r border-[#2e3742] flex flex-col justify-between overflow-y-auto shrink-0">
                <div className="p-2.5 space-y-3">
                  <button onClick={() => setActiveApp('home')} className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-left text-[13px] font-medium border ${activeApp === 'home' ? 'bg-[#0070F2]/20 text-[#4db1ff] border-[#0070F2]/40' : 'border-transparent text-[#DCE2E8] hover:bg-[#232b34]'}`}>
                    <Icon name="grid" className="w-4 h-4 shrink-0" />
                    <div>
                      <div className="leading-tight">Launchpad Home (Tiles)</div>
                      <div className="text-[10.5px] text-[#7F91A4]">{ap.companyName} · {ap.menuTitle}</div>
                    </div>
                  </button>

                  {Object.entries(groupedNav).map(([grp, items]) => (
                    <div key={grp}>
                      <div className="px-2 pb-1 text-[10.5px] font-semibold uppercase tracking-wider text-[#8CA0B5]">{grp}</div>
                      <div className="space-y-0.5">
                        {items.filter((i) => !ap.hiddenIds.includes(i.id)).map((item) => {
                          const isAct = activeApp === item.id;
                          return (
                            <button key={item.id} onClick={() => setActiveApp(item.id)} className={`w-full flex items-center justify-between px-2.5 py-2 rounded-md text-left transition ${isAct ? 'bg-[#0070F2]/20 text-[#4db1ff] border border-[#0070F2]/40' : 'border border-transparent text-[#DCE2E8] hover:bg-[#232b34]'}`}>
                              <div className="flex items-start gap-2.5 min-w-0">
                                <Icon name={item.icon} className="w-4 h-4 mt-0.5 shrink-0" />
                                <div className="min-w-0">
                                  <div className="text-[12.5px] font-medium leading-tight truncate">{lang === 'SI' && item.titleSi ? item.titleSi : item.title}</div>
                                  <div className="text-[10.5px] text-[#7F91A4] truncate mt-0.5">{item.code}</div>
                                </div>
                              </div>
                              {item.badge > 0 && <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-[#0070F2]/25 text-[#4db1ff] font-mono-num text-[10px] font-semibold">{item.badge}</span>}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-3 border-t border-[#2e3742] bg-[#12171c]/70 text-[11px] text-[#8CA0B5]">
                  <div className="font-semibold text-[#DCE2E8] truncate">{role.user}</div>
                  <div className="truncate">{role.label} · Plant 1100</div>
                  <button onClick={() => { setInbox(INIT_INBOX); setOutbox(INIT_OUTBOX); setRejects(INIT_REJECTS); notifyToast('S/4HANA QC Demo dataset reset.', 'info'); }} className="mt-2 w-full py-1.5 rounded bg-[#232b34] hover:bg-[#2a3440] border border-[#394759] text-[#DCE2E8] font-medium">
                    Reset Demo Data
                  </button>
                </div>
              </aside>
            )}

            {/* ==================== MAIN CANVAS ==================== */}
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="h-9 bg-[#161c22]/80 border-b border-[#2e3742] px-5 flex items-center justify-between text-[11.5px] shrink-0">
                <div className="flex items-center gap-1.5 text-[#98A6B5] truncate">
                  <span className="hover:text-white cursor-pointer" onClick={() => setActiveApp('home')}>Launchpad Home</span>
                  <Icon name="chevronRight" className="w-3.5 h-3.5" />
                  <span>{SPACES.find((s) => s.id === currentAppObj.space)?.label}</span>
                  {activeApp !== 'home' && <><Icon name="chevronRight" className="w-3.5 h-3.5" /><span className="text-white font-semibold">{currentAppObj.title}</span></>}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <FitBadge fit={currentAppObj.fit} />
                  <span className="font-mono-num text-[#7F91A4]">{currentAppObj.code}</span>
                </div>
              </div>

              <main className="flex-1 overflow-y-auto p-5 space-y-5">

                {/* ==================== 0A. LAUNCHPAD HOME (S/4HANA ORDER) ==================== */}
                {activeApp === 'home' && (
                  <div className="space-y-5 max-w-7xl mx-auto">
                    <div className="rounded-xl bg-gradient-to-r from-[#0040b0] via-[#0070F2] to-[#1366d6] p-5 flex flex-wrap items-center justify-between gap-4 shadow-lg border border-[#4db1ff]/30">
                      <div>
                        <h1 className="font-display text-xl font-bold text-white">Hi {role.user.split(' ')[0]}, great to see you!</h1>
                        <p className="text-xs text-blue-100 mt-1">All 62 QC Module features mapped &amp; ordered into native SAP S/4HANA QM (Planning → Goods Movement → Technician → Engineer &amp; 8D) + Clean-Core Custom Z-RAP Extensions.</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button onClick={() => setActiveApp('s4_map')} className="px-3.5 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold border border-white/25">62-Feature S/4HANA Map →</button>
                        <button onClick={() => setActiveApp('f1685')} className="px-3.5 py-2 rounded-lg bg-[#12171c] hover:bg-[#1c2228] text-white text-xs font-semibold border border-white/20">Record Results (F1685)</button>
                      </div>
                    </div>

                    {/* Actionable To-Dos (Live S/4HANA My Home pattern) */}
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#94A7BA] mb-2.5">To-Dos — Quality Engineer Inbox &amp; Outbox Alerts</div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {inbox.slice(0, 2).map((item) => (
                          <div key={item.id} className="rounded-xl bg-[#1c2228] border border-[#2e3742] p-3.5 flex flex-col justify-between gap-2.5">
                            <div>
                              <div className="flex justify-between items-center text-[11px]"><span className="font-mono-num text-[#4db1ff] font-semibold">{item.docNo}</span><Pill tone={item.failFlag ? 'warn' : 'info'}>{item.type}</Pill></div>
                              <div className="text-xs font-semibold text-white mt-1.5">{item.summary}</div>
                              <div className="text-[11px] text-[#98A6B5] mt-0.5">{item.stage} · {item.orig}</div>
                            </div>
                            <div className="flex gap-2 pt-1">
                              <button onClick={() => handleInboxAction(item, 'Approve')} className="flex-1 py-1.5 rounded bg-emerald-600/20 hover:bg-emerald-600/35 text-emerald-300 border border-emerald-500/40 text-xs font-semibold">Approve</button>
                              <button onClick={() => handleInboxAction(item, 'Reject')} className="flex-1 py-1.5 rounded bg-rose-600/20 hover:bg-rose-600/35 text-rose-300 border border-rose-500/40 text-xs font-semibold">Reject</button>
                            </div>
                          </div>
                        ))}
                        <div className="rounded-xl bg-[#1c2228] border border-[#2e3742] p-3.5 flex flex-col justify-between gap-2.5">
                          <div>
                            <div className="flex justify-between items-center text-[11px]"><span className="font-mono-num text-rose-400 font-semibold">OUTBOX RETRY</span><Pill tone="err">1 Failed Transfer</Pill></div>
                            <div className="text-xs font-semibold text-white mt-1.5">TN000042 (FGI-00019 → REJ-WHS)</div>
                            <div className="text-[11px] text-[#98A6B5] mt-0.5">Eliminated in native S/4HANA UD 350; idempotent retry ready in B1 Add-On</div>
                          </div>
                          <button onClick={() => setActiveApp('f1077')} className="w-full py-1.5 rounded bg-[#0070F2] hover:bg-[#1B80F5] text-white text-xs font-semibold">Open Stock &amp; Outbox (F1077)</button>
                        </div>
                      </div>
                    </div>

                    {/* Category Filter Bar Matching s4hanaqcmodulemock.vercel.app */}
                    <div>
                      <div className="flex items-center gap-5 border-b border-[#2e3742] mb-4 overflow-x-auto">
                        {[
                          ['all', `All Apps (${APPS.length - 1})`],
                          ['plan', '1. Master, Specs & Cal (6)'],
                          ['move', '2. Goods Movement (2)'],
                          ['exec', '3–4. Tech, Batch & CAPA (7)'],
                          ['lab', '5. Lab ISO 17025 (3)'],
                          ['custom', '6–7. Textile, BI & Admin (9)'],
                        ].map(([k, lbl]) => (
                          <button key={k} onClick={() => setHomeTab(k)} className={`pb-2.5 text-xs font-semibold border-b-2 whitespace-nowrap transition ${homeTab === k ? 'border-[#4db1ff] text-[#4db1ff]' : 'border-transparent text-[#98A6B5] hover:text-white'}`}>{lbl}</button>
                        ))}
                      </div>

                      <div className="space-y-6">
                        {Object.entries(homeSections).map(([grp, items]) => (
                          <section key={grp}>
                            <div className="flex items-center justify-between mb-2.5">
                              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#94A7BA]">{grp}</h2>
                              <span className="text-[11px] text-[#7B90A6] font-mono-num">{items.length} apps</span>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                              {items.map((app) => (
                                <button key={app.id} onClick={() => setActiveApp(app.id)} className="tile-glow rounded-xl bg-[#1c2228] border border-[#2e3742] p-4 flex flex-col justify-between text-left transition min-h-[152px]">
                                  <div>
                                    <div className="flex justify-between items-start gap-2">
                                      <div className="text-[14px] font-display font-semibold text-white leading-snug">{lang === 'SI' && app.titleSi ? app.titleSi : app.title}</div>
                                    </div>
                                    <div className="text-[11px] text-[#94A7BA] mt-1">{app.sub}</div>
                                    <div className="mt-2"><FitBadge fit={app.fit} /></div>
                                  </div>
                                  <div className="flex items-end justify-between mt-3 pt-2 border-t border-[#25303D]">
                                    <div className="p-2 rounded-lg bg-[#232b34] text-[#4db1ff]"><Icon name={app.icon} className="w-4 h-4" /></div>
                                    <div className="text-right">
                                      <div className="font-mono-num text-[14px] font-semibold text-[#EAECEE]">{app.kpi}</div>
                                      <div className="font-mono-num text-[10px] text-[#7F91A4]">{app.code}</div>
                                    </div>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </section>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* ==================== 0B. QUALITY TECHNICIAN / ENGINEER OVERVIEWS (F2360 / F2361) ==================== */}
                {(activeApp === 'tech_overview' || activeApp === 'eng_overview') && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <h1 className="font-display text-lg font-bold text-white">{activeApp === 'tech_overview' ? 'Quality Technician Overview (F2360)' : 'Quality Engineer Overview (F2361)'}</h1>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Replaces legacy Dashboard date-range counts (/forms/home/dashboard) with real-time Fiori analytical drill-down cards across Origins 01, 03, 04, 06.</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setActiveApp('f2343')} className="px-3 py-1.5 rounded bg-[#232b34] border border-[#394759] text-xs font-semibold">Manage Lots (F2343)</button>
                        <button onClick={() => setActiveApp(activeApp === 'tech_overview' ? 'f1685' : 'qa11')} className="px-3.5 py-1.5 rounded bg-[#0070F2] text-white text-xs font-semibold">{activeApp === 'tech_overview' ? 'Record Results (F1685)' : 'Usage Decisions (QA11)'}</button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        ['Origin 01 · Incoming (ICI / GRPO)', '14 Open · 128 Completed', '98.2% Pass', 'f1685'],
                        ['Origin 03 · In-Process & Startup (IPI/SQI)', '8 Open · 94 Completed', 'SQI Active', 'f1685'],
                        ['Origin 04 & 06 · Finish Goods & Returns', '5 Open · 76 Completed', 'AQL Gate 4', 'qa11'],
                      ].map(([t, c, badge, dest]) => (
                        <button key={t} onClick={() => setActiveApp(dest)} className="tile-glow text-left bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-2">
                          <div className="flex justify-between items-center"><span className="text-xs text-[#94A7BA] font-semibold">{t}</span><Pill tone="info">{badge}</Pill></div>
                          <div className="font-mono-num text-xl font-bold text-white">{c}</div>
                          <div className="text-[11px] text-[#4db1ff]">Click to drill into S/4HANA Inspection Queue →</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* ==================== 1. QM MASTER DATA, 6-LEVEL SPECS, SOPs & CALIBRATION ==================== */}
                {activeApp === 'qp03' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <h1 className="font-display text-lg font-bold text-white">Inspection Plans, 6-Level Specs &amp; Controlled SOP Library (QP03 / W07 · W09 · W12)</h1>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Unifies Inspection Plans (QP03), <b>6-Level Specification Precedence (W07)</b>, <b>Item QC Plan Overrides (W09)</b> &amp; <b>Controlled SOP Library (W12 / M09)</b> with mandatory read acknowledgement.</p>
                      </div>
                      <div className="flex flex-wrap gap-1.5 text-xs">
                        {[['plans', 'QP03 Plans & W09 Item Overrides'], ['spec6', 'W07 6-Level Spec Precedence'], ['sop', 'W12 / M09 Controlled SOPs']].map(([k, l]) => (
                          <button key={k} onClick={() => setPlanTab(k)} className={`px-3 py-1.5 rounded font-semibold border ${planTab === k ? 'bg-[#0070F2] text-white border-[#0070F2]' : 'bg-[#232b34] text-[#C8D1DB] border-[#394759]'}`}>{l}</button>
                        ))}
                      </div>
                    </div>

                    {planTab === 'plans' && (
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
                        <div className="lg:col-span-7 bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden">
                          <div className="p-3 bg-[#161c22] border-b border-[#2e3742] font-semibold text-white">Active Default Version Guard (QP03 / F3788)</div>
                          <table className="w-full">
                            <thead className="bg-[#161c22] text-[#94A7BA] border-b border-[#2e3742]"><tr><th className="p-3 text-left">Plan / Ver</th><th className="p-3 text-left">Usage</th><th className="p-3 text-left">Material (MAPL)</th><th className="p-3 text-left">Status</th></tr></thead>
                            <tbody className="divide-y divide-[#25303D]">
                              {[['v3', 'Usage 5 (GRPO Origin 01 · ICI)', 'RM-FAB-881'], ['v2', 'Usage 3 (Production Origin 03 · IPI)', 'FG-UMB-3F01'], ['v1', 'Legacy Spec (Superseded)', 'RM-FAB-881']].map(([v, usg, mat]) => (
                                <tr key={v} className="hover:bg-[#232b34]/60">
                                  <td className="p-3 font-mono-num text-[#4db1ff]">QP01-{v}</td><td className="p-3 text-white">{usg}</td><td className="p-3 font-mono-num">{mat}</td>
                                  <td className="p-3"><button onClick={() => { setTplVer(v); notifyToast(`Activated Plan ${v} as unique default.`, 'ok'); }}><Pill tone={tplVer === v ? 'ok' : 'neutral'}>{tplVer === v ? 'Active Default ✓' : 'Set Default'}</Pill></button></td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        <div className="lg:col-span-5 bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-2.5">
                          <div className="font-semibold text-white">Item QC Plan Overrides (W09 · OITM.ManBtchNum=Y)</div>
                          <div className="text-[#98A6B5]">Applies per-item delta rules on top of Item-Group Test Templates (ADD / EXCLUDE / OPTIONAL / RESPEC):</div>
                          <div className="space-y-1.5">
                            {[['EL-25MM-BLK', 'ADD', 'EN ISO 14362-1 Azo Chemical Test (TRX Ext)', 'ok'], ['RM-FAB-881', 'RESPEC', 'Tighten GSM BW 188–193 for Buyer C-BYR-201', 'warn'], ['PACK-CTN-09', 'EXCLUDE', 'Skip Moisture Test on Corrugated Master Carton', 'neutral']].map(([it, act, desc, t]) => (
                              <div key={it + act} className="p-2 rounded bg-[#12171c] border border-[#2e3742] flex justify-between items-start gap-2">
                                <div><span className="font-mono-num text-[#4db1ff] font-semibold">{it}</span><div className="text-[#C8D1DB] mt-0.5">{desc}</div></div>
                                <Pill tone={t}>{act}</Pill>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {planTab === 'spec6' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-3 text-xs">
                        <div className="flex flex-wrap justify-between items-center gap-2">
                          <div><div className="font-semibold text-white">6-Level Specification Precedence Resolver (W07 · NQC_M_SPEC)</div><div className="text-[#98A6B5]">Resolves most specific specification top-down &amp; binds DynamicSource SAP UDFs (BOM WPY / SO Shrinkage).</div></div>
                          <Pill tone="info">Winner: Level 1 (ITEM_BP)</Pill>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                          <div><label className="text-[#8CA0B5] block mb-1">Business Partner (CardCode)</label><input value={specLookupCtx.bp} onChange={(e) => setSpecLookupCtx({ ...specLookupCtx, bp: e.target.value })} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 text-white" /></div>
                          <div><label className="text-[#8CA0B5] block mb-1">Material / Item (ItemCode)</label><input value={specLookupCtx.item} onChange={(e) => setSpecLookupCtx({ ...specLookupCtx, item: e.target.value })} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-white" /></div>
                          <div><label className="text-[#8CA0B5] block mb-1">Dynamic SAP Source</label><input readOnly value="OITT.U_TargetWPY × (1 ± 3%)" className="w-full bg-[#161c22] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-[#4db1ff]" /></div>
                        </div>
                        <table className="w-full border border-[#2e3742]">
                          <thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-2.5 text-left">Priority</th><th className="p-2.5 text-left">Scope Level</th><th className="p-2.5 text-left">Match Key</th><th className="p-2.5 text-left">Resolved Tolerance</th><th className="p-2.5 text-left">Selection</th></tr></thead>
                          <tbody className="divide-y divide-[#25303D]">
                            {[
                              ['1 (Highest)', 'ITEM_BP', `${specLookupCtx.item} × ${specLookupCtx.bp}`, 'ISO 105-C06 >= Grade 4-5 · dE <= 0.65 (CRI)', 'ACTIVE WINNER ✓', 'ok'],
                              ['2', 'ITEM', specLookupCtx.item, 'ISO 105-C06 >= Grade 4.0 · dE <= 0.80', 'Shadowed', 'neutral'],
                              ['3', 'GROUP_BP', `${specLookupCtx.grp} × Buyer`, 'Elongation 140%–165% (SO Dynamic)', 'Fallback Spec', 'neutral'],
                              ['4', 'GROUP', specLookupCtx.grp, 'Elongation 130%–170%', 'Shadowed', 'neutral'],
                              ['5', 'SUPPLIER_ITEM', `${specLookupCtx.sup} × ${specLookupCtx.item}`, 'Shrinkage <= 3.0%', 'Shadowed', 'neutral'],
                              ['6 (Lowest)', 'TEST_DEFAULT', 'Standard Test Master', 'Generic ASTM/ISO Defaults', 'Baseline', 'neutral'],
                            ].map(([p, sc, k, r, st, t]) => <tr key={sc}><td className="p-2.5 font-mono-num">{p}</td><td className="p-2.5 font-semibold text-white">{sc}</td><td className="p-2.5 font-mono-num text-[#4db1ff]">{k}</td><td className="p-2.5">{r}</td><td className="p-2.5"><Pill tone={t}>{st}</Pill></td></tr>)}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {planTab === 'sop' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden text-xs">
                        <div className="p-3 bg-[#161c22] border-b border-[#2e3742] flex justify-between items-center">
                          <span className="font-semibold text-white">Controlled Document Library (W12 / M09 · DRAFT → CONTROLLED → RELEASED → OBSOLETE)</span>
                          <Pill tone="warn">Blocks Result Entry Until AckRequired=Y Signed</Pill>
                        </div>
                        <table className="w-full">
                          <thead className="bg-[#161c22] text-[#94A7BA] border-b border-[#2e3742]"><tr><th className="p-3 text-left">Doc ID</th><th className="p-3 text-left">Title</th><th className="p-3 text-left">Rev / State</th><th className="p-3 text-left">Confidential</th><th className="p-3 text-left">Ack Status</th><th className="p-3 text-right">Action</th></tr></thead>
                          <tbody className="divide-y divide-[#25303D]">
                            {sopDocs.map((d) => (
                              <tr key={d.id}>
                                <td className="p-3 font-mono-num text-[#4db1ff]">{d.id}</td><td className="p-3 text-white font-medium">{d.title}</td>
                                <td className="p-3"><Pill tone={d.state === 'RELEASED' ? 'ok' : 'info'}>{d.rev} · {d.state}</Pill></td>
                                <td className="p-3">{d.confidential ? <Pill tone="warn">View-Only Protected 🔒</Pill> : 'Standard'}</td>
                                <td className="p-3">{d.ackedByMe ? <Pill tone="ok">Acknowledged ✓</Pill> : <Pill tone="err">Ack Pending ⚠</Pill>}</td>
                                <td className="p-3 text-right">
                                  {!d.ackedByMe ? <button onClick={() => { setSopDocs((p) => p.map((x) => x.id === d.id ? { ...x, ackedByMe: true } : x)); notifyToast(`Read-acknowledged ${d.id} (${d.rev}). Test entry unlocked!`, 'ok'); }} className="px-3 py-1 rounded bg-[#0070F2] text-white font-semibold">Read &amp; Acknowledge</button> : <span className="text-[#8CA0B5]">Signed by {role.user}</span>}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}

                {activeApp === 'qs23' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <h1 className="font-display text-lg font-bold text-white">Master Inspection Characteristics — MICs (QS23 / F2654)</h1>
                        <p className="text-xs text-[#98A6B5] mt-0.5">S/4HANA target for legacy <b>QC Parameter</b> &amp; <b>Machine Parameter</b> with unique <code>parameter_code</code> keys and tolerance/formula evaluation.</p>
                      </div>
                      <Pill tone="info">Quantitative &amp; Qualitative MICs</Pill>
                    </div>
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden">
                      <table className="w-full text-xs">
                        <thead className="bg-[#161c22] text-[#94A7BA] border-b border-[#2e3742]"><tr><th className="p-3 text-left">MIC Code</th><th className="p-3 text-left">Legacy Module</th><th className="p-3 text-left">Characteristic Type</th><th className="p-3 text-left">Tolerance / Selected Set</th><th className="p-3 text-left">Target UoM</th></tr></thead>
                        <tbody className="divide-y divide-[#25303D]">
                          <tr><td className="p-3 font-mono-num text-[#4db1ff]">MIC-GSM</td><td className="p-3">QC Parameter</td><td className="p-3">Quantitative</td><td className="p-3 font-mono-num">BW 185.0 – 195.0</td><td className="p-3">GSM</td></tr>
                          <tr><td className="p-3 font-mono-num text-[#4db1ff]">MIC-WATER</td><td className="p-3">QC Parameter</td><td className="p-3">Qualitative (Cat 1)</td><td className="p-3">Selected Set WATER-REP (QS51)</td><td className="p-3">Grade</td></tr>
                          <tr><td className="p-3 font-mono-num text-[#4db1ff]">MIC-CYCTMP</td><td className="p-3">Machine Parameter</td><td className="p-3">In-Process Quantitative</td><td className="p-3 font-mono-num">185.0 – 195.0 (Work Ctr CUT-M02)</td><td className="p-3">°C</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeApp === 'qs41' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <h1 className="font-display text-lg font-bold text-white">Edit Code Groups &amp; Catalogs (QS41 / F2918)</h1>
                        <p className="text-xs text-[#98A6B5] mt-0.5">S/4HANA Catalogs unify <b>Reject Reasons</b> (Cat 9), <b>NCR Types/Reg/Actions</b> (Cat D/E/2/8), and server Curated Data Sources (closing <code>GET /api/exec-query</code>).</p>
                      </div>
                      <Pill tone="ok">exec-query Permanently Removed</Pill>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-2.5 text-xs">
                        <div className="font-semibold uppercase tracking-wider text-[#94A7BA]">Defect &amp; Notification Code Groups (QS41)</div>
                        <table className="w-full">
                          <thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-2 text-left">Catalog</th><th className="p-2 text-left">Group / Code</th><th className="p-2 text-left">Legacy Menu Mapped</th></tr></thead>
                          <tbody className="divide-y divide-[#25303D]">
                            <tr><td className="p-2">Cat 9 (Defects)</td><td className="p-2 font-mono-num text-[#4db1ff]">ZPANEL / DEF-GSM</td><td className="p-2 text-white">Reject Reason Master</td></tr>
                            <tr><td className="p-2">Cat D (Coding)</td><td className="p-2 font-mono-num text-[#4db1ff]">ZQN / Q1·Q2·Q3</td><td className="p-2 text-white">NCR Type Master</td></tr>
                            <tr><td className="p-2">Cat E (Location)</td><td className="p-2 font-mono-num text-[#4db1ff]">ZLOC / CANOPY-SEAM</td><td className="p-2 text-white">NCR Registration Master</td></tr>
                            <tr><td className="p-2">Cat 2 &amp; 8 (Tasks)</td><td className="p-2 font-mono-num text-[#4db1ff]">ZACT / RE-SORT-100</td><td className="p-2 text-white">NCR Actions Master</td></tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-2.5 text-xs">
                        <div className="font-semibold uppercase tracking-wider text-[#94A7BA]">Safe Whitelisted Data Sources (Closes D-SEC-01)</div>
                        <table className="w-full">
                          <thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-2 text-left">Source Key</th><th className="p-2 text-left">S/4HANA / DB View</th><th className="p-2 text-left">Raw SQL?</th></tr></thead>
                          <tbody className="divide-y divide-[#25303D]">
                            <tr><td className="p-2 font-mono-num text-[#4db1ff]">SRC_ACTIVE_SUPPLIERS</td><td className="p-2 text-white">ocrd_qc_vendors</td><td className="p-2"><Pill tone="ok">Blocked ✗</Pill></td></tr>
                            <tr><td className="p-2 font-mono-num text-[#4db1ff]">SRC_WORK_CENTERS</td><td className="p-2 text-white">CRHD / qc_machine_master</td><td className="p-2"><Pill tone="ok">Blocked ✗</Pill></td></tr>
                            <tr><td className="p-2 font-mono-num text-[#4db1ff]">SRC_STORAGE_LOCS</td><td className="p-2 text-white">T001L / sap_owhs_mirror</td><td className="p-2"><Pill tone="ok">Blocked ✗</Pill></td></tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {activeApp === 'qs51' && (
                  <div className="space-y-4 max-w-6xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <h1 className="font-display text-lg font-bold text-white">Edit Selected Sets — Explicit Code Valuation (QS51 · R-MST-04)</h1>
                        <p className="text-xs text-[#98A6B5] mt-0.5">S/4HANA Selected Set valuation replaces legacy <b>QC List Value</b> where highest auto-increment ID falsely meant FAIL (<code>D-FUN-02</code>).</p>
                      </div>
                      <Pill tone="ok">Explicit PASS / FAIL / INFO</Pill>
                    </div>
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-3 text-xs">
                      <div className="flex gap-2">
                        <input value={newSelLabel} onChange={(e) => setNewSelLabel(e.target.value)} placeholder="Add Code Value (e.g. Grade 1 Pinholes)" className="flex-1 bg-[#12171c] border border-[#2e3742] rounded px-3 py-1.5 text-white" />
                        <select value={newSelVal} onChange={(e) => setNewSelVal(e.target.value)} className="bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 text-white"><option>PASS</option><option>FAIL</option><option>INFO</option></select>
                        <button onClick={() => { if (!newSelLabel.trim()) return; setSelVals([...selVals, { id: 101 + selVals.length, set: 'WATER-REP', label: newSelLabel.trim(), val: newSelVal }]); setNewSelLabel(''); notifyToast(`Added ${newSelVal} code to Selected Set WATER-REP!`, 'ok'); }} className="px-3.5 py-1.5 rounded bg-[#0070F2] text-white font-semibold">+ Add Code</button>
                      </div>
                      <table className="w-full">
                        <thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-2.5 text-left">ID</th><th className="p-2.5 text-left">Selected Set</th><th className="p-2.5 text-left">Code Description</th><th className="p-2.5 text-left">Explicit S/4 Valuation</th></tr></thead>
                        <tbody className="divide-y divide-[#25303D]">
                          {selVals.map((v) => <tr key={v.id}><td className="p-2.5 font-mono-num">{v.id}</td><td className="p-2.5 font-mono-num text-[#4db1ff]">{v.set}</td><td className="p-2.5 text-white">{v.label}</td><td className="p-2.5"><Pill tone={v.val === 'PASS' ? 'ok' : v.val === 'FAIL' ? 'err' : 'info'}>{v.val}</Pill></td></tr>)}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeApp === 'qdv2' && (
                  <div className="space-y-4 max-w-6xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <h1 className="font-display text-lg font-bold text-white">Change Sampling Procedure &amp; ISO 2859-1 AQL Scheme (QDV2 / QDP1)</h1>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Unifies <b>QC Item Sample Qty Mapping</b> (<code>100</code> Fixed vs. <code>200</code> Percentage — fixing multiplier bug), <b>AQL Master</b>, and <b>AQL Sampling Plan</b>.</p>
                      </div>
                      <Pill tone="info">QDP1 General Level II · AQL 2.5</Pill>
                    </div>
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-3 text-xs">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div><label className="text-[#8CA0B5] block mb-1">Sampling Mode (QDV1)</label><select value={sampleMode} onChange={(e) => setSampleMode(e.target.value)} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 text-white"><option>Percentage (200)</option><option>Fixed Quantity (100)</option><option>ISO 2859-1 (AQL 2.5)</option></select></div>
                        <div><label className="text-[#8CA0B5] block mb-1">Lot Size</label><input type="number" value={sampleLot} onChange={(e) => setSampleLot(Number(e.target.value))} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-white" /></div>
                        <div><label className="text-[#8CA0B5] block mb-1">{sampleMode.includes('Percentage') ? '% Rate' : 'Fixed / AQL Factor'}</label><input type="number" value={sampleVal} onChange={(e) => setSampleVal(Number(e.target.value))} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-white" /></div>
                      </div>
                      <div className="p-3 rounded-lg bg-[#12171c] border border-[#2e3742] flex justify-between items-center">
                        <span className="text-[#98A6B5]">Computed S/4HANA Inspection Sample Size:</span>
                        <span className="font-mono-num text-lg font-bold text-[#4db1ff]">{sampleMode.includes('Percentage') ? Math.ceil((sampleLot * sampleVal) / 100) : sampleMode.includes('ISO') ? (sampleLot <= 500 ? '50 (Ac 3 / Re 4)' : '80 (Ac 5 / Re 6)') : sampleVal} PCS</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeApp === 'mm02' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <h1 className="font-display text-lg font-bold text-white">Material QM View, Warehouse/SLoc, Equipment/PRT &amp; Shift Master (MM02 / OP4A)</h1>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Consolidates 7 legacy Masters: <b>Item</b>, <b>Warehouse Master/Mapping</b>, <b>Machine</b> (IE01/CR01), <b>Mold</b> (PRT), <b>Formulation</b> (C201), and both duplicate <b>Shift Masters</b> (OP4A).</p>
                      </div>
                      <Pill tone="ok">Single Overnight Shift Master</Pill>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-3">
                        <div className="font-semibold uppercase tracking-wider text-[#94A7BA]">Overnight Shift Definition (OP4A · Fixes D-FUN-07)</div>
                        <div className="grid grid-cols-3 gap-2.5 items-end">
                          <div><label className="text-[#8CA0B5] block mb-1">Start</label><input type="time" value={shiftStart} onChange={(e) => setShiftStart(e.target.value)} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2 py-1.5 font-mono-num text-white" /></div>
                          <div><label className="text-[#8CA0B5] block mb-1">End</label><input type="time" value={shiftEnd} onChange={(e) => setShiftEnd(e.target.value)} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2 py-1.5 font-mono-num text-white" /></div>
                          <div className="p-2 rounded bg-[#12171c] border border-[#2e3742] font-mono-num text-white">
                            {(() => {
                              const [sh, sm] = shiftStart.split(':').map(Number); const [eh, em] = shiftEnd.split(':').map(Number);
                              let diff = (eh * 60 + em) - (sh * 60 + sm); const ov = diff <= 0; if (ov) diff += 1440;
                              return `${(diff / 60).toFixed(1)}h ${ov ? '🌙 +1d' : ''}`;
                            })()}
                          </div>
                        </div>
                      </div>
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-2">
                        <div className="font-semibold uppercase tracking-wider text-[#94A7BA]">Material Master QM Setup (QMAT · Replaces U_QCAllowItem)</div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="p-2.5 rounded bg-[#12171c] border border-[#2e3742]"><div className="text-[#4db1ff] font-mono-num">RM-FAB-881</div><div className="text-white font-semibold mt-0.5">Origin 01 · Active ✓</div></div>
                          <div className="p-2.5 rounded bg-[#12171c] border border-[#2e3742]"><div className="text-[#4db1ff] font-mono-num">CUT-M02 / MOLD-3F</div><div className="text-white font-semibold mt-0.5">Equipment + 8-Cav PRT ✓</div></div>
                        </div>
                      </div>
                    </div>

                    {/* Instrument Calibration Registry & Hard Block (GAP-03 Sec 5.27) */}
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden text-xs">
                      <div className="p-3 bg-[#161c22] border-b border-[#2e3742] flex flex-wrap justify-between items-center gap-2">
                        <span className="font-semibold text-white">Instrument Calibration Registry &amp; Impact Guard (NQC_M_INSTRUMENT / _CAL · BlockWhenOverdue=Y)</span>
                        <button onClick={() => {
                          setInstruments((prev) => prev.map((x, i) => i === 0 ? { ...x, status: 'FAILED', impactedReadings: 14 } : x));
                          notifyToast('CALIBRATION_FAILED triggered on INST-SPEC-01 → 14 prior readings since last valid cal flagged for QA review!', 'err');
                        }} className="px-2.5 py-1 rounded bg-rose-600/25 border border-rose-500/40 text-rose-200 font-semibold">Simulate CALIBRATION_FAILED Impact</button>
                      </div>
                      <table className="w-full">
                        <thead className="bg-[#161c22] text-[#94A7BA] border-b border-[#2e3742]"><tr><th className="p-2.5 text-left">Gauge ID</th><th className="p-2.5 text-left">Instrument Name</th><th className="p-2.5 text-left">Category / Range</th><th className="p-2.5 text-left">Due Date</th><th className="p-2.5 text-left">CalStatus</th><th className="p-2.5 text-left">Entry Enforcement / Retroactive Flag</th></tr></thead>
                        <tbody className="divide-y divide-[#25303D]">
                          {instruments.map((inst) => (
                            <tr key={inst.id}>
                              <td className="p-2.5 font-mono-num text-[#4db1ff]">{inst.id}</td><td className="p-2.5 text-white font-medium">{inst.name}</td>
                              <td className="p-2.5">{inst.type} ({inst.range})</td><td className="p-2.5 font-mono-num">{inst.due}</td>
                              <td className="p-2.5"><Pill tone={inst.status === 'VALID' ? 'ok' : inst.status === 'DUE' ? 'warn' : 'err'}>{inst.status}</Pill></td>
                              <td className="p-2.5">{inst.status === 'OVERDUE' ? <span className="text-rose-300 font-semibold">Hard-Blocked in M07/M20 ✗</span> : inst.impactedReadings > 0 ? <span className="text-rose-300 font-semibold">⚠ {inst.impactedReadings} readings flagged for impact review!</span> : <span className="text-emerald-300">Allowed in F1685 / Lab ✓</span>}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* ==================== 2. GOODS MOVEMENT & TRANSFERS (MIGO / F1077) ==================== */}
                {activeApp === 'migo' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <h1 className="font-display text-lg font-bold text-white">Post Goods Movement &amp; Auto-Lot ERP Sync (MIGO · 101 / 501 / 651)</h1>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Retires manual <b>GRPO</b>, <b>Production Order</b>, <b>RFP</b> &amp; <b>Sales Return</b> sync screens. S/4HANA creates Inspection Lots automatically; B1 Add-On runs scheduled 4-min delta sync.</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => notifyToast('SAP Prerequisite Check PASSED: QALS/MIGO or B1 RFPQR & QCPORESULTS healthy.', 'ok')} className="px-3 py-1.5 rounded bg-[#232b34] border border-[#394759] text-xs font-semibold">Check UDF/UDO Health</button>
                        <button onClick={() => { setSyncRuns([{ id: 'RUN-' + (905 + syncRuns.length), ts: new Date().toISOString().slice(11, 19) + ' UTC', obj: 'Manual Trigger (MIGO 101 / CO01 / VL01N)', delta: '+2 lots', ms: '340ms', state: 'SYNCED' }, ...syncRuns]); notifyToast('Synced 2 new ERP documents & created Inspection Lots!', 'ok'); }} className="px-3.5 py-1.5 rounded bg-[#0070F2] text-white text-xs font-semibold">Run Delta Sync</button>
                      </div>
                    </div>
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden">
                      <table className="w-full text-xs">
                        <thead className="bg-[#161c22] text-[#94A7BA] border-b border-[#2e3742]"><tr><th className="p-3 text-left">Run ID</th><th className="p-3 text-left">Timestamp</th><th className="p-3 text-left">S/4HANA Trigger / B1 Object</th><th className="p-3 text-left">Lots Generated</th><th className="p-3 text-left">Latency</th><th className="p-3 text-left">Status</th></tr></thead>
                        <tbody className="divide-y divide-[#25303D]">
                          {syncRuns.map((r) => <tr key={r.id}><td className="p-3 font-mono-num text-[#4db1ff]">{r.id}</td><td className="p-3 font-mono-num">{r.ts}</td><td className="p-3 text-white">{r.obj}</td><td className="p-3 font-mono-num">{r.delta}</td><td className="p-3 font-mono-num">{r.ms}</td><td className="p-3"><Pill tone="ok">{r.state}</Pill></td></tr>)}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeApp === 'f1077' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <h1 className="font-display text-lg font-bold text-white">Material Documents &amp; QC Transfer Notes Outbox (F1077 · OWTR)</h1>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Combines <b>Stock Transfers</b> &amp; <b>QC Transfer Notes</b>. Native S/4HANA Usage Decision posts atomic Mvt 321/350/331; B1 Outbox provides idempotent retries.</p>
                      </div>
                      <Pill tone="info">Idempotent Worker: ACTIVE</Pill>
                    </div>
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden">
                      <table className="w-full text-xs">
                        <thead className="bg-[#161c22] text-[#94A7BA] border-b border-[#2e3742]"><tr><th className="p-3 text-left">TN / Outbox</th><th className="p-3 text-left">QC Doc · Lot</th><th className="p-3 text-left">SAP Action / Movement</th><th className="p-3 text-left">SLoc Move</th><th className="p-3 text-left">Qty</th><th className="p-3 text-left">Status</th><th className="p-3 text-left">Reference / Error</th><th className="p-3 text-right">Action</th></tr></thead>
                        <tbody className="divide-y divide-[#25303D]">
                          {outbox.map((row) => (
                            <tr key={row.id}>
                              <td className="p-3 font-mono-num text-[#4db1ff]">{row.tn}</td><td className="p-3 font-mono-num text-white">{row.docNo}</td><td className="p-3 text-[#C8D1DB]">{row.target}</td><td className="p-3 font-mono-num">{row.whs}</td><td className="p-3 font-mono-num">{row.qty}</td>
                              <td className="p-3"><Pill tone={row.status === 'POSTED' ? 'ok' : row.status === 'POST_FAILED' ? 'err' : 'warn'}>{row.status}</Pill></td>
                              <td className="p-3 text-[11px] max-w-xs">{row.status === 'POST_FAILED' ? <span className="text-rose-300">{row.err}</span> : row.sapDoc}</td>
                              <td className="p-3 text-right">{row.status !== 'POSTED' && <button onClick={() => handleRetryOutbox(row)} className="px-2.5 py-1 rounded bg-[#0070F2] hover:bg-[#1B80F5] text-white font-semibold">Re-post Now</button>}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* ==================== 3. QUALITY TECHNICIAN (F2343 / F1685) ==================== */}
                {activeApp === 'f2343' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <h1 className="font-display text-lg font-bold text-white">Manage Inspection Lots (F2343 / QA32)</h1>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Unified S/4HANA Inspection Queue replacing 5 legacy menu queues: <b>01 (ICI)</b>, <b>03 (IPI &amp; SQI)</b>, <b>04 (FGI)</b>, and <b>06 (SRI)</b>.</p>
                      </div>
                      <div className="flex gap-1.5">
                        {[['ALL', 'All Origins'], ['01', '01 · ICI'], ['03', '03 · SQI/IPI'], ['04', '04 · FGI'], ['06', '06 · SRI']].map(([k, l]) => (
                          <button key={k} onClick={() => setLotFilter(k)} className={`px-2.5 py-1.5 rounded text-xs font-semibold border ${lotFilter === k ? 'bg-[#0070F2] text-white border-[#0070F2]' : 'bg-[#232b34] text-[#C8D1DB] border-[#394759]'}`}>{l}</button>
                        ))}
                      </div>
                    </div>
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden">
                      <table className="w-full text-xs">
                        <thead className="bg-[#161c22] text-[#94A7BA] border-b border-[#2e3742]"><tr><th className="p-3 text-left">Inspection Lot</th><th className="p-3 text-left">Origin / Legacy</th><th className="p-3 text-left">ERP Source</th><th className="p-3 text-left">Material &amp; Batch</th><th className="p-3 text-left">MIC Progress (O/R/A)</th><th className="p-3 text-left">Status</th><th className="p-3 text-left">Connected Gate</th></tr></thead>
                        <tbody className="divide-y divide-[#25303D]">
                          {[
                            { orig: '01', lot: '10000004201', doc: 'ICI-00042', src: 'GRPO #5001', mat: 'RM-FAB-881 (1,000 M)', bar: [1, 0, 2], st: 'PENDING_UD', tone: 'warn', gate: '→ Feeds Gate 1 (PNL-001)', mode: 'process' },
                            { orig: '03', lot: '30000001801', doc: 'SQI-00018', src: 'PO #10482 (Op 0010)', mat: 'FG-UMB-3F01 (Shift S1)', bar: [0, 0, 5], st: 'UD_ACCEPTED', tone: 'ok', gate: '✓ Unlocks Gates 1–3', mode: 'machine' },
                            { orig: '04', lot: '40000002001', doc: 'FGI-00020', src: 'RFP #3091 (Mvt 101)', mat: 'FG-UMB-3F01 (475 PCS)', bar: [0, 0, 4], st: 'AUTO-SYNCED', tone: 'ok', gate: '← From Gate 3 (END-001)', mode: 'process' },
                            { orig: '06', lot: '60000000901', doc: 'SRI-00009', src: 'Return #714 (Mvt 651)', mat: 'FG-UMB-3F01 (12 PCS)', bar: [0, 1, 2], st: 'FAIL · 8D CAPA', tone: 'err', gate: '🔍 Reverse Gate Trace', mode: 'process' },
                          ].filter((r) => lotFilter === 'ALL' || r.orig === lotFilter).map((r) => (
                            <tr key={r.lot} onClick={() => { setRecMode(r.mode); setActiveApp('f1685'); }} className="hover:bg-[#232b34] cursor-pointer">
                              <td className="p-3 font-mono-num font-semibold text-[#4db1ff]">{r.lot} <span className="text-[#7F91A4]">({r.doc})</span></td>
                              <td className="p-3"><Pill tone="info">Origin {r.orig}</Pill></td><td className="p-3 font-mono-num">{r.src}</td><td className="p-3">{r.mat}</td>
                              <td className="p-3"><SegBar o={r.bar[0]} r={r.bar[1]} a={r.bar[2]} /></td><td className="p-3"><Pill tone={r.tone}>{r.st}</Pill></td>
                              <td className="p-3 text-purple-300">{r.gate}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeApp === 'f1685' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-start gap-3">
                      <div>
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <h1 className="font-display text-lg font-bold text-white">Record Inspection Results (F1685 / QE51N)</h1>
                          <Pill tone={recMode === 'process' ? (autoLineStatus === 'PASS' ? 'ok' : 'err') : (mqcStatus === 'PASS' ? 'ok' : 'err')}>
                            Auto Line Status: {recMode === 'process' ? autoLineStatus : mqcStatus}
                          </Pill>
                        </div>
                        <p className="text-xs text-[#98A6B5] mt-1">Unified Parameter Recording for <b>Process QC</b> (ICI/FGI/SRI) &amp; <b>Machine QC</b> (IPI/SQI) + embedded Clean-Core <b>QC Inspector Batch-Split Popup</b>.</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button onClick={() => setRecMode('process')} className={`px-3 py-1.5 rounded text-xs font-semibold border ${recMode === 'process' ? 'bg-[#0070F2] text-white border-[#0070F2]' : 'bg-[#232b34] text-[#C8D1DB] border-[#394759]'}`}>Process QC (Lot 10000004201)</button>
                        <button onClick={() => setRecMode('machine')} className={`px-3 py-1.5 rounded text-xs font-semibold border ${recMode === 'machine' ? 'bg-[#0070F2] text-white border-[#0070F2]' : 'bg-[#232b34] text-[#C8D1DB] border-[#394759]'}`}>Machine QC (Lot 30000001801)</button>
                        <button onClick={() => { setTestAttempt(testAttempt + 1); setFailedOnlyMode(true); notifyToast(`Spawned immutable Re-Test Attempt #${testAttempt + 1} (Original check locked; Failed-Only mode ON).`, 'info'); }} className="px-3 py-1.5 rounded bg-purple-500/20 border border-purple-500/40 text-purple-200 text-xs font-semibold">↻ Re-Test Attempt #{testAttempt} ({failedOnlyMode ? 'Failed-Only' : 'All'})</button>
                        <button onClick={() => setMarkupModalOpen(true)} className="px-3 py-1.5 rounded bg-cyan-500/20 border border-cyan-500/40 text-cyan-200 text-xs font-semibold flex items-center gap-1.5"><Icon name="camera" className="w-3.5 h-3.5" />Image Markup ({markupAnnotations.length})</button>
                        <button onClick={() => setInspPopupOpen(true)} className="px-3 py-1.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-semibold">⏱ Z-Popup: QC Inspector Split</button>
                      </div>
                    </div>

                    {sopDocs.some((s) => s.ackRequired && !s.ackedByMe) && (
                      <div className="bg-amber-950/50 border border-amber-500/50 rounded-xl p-3 flex flex-wrap justify-between items-center gap-2 text-xs">
                        <span className="text-amber-200"><b>SOP Gate (M09):</b> Mandatory controlled SOP <code>SOP-QC-014</code> requires read-acknowledgement before final submission.</span>
                        <button onClick={() => { setActiveApp('qp03'); setPlanTab('sop'); }} className="px-3 py-1 rounded bg-amber-500 text-slate-950 font-bold">Open &amp; Acknowledge SOP →</button>
                      </div>
                    )}

                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="text-[#94A7BA] font-semibold">Active Instrument (M07):</span>
                        <select value={selectedInst} onChange={(e) => {
                          const f = instruments.find((x) => x.id === e.target.value);
                          if (f && (f.status === 'OVERDUE' || f.status === 'FAILED')) return notifyToast(`BLOCKED: ${f.id} is ${f.status}! Select a calibrated VALID/DUE gauge.`, 'err');
                          setSelectedInst(e.target.value); notifyToast(`Selected calibrated gauge ${e.target.value}.`, 'ok');
                        }} className="bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1 text-white font-mono-num">
                          {instruments.map((inst) => <option key={inst.id} value={inst.id}>{inst.id} — {inst.name} [{inst.status}]</option>)}
                        </select>
                      </div>
                      <div className="flex items-center gap-2">
                        <label className="flex items-center gap-1.5 cursor-pointer text-[#C8D1DB]"><input type="checkbox" checked={failedOnlyMode} onChange={(e) => setFailedOnlyMode(e.target.checked)} /><span>Failed-Only Re-Test Mode (`Attempt #{testAttempt}`)</span></label>
                      </div>
                    </div>

                    {recMode === 'process' ? (
                      <>
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4">
                          <div className="flex justify-between items-center mb-2.5">
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#94A7BA]">Stock Split Validation (MIGO / R-INS-03 Enforced)</span>
                            <Pill tone={qtyValid ? 'ok' : 'err'}>{qtyValid ? `Balanced: ${qtySum} / ${lineQtys.qcQty} M` : `INVALID: ${qtySum} > ${lineQtys.qcQty}`}</Pill>
                          </div>
                          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5 text-xs">
                            {[['GRPO Qty', 'received', true], ['QC Qty', 'qcQty', false], ['Approved (321)', 'approved', false], ['Rejected (350)', 'rejected', false], ['Rework', 'rework', false], ['Damaged (553)', 'damaged', false]].map(([lbl, key, ro]) => (
                              <div key={key}><label className="block text-[10.5px] text-[#8CA0B5] mb-1">{lbl}</label><input type="number" readOnly={ro} value={lineQtys[key]} onChange={(e) => setLineQtys({ ...lineQtys, [key]: e.target.value })} className={`w-full rounded px-2.5 py-1.5 font-mono-num border ${ro ? 'bg-[#161c22] border-[#25303D] text-[#98A6B5]' : 'bg-[#12171c] border-[#2e3742] focus:border-[#4db1ff] text-white'}`} /></div>
                            ))}
                          </div>
                        </div>

                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden">
                          <div className="p-3 bg-[#161c22] border-b border-[#2e3742] flex justify-between items-center text-xs">
                            <span className="font-semibold text-white">MIC Readings (Change GSM to 180 or pick Grade 2 to watch Auto-FAIL!)</span>
                            <button onClick={() => setCoaModalOpen(true)} className="px-2.5 py-1 rounded bg-[#232b34] border border-[#394759] hover:border-[#4db1ff] flex items-center gap-1.5"><Icon name="printer" className="w-3.5 h-3.5" />COA PDF</button>
                          </div>
                          <table className="w-full text-xs">
                            <thead className="bg-[#161c22] text-[#94A7BA] border-b border-[#2e3742]"><tr><th className="p-3 text-left">MIC Code</th><th className="p-3 text-left">Characteristic</th><th className="p-3 text-left">Spec (6-Lv)</th><th className="p-3 text-left">Measured</th><th className="p-3 text-left">Abs / % Tol Dev</th><th className="p-3 text-left">Server Calc</th><th className="p-3 text-left">Override</th></tr></thead>
                            <tbody className="divide-y divide-[#25303D]">
                              {evaluatedReadings.map((r, idx) => {
                                const roPass = failedOnlyMode && r.calc === 'PASS';
                                const devTxt = r.type === 'Number' && !isNaN(parseFloat(r.val)) ? (() => { const n = parseFloat(r.val); const tgt = (r.min + r.max) / 2; const half = Math.max(1, (r.max - r.min) / 2); return `${(n - tgt >= 0 ? '+' : '') + (n - tgt).toFixed(1)} (${Math.round(Math.abs(n - tgt) / half * 100)}%)`; })() : 'Discrete Grade';
                                return (
                                <tr key={r.id} className={roPass ? 'opacity-65' : ''}>
                                  <td className="p-3 font-mono-num text-[#4db1ff]">{r.code}</td><td className="p-3 text-white font-medium">{r.name} {roPass && <Pill tone="ok">Carried R/O</Pill>}</td><td className="p-3 font-mono-num">{r.cond} ({r.uom})</td>
                                  <td className="p-3">{r.type === 'Number' ? <input disabled={roPass} value={r.val} onChange={(e) => { const n = [...readings]; n[idx].val = e.target.value; setReadings(n); }} className="w-28 bg-[#12171c] border border-[#2e3742] rounded px-2 py-1 font-mono-num text-white disabled:opacity-50" /> : <select disabled={roPass} value={r.val} onChange={(e) => { const n = [...readings]; n[idx].val = e.target.value; setReadings(n); }} className="bg-[#12171c] border border-[#2e3742] rounded px-2 py-1 text-white disabled:opacity-50">{r.options.map((o) => <option key={o.label}>{o.label}</option>)}</select>}</td>
                                  <td className="p-3 font-mono-num text-[#C8D1DB]">{devTxt}</td>
                                  <td className="p-3"><Pill tone={r.calc === 'PASS' ? 'ok' : 'err'}>{r.calc}</Pill></td>
                                  <td className="p-3"><select value={r.override} onChange={(e) => { const n = [...readings]; n[idx].override = e.target.value; setReadings(n); }} className="bg-[#12171c] border border-[#2e3742] rounded px-2 py-1 text-[#C8D1DB]"><option value="">No Override</option><option value="PASS">Force PASS</option><option value="FAIL">Force FAIL</option></select></td>
                                </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </>
                    ) : (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-3 text-xs">
                        <div className="flex flex-wrap justify-between items-center gap-2">
                          <div className="text-white font-semibold">Machine Inspection Point ({mqcType} · PO #10482 · Fixed D-INT-01: PASS → SAP 'PASS')</div>
                          <div className="flex gap-2">
                            <select value={mqcType} onChange={(e) => setMqcType(e.target.value)} className="bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1 text-white"><option value="SQI">SQI (Op 0010 Lock)</option><option value="IPI">IPI (Hourly Shift)</option></select>
                            <button onClick={() => { const n = mqcStatus === 'PASS' ? 'FAIL' : 'PASS'; setMqcStatus(n); notifyToast(`QCPORESULTS Payload Result set to '${n}' (D-INT-01 fixed).`, n === 'PASS' ? 'ok' : 'warn'); }} className="px-3 py-1 rounded bg-[#0070F2] text-white font-semibold">Toggle SAP Enum ({mqcStatus})</button>
                          </div>
                        </div>
                        <table className="w-full border border-[#2e3742]">
                          <thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-2.5 text-left">Cavity (PRT)</th><th className="p-2.5 text-left">Weight</th><th className="p-2.5 text-left">Visual</th><th className="p-2.5 text-left">Rej</th><th className="p-2.5 text-left">Status (Toggle)</th></tr></thead>
                          <tbody className="divide-y divide-[#25303D]">
                            {mqcCavities.map((c, idx) => <tr key={c.cav}><td className="p-2.5 font-mono-num text-[#4db1ff]">{c.cav}</td><td className="p-2.5">{c.weight}</td><td className="p-2.5">{c.dim}</td><td className="p-2.5 font-mono-num">{c.rej}</td><td className="p-2.5"><button onClick={() => { const u = [...mqcCavities]; u[idx] = { ...c, status: c.status === 'PASS' ? 'FAIL' : 'PASS' }; setMqcCavities(u); }}><Pill tone={c.status === 'PASS' ? 'ok' : 'err'}>{c.status}</Pill></button></td></tr>)}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}

                {/* ==================== 4. QUALITY ENGINEER & 8D CAPA (QA11 / F0862 & QM01 / F4536) ==================== */}
                {activeApp === 'qa11' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <h1 className="font-display text-lg font-bold text-white">Manage Usage Decisions &amp; My Inbox Approvals (QA11 / F0862)</h1>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Sequential Flexible Workflow (Doc <code>103–107</code> &amp; <code>120–122</code>) + Atomic UD Stock Posting (321/350/331) + <b>Print COA PDF inside Lot</b>.</p>
                      </div>
                      <button onClick={() => setCoaModalOpen(true)} className="px-3.5 py-1.5 rounded bg-[#0070F2] text-white text-xs font-semibold flex items-center gap-1.5"><Icon name="printer" className="w-3.5 h-3.5" />Print Inspection COA (PDF)</button>
                    </div>
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden">
                      <table className="w-full text-xs">
                        <thead className="bg-[#161c22] text-[#94A7BA] border-b border-[#2e3742]"><tr><th className="p-3 text-left">Document / Lot</th><th className="p-3 text-left">Workflow Scenario</th><th className="p-3 text-left">Originator</th><th className="p-3 text-left">Quorum / Stage</th><th className="p-3 text-left">UD / Summary</th><th className="p-3 text-right">Decision</th></tr></thead>
                        <tbody className="divide-y divide-[#25303D]">
                          {inbox.length === 0 ? <tr><td colSpan={6} className="p-6 text-center text-[#98A6B5]">All Usage Decisions &amp; Workflow approvals cleared.</td></tr> : inbox.map((i) => (
                            <tr key={i.id} className="hover:bg-[#232b34]/60">
                              <td className="p-3 font-mono-num text-[#4db1ff] cursor-pointer hover:underline" onClick={() => setActiveApp(i.targetApp)}>{i.docNo}</td>
                              <td className="p-3"><Pill tone={i.failFlag ? 'warn' : 'info'}>{i.type}</Pill></td><td className="p-3 text-white">{i.orig}</td><td className="p-3">{i.stage}</td><td className="p-3 text-[#98A6B5]">{i.summary}</td>
                              <td className="p-3 text-right space-x-1.5 whitespace-nowrap">
                                <button onClick={() => handleInboxAction(i, 'Approve')} className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-semibold">Accept UD</button>
                                <button onClick={() => handleInboxAction(i, 'Reject')} className="px-2.5 py-1 rounded bg-rose-600/80 hover:bg-rose-600 text-white font-semibold">Reject</button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeApp === 'z_batch' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <div className="flex items-center gap-2"><h1 className="font-display text-lg font-bold text-white">7-State Batch Control Console &amp; Special Approvals (W19–21 · W34 · SP-QC-04)</h1><Pill tone="purple">OBTN &amp; OWHS Lock Mirror</Pill></div>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Enforces P/A/S/C/H/R/Q batch states (SP-QC-08), Product-Type Special Approvals restricted to named DispatchSection (SP-QC-04), time-boxed ≤7d TRF Overlap (W34), and <b>5-Member Committee</b> Release from Reject/Quarantine (SP-QC-07).</p>
                      </div>
                      <div className="flex flex-wrap gap-1.5 text-xs">
                        {[['console', '7-State Console (W19 / M15)'], ['special', 'Special Approval (W21 · R10)'], ['cond', 'Conditional TRF Overlap (W34)'], ['committee', 'Reject Release & Cancel (W20 · BCH-04)']].map(([k, l]) => (
                          <button key={k} onClick={() => setBatchTab(k)} className={`px-3 py-1.5 rounded font-semibold border ${batchTab === k ? 'bg-[#0070F2] text-white border-[#0070F2]' : 'bg-[#232b34] text-[#C8D1DB] border-[#394759]'}`}>{l}</button>
                        ))}
                      </div>
                    </div>

                    {batchTab === 'console' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden text-xs">
                        <div className="p-3 bg-[#161c22] border-b border-[#2e3742] flex justify-between items-center">
                          <span className="font-semibold text-white">Live Batch Registry (NQC_T_BATCH_QC ↔ SAP OBTN.Status + U_NQC_WhsClass)</span>
                          <Pill tone="info">Manual OBTN Edits Blocked by SP-QC-08</Pill>
                        </div>
                        <table className="w-full">
                          <thead className="bg-[#161c22] text-[#94A7BA] border-b border-[#2e3742]"><tr><th className="p-3 text-left">Batch / Lot</th><th className="p-3 text-left">Material</th><th className="p-3 text-left">Warehouse Class</th><th className="p-3 text-left">Qty</th><th className="p-3 text-left">QC Status</th><th className="p-3 text-left">SAP Rule / Lock</th><th className="p-3 text-right">Action</th></tr></thead>
                          <tbody className="divide-y divide-[#25303D]">
                            {batches.map((b, i) => (
                              <tr key={b.batch}>
                                <td className="p-3 font-mono-num text-[#4db1ff]">{b.batch}</td><td className="p-3 text-white">{b.item}</td><td className="p-3 font-mono-num">{b.whs}</td><td className="p-3 font-mono-num">{b.qty}</td>
                                <td className="p-3"><Pill tone={b.status === 'A' ? 'ok' : b.status === 'H' || b.status === 'R' ? 'err' : b.status === 'S' || b.status === 'C' ? 'warn' : 'info'}>Status {b.status}</Pill></td>
                                <td className="p-3 text-[#C8D1DB]">{b.restriction}</td>
                                <td className="p-3 text-right space-x-1.5 whitespace-nowrap">
                                  <button onClick={() => { const next = [...batches]; next[i] = { ...b, status: 'H', restriction: 'DO NOT USE · Bilingual Notice R05 Printed' }; setBatches(next); notifyToast(`Ad-Hoc HOLD placed on ${b.batch} (SAP OBTN Locked + R05 printed)!`, 'err'); }} className="px-2.5 py-1 rounded bg-rose-600/80 text-white font-semibold">Hold (M15)</button>
                                  <button onClick={() => { const next = [...batches]; next[i] = { ...b, status: 'A', restriction: 'Unrestricted Released (OWTR Posted)' }; setBatches(next); notifyToast(`Approved Unhold/Release for ${b.batch}.`, 'ok'); }} className="px-2.5 py-1 rounded bg-emerald-600/80 text-white font-semibold">Release</button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {batchTab === 'special' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-3 text-xs">
                        <div className="flex justify-between items-center"><span className="font-semibold text-white">Product-Type Special Approval Router (SPA-2627-0009 · Status S · R10 Certificate)</span><Pill tone="warn">SP-QC-04 Dispatch Restricted to Weaving Sec W2 Only</Pill></div>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
                          {[['YARN_DYE', 'Dye Master → QA Exec → Prod Mgr ("Both Parties" ALL)', 'Stage 1 Passed'], ['TAPE_DYE', 'Lab HOD → QA HOD → 5-Member Committee (ALL)', 'Active Route ✓'], ['SEW_THRD', 'QA Exec → Packing HOD (Allowed: Finish W3)', 'Template Ready'], ['NYLON', 'QC HOD → Planning → Director', 'Template Ready']].map(([pt, route, st]) => (
                            <div key={pt} className="p-3 rounded-lg bg-[#12171c] border border-[#2e3742] space-y-1.5">
                              <div className="font-mono-num text-[#4db1ff] font-bold">{pt}</div>
                              <div className="text-[#C8D1DB]">{route}</div>
                              <Pill tone={st.includes('Active') ? 'warn' : 'neutral'}>{st}</Pill>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {batchTab === 'cond' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-3 text-xs">
                        <div className="flex justify-between items-center"><span className="font-semibold text-white">Conditional Release — "TRF Overlap" (CRL-2627-0003 · Status C · Valid &lt;= 7 Days)</span><Pill tone="warn">Auto-Hold Triggered on Expiry or Late Lab Fail</Pill></div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <div className="p-3 rounded bg-[#12171c] border border-[#2e3742]"><div className="text-[#8CA0B5]">Batch / Scope</div><div className="text-white font-semibold mt-1">RM-YRN-440-C2 · START_PROD (Weaving)</div></div>
                          <div className="p-3 rounded bg-[#12171c] border border-[#2e3742]"><div className="text-[#8CA0B5]">Pending Lab TRF</div><div className="text-[#4db1ff] font-mono-num mt-1">TRF-2627-0018 (Wash Fastness · ETA 48h)</div></div>
                          <div className="p-3 rounded bg-[#12171c] border border-[#2e3742]"><div className="text-[#8CA0B5]">Approval Rule (ANY_ONE)</div><div className="text-emerald-300 font-semibold mt-1">Approved by QA HOD · Expires 2026-12-19</div></div>
                        </div>
                      </div>
                    )}

                    {batchTab === 'committee' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-3 text-xs">
                        <div className="flex justify-between items-center"><span className="font-semibold text-white">5-Member Committee (ALL Quorum) Release &amp; Acceptance Cancellation (BCH-04)</span><button onClick={() => notifyToast('Acceptance Cancelled (APT-ACC-CANCEL): Original Mini Dispatch immutable, batch reset to P/Locked & Attempt #2 spawned!', 'warn')} className="px-3 py-1.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-200 font-semibold">Simulate BCH-04 Acceptance Cancel</button></div>
                        <div className="grid grid-cols-5 gap-2">
                          {['QA Head (Approved ✓)', 'Production HOD (Approved ✓)', 'Lab HOD (Approved ✓)', 'Technical Mgr (Pending ⏳)', 'Plant Director (Pending ⏳)'].map((m, i) => (
                            <div key={m} className={`p-2.5 rounded border text-center ${i < 3 ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200' : 'bg-[#12171c] border-[#2e3742] text-[#98A6B5]'}`}>{m}</div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeApp === 'qm01' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <h1 className="font-display text-lg font-bold text-white">Quality Notifications, 8D CAPA &amp; Supplier Financial Claims (QM01 / W22 · CMP-02)</h1>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Consolidates <b>NCR</b>, <b>CAR</b>, <b>RCA (D4)</b>, <b>ICA (D5–D7)</b> + Zero-Defective Complaints (PR-F077) + <b>Supplier Financial Claims (NQC_T_SUPP_CLAIM)</b> w/ auto-warning on future GRNs.</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button onClick={() => setCapaTab('capa8d')} className={`px-3 py-1.5 rounded text-xs font-semibold border ${capaTab === 'capa8d' ? 'bg-[#0070F2] text-white border-[#0070F2]' : 'bg-[#232b34] text-[#C8D1DB] border-[#394759]'}`}>8D CAPA Cases ({capaCases.length})</button>
                        <button onClick={() => setCapaTab('claims')} className={`px-3 py-1.5 rounded text-xs font-semibold border ${capaTab === 'claims' ? 'bg-[#0070F2] text-white border-[#0070F2]' : 'bg-[#232b34] text-[#C8D1DB] border-[#394759]'}`}>Supplier Claims &amp; Costing (W22)</button>
                        <button onClick={() => { setCapaCases([{ id: '8D-26-014', type: 'NCR (Q3 · PR-F077)', state: 'D1–D2 Team & Problem', source: 'Lot 10000004201 (ICI-00042)', owner: role.user, rca: 'Pending D4 Root Cause (Zero-Defect Process Alert)', cost: 'LKR 0' }, ...capaCases]); notifyToast('Created Quality Notification 8D-26-014 linked to Lot 10000004201!', 'ok'); }} className="px-3.5 py-1.5 rounded bg-[#0070F2] text-white text-xs font-semibold">+ Create Q-Notification</button>
                      </div>
                    </div>

                    {capaTab === 'capa8d' ? (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden">
                        <table className="w-full text-xs">
                          <thead className="bg-[#161c22] text-[#94A7BA] border-b border-[#2e3742]"><tr><th className="p-3 text-left">8D Case</th><th className="p-3 text-left">S/4 Notification Type</th><th className="p-3 text-left">8D Stage</th><th className="p-3 text-left">FK Lot / Source</th><th className="p-3 text-left">Root Cause (D4)</th><th className="p-3 text-left">Owner</th><th className="p-3 text-left">COPQ</th><th className="p-3 text-right">Advance</th></tr></thead>
                          <tbody className="divide-y divide-[#25303D]">
                            {capaCases.map((c) => (
                              <tr key={c.id}><td className="p-3 font-mono-num text-[#4db1ff]">{c.id}</td><td className="p-3"><Pill tone="purple">{c.type}</Pill></td><td className="p-3"><Pill tone={c.state.includes('Closed') ? 'ok' : 'warn'}>{c.state}</Pill></td><td className="p-3 text-white">{c.source}</td><td className="p-3">{c.rca}</td><td className="p-3">{c.owner}</td><td className="p-3 font-mono-num">{c.cost}</td><td className="p-3 text-right">{c.state !== 'D8 Closed' && <button onClick={() => { setCapaCases((p) => p.map((x) => x.id === c.id ? { ...x, state: 'D8 Closed' } : x)); notifyToast(`${c.id} verified & closed in 8D.`, 'ok'); }} className="px-2.5 py-1 rounded bg-[#232b34] border border-[#394759] text-white">Close 8D →</button>}</td></tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="space-y-3 text-xs">
                        <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-200 flex justify-between items-center">
                          <span><b>GRN Open-Complaint Warning Hook:</b> Next GRPO from <code>C-SUP-104</code> will pop an automatic alert referencing open claim <code>CLM-2627-0012</code>.</span>
                          <button onClick={() => notifyToast('Claim recovery & COPQ synced to Budget Module (/api/qc-copq-cost)!', 'ok')} className="px-3 py-1 rounded bg-rose-600 text-white font-semibold">Sync Claim → Budget API</button>
                        </div>
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden">
                          <table className="w-full">
                            <thead className="bg-[#161c22] text-[#94A7BA] border-b border-[#2e3742]"><tr><th className="p-3 text-left">Claim ID</th><th className="p-3 text-left">Supplier / Case</th><th className="p-3 text-left">Recovery Mode</th><th className="p-3 text-left">Reject Costing Formula Breakdown</th><th className="p-3 text-left">Claim Total</th><th className="p-3 text-left">Status</th></tr></thead>
                            <tbody className="divide-y divide-[#25303D]">
                              <tr><td className="p-3 font-mono-num text-[#4db1ff]">CLM-2627-0012</td><td className="p-3 text-white">C-SUP-104 (8D-26-012)</td><td className="p-3">PI Compensation + Credit Note</td><td className="p-3">Rej Qty (30 M) × Unit Cost + Lab TRF Fee + Sorting Hr</td><td className="p-3 font-mono-num font-bold text-emerald-300">LKR 18,000</td><td className="p-3"><Pill tone="warn">Awaiting Supplier Ack</Pill></td></tr>
                              <tr><td className="p-3 font-mono-num text-[#4db1ff]">CLM-2627-0011</td><td className="p-3 text-white">C-SUP-209 (Cargo Dmg)</td><td className="p-3">Insurance + Replacement PO</td><td className="p-3">2 Damaged Pallets + Repacking Freight</td><td className="p-3 font-mono-num font-bold text-emerald-300">LKR 64,200</td><td className="p-3"><Pill tone="ok">Settled via SAP AP CN</Pill></td></tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* ==================== 5. LABORATORY (QM-LAB ISO 17025 · W14–W18 · M19–M21 · W27) ==================== */}
                {activeApp === 'l01_trf' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <div className="flex items-center gap-2"><h1 className="font-display text-lg font-bold text-white">Lab Requests (TRF / TRX), Inbox Accept/Reject &amp; Sample Receipt (W14–W15 · M19)</h1><Pill tone="purple">ISO 17025 QM-LAB</Pill></div>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Manages Internal TRF &amp; External-Only TRX requests, Buyer Test Rules (NQC_M_BUYER_TEST), ISO/AATCC/ASTM Method locking, physical Sample Rack Storage (M19), 50×25 mm Thermal QR Labels (R04) &amp; Sample Receipt Notes (R09).</p>
                      </div>
                      <div className="flex flex-wrap gap-1.5 text-xs">
                        {[['requests', 'W14 TRF / TRX Queue'], ['inbox', 'W15 Lab Inbox (L01–L04)'], ['buyer', 'Buyer Test Matrix'], ['receipt', 'M19 Sample Receipt & R04 QR']].map(([k, l]) => (
                          <button key={k} onClick={() => setLabTab(k)} className={`px-3 py-1.5 rounded font-semibold border ${labTab === k ? 'bg-[#0070F2] text-white border-[#0070F2]' : 'bg-[#232b34] text-[#C8D1DB] border-[#394759]'}`}>{l}</button>
                        ))}
                      </div>
                    </div>

                    {labTab === 'requests' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden text-xs">
                        <div className="p-3 bg-[#161c22] border-b border-[#2e3742] flex justify-between items-center">
                          <span className="font-semibold text-white">Active Lab Test Requests (NQC_L_REQ)</span>
                          <button onClick={() => {
                            const id = 'TRF-2627-00' + (18 + labRequests.length);
                            setLabRequests([{ id, kind: 'TRF', origin: 'Manual / SMS Request', bp: 'C-BYR-201', item: 'TP-20MM-RED', category: 'CFAST', method: 'AATCC 61', sampleStatus: 'Pending Receipt Scan', tempRh: 'Queued', state: 'PENDING_RECEIPT', performer: 'LAB_INT', tester: 'Unassigned', lightSource: 'D65' }, ...labRequests]);
                            notifyToast(`Created Lab Request ${id} with QR token NQC-QR-${id}!`, 'ok');
                          }} className="px-3 py-1 rounded bg-[#0070F2] text-white font-semibold">+ Raise TRF</button>
                        </div>
                        <table className="w-full">
                          <thead className="bg-[#161c22] text-[#94A7BA] border-b border-[#2e3742]"><tr><th className="p-3 text-left">TRF / TRX</th><th className="p-3 text-left">Source Doc / Lot</th><th className="p-3 text-left">Material &amp; Buyer</th><th className="p-3 text-left">Method / Light</th><th className="p-3 text-left">Rack / Sample Status</th><th className="p-3 text-left">State</th></tr></thead>
                          <tbody className="divide-y divide-[#25303D]">
                            {labRequests.map((r) => (
                              <tr key={r.id} onClick={() => setActiveApp('l02_exec')} className="hover:bg-[#232b34]/60 cursor-pointer">
                                <td className="p-3 font-mono-num text-[#4db1ff]">{r.id} <span className="text-[10px] text-[#7F91A4]">({r.kind})</span></td>
                                <td className="p-3 text-white">{r.origin}</td><td className="p-3">{r.item} · <span className="text-[#98A6B5]">{r.bp}</span></td>
                                <td className="p-3 font-mono-num">{r.method} ({r.lightSource})</td><td className="p-3">{r.sampleStatus}</td>
                                <td className="p-3"><Pill tone={r.state === 'RUNNING' ? 'info' : r.state.includes('PO') ? 'purple' : 'warn'}>{r.state}</Pill></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {labTab === 'inbox' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-3 text-xs">
                        <div className="flex justify-between items-center"><span className="font-semibold text-white">Lab HOD Inbox — Method &amp; Capacity Review (LAB-02)</span><Pill tone="info">ISO / AATCC / ASTM Method Lock</Pill></div>
                        <div className="p-3 rounded-lg bg-[#12171c] border border-[#2e3742] flex flex-wrap justify-between items-center gap-3">
                          <div><div className="font-mono-num text-[#4db1ff] font-bold">TRF-2627-0019 · Woven Tape TP-38MM-NVY</div><div className="text-[#C8D1DB] mt-0.5">Category: COLOUR / GREYSCALE · Method: Spectro ΔE &lt;= 0.8 + ISO 105-A02 · Requested ETA: 24h</div></div>
                          <div className="flex gap-2">
                            <button onClick={() => { setLabRequests((p) => p.map((x) => x.id === 'TRF-2627-0019' ? { ...x, state: 'ACCEPTED', sampleStatus: 'Accepted · Assigned Rack A1' } : x)); notifyToast('Accepted TRF-2627-0019 & locked ISO 105-A02 method.', 'ok'); }} className="px-3 py-1.5 rounded bg-emerald-600 text-white font-semibold">Accept w/ Method ✓</button>
                            <button onClick={() => notifyToast('Rejected TRF with structured reason L02: Insufficient Sample Qty (4 cones needed).', 'err')} className="px-3 py-1.5 rounded bg-rose-600/80 text-white font-semibold">Reject (L01–L04)</button>
                          </div>
                        </div>
                      </div>
                    )}

                    {labTab === 'buyer' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden text-xs">
                        <div className="p-3 bg-[#161c22] border-b border-[#2e3742] font-semibold text-white">Customer / Buyer Protocol Matrix (NQC_M_BUYER_TEST · Dynamic CardCode Rules)</div>
                        <table className="w-full">
                          <thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-2.5 text-left">Buyer (CardCode)</th><th className="p-2.5 text-left">Item / Group</th><th className="p-2.5 text-left">Mandatory Method</th><th className="p-2.5 text-left">Trigger Frequency</th><th className="p-2.5 text-left">Manual Doc</th></tr></thead>
                          <tbody className="divide-y divide-[#25303D]">
                            <tr><td className="p-2.5 font-mono-num text-[#4db1ff]">C-BYR-201 (UK Apparel)</td><td className="p-2.5 text-white">EL-25MM-BLK</td><td className="p-2.5">EN ISO 14362-1 (Azo &lt;=30 mg/kg · Ext Lab)</td><td className="p-2.5"><Pill tone="warn">FIRST_BULK</Pill></td><td className="p-2.5 font-mono-num">BUY-MNL-201</td></tr>
                            <tr><td className="p-2.5 font-mono-num text-[#4db1ff]">C-BYR-308 (US Intimates)</td><td className="p-2.5 text-white">TP-38MM-NVY</td><td className="p-2.5">AATCC 61 Wash + Crocking X12 (Light D65)</td><td className="p-2.5"><Pill tone="info">PER_COLOUR</Pill></td><td className="p-2.5 font-mono-num">BUY-MNL-308</td></tr>
                            <tr><td className="p-2.5 font-mono-num text-[#4db1ff]">C-BYR-112 (EU Activewear)</td><td className="p-2.5 text-white">ALL YARN DYE</td><td className="p-2.5">ISO 105-E04 Perspiration + Tensile ISO 2062</td><td className="p-2.5"><Pill tone="ok">EVERY_BULK</Pill></td><td className="p-2.5 font-mono-num">BUY-MNL-112</td></tr>
                          </tbody>
                        </table>
                      </div>
                    )}

                    {labTab === 'receipt' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-2.5">
                          <div className="font-semibold text-white">Sample &amp; Document Receipt Scan (M19 · NQC_L_SAMPLE / DOCRCV)</div>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="p-2.5 rounded bg-[#12171c] border border-[#2e3742]"><div className="text-[#8CA0B5]">Sample Qty Received</div><div className="text-white font-mono-num font-bold">4 / 4 Cones (OK)</div></div>
                            <div className="p-2.5 rounded bg-[#12171c] border border-[#2e3742]"><div className="text-[#8CA0B5]">Rack Storage / Retain Until</div><div className="text-[#4db1ff] font-mono-num font-bold">RACK-B2-08 · 2027-06-15</div></div>
                          </div>
                          <div className="p-2.5 rounded bg-[#12171c] border border-[#2e3742]">Docs Checked: [✓] Physical Buyer Swatch · [✓] Shade Formula Ref · [✓] GRPO Packing List</div>
                          <button onClick={() => notifyToast('Printed R04 (50×25mm Thermal Sub-Sample QR) + R09 (A5 Sample Receipt Note)!', 'ok')} className="px-3.5 py-1.5 rounded bg-[#0070F2] text-white font-semibold">Print R04 50×25mm Labels &amp; R09 Receipt</button>
                        </div>
                        <div className="bg-white text-slate-900 rounded-xl p-4 space-y-2 font-mono-num">
                          <div className="text-[10px] uppercase text-slate-500 font-bold">R04 Thermal Sub-Sample Label Preview (50×25 mm)</div>
                          <div className="border-2 border-dashed border-slate-400 p-3 rounded flex justify-between items-center">
                            <div><div className="font-bold text-sm">LS-2627-0018-1</div><div className="text-[11px]">RM-FAB-881 · ISO 105-C06</div><div className="text-[10px] text-slate-600">Rack B2-08 · Ret: 2027-06</div></div>
                            <div className="w-12 h-12 border-2 border-slate-900 flex items-center justify-center text-[9px] font-bold">QR TOKEN</div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeApp === 'l02_exec' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <div className="flex items-center gap-2"><h1 className="font-display text-lg font-bold text-white">Lab Assignment, Tester Timer (Temp/RH), ΔE CSV &amp; Outsourced PR (W16–W17 · M20–21)</h1><Pill tone="info">Running TRF-2627-0018</Pill></div>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Splits tests/samples across internal teams (W16), logs START/PAUSE/END durations + <b>Lab Temp &amp; RH</b> (M20), imports Spectro ΔE / D-value CSV (OP-18), and tracks external OPRQ→OPCH (W17 / B05 / SP-QC-09).</p>
                      </div>
                      <div className="flex flex-wrap gap-1.5 text-xs">
                        {[['assign', 'W16 HOD Assignment Board'], ['timer', 'M20/21 Tester Timer & ΔE Import'], ['ext', 'W17 Outsourced OPRQ→OPCH']].map(([k, l]) => (
                          <button key={k} onClick={() => setLabExecTab(k)} className={`px-3 py-1.5 rounded font-semibold border ${labExecTab === k ? 'bg-[#0070F2] text-white border-[#0070F2]' : 'bg-[#232b34] text-[#C8D1DB] border-[#394759]'}`}>{l}</button>
                        ))}
                      </div>
                    </div>

                    {labExecTab === 'assign' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden text-xs">
                        <div className="p-3 bg-[#161c22] border-b border-[#2e3742] font-semibold text-white">Sub-Test &amp; Sub-Sample Assignment Split (NQC_L_ASSIGN · NQC_M_TEST_TEAM)</div>
                        <table className="w-full">
                          <thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-3 text-left">TRF Ref</th><th className="p-3 text-left">Assigned Sub-Tests (SubTestFilter)</th><th className="p-3 text-left">Sub-Samples</th><th className="p-3 text-left">Tester / Lab Team</th><th className="p-3 text-left">Scheduled Slot</th><th className="p-3 text-left">Status</th></tr></thead>
                          <tbody className="divide-y divide-[#25303D]">
                            <tr><td className="p-3 font-mono-num text-[#4db1ff]">TRF-2627-0018</td><td className="p-3 text-white">ISO 105-C06 Colour Change + Staining</td><td className="p-3 font-mono-num">LS-...-1, -2</td><td className="p-3">Nimali Silva (CFAST Team A)</td><td className="p-3 font-mono-num">14:00–16:30</td><td className="p-3"><Pill tone="info">RUNNING</Pill></td></tr>
                            <tr><td className="p-3 font-mono-num text-[#4db1ff]">TRF-2627-0018</td><td className="p-3 text-white">ISO 105-X12 Dry/Wet Rubbing Crocking</td><td className="p-3 font-mono-num">LS-...-3, -4</td><td className="p-3">Kasun Fernando (PHYS Team)</td><td className="p-3 font-mono-num">15:00–16:00</td><td className="p-3"><Pill tone="warn">ASSIGNED</Pill></td></tr>
                            <tr><td className="p-3 font-mono-num text-[#4db1ff]">TRX-2627-0004</td><td className="p-3 text-white">EN ISO 14362-1 Aromatic Amines (CHEM)</td><td className="p-3 font-mono-num">LS-EXT-01</td><td className="p-3">SGS Lanka Accredited Ext</td><td className="p-3 font-mono-num">PO #7712 ETA 3d</td><td className="p-3"><Pill tone="purple">OUTSOURCED</Pill></td></tr>
                          </tbody>
                        </table>
                      </div>
                    )}

                    {labExecTab === 'timer' && (
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
                        <div className="lg:col-span-6 bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-3">
                          <div className="flex justify-between items-center"><span className="font-semibold text-white">ISO 17025 Run Timer &amp; Ambient Conditions (NQC_L_RUN)</span><Pill tone={labTimerRunning ? 'ok' : 'warn'}>{labTimerRunning ? 'RUNNING' : 'PAUSED / READY'}</Pill></div>
                          <div className="grid grid-cols-3 gap-2">
                            <div><label className="text-[#8CA0B5] block mb-1">Ambient Temp (°C)</label><input value={labTemp} onChange={(e) => setLabTemp(e.target.value)} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-white" /></div>
                            <div><label className="text-[#8CA0B5] block mb-1">Rel Humidity (% RH)</label><input value={labRh} onChange={(e) => setLabRh(e.target.value)} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-white" /></div>
                            <div className="p-2 rounded bg-[#12171c] border border-[#2e3742] text-center"><div className="text-[10px] text-[#8CA0B5]">Run Elapsed</div><div className="font-mono-num text-base font-bold text-[#4db1ff]">{Math.floor(labElapsedSec / 60)}m {labElapsedSec % 60}s</div></div>
                          </div>
                          <div className="flex gap-2">
                            <button onClick={() => { setLabTimerRunning(true); setLabElapsedSec((s) => s + 15); notifyToast(`Started Lab Run at ${labTemp}°C / ${labRh}% RH!`, 'ok'); }} className="px-3 py-1.5 rounded bg-emerald-600 text-white font-semibold">▶ Start / Resume</button>
                            <button onClick={() => { setLabTimerRunning(false); notifyToast('Paused Run (Reason: Conditioning Wait logged).', 'warn'); }} className="px-3 py-1.5 rounded bg-amber-600 text-white font-semibold">⏸ Pause</button>
                            <button onClick={() => { setLabTimerRunning(false); setActiveApp('l03_dash'); notifyToast('Run Ended → Routed to Lab Review Queue (W18)!', 'ok'); }} className="px-3 py-1.5 rounded bg-[#0070F2] text-white font-semibold">⏹ End &amp; Submit</button>
                          </div>
                        </div>
                        <div className="lg:col-span-6 bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-3">
                          <div className="flex justify-between items-center"><span className="font-semibold text-white">Spectro ΔE / D-Value CSV Import (OP-18) &amp; Greyscale</span><button onClick={() => { setLabDeImport({ dE: 0.41, dVal: '99.1%', src: 'X-Rite Ci7800 Batch #44 CSV' }); notifyToast('Imported Spectro CSV (ΔE 0.41, D-Value 99.1%)!', 'ok'); }} className="px-2.5 py-1 rounded bg-[#0070F2] text-white font-semibold">Import Spectro CSV</button></div>
                          <div className="grid grid-cols-3 gap-2">
                            <div className="p-2.5 rounded bg-[#12171c] border border-[#2e3742]"><div className="text-[#8CA0B5]">Imported ΔE</div><div className="font-mono-num text-base font-bold text-emerald-300">{labDeImport.dE} (PASS &lt;=0.8)</div></div>
                            <div className="p-2.5 rounded bg-[#12171c] border border-[#2e3742]"><div className="text-[#8CA0B5]">Dyeability D-Value</div><div className="font-mono-num text-base font-bold text-[#4db1ff]">{labDeImport.dVal}</div></div>
                            <div><label className="text-[#8CA0B5] block mb-1">Ordinal Greyscale</label><select value={labGreyscale} onChange={(e) => setLabGreyscale(e.target.value)} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2 py-1.5 font-mono-num text-white"><option>5 (5.0)</option><option>4-5 (4.5)</option><option>4 (4.0)</option><option>3-4 (3.5 FAIL)</option><option>2-3 (2.5 FAIL)</option></select></div>
                          </div>
                          <div className="text-[11px] text-[#98A6B5]">Source Gauge: <code>{labDeImport.src}</code> · Auto-mapped to <code>NQC_E_READING.SourceDevice</code></div>
                        </div>
                      </div>
                    )}

                    {labExecTab === 'ext' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden text-xs">
                        <div className="p-3 bg-[#161c22] border-b border-[#2e3742] flex justify-between items-center"><span className="font-semibold text-white">Outsourced Testing Purchasing Chain (B05 OPRQ [Testing Lab] → OPQT → OPOR → OPDN → OPCH)</span><Pill tone="ok">SP-QC-09 Enforced</Pill></div>
                        <table className="w-full">
                          <thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-3 text-left">TRX / TRF</th><th className="p-3 text-left">SAP PR (U_NQC_LabReq)</th><th className="p-3 text-left">SAP PO / Lab Vendor</th><th className="p-3 text-left">Test Method</th><th className="p-3 text-left">Committed / Actual Cost</th><th className="p-3 text-left">External Report PDF</th></tr></thead>
                          <tbody className="divide-y divide-[#25303D]">
                            <tr><td className="p-3 font-mono-num text-[#4db1ff]">TRX-2627-0004</td><td className="p-3 font-mono-num">OPRQ #4018 (Testing Lab)</td><td className="p-3 text-white">OPOR #7712 · SGS Lanka</td><td className="p-3">EN ISO 14362-1 Azo</td><td className="p-3 font-mono-num">LKR 18,500 (Est)</td><td className="p-3"><Pill tone="warn">Awaiting PDF Attachment</Pill></td></tr>
                            <tr><td className="p-3 font-mono-num text-[#4db1ff]">TRF-2627-0012</td><td className="p-3 font-mono-num">OPRQ #4011 (Testing Lab)</td><td className="p-3 text-white">OPOR #7698 · Intertek</td><td className="p-3">ISO 105-E04 Perspiration</td><td className="p-3 font-mono-num text-emerald-300">LKR 12,400 (OPCH Paid)</td><td className="p-3"><Pill tone="ok">Intertek_4011.pdf ✓</Pill></td></tr>
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}

                {activeApp === 'l03_dash' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <div className="flex items-center gap-2"><h1 className="font-display text-lg font-bold text-white">Lab Result Review, Impartiality SoD, Partial Release &amp; Dashboard (W18 · W27 · R02)</h1><Pill tone="ok">LAB-07 Tester ≠ Approver Guard</Pill></div>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Releases verified lab results partially or in full back to source QC checks, prevents testers from approving their own tests (403), tracks formal amendments (ReleaseNo + 1), and surfaces Lab TAT / LKR cost KPIs (W27).</p>
                      </div>
                      <button onClick={() => notifyToast('Generated Official ISO 17025 PDF R02 (LAY-LAB-REP w/ QR Hash & Temp/RH stamp)!', 'ok')} className="px-3.5 py-1.5 rounded bg-[#0070F2] text-white text-xs font-semibold flex items-center gap-1.5"><Icon name="printer" className="w-3.5 h-3.5" />Print Lab Report (R02 PDF)</button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                      {[['Avg Internal Lab TAT', '1.4 Days', 'Target <= 2.0d', 'ok'], ['External Lab TAT', '4.1 Days', 'Target <= 5.0d', 'info'], ['Tester Utilisation %', '84.6%', 'NQC_L_RUN Logged', 'ok'], ['External Lab Spend (MTD)', 'LKR 142,800', 'W17 OPCH Synced', 'warn']].map(([l, v, s, t]) => (
                        <div key={l} className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-3.5"><div className="text-[#94A7BA]">{l}</div><div className="font-mono-num text-xl font-bold text-white mt-1">{v}</div><div className="mt-1"><Pill tone={t}>{s}</Pill></div></div>
                      ))}
                    </div>
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden text-xs">
                      <div className="p-3 bg-[#161c22] border-b border-[#2e3742] flex justify-between items-center"><span className="font-semibold text-white">Lab Review &amp; Partial Release Queue (`Active User: {role.user}`)</span><Pill tone="info">Impartiality Check Active</Pill></div>
                      <table className="w-full">
                        <thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-3 text-left">TRF Ref</th><th className="p-3 text-left">Test / Reading</th><th className="p-3 text-left">Tester</th><th className="p-3 text-left">Temp / RH / Method</th><th className="p-3 text-left">Flow-Back Target</th><th className="p-3 text-right">Partial Release Action</th></tr></thead>
                        <tbody className="divide-y divide-[#25303D]">
                          <tr><td className="p-3 font-mono-num text-[#4db1ff]">TRF-2627-0018</td><td className="p-3 text-white">Wash Fastness: {labGreyscale} · dE {labDeImport.dE}</td><td className="p-3">Nimali Silva</td><td className="p-3 font-mono-num">{labTemp}°C / {labRh}% · ISO 105-C06</td><td className="p-3 text-[#4db1ff]">ICI-00042 (Auto-Unlock)</td><td className="p-3 text-right"><button onClick={() => { if (role.user === 'Nimali Silva' || role.id === 'TECH') return notifyToast('SoD Blocked (LAB-07 · 403): Tester cannot release/approve their own lab test!', 'err'); notifyToast('Partially Released ISO 105-C06 (Rel #1) → Flowed back to ICI-00042!', 'ok'); }} className="px-3 py-1 rounded bg-emerald-600 text-white font-semibold">Partial Release → QCG</button></td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}


                {/* ==================== 6. SHOP-FLOOR, TEXTILE & EVAL SUITE ==================== */}
                {activeApp === 'z_textile' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <div className="flex items-center gap-2"><h1 className="font-display text-lg font-bold text-white">Textile, Dye-House, Route Matrix &amp; Floor Workflows (W05 · W23–33 · M10–25)</h1><Pill tone="purple">Narrow Fabric &amp; Dyeing Suite</Pill></div>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Completes SDD factory workflows: 40×21 Route Matrix (W05), Combined Run / Swatches (W33), Pass QR (R03), WPY ±3% (M25), Shade Box Sort (M24), Trials (W32), Bulk (W24), In-Line Board (M10–12), Spot QC (M17) &amp; RAF (W23).</p>
                      </div>
                      <div className="flex flex-wrap gap-1.5 text-xs">
                        {[['routes', '40×21 Route Matrix (W05)'], ['swatch', 'Continuity & Pass QR (W33/R03)'], ['wpy_shade', 'WPY ±3% & Shade Boxes (M24–25)'], ['trials', 'Trials & Bulk Samples (W32/W24)'], ['machine', 'In-Line Board & Repeat Alert (M10–17)'], ['raf', 'Return Analysis RAF (W23)']].map(([k, l]) => (
                          <button key={k} onClick={() => setTexTab(k)} className={`px-2.5 py-1.5 rounded font-semibold border ${texTab === k ? 'bg-[#0070F2] text-white border-[#0070F2]' : 'bg-[#232b34] text-[#C8D1DB] border-[#394759]'}`}>{l}</button>
                        ))}
                      </div>
                    </div>

                    {texTab === 'routes' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden text-xs">
                        <div className="p-3 bg-[#161c22] border-b border-[#2e3742] flex justify-between items-center"><span className="font-semibold text-white">Interactive 40-Column × 21-Stage Route Matrix (W05 · D-10 Release-at-Stage)</span><Pill tone="info">Y* Release Stage 1 · Stage 2 Override</Pill></div>
                        <table className="w-full">
                          <thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-2.5 text-left">Approval / Route Stage</th><th className="p-2.5 text-left">GRN (RM)</th><th className="p-2.5 text-left">Dye House</th><th className="p-2.5 text-left">Beam / Warping</th><th className="p-2.5 text-left">Weaving / Knit</th><th className="p-2.5 text-left">Finishing</th><th className="p-2.5 text-left">Packing (FIN)</th></tr></thead>
                          <tbody className="divide-y divide-[#25303D]">
                            <tr><td className="p-2.5 text-white font-semibold">Stage 1: Section QC / Release Point</td><td className="p-2.5"><Pill tone="ok">Y* Rel Goods</Pill></td><td className="p-2.5"><Pill tone="ok">Y* Rel Dye</Pill></td><td className="p-2.5"><Pill tone="info">Y (WPY Check)</Pill></td><td className="p-2.5"><Pill tone="ok">Y* Rel Mc</Pill></td><td className="p-2.5"><Pill tone="info">Y (Swatches)</Pill></td><td className="p-2.5"><Pill tone="info">Y (Shade/AQL)</Pill></td></tr>
                            <tr><td className="p-2.5 text-white font-semibold">Stage 2: QC Exec Pre-Final Override</td><td className="p-2.5">Y (Override ✓)</td><td className="p-2.5">Y (Loading Rej)</td><td className="p-2.5">O (If OOS WPY)</td><td className="p-2.5">Y (Repeat Alert)</td><td className="p-2.5">Y*S (Spc Appr)</td><td className="p-2.5">Y*L (TRF Gate)</td></tr>
                            <tr><td className="p-2.5 text-white font-semibold">Stage 3+: 5-Member Committee (ALL)</td><td className="p-2.5">On Rej Release</td><td className="p-2.5">Special Appr</td><td className="p-2.5">—</td><td className="p-2.5">4th Bulk Rej</td><td className="p-2.5">Special Appr</td><td className="p-2.5">Rej WH Transfer</td></tr>
                          </tbody>
                        </table>
                      </div>
                    )}

                    {texTab === 'swatch' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-2.5">
                          <div className="font-semibold text-white">Combined Run &amp; Digital Swatch Register (W33 · NQC_T_COMBRUN)</div>
                          <div className="p-2.5 rounded bg-[#12171c] border border-[#2e3742]"><div className="text-[#4db1ff] font-mono-num font-bold">CC-2627-0041 · Dye Recipe OITT-D88</div><div className="text-[#C8D1DB] mt-1">Grouped Production Orders (U_NQC_CombRun): <b>OWOR #10852, #10853, #10854</b> (Single Check + Single TRF covers all 3)</div></div>
                          <div className="p-2.5 rounded bg-[#12171c] border border-[#2e3742]">Physical Swatch Location: <b>Book #14 · Page 38 · Slot B</b> · Camera Photo Linked ✓</div>
                        </div>
                        <div className="bg-white text-slate-900 rounded-xl p-4 space-y-2 font-mono-num">
                          <div className="text-[10px] uppercase text-slate-500 font-bold">R03 QC Pass / Tag Card Thermal Preview (100×75 mm)</div>
                          <div className="border-2 border-emerald-700 p-3 rounded flex justify-between items-center">
                            <div><div className="font-bold text-sm text-emerald-800">QC PASS · ACCEPT (SPA: N/A)</div><div className="text-[11px]">Job: OWOR #10852 · Colour: Navy D88</div><div className="text-[11px]">Qty: 120 Cones · Lab: TRF-0018 PASS</div><div className="text-[10px] text-slate-600">Scan at Beam Warping to pre-fill Receipt QC →</div></div>
                            <div className="w-14 h-14 border-2 border-slate-900 flex items-center justify-center text-[9px] font-bold">PASS QR</div>
                          </div>
                        </div>
                      </div>
                    )}

                    {texTab === 'wpy_shade' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-2.5">
                          <div className="font-semibold text-white">WPY Weight-Per-Yard Barcode Check (M25 · WPY_TOLERANCE_PCT = 3%)</div>
                          <div className="grid grid-cols-3 gap-2">
                            <div><label className="text-[#8CA0B5] block mb-1">Length (Yds)</label><input type="number" value={wpyInput.lenYds} onChange={(e) => setWpyInput({ ...wpyInput, lenYds: Number(e.target.value) })} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2 py-1 font-mono-num text-white" /></div>
                            <div><label className="text-[#8CA0B5] block mb-1">Net Wt (Kg)</label><input type="number" step="0.01" value={wpyInput.netKg} onChange={(e) => setWpyInput({ ...wpyInput, netKg: Number(e.target.value) })} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2 py-1 font-mono-num text-white" /></div>
                            <div><label className="text-[#8CA0B5] block mb-1">BOM Target (g/yd)</label><input type="number" step="0.1" value={wpyInput.stdWpyGr} onChange={(e) => setWpyInput({ ...wpyInput, stdWpyGr: Number(e.target.value) })} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2 py-1 font-mono-num text-white" /></div>
                          </div>
                          {(() => {
                            const actual = (wpyInput.netKg * 1000) / Math.max(1, wpyInput.lenYds);
                            const dev = ((actual - wpyInput.stdWpyGr) / Math.max(1, wpyInput.stdWpyGr)) * 100;
                            const oos = Math.abs(dev) > 3;
                            return <div className="p-2.5 rounded bg-[#12171c] border border-[#2e3742] flex justify-between items-center"><span>Actual WPY: <b className="font-mono-num text-white">{actual.toFixed(2)} g/yd</b> ({dev >= 0 ? '+' : ''}{dev.toFixed(1)}%)</span><Pill tone={oos ? 'err' : 'ok'}>{oos ? 'OOS → Triggers APT-WPY-DEV' : 'Within ±3% PASS ✓'}</Pill></div>;
                          })()}
                        </div>
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-2.5">
                          <div className="font-semibold text-white">Lot / Shade Box Separation &amp; Continuous Damage (M24 · SP-QC-05 · PK-INP)</div>
                          <div className="p-2.5 rounded bg-[#12171c] border border-[#2e3742] flex justify-between items-center"><span><b>Shade A</b> (18 Boxes · JointCount 2) → Lot L-D88-A</span><Pill tone="ok">MINI OIGN Unlocked</Pill></div>
                          <div className="p-2.5 rounded bg-[#12171c] border border-[#2e3742] flex justify-between items-center"><span><b>Shade B</b> (7 Boxes · Code-128 Verified) → Lot L-D88-B</span><Pill tone="warn">Pending APT-PK-LOT</Pill></div>
                          <div className="p-2.5 rounded bg-[#12171c] border border-[#2e3742] flex justify-between items-center"><span>Continuous Damage (IGN1.U_NQC_DamageClass=APPROVED)</span><Pill tone="info">APT-PK-DMG Approved</Pill></div>
                        </div>
                      </div>
                    )}

                    {texTab === 'trials' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-2">
                          <div className="font-semibold text-white">Production Trial Feedback (W32 · DYE 14d / RW 7d Due)</div>
                          <div className="p-2.5 rounded bg-[#12171c] border border-[#2e3742]">Trial Sample from <code>ICI-00042</code> → Planned Job <b>OWOR #10901</b> (Dyeing 14d window · Rating: 4.5/5 Satisfactory ✓)</div>
                          <div className="p-2.5 rounded bg-[#12171c] border border-[#2e3742]">Skippable with structured reason code <code>S03 (Pre-approved supplier lot)</code></div>
                        </div>
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-2">
                          <div className="font-semibold text-white">Bulk Sample Tracker (W24 · SO.U_BulkSample · SP-QC-10)</div>
                          <div className="p-2.5 rounded bg-rose-950/35 border border-rose-500/40 flex justify-between items-center"><span><b>SO #8841 · Attempt #4</b> (3 Prior Rejects Logged)</span><Pill tone="err">Escalated to 5-Member Committee!</Pill></div>
                          <div className="p-2.5 rounded bg-[#12171c] border border-[#2e3742] flex justify-between items-center"><span><b>SO #8849 · Attempt #1</b> (TRF-0018 Color Fastness)</span><Pill tone="ok">Approved vs SMS Standard ✓</Pill></div>
                        </div>
                      </div>
                    )}

                    {texTab === 'machine' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden text-xs">
                        <div className="p-3 bg-[#161c22] border-b border-[#2e3742] flex justify-between items-center"><span className="font-semibold text-white">In-Line Machine Floor Board, Periodic Audit &amp; Repeat-Defect Alert (M10–M12 · M17 Gemba)</span><button onClick={() => notifyToast('Logged Unplanned Spot QC / Gemba Walk (SPT-2627-0005)!', 'ok')} className="px-3 py-1 rounded bg-[#0070F2] text-white font-semibold">+ Spot QC / Gemba (M17)</button></div>
                        <table className="w-full">
                          <thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-3 text-left">Machine (ORSC)</th><th className="p-3 text-left">Section</th><th className="p-3 text-left">Active Job</th><th className="p-3 text-left">Audit Timer</th><th className="p-3 text-left">Repeat Defects</th><th className="p-3 text-right">Floor Action</th></tr></thead>
                          <tbody className="divide-y divide-[#25303D]">
                            {machineBoard.map((m, idx) => (
                              <tr key={m.mc}>
                                <td className="p-3 font-mono-num text-[#4db1ff]">{m.mc}</td><td className="p-3">{m.sec}</td><td className="p-3 text-white">{m.job}</td>
                                <td className="p-3"><Pill tone={m.status === 'OK' ? 'ok' : m.status === 'DUE_SOON' ? 'warn' : 'err'}>{m.nextMin > 0 ? `Due in ${m.nextMin}m` : `OVERDUE ${Math.abs(m.nextMin)}m`}</Pill></td>
                                <td className="p-3 font-mono-num">{m.repeatDef} / window</td>
                                <td className="p-3 text-right"><button onClick={() => { const u = [...machineBoard]; u[idx] = { ...m, status: 'OK', nextMin: 60, repeatDef: 0 }; setMachineBoard(u); notifyToast(`Submitted Machine Audit + Supervisor ProdResponse on ${m.mc}. Timer reset 60m!`, 'ok'); }} className="px-2.5 py-1 rounded bg-emerald-600 text-white font-semibold">Complete Audit / Respond</button></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {texTab === 'raf' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-3 text-xs">
                        <div className="flex justify-between items-center"><span className="font-semibold text-white">Return Analysis Form (W23 · RAF-2627-0007 · NQC_T_RETURN)</span><Pill tone="ok">Invoice Age: 2.1 Months (&lt;= 6m Eligible ✓)</Pill></div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <div className="p-3 rounded bg-[#12171c] border border-[#2e3742]"><div className="text-[#8CA0B5]">Claimed vs Confirmed Qty</div><div className="text-white font-mono-num font-bold mt-1">120 PCS / 118 PCS Confirmed</div></div>
                          <div className="p-3 rounded bg-[#12171c] border border-[#2e3742]"><div className="text-[#8CA0B5]">Retained vs Returned Sample Match</div><div className="text-amber-300 font-semibold mt-1">Shade Variance vs Retained Sample #R-881</div></div>
                          <div className="p-3 rounded bg-[#12171c] border border-[#2e3742]"><div className="text-[#8CA0B5]">Special Approval Feedback + Decision</div><div className="text-emerald-300 font-semibold mt-1">APT-RET: Replace Excess · Writes U_NQC_RAF</div></div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* ==================== 6B. EXISTING 4-GATE CUSTOM EXTENSIONS ==================== */}
                {activeApp === 'z_gate' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <div className="flex items-center gap-2"><h1 className="font-display text-lg font-bold text-white">4-Gate Lot Traceability &amp; Final AQL Dispatch Lock</h1><Pill tone="purple">Clean-Core ZQC_GATE_LOT</Pill></div>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Not in standard S/4HANA QM: Chained <b>Cut Panel ← ICI</b> → <b>Canopy</b> (Server Clock + Disp) → <b>End Line → FGI</b> → <b>Final AQL</b> (LE_SHP_DELIVERY_PROC PGI block + ZWF_AQL_121).</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => { const ts = new Date().toISOString().slice(11, 19) + ' UTC'; setServerTimer(ts); notifyToast(`Server Clock Token captured at ${ts}.`, 'info'); }} className="px-3 py-1.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-semibold">{serverTimer ? `⏱ Running (${serverTimer})` : '⏱ Start Inspection (Server Clock)'}</button>
                        <button onClick={() => setTraceModalOpen(true)} className="px-3.5 py-1.5 rounded bg-[#0070F2] text-white text-xs font-semibold">🔍 Trace 5 Random Defects</button>
                      </div>
                    </div>
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden">
                      <table className="w-full text-xs">
                        <thead className="bg-[#161c22] text-[#94A7BA] border-b border-[#2e3742]"><tr><th className="p-3 text-left">Gate Lot</th><th className="p-3 text-left">Gate Stage</th><th className="p-3 text-left">Source / QM Lot Link</th><th className="p-3 text-left">Inspector</th><th className="p-3 text-left">Server Time</th><th className="p-3 text-left">Rcv/Insp/Pass/Rej</th><th className="p-3 text-left">Disposition / BAdI Lock</th></tr></thead>
                        <tbody className="divide-y divide-[#25303D]">
                          {gates.map((g) => (
                            <tr key={g.lotNo}><td className="p-3 font-mono-num text-[#4db1ff]">{g.lotNo}</td><td className="p-3 text-white">{g.gate}</td><td className="p-3 text-[#C8D1DB]">{g.src}</td><td className="p-3">{g.insp}</td><td className="p-3 font-mono-num text-[#98A6B5]">{g.time}</td><td className="p-3 font-mono-num">{g.rcv} / {g.inspQty} / <span className="text-emerald-300">{g.pass}</span> / <span className="text-rose-300">{g.rej}</span></td><td className="p-3"><Pill tone={g.disp.includes('BLOCKED') ? 'err' : g.disp.includes('ACCEPT') ? 'ok' : 'info'}>{g.disp}</Pill></td></tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeApp === 'z_setup' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <div className="flex items-center gap-2"><h1 className="font-display text-lg font-bold text-white">QC Evaluation Setup, Shift-Gate Lock &amp; Workforce</h1><Pill tone="purple">Clean-Core ZQC_EVAL_SETUP</Pill></div>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Covers ALL 12 custom setup/workforce legacy modules missing from standard S/4HANA: Inspectors, Gate Rules, Groups, Branches, Designations, Product Types, Shift-Gate Lock, Std WF120, Target Calc, QC Rates &amp; Inspector Records.</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 border-b border-[#2e3742] pb-2 text-xs">
                      {[['inspectors', 'Inspectors, Groups & Org'], ['gate_rules', 'Gate Rules & Sequences'], ['shifts', 'Shift-Gate Lock & Target Calc'], ['standards', 'Std WF120 & QC Rate Master'], ['records', 'QC Inspector Records']].map(([k, l]) => (
                        <button key={k} onClick={() => setSetupTab(k)} className={`px-3 py-1.5 rounded font-semibold ${setupTab === k ? 'bg-[#0070F2] text-white' : 'bg-[#1c2228] border border-[#2e3742] text-[#98A6B5] hover:text-white'}`}>{l}</button>
                      ))}
                    </div>
                    {setupTab === 'inspectors' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4">
                          <div className="font-semibold text-white mb-2">ZQC_INSPECTOR (Linked to S/4 PERNR + Branch OX10 + Designation PO03)</div>
                          <table className="w-full"><thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-2 text-left">ID</th><th className="p-2 text-left">Name</th><th className="p-2 text-left">Branch</th><th className="p-2 text-left">Gate</th><th className="p-2 text-left">Group</th></tr></thead>
                          <tbody className="divide-y divide-[#25303D]"><tr><td className="p-2 font-mono-num text-[#4db1ff]">IN-001</td><td className="p-2 text-white">Ravi Perera</td><td className="p-2">Plant 1100</td><td className="p-2">Cut Panel</td><td className="p-2">GRP-CUT-A</td></tr><tr><td className="p-2 font-mono-num text-[#4db1ff]">IN-002</td><td className="p-2 text-white">Nimali Silva</td><td className="p-2">Plant 1100</td><td className="p-2">Canopy</td><td className="p-2">GRP-CNY-A</td></tr><tr><td className="p-2 font-mono-num text-[#4db1ff]">IN-003</td><td className="p-2 text-white">Kasun Fernando</td><td className="p-2">Plant 1200</td><td className="p-2">End Line</td><td className="p-2">GRP-END-B</td></tr></tbody></table>
                        </div>
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4">
                          <div className="font-semibold text-white mb-2">Product Types (MATKL/PRODH) &amp; Designations</div>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="p-2.5 rounded bg-[#12171c] border border-[#2e3742]"><div className="text-[#4db1ff] font-mono-num">PT-2F / PT-3F / PT-GOLF</div><div className="text-[#98A6B5] mt-0.5">Mapped to PRODH Families</div></div>
                            <div className="p-2.5 rounded bg-[#12171c] border border-[#2e3742]"><div className="text-[#4db1ff] font-mono-num">QA-TRN / QA-SR / QA-AQL</div><div className="text-[#98A6B5] mt-0.5">Mapped to HCM Job PO03</div></div>
                          </div>
                        </div>
                      </div>
                    )}
                    {setupTab === 'gate_rules' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden text-xs">
                        <table className="w-full"><thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-3 text-left">Seq</th><th className="p-3 text-left">Gate Name</th><th className="p-3 text-left">Server Time</th><th className="p-3 text-left">Disposition</th><th className="p-3 text-left">Rcv==Issued</th><th className="p-3 text-left">Pack Lock</th><th className="p-3 text-left">AQL</th></tr></thead>
                        <tbody className="divide-y divide-[#25303D]">
                          <tr><td className="p-3 font-mono-num">1</td><td className="p-3 text-white">Cut Panel</td><td className="p-3">Optional</td><td className="p-3">No</td><td className="p-3">Yes</td><td className="p-3">No</td><td className="p-3">No</td></tr>
                          <tr><td className="p-3 font-mono-num">2</td><td className="p-3 text-white">Canopy</td><td className="p-3"><Pill tone="warn">Mandatory</Pill></td><td className="p-3"><Pill tone="warn">Mandatory</Pill></td><td className="p-3">No</td><td className="p-3">No</td><td className="p-3">No</td></tr>
                          <tr><td className="p-3 font-mono-num">3</td><td className="p-3 text-white">End Line</td><td className="p-3">Optional</td><td className="p-3">Yes</td><td className="p-3"><Pill tone="info">Enforced</Pill></td><td className="p-3"><Pill tone="info">Releases Pack</Pill></td><td className="p-3">No</td></tr>
                          <tr><td className="p-3 font-mono-num">4</td><td className="p-3 text-white">Final AQL</td><td className="p-3">Optional</td><td className="p-3">No</td><td className="p-3">Yes</td><td className="p-3">Dispatch Lock</td><td className="p-3"><Pill tone="purple">ISO 2859-1</Pill></td></tr>
                        </tbody></table>
                      </div>
                    )}
                    {setupTab === 'shifts' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden text-xs">
                        <table className="w-full"><thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-3 text-left">Shift (OP4A)</th><th className="p-3 text-left">Inspector</th><th className="p-3 text-left">Locked Gate (1/Shift)</th><th className="p-3 text-left">Std Qty/Hr</th><th className="p-3 text-left">Target vs Actual</th></tr></thead>
                        <tbody className="divide-y divide-[#25303D]">
                          <tr><td className="p-3">S1 (8.0h)</td><td className="p-3 text-white">IN-001 Ravi</td><td className="p-3">Cut Panel (Exclusive ✓)</td><td className="p-3 font-mono-num">120 / hr</td><td className="p-3 font-mono-num text-emerald-300">980 / 960 (102.1%)</td></tr>
                          <tr><td className="p-3">S1 (8.0h)</td><td className="p-3 text-white">IN-002 Nimali</td><td className="p-3">Canopy (Exclusive ✓)</td><td className="p-3 font-mono-num">85 / hr</td><td className="p-3 font-mono-num text-emerald-300">640 / 680 (94.1%)</td></tr>
                        </tbody></table>
                      </div>
                    )}
                    {setupTab === 'standards' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden text-xs">
                        <div className="p-3 bg-[#161c22] border-b border-[#2e3742] flex justify-between items-center"><span className="font-semibold text-white">QC Rate Master &amp; Inspection Standards (ZWF_STD_120)</span><button onClick={() => notifyToast('Cloned QC Rate rows with cleared Target User for fast entry!', 'ok')} className="px-2.5 py-1 rounded bg-[#0070F2] text-white font-semibold">Duplicate Rate</button></div>
                        <table className="w-full"><thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-3 text-left">Rate / Std Key</th><th className="p-3 text-left">Product Type</th><th className="p-3 text-left">Hourly Rate / Std</th><th className="p-3 text-left">Workflow State</th></tr></thead>
                        <tbody className="divide-y divide-[#25303D]"><tr><td className="p-3 text-white">Rate · IN-001 Ravi</td><td className="p-3">PT-3F (3-Fold)</td><td className="p-3 font-mono-num">LKR 680 / hr</td><td className="p-3"><Pill tone="ok">Valid 2026</Pill></td></tr><tr><td className="p-3 text-white">Std · End Line × PT-3F</td><td className="p-3">PT-3F</td><td className="p-3 font-mono-num">60 PCS / hr (v4)</td><td className="p-3"><Pill tone="warn">Pending ZWF_STD_120</Pill></td></tr></tbody></table>
                      </div>
                    )}
                    {setupTab === 'records' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden text-xs">
                        <table className="w-full"><thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-3 text-left">Session</th><th className="p-3 text-left">Source ERP Lot</th><th className="p-3 text-left">Inspector</th><th className="p-3 text-left">Status</th><th className="p-3 text-left">Server Window</th><th className="p-3 text-left">Split Qty</th></tr></thead>
                        <tbody className="divide-y divide-[#25303D]">
                          {inspSplits.map((s) => <tr key={s.sid}><td className="p-3 font-mono-num text-[#4db1ff]">{s.sid}</td><td className="p-3 font-mono-num">10000004201 (ICI-00042)</td><td className="p-3 text-white">{s.inspector}</td><td className="p-3"><Pill tone={s.status === 'Confirm' ? 'ok' : 'warn'}>{s.status}</Pill></td><td className="p-3 font-mono-num">{s.start} → {s.end}</td><td className="p-3 font-mono-num">{s.qty} M</td></tr>)}
                        </tbody></table>
                      </div>
                    )}
                  </div>
                )}

                {activeApp === 'z_perf' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <div className="flex items-center gap-2"><h1 className="font-display text-lg font-bold text-white">Rejection Verification (SoD), Escape Rate &amp; 18-Col Performance</h1><Pill tone="purple">Clean-Core ZQC_PERF_RPT</Pill></div>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Supervisor Verification enforces strict Segregation of Duties (verifier != inspector). Combines Productivity, Escape Attribution &amp; Scorecard (ZWF_CRIT_122).</p>
                      </div>
                      <div className="flex gap-2">
                        {[['verify', 'Rejection Verification (SoD)'], ['scorecard', 'Escape & Scorecard'], ['report', '18-Col Performance Report']].map(([k, l]) => (
                          <button key={k} onClick={() => setPerfTab(k)} className={`px-3 py-1.5 rounded text-xs font-semibold border ${perfTab === k ? 'bg-[#0070F2] text-white border-[#0070F2]' : 'bg-[#232b34] text-[#C8D1DB] border-[#394759]'}`}>{l}</button>
                        ))}
                      </div>
                    </div>

                    {perfTab === 'verify' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden text-xs">
                        <div className="p-3 bg-[#161c22] border-b border-[#2e3742] flex justify-between items-center"><span className="font-semibold text-white">Active SoD Guard: Logged in as {role.user}</span><Pill tone="info">Switch to Ravi Perera to test 403 block on RV-02</Pill></div>
                        <table className="w-full"><thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-3 text-left">Source Lot</th><th className="p-3 text-left">Inspector</th><th className="p-3 text-left">Gate</th><th className="p-3 text-left">Rej Qty</th><th className="p-3 text-left">Reason</th><th className="p-3 text-left">Status</th><th className="p-3 text-right">SoD Action</th></tr></thead>
                        <tbody className="divide-y divide-[#25303D]">
                          {rejects.map((r) => (
                            <tr key={r.id}><td className="p-3 font-mono-num text-[#4db1ff]">{r.src}</td><td className="p-3 text-white">{r.insp}</td><td className="p-3">{r.gate}</td><td className="p-3 font-mono-num">{r.qty}</td><td className="p-3">{r.reason}</td><td className="p-3"><Pill tone={r.status === 'Confirmed' ? 'ok' : r.status === 'Overturned' ? 'err' : 'warn'}>{r.status}{r.verifiedBy ? ` · ${r.verifiedBy}` : ''}</Pill></td>
                            <td className="p-3 text-right space-x-1.5">{r.status === 'Held' && <><button onClick={() => handleVerifyReject(r, 'Confirmed')} className="px-2.5 py-1 rounded bg-emerald-600 text-white font-semibold">Confirm</button><button onClick={() => handleVerifyReject(r, 'Overturned')} className="px-2.5 py-1 rounded bg-rose-600 text-white font-semibold">Overturn</button></>}</td></tr>
                          ))}
                        </tbody></table>
                      </div>
                    )}

                    {perfTab === 'scorecard' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden text-xs">
                        <div className="p-3 bg-[#161c22] border-b border-[#2e3742] flex justify-between items-center"><span className="font-semibold text-white">Weighted Incentive Scorecard (Prod 40% · Eff 35% · Acc 25% · Min 85%)</span><Pill tone="ok">ZWF_CRIT_122 Approved v2</Pill></div>
                        <table className="w-full"><thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-3 text-left">Inspector</th><th className="p-3 text-left">Gate</th><th className="p-3 text-left">Productivity %</th><th className="p-3 text-left">Escape → Effectiveness %</th><th className="p-3 text-left">Accuracy %</th><th className="p-3 text-left">Weighted Score</th><th className="p-3 text-left">Eligibility</th></tr></thead>
                        <tbody className="divide-y divide-[#25303D]">
                          <tr><td className="p-3 text-white font-semibold">IN-001 Ravi</td><td className="p-3">Cut Panel</td><td className="p-3 font-mono-num text-emerald-300">102.1%</td><td className="p-3 font-mono-num">1.22% → 98.78%</td><td className="p-3 font-mono-num">95.0%</td><td className="p-3 font-mono-num font-bold text-white">98.1%</td><td className="p-3"><Pill tone="ok">ELIGIBLE</Pill></td></tr>
                          <tr><td className="p-3 text-white font-semibold">IN-002 Nimali</td><td className="p-3">Canopy</td><td className="p-3 font-mono-num text-emerald-300">94.1%</td><td className="p-3 font-mono-num">0.83% → 99.17%</td><td className="p-3 font-mono-num">92.5%</td><td className="p-3 font-mono-num font-bold text-white">95.5%</td><td className="p-3"><Pill tone="ok">ELIGIBLE</Pill></td></tr>
                          <tr><td className="p-3 text-white font-semibold">IN-003 Kasun</td><td className="p-3">End Line</td><td className="p-3 font-mono-num text-amber-300">85.4%</td><td className="p-3 font-mono-num">1.89% → 98.11%</td><td className="p-3 font-mono-num text-rose-300">78.0%</td><td className="p-3 font-mono-num font-bold text-white">87.9%</td><td className="p-3"><Pill tone="err">NOT ELIGIBLE (&lt; 85%)</Pill></td></tr>
                        </tbody></table>
                      </div>
                    )}

                    {perfTab === 'report' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-3 text-xs">
                        <div className="flex justify-between items-center"><span className="font-semibold text-white">18-Column Reconciled QC Performance ALP (ZC_QC_PERF_RPT)</span><button onClick={() => notifyToast('Exported 18-Col Reconciled Report (.xlsx) with 0.00 gate variance!', 'ok')} className="px-3 py-1 rounded bg-[#0070F2] text-white font-semibold">Export Excel</button></div>
                        <div className="p-3 rounded bg-emerald-500/10 border border-emerald-500/40 text-emerald-200 flex justify-between items-center">
                          <span><b>Reconciliation Audit Check:</b> Sum(Report Inspected = 1,472 · Passed = 1,447 · Rejected = 25) == Raw ZQC_GATE_LOT Totals</span>
                          <Pill tone="ok">0.00 Variance ✓</Pill>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* ==================== 7. BI ANALYTICS, ALLOCATION, NOTIFICATIONS, SAP B1 & SYSTEM ADMIN ==================== */}
                {activeApp === 'z_bi' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <div className="flex items-center gap-2"><h1 className="font-display text-lg font-bold text-white">Daily Allocation, RFT/DPMO BI, Report Builder &amp; SAP B1 Monitor (W02 · W13 · W25–28 · B01–06)</h1><Pill tone="info">12 Curated Views + B1 SP-QC</Pill></div>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Covers Daily QC Allocation (W02/R07), Partial Sub-test Reassign (M18), <b>RFT/DPU/DPMO Heat Map (W26/W28/M23)</b>, <b>12-View Report Builder (W25)</b>, <b>37-Event / 4-Channel Alerts (W13)</b>, SAP B1 Client Add-On (B01–B06 &amp; SP-QC-01..11), and Phase-2 Six Sigma schema (NQC_F_*).</p>
                      </div>
                      <div className="flex flex-wrap gap-1.5 text-xs">
                        {[['alloc', 'Allocation & Reassign (W02/M18)'], ['rft', 'RFT / DPMO & Officer Summary (W28/M23)'], ['builder', 'Report Builder & Notifs (W25/W13)'], ['b1', 'SAP B1 Client & Phase-2 (B01–06)']].map(([k, l]) => (
                          <button key={k} onClick={() => setBiTab(k)} className={`px-3 py-1.5 rounded font-semibold border ${biTab === k ? 'bg-[#0070F2] text-white border-[#0070F2]' : 'bg-[#232b34] text-[#C8D1DB] border-[#394759]'}`}>{l}</button>
                        ))}
                      </div>
                    </div>

                    {biTab === 'alloc' && (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden text-xs">
                        <div className="p-3 bg-[#161c22] border-b border-[#2e3742] flex justify-between items-center"><span className="font-semibold text-white">Daily QC Allocation Board (ALC-20261215-S1 · Drag/Publish R07 &amp; Partial Reassign M18)</span><button onClick={() => notifyToast('Published Allocation Sheet R07 PDF & pushed assignments to Mobile M02!', 'ok')} className="px-3 py-1 rounded bg-[#0070F2] text-white font-semibold">Publish &amp; Notify (R07)</button></div>
                        <table className="w-full">
                          <thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-3 text-left">Section / Location</th><th className="p-3 text-left">Assigned Officer (Role)</th><th className="p-3 text-left">Load vs Shift Capacity</th><th className="p-3 text-right">Partial Sub-Test Handover (M18)</th></tr></thead>
                          <tbody className="divide-y divide-[#25303D]">
                            <tr><td className="p-3 text-white font-medium">RM Stores GRN Dock (Plant 1100)</td><td className="p-3">Ravi Perera (PRIMARY)</td><td className="p-3 font-mono-num text-emerald-300">78% (14 Checks)</td><td className="p-3 text-right"><button onClick={() => notifyToast('Logged NQC_T_REASSIGN (Reason: Workload Balance) excluding completed readings!', 'info')} className="px-2.5 py-1 rounded bg-[#232b34] border border-[#394759] text-white">Partial Reassign →</button></td></tr>
                            <tr><td className="p-3 text-white font-medium">Dye House + Beam Warping</td><td className="p-3">Nimali Silva (PRIMARY + SECOND)</td><td className="p-3 font-mono-num text-amber-300">94% (Near Cap)</td><td className="p-3 text-right"><button onClick={() => notifyToast('Logged NQC_T_REASSIGN to shift backup officer Kasun Fernando.', 'info')} className="px-2.5 py-1 rounded bg-[#232b34] border border-[#394759] text-white">Partial Reassign →</button></td></tr>
                          </tbody>
                        </table>
                      </div>
                    )}

                    {biTab === 'rft' && (
                      <div className="space-y-4 text-xs">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          {[['Lot RFT (MTD)', '96.2%', 'Target >= 95.0%', 'ok'], ['Test RFT (1st Attempt)', '93.8%', 'GRN 97% · Dye 89%', 'warn'], ['DPU (Defects / Unit)', '0.038', 'Weighted CRI/MAJ/MIN', 'ok'], ['DPMO / PPM Index', '1,840', '-14% vs Prior Period', 'info']].map(([l, v, s, t]) => (
                            <div key={l} className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-3.5"><div className="text-[#94A7BA]">{l}</div><div className="font-mono-num text-xl font-bold text-white mt-1">{v}</div><div className="mt-1"><Pill tone={t}>{s}</Pill></div></div>
                          ))}
                        </div>
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-2.5">
                          <div className="flex justify-between items-center"><span className="font-semibold text-white">Hierarchical RFT Heat Map (W28: Officer → Section → Plant → Company) &amp; Daily Summary (M23 / R08)</span><button onClick={() => notifyToast('Exported Officer Shift-End Summary PDF (R08) & emailed supervisor!', 'ok')} className="px-3 py-1 rounded bg-[#0070F2] text-white font-semibold">Print Officer Summary (R08)</button></div>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {[['GRN (QCG)', '97.4%', 'ok'], ['Production (QCP)', '94.1%', 'ok'], ['Dye House Lab (TRF)', '88.9%', 'warn'], ['Final AQL (QCF)', '96.8%', 'ok']].map(([sec, val, t]) => (
                              <div key={sec} className="p-3 rounded bg-[#12171c] border border-[#2e3742] flex justify-between items-center"><span className="text-white font-medium">{sec}</span><Pill tone={t}>{val}</Pill></div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {biTab === 'builder' && (
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-2.5">
                          <div className="flex justify-between items-center"><span className="font-semibold text-white">No-SQL Curated Report Builder (W25 · 12 Views V_*)</span><button onClick={() => notifyToast('Scheduled daily Pareto PDF & Excel delivery from V_QC_DEFECTS!', 'ok')} className="px-2.5 py-1 rounded bg-[#0070F2] text-white font-semibold">Schedule PDF/XLSX</button></div>
                          <div className="grid grid-cols-2 gap-1.5 font-mono-num text-[11px] text-[#4db1ff]">
                            {['V_QC_CHECKS', 'V_QC_READINGS', 'V_QC_DEFECTS', 'V_QC_PENDING', 'V_BATCH_STATUS', 'V_LAB_REQUESTS', 'V_LAB_TESTS', 'V_LAB_COST', 'V_COMPLAINTS', 'V_KPI_DAILY'].map((v) => <div key={v} className="p-2 rounded bg-[#12171c] border border-[#2e3742]">{v}</div>)}
                          </div>
                        </div>
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden">
                          <div className="p-3 bg-[#161c22] border-b border-[#2e3742] font-semibold text-white">37-Event / 4-Channel Notification Engine (W13 · NQC_M_NOTIF_RULE)</div>
                          <table className="w-full">
                            <thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-2 text-left">Event</th><th className="p-2 text-center">B1</th><th className="p-2 text-center">Mail</th><th className="p-2 text-center">SMS</th><th className="p-2 text-center">Push</th><th className="p-2 text-left">SLA Esc</th></tr></thead>
                            <tbody className="divide-y divide-[#25303D]">
                              {notifRules.map((n, idx) => (
                                <tr key={n.ev}><td className="p-2 font-mono-num text-[#4db1ff] text-[10.5px]">{n.ev}</td><td className="p-2 text-center">{n.sap ? '✓' : '—'}</td><td className="p-2 text-center">{n.email ? '✓' : '—'}</td><td className="p-2 text-center"><input type="checkbox" checked={n.sms} onChange={() => { const u = [...notifRules]; u[idx] = { ...n, sms: !n.sms }; setNotifRules(u); }} /></td><td className="p-2 text-center">{n.push ? '✓' : '—'}</td><td className="p-2 text-[11px] text-[#98A6B5]">{n.sla}</td></tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {biTab === 'b1' && (
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden">
                          <div className="p-3 bg-[#161c22] border-b border-[#2e3742] font-semibold text-white">SAP B1 10.0 Client Add-On Screens &amp; SP-QC-01..11 Locks (B01–B06)</div>
                          <table className="w-full">
                            <thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-2.5 text-left">Form ID</th><th className="p-2.5 text-left">SAP B1 Document / Screen</th><th className="p-2.5 text-left">Enforced Rule &amp; UDFs</th></tr></thead>
                            <tbody className="divide-y divide-[#25303D]">
                              <tr><td className="p-2.5 font-mono-num text-[#4db1ff]">B01 (143)</td><td className="p-2.5 text-white">Goods Receipt PO (OPDN)</td><td className="p-2.5">SP-QC-06 Non-QC WH Block · U_NQC_QCC</td></tr>
                              <tr><td className="p-2.5 font-mono-num text-[#4db1ff]">B02 (65211)</td><td className="p-2.5 text-white">Production Order (OWOR)</td><td className="p-2.5">SP-QC-02/11 Gate Check · U_NQC_InQC / CombRun</td></tr>
                              <tr><td className="p-2.5 font-mono-num text-[#4db1ff]">B03 (65214)</td><td className="p-2.5 text-white">Receipt from Prod (OIGN)</td><td className="p-2.5">SP-QC-05 Lot Approval · U_DispatchType=MINI</td></tr>
                              <tr><td className="p-2.5 font-mono-num text-[#4db1ff]">B04 (41)</td><td className="p-2.5 text-white">Batch Details (OBTN)</td><td className="p-2.5">SP-QC-08 Block Manual Edit · U_NQC_QCStatus</td></tr>
                              <tr><td className="p-2.5 font-mono-num text-[#4db1ff]">B05 (PR)</td><td className="p-2.5 text-white">Purchase Request (Testing Lab)</td><td className="p-2.5">SP-QC-09 Mandatory U_NQC_LabReq</td></tr>
                            </tbody>
                          </table>
                        </div>
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-2.5">
                          <div className="font-semibold text-white">Phase-2 TPM &amp; Six Sigma Reserved Tables (Sec 13 · NQC_F_*)</div>
                          <div className="text-[#98A6B5]">Operational readings already capture Shift, Machine (ORSC), Gauge (InstrumentId), Operator, Environmental Temp/RH, and Sub-test Sample Nos for seamless Phase-2 activation:</div>
                          <div className="grid grid-cols-2 gap-2">
                            {[['NQC_F_DMAIC', 'DMAIC Project Charters'], ['NQC_F_MSA', 'Gage R&R / Measurement System'], ['NQC_F_SPC_CHART', 'X-bar / R Control & Cp / Cpk'], ['NQC_F_OEE_QUALITY', 'Line OEE Quality Factor']].map(([t, d]) => (
                              <div key={t} className="p-2.5 rounded bg-[#12171c] border border-[#2e3742]"><div className="font-mono-num text-purple-300 font-semibold">{t}</div><div className="text-[#98A6B5] mt-0.5">{d}</div></div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* ==================== 6. SYSTEM ADMIN & 62-MENU S/4HANA FIT/GAP MAP ==================== */}
                {activeApp === 'f1492' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <h1 className="font-display text-lg font-bold text-white">Maintain Business Roles, Number Series &amp; Audit Logs (F1492 / SNRO / SLG1)</h1>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Replaces legacy auth/password vulnerabilities with Argon2id + JWT/PFCG roles, fixes <code>ICI-</code> number series under <code>UPDLOCK</code>, and logs Before/After JSON diffs.</p>
                      </div>
                      <div className="flex gap-2"><Pill tone="ok">API Ready ✓</Pill><Pill tone="ok">SAP SL Connected ✓</Pill></div>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden">
                        <div className="p-3 bg-[#161c22] border-b border-[#2e3742] font-semibold text-white">SNRO / UPDLOCK Number Series (Fixes ICI Prefix &amp; Concurrency)</div>
                        <table className="w-full"><thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-2.5 text-left">Doc Type</th><th className="p-2.5 text-left">Prefix</th><th className="p-2.5 text-left">Next No</th><th className="p-2.5 text-left">Lock</th></tr></thead>
                        <tbody className="divide-y divide-[#25303D]">
                          <tr><td className="p-2.5 text-white">103 · ICI (Origin 01)</td><td className="p-2.5 font-mono-num text-emerald-300">ICI- (Fixed)</td><td className="p-2.5 font-mono-num">00043</td><td className="p-2.5"><Pill tone="ok">UPDLOCK</Pill></td></tr>
                          <tr><td className="p-2.5 text-white">104 · FGI (Origin 04)</td><td className="p-2.5 font-mono-num text-[#4db1ff]">FGI-</td><td className="p-2.5 font-mono-num">00020</td><td className="p-2.5"><Pill tone="ok">UPDLOCK</Pill></td></tr>
                          <tr><td className="p-2.5 text-white">108 · 8D NCR</td><td className="p-2.5 font-mono-num text-[#4db1ff]">8D-26-</td><td className="p-2.5 font-mono-num">014</td><td className="p-2.5"><Pill tone="ok">SNRO</Pill></td></tr>
                        </tbody></table>
                      </div>
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-2">
                        <div className="font-semibold text-white">Immutable Audit Log JSON Diff ({selectedAuditId})</div>
                        <div className="flex gap-2">{['AUD-4402', 'AUD-4401', 'AUD-4400'].map((id) => <button key={id} onClick={() => setSelectedAuditId(id)} className={`px-2 py-1 rounded font-mono-num ${selectedAuditId === id ? 'bg-[#0070F2] text-white' : 'bg-[#232b34] text-[#98A6B5]'}`}>{id}</button>)}</div>
                        <pre className="bg-[#12171c] border border-[#2e3742] rounded p-3 font-mono-num text-[11px] text-[#4db1ff] overflow-x-auto">{selectedAuditId === 'AUD-4402' ? `{\n  "actor": "Madhubashana (QA Admin)",\n  "before": { "ud_state": "PENDING_L1" },\n  "after":  { "ud_state": "ACCEPTED_321", "outbox": "OB-8812" }\n}` : selectedAuditId === 'AUD-4401' ? `{\n  "actor": "Outbox Worker",\n  "before": { "status": "PENDING" },\n  "after":  { "status": "POSTED", "matdoc": "4900001401" }\n}` : `{\n  "actor": "Ravi Perera",\n  "before": { "mic_water": "NOT_DONE" },\n  "after":  { "mic_water": "Grade 5 (PASS)" }\n}`}</pre>
                      </div>
                    </div>
                  </div>
                )}

                {activeApp === 'erp_conn' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <h1 className="font-display text-lg font-bold text-white">ERP Connections &amp; Budget Module API Bridge (SM59 / Z_BUDGET_API)</h1>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Configure ERP adapters (SAP Business One Service Layer, SAP S/4HANA OData) plus outbound/inbound REST endpoints connecting to the separate <b>Budget Module (supplier-portal-api)</b> PostgreSQL service.</p>
                      </div>
                      <Pill tone="ok">x-api-key SHA-256 Enabled</Pill>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
                      {/* Left Config Card (7 cols) */}
                      <div className="lg:col-span-7 bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-4">
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#94A7BA] mb-2">Connection Adapter Type</div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            {[
                              ['budget', 'Budget Module API', 'supplier-portal-api (PG/Express)', 'New Endpoint'],
                              ['b1', 'SAP Business One', 'Service Layer (REST /b1s/v1)', 'Saved connection'],
                              ['s4', 'SAP S/4HANA', 'OData V4 / QM_USAGE_DECISION', 'Target ERP'],
                            ].map(([id, title, sub, tag]) => (
                              <button key={id} onClick={() => setErpType(id)} className={`p-3 rounded-lg border text-left transition ${erpType === id ? 'border-[#0070F2] bg-[#0070F2]/15' : 'border-[#2e3742] bg-[#12171c] hover:border-[#4db1ff]'}`}>
                                <div className="flex justify-between items-start gap-1">
                                  <span className="font-semibold text-white">{title}</span>
                                  {(erpSavedMeta.erp.toLowerCase().includes(id === 'b1' ? 'business one' : id === 's4' ? 's/4' : 'budget')) && <span className="text-[9.5px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">Saved</span>}
                                </div>
                                <div className="text-[10.5px] text-[#8CA0B5] mt-1">{sub}</div>
                              </button>
                            ))}
                          </div>
                        </div>

                        {erpType === 'budget' && (
                          <div className="space-y-3 border-t border-[#2e3742] pt-3">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div><label className="text-[#8CA0B5] block mb-1">Budget API Host URL (supplier-portal-api)</label><input value={budgetForm.url} onChange={(e) => setBudgetForm({ ...budgetForm, url: e.target.value })} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-white" /></div>
                              <div><label className="text-[#8CA0B5] block mb-1">PostgreSQL Database / Views</label><input value={budgetForm.db} onChange={(e) => setBudgetForm({ ...budgetForm, db: e.target.value })} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-white" /></div>
                            </div>
                            <div className="p-3 rounded-lg bg-[#12171c] border border-[#2e3742] space-y-2.5">
                              <div className="flex justify-between items-center"><span className="font-semibold text-white">Authentication — x-api-key Header (timingSafeEqual)</span><label className="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={budgetForm.requireKey} onChange={(e) => setBudgetForm({ ...budgetForm, requireKey: e.target.checked })} /><span>Enforce authenticateApi</span></label></div>
                              <div className="flex gap-2">
                                <input type={erpShowPw ? 'text' : 'password'} value={budgetForm.apiKey} onChange={(e) => setBudgetForm({ ...budgetForm, apiKey: e.target.value })} className="flex-1 bg-[#1c2228] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-white" />
                                <button onClick={() => setErpShowPw(!erpShowPw)} className="px-3 py-1.5 rounded bg-[#232b34] border border-[#394759] text-white">{erpShowPw ? 'Hide' : 'Show'}</button>
                              </div>
                            </div>
                            <div className="p-3 rounded-lg bg-[#12171c] border border-[#2e3742] space-y-2.5">
                              <div className="font-semibold text-white">QC ↔ Budget Module REST Endpoints (supplier-portal-api/server.js)</div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div className="sm:col-span-2">
                                  <label className="text-[#8CA0B5] block mb-1">Target Endpoint</label>
                                  <select value={budgetForm.endpoint} onChange={(e) => setBudgetForm({ ...budgetForm, endpoint: e.target.value })} className="w-full bg-[#1c2228] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-white">
                                    <option value="/api/damage-qty">GET /api/damage-qty (Existing SP_damageQty — Damage Variance)</option>
                                    <option value="/api/return-qty">GET /api/return-qty (Existing SP_returnQty — Return Qty)</option>
                                    <option value="/api/qc-inspection-summary">GET /api/qc-inspection-summary (NEW — Approved/Rej/Dmg/Rwk Totals)</option>
                                    <option value="/api/qc-copq-cost">GET /api/qc-copq-cost (NEW — 8D CAPA Scrap &amp; Claim Cost Allocation)</option>
                                    <option value="/api/qc-incentive-budget">GET /api/qc-incentive-budget (NEW — ZQC_RATE &amp; WF 122 Payout Budget)</option>
                                    <option value="/api/budget-qc-hold-sync">POST /api/budget-qc-hold-sync (NEW — Budget Overrun / Vendor Claim Webhook)</option>
                                  </select>
                                </div>
                                <div><label className="text-[#8CA0B5] block mb-1">Supplier Code Filter</label><input value={budgetForm.supCode} onChange={(e) => setBudgetForm({ ...budgetForm, supCode: e.target.value })} className="w-full bg-[#1c2228] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-white" /></div>
                                <div><label className="text-[#8CA0B5] block mb-1">Date Window (`YYYY-MM-DD`)</label><input readOnly value={`${budgetForm.fromDate} → ${budgetForm.toDate}`} className="w-full bg-[#161c22] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-[#98A6B5]" /></div>
                              </div>
                            </div>
                          </div>
                        )}

                        {erpType === 'b1' && (
                          <div className="space-y-3 border-t border-[#2e3742] pt-3">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div><label className="text-[#8CA0B5] block mb-1">Service Layer URL (/b1s/v1)</label><input value={b1Form.url} onChange={(e) => setB1Form({ ...b1Form, url: e.target.value })} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-white" /></div>
                              <div><label className="text-[#8CA0B5] block mb-1">Company Database</label><input value={b1Form.db} onChange={(e) => setB1Form({ ...b1Form, db: e.target.value })} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-white" /></div>
                            </div>
                            <div className="p-3 rounded-lg bg-[#12171c] border border-[#2e3742] space-y-2.5">
                              <div className="font-semibold text-white">Authentication — SAP B1 Service User (PDN1, RIN1, RFPQR, QCPORESULTS, OWTR)</div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div><label className="text-[#8CA0B5] block mb-1">User name</label><input value={b1Form.user} onChange={(e) => setB1Form({ ...b1Form, user: e.target.value })} className="w-full bg-[#1c2228] border border-[#2e3742] rounded px-2.5 py-1.5 text-white" /></div>
                                <div><label className="text-[#8CA0B5] block mb-1">Password (Encrypted)</label><div className="flex gap-1.5"><input type={erpShowPw ? 'text' : 'password'} value={b1Form.pw} onChange={(e) => setB1Form({ ...b1Form, pw: e.target.value })} className="flex-1 bg-[#1c2228] border border-[#2e3742] rounded px-2.5 py-1.5 text-white" /><button onClick={() => setErpShowPw(!erpShowPw)} className="px-2.5 rounded bg-[#232b34] border border-[#394759]">{erpShowPw ? 'Hide' : 'Show'}</button></div></div>
                              </div>
                            </div>
                          </div>
                        )}

                        {erpType === 's4' && (
                          <div className="space-y-3 border-t border-[#2e3742] pt-3">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div className="sm:col-span-2"><label className="text-[#8CA0B5] block mb-1">S/4HANA API Host URL (/sap/opu/odata/...)</label><input value={s4Form.url} onChange={(e) => setS4Form({ ...s4Form, url: e.target.value })} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-white" /></div>
                              <div><label className="text-[#8CA0B5] block mb-1">SAP Client</label><input value={s4Form.client} onChange={(e) => setS4Form({ ...s4Form, client: e.target.value })} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-white" /></div>
                            </div>
                            <div className="p-3 rounded-lg bg-[#12171c] border border-[#2e3742] space-y-2.5">
                              <div className="flex gap-2">{[['basic', 'User & Password'], ['oauth', 'OAuth 2.0 (BTP/Cloud)'], ['cert', 'X.509 Client Cert']].map(([k, l]) => <button key={k} onClick={() => setS4Form({ ...s4Form, authMode: k })} className={`px-2.5 py-1 rounded font-semibold ${s4Form.authMode === k ? 'bg-[#0070F2] text-white' : 'bg-[#1c2228] text-[#98A6B5]'}`}>{l}</button>)}</div>
                              {s4Form.authMode === 'oauth' && <div className="grid grid-cols-2 gap-2"><input value={s4Form.tokenUrl} onChange={(e) => setS4Form({ ...s4Form, tokenUrl: e.target.value })} className="col-span-2 bg-[#1c2228] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-white" placeholder="OAuth Token URL" /><input value={s4Form.cid} onChange={(e) => setS4Form({ ...s4Form, cid: e.target.value })} className="bg-[#1c2228] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-white" placeholder="Client ID" /><input value={s4Form.scope} onChange={(e) => setS4Form({ ...s4Form, scope: e.target.value })} className="bg-[#1c2228] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-white" placeholder="Scope" /></div>}
                              {s4Form.authMode === 'cert' && <div className="text-[#98A6B5]">Upload X.509 <code>.p12/.pfx</code> certificate (&lt; 50 KB) for mutual TLS to S/4HANA Gateway.</div>}
                              {s4Form.authMode === 'basic' && <div className="text-[#98A6B5]">Communication User (<code>QM_COMM_USER</code>) + Password mapped to <code>API_INSPECTIONLOT_SRV</code>.</div>}
                            </div>
                          </div>
                        )}

                        {/* Advanced Section */}
                        <div className="border-t border-[#2e3742] pt-3">
                          <button onClick={() => setErpAdvOpen(!erpAdvOpen)} className="font-semibold text-[#C8D1DB] hover:text-white flex items-center gap-1">{erpAdvOpen ? '▾' : '▸'} Advanced Transport Settings</button>
                          {erpAdvOpen && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2.5">
                              <div><label className="text-[#8CA0B5] block mb-1">Timeout (5–120 seconds)</label><input type="number" min="5" max="120" value={erpTimeout} onChange={(e) => setErpTimeout(Number(e.target.value))} className="w-28 bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-white" /></div>
                              <label className="flex items-center gap-2 text-[#C8D1DB] cursor-pointer pt-4"><input type="checkbox" checked={erpSelfSigned} onChange={(e) => setErpSelfSigned(e.target.checked)} /><span>Allow self-signed SSL certificate (On-Premise B1 / Local API)</span></label>
                            </div>
                          )}
                        </div>

                        <div className="flex justify-end gap-2 border-t border-[#2e3742] pt-3">
                          <button onClick={() => {
                            const ts = new Date().toISOString().slice(11, 19) + ' UTC';
                            const sample = erpType === 'budget' ? {
                              endpoint: `${budgetForm.url}${budgetForm.endpoint}`,
                              headers: budgetForm.requireKey ? { 'x-api-key': '***SHA256-VERIFIED***' } : {},
                              success: true,
                              supplier_code: budgetForm.supCode,
                              window: `${budgetForm.fromDate}..${budgetForm.toDate}`,
                              data: budgetForm.endpoint.includes('damage') ? [{ supplier_code: budgetForm.supCode, damage_qty: 18, ic_rejected_qty: 30, gate_scrap_qty: 12 }]
                                : budgetForm.endpoint.includes('return') ? [{ supplier_code: budgetForm.supCode, return_qty: 12, sri_lot: '60000000901' }]
                                : budgetForm.endpoint.includes('copq') ? { total_copq_lkr: 66900, open_8d_cases: 3, recoverable_vendor_claim_lkr: 18000 }
                                : budgetForm.endpoint.includes('incentive') ? { period: '2026-12', eligible_inspectors: 11, accrued_payout_lkr: 284500, budget_variance_pct: -2.4 }
                                : { qc_lots_inspected: 42, approved_qty: 1472, rejected_qty: 25, rework_qty: 15, damaged_qty: 5 }
                            } : erpType === 'b1' ? { status: 'Connected', serviceLayer: b1Form.url, companyDB: b1Form.db, sessionTimeout: 30, udoReady: ['RFPQR', 'QCPORESULTS'] }
                              : { status: 'Connected', host: s4Form.url, client: s4Form.client, apis: ['API_INSPECTIONLOT_SRV', 'QM_USAGE_DECISION', 'ZQC_GATE_LOT'] };
                            setErpTestState({ status: 'ok', ts, payload: sample, msg: `Connected successfully in 142ms (${erpType === 'budget' ? budgetForm.endpoint : erpType.toUpperCase()}).` });
                            notifyToast(`Connection test PASSED for ${erpType === 'budget' ? 'Budget Module API' : erpType.toUpperCase()}!`, 'ok');
                          }} className="px-3.5 py-1.5 rounded bg-[#232b34] border border-[#394759] hover:border-[#4db1ff] text-white font-semibold">Test Connection</button>
                          <button onClick={() => { setErpTestState({ status: 'idle', ts: null, payload: null, msg: 'Changes discarded.' }); notifyToast('Reverted unsaved connection edits.', 'info'); }} className="px-3.5 py-1.5 rounded bg-[#232b34] border border-[#394759] text-[#C8D1DB]">Discard</button>
                          <button onClick={() => {
                            const ts = new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
                            const meta = erpType === 'budget' ? { erp: 'Budget Module API (supplier-portal-api)', host: budgetForm.url, db: budgetForm.db, auth: budgetForm.requireKey ? 'x-api-key SHA-256' : 'Open (Dev)', user: 'qc-bridge-svc', timeout: erpTimeout, changedAt: ts, changedBy: role.user }
                              : erpType === 'b1' ? { erp: 'SAP Business One', host: b1Form.url, db: b1Form.db, auth: 'Service Layer User', user: b1Form.user, timeout: erpTimeout, changedAt: ts, changedBy: role.user }
                              : { erp: 'SAP S/4HANA', host: s4Form.url, db: `Client ${s4Form.client}`, auth: s4Form.authMode.toUpperCase(), user: 'QM_COMM_USER', timeout: erpTimeout, changedAt: ts, changedBy: role.user };
                            setErpSavedMeta(meta);
                            notifyToast(`Saved ${meta.erp} connection configuration!`, 'ok');
                          }} style={{ backgroundColor: ap.brandColor }} className="px-4 py-1.5 rounded text-white font-semibold">Save Connection</button>
                        </div>
                      </div>

                      {/* Right Stacked Cards (5 cols) */}
                      <div className="lg:col-span-5 space-y-4">
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-2.5">
                          <div className="flex justify-between items-center"><span className="font-semibold text-white">Connection Test &amp; Payload Preview</span><Pill tone={erpTestState.status === 'ok' ? 'ok' : 'neutral'}>{erpTestState.status === 'ok' ? 'Connected ✓' : 'Idle'}</Pill></div>
                          <div className="text-[#98A6B5]">{erpTestState.msg} {erpTestState.ts && <span className="font-mono-num text-[#4db1ff]">({erpTestState.ts})</span>}</div>
                          {erpTestState.payload && <pre className="bg-[#12171c] border border-[#2e3742] rounded p-2.5 font-mono-num text-[10.5px] text-[#4db1ff] overflow-x-auto max-h-56">{JSON.stringify(erpTestState.payload, null, 2)}</pre>}
                        </div>
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-2">
                          <div className="font-semibold text-white">Saved Connection Settings</div>
                          <div className="grid grid-cols-2 gap-y-1.5 text-[11.5px]">
                            <span className="text-[#8CA0B5]">Active Connector:</span><span className="text-white font-semibold">{erpSavedMeta.erp}</span>
                            <span className="text-[#8CA0B5]">Server / Host:</span><span className="font-mono-num text-[#4db1ff] truncate">{erpSavedMeta.host}</span>
                            <span className="text-[#8CA0B5]">Database:</span><span className="font-mono-num text-white">{erpSavedMeta.db}</span>
                            <span className="text-[#8CA0B5]">Auth Method:</span><span>{erpSavedMeta.auth} ({erpSavedMeta.user})</span>
                            <span className="text-[#8CA0B5]">Last Updated:</span><span className="font-mono-num">{erpSavedMeta.changedAt} · {erpSavedMeta.changedBy}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeApp === 'appearance' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <h1 className="font-display text-lg font-bold text-white">Appearance Studio — Theme, Brand Palette, Sign-In &amp; Menu (FLP_THEME)</h1>
                        <p className="text-xs text-[#98A6B5] mt-0.5">Live-customizes theme, brand accent, sidebar colour, typography scale, sign-in hero layout, and menu visibility across the QC Module.</p>
                      </div>
                      <button onClick={() => { setAp(DEF_APPEAR); notifyToast('Reset preview to Fiori Horizon Dark defaults.', 'info'); }} className="px-3 py-1.5 rounded bg-[#232b34] border border-[#394759] hover:border-[#4db1ff] text-xs font-semibold text-white">↺ Reset to Horizon Defaults</button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
                      {/* Left 5-Tab Studio (7 cols) */}
                      <div className="lg:col-span-7 bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-4">
                        <div className="flex flex-wrap gap-1.5 border-b border-[#2e3742] pb-2.5">
                          {[['theme', 'Theme & Colours'], ['text', 'Text & Branding'], ['login', 'Login Page'], ['menu', 'Menu Visibility'], ['logo', 'Logo & Backgrounds']].map(([k, l]) => (
                            <button key={k} onClick={() => setApTab(k)} style={apTab === k ? { backgroundColor: ap.brandColor } : {}} className={`px-3 py-1.5 rounded font-semibold ${apTab === k ? 'text-white' : 'bg-[#12171c] text-[#98A6B5] hover:text-white'}`}>{l}</button>
                          ))}
                        </div>

                        {apTab === 'theme' && (
                          <div className="space-y-4">
                            <div>
                              <label className="text-[#8CA0B5] block mb-1.5">Theme Mode (Live Shell Preview)</label>
                              <div className="inline-flex rounded-lg border border-[#2e3742] bg-[#12171c] p-1 gap-1">
                                {[['light', '☀ Light'], ['dark', '☾ Dark Horizon'], ['device', '🖥 Follow Device']].map(([k, l]) => (
                                  <button key={k} onClick={() => setAp({ ...ap, themeMode: k })} style={ap.themeMode === k ? { backgroundColor: ap.brandColor } : {}} className={`px-3 py-1.5 rounded-md font-semibold ${ap.themeMode === k ? 'text-white' : 'text-[#98A6B5]'}`}>{l}</button>
                                ))}
                              </div>
                            </div>
                            <div>
                              <label className="text-[#8CA0B5] block mb-1.5">Brand Accent Colour (`{ap.brandColor}`)</label>
                              <div className="flex items-center gap-2.5">
                                {['#0070F2', '#ec1d27', '#0f766e', '#7c3aed', '#ea580c', '#0f172a'].map((c) => (
                                  <button key={c} onClick={() => setAp({ ...ap, brandColor: c })} style={{ backgroundColor: c }} className={`w-7 h-7 rounded-full border-2 ${ap.brandColor === c ? 'border-white scale-110' : 'border-transparent'}`} title={c} />
                                ))}
                              </div>
                            </div>
                            <div>
                              <label className="text-[#8CA0B5] block mb-1.5">Left Menu Colour (`{ap.sidebarColor}`)</label>
                              <div className="flex items-center gap-2.5">
                                {['#161c22', '#211a19', '#0f172a', '#1e3a5f', '#27272a'].map((c) => (
                                  <button key={c} onClick={() => setAp({ ...ap, sidebarColor: c })} style={{ backgroundColor: c }} className={`w-7 h-7 rounded-full border-2 ${ap.sidebarColor === c ? 'border-white scale-110' : 'border-[#394759]'}`} title={c} />
                                ))}
                              </div>
                            </div>
                          </div>
                        )}

                        {apTab === 'text' && (
                          <div className="space-y-3">
                            <div className="grid grid-cols-2 gap-3">
                              <div><label className="text-[#8CA0B5] block mb-1">Font Family</label><select value={ap.fontFamily} onChange={(e) => setAp({ ...ap, fontFamily: e.target.value })} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 text-white"><option>Public Sans</option><option>IBM Plex Sans</option><option>Plus Jakarta Sans</option><option>Noto Sans Sinhala</option></select></div>
                              <div><label className="text-[#8CA0B5] block mb-1">Interface Scale ({ap.fontScale}%)</label><input type="range" min="85" max="125" step="5" value={ap.fontScale} onChange={(e) => setAp({ ...ap, fontScale: Number(e.target.value) })} className="w-full" /></div>
                            </div>
                            <div className="grid grid-cols-2 gap-3 p-3 rounded-lg bg-[#12171c] border border-[#2e3742]">
                              <div>
                                <label className="text-[#8CA0B5] block mb-1">Bilingual UI Language (M01 · EN / සිංහල)</label>
                                <div className="flex gap-1.5">
                                  <button onClick={() => setLang('EN')} className={`px-3 py-1 rounded font-semibold ${lang === 'EN' ? 'bg-[#0070F2] text-white' : 'bg-[#1c2228] text-[#98A6B5]'}`}>English (EN)</button>
                                  <button onClick={() => setLang('SI')} className={`px-3 py-1 rounded font-semibold ${lang === 'SI' ? 'bg-purple-600 text-white' : 'bg-[#1c2228] text-[#98A6B5]'}`}>EN + සිංහල</button>
                                </div>
                              </div>
                              <div>
                                <label className="text-[#8CA0B5] block mb-1">Shop-Floor Device Preview Frame</label>
                                <div className="flex gap-1.5">
                                  <button onClick={() => setMobileMode(false)} className={`px-3 py-1 rounded font-semibold ${!mobileMode ? 'bg-[#0070F2] text-white' : 'bg-[#1c2228] text-[#98A6B5]'}`}>Desktop 1440</button>
                                  <button onClick={() => setMobileMode(true)} className={`px-3 py-1 rounded font-semibold ${mobileMode ? 'bg-emerald-600 text-white' : 'bg-[#1c2228] text-[#98A6B5]'}`}>Mobile 390×844</button>
                                </div>
                              </div>
                            </div>
                            <div className="grid grid-cols-3 gap-3">
                              <div><label className="text-[#8CA0B5] block mb-1">Company Name</label><input value={ap.companyName} onChange={(e) => setAp({ ...ap, companyName: e.target.value })} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 text-white" /></div>
                              <div><label className="text-[#8CA0B5] block mb-1">Menu Title</label><input value={ap.menuTitle} onChange={(e) => setAp({ ...ap, menuTitle: e.target.value })} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 text-white" /></div>
                              <div><label className="text-[#8CA0B5] block mb-1">Logo Code (3 ch)</label><input maxLength={3} value={ap.logoLetter} onChange={(e) => setAp({ ...ap, logoLetter: e.target.value.toUpperCase() })} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 font-mono-num text-white" /></div>
                            </div>
                          </div>
                        )}

                        {apTab === 'login' && (
                          <div className="space-y-3">
                            <div className="grid grid-cols-4 gap-2">
                              {[['left', 'Panel Left'], ['right', 'Panel Right'], ['center', 'Centred'], ['plain', 'Sign-in Only']].map(([k, l]) => (
                                <button key={k} onClick={() => setAp({ ...ap, loginLayout: k })} className={`p-2 rounded border text-center font-semibold ${ap.loginLayout === k ? 'border-[#0070F2] bg-[#0070F2]/15 text-white' : 'border-[#2e3742] bg-[#12171c] text-[#98A6B5]'}`}>{l}</button>
                              ))}
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <div><label className="text-[#8CA0B5] block mb-1">Sign-In Title</label><input value={ap.loginTitle} onChange={(e) => setAp({ ...ap, loginTitle: e.target.value })} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 text-white" /></div>
                              <div><label className="text-[#8CA0B5] block mb-1">Subtitle</label><input value={ap.loginSub} onChange={(e) => setAp({ ...ap, loginSub: e.target.value })} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 text-white" /></div>
                            </div>
                            <div><label className="text-[#8CA0B5] block mb-1">Vision Headline</label><input value={ap.loginHeadline} onChange={(e) => setAp({ ...ap, loginHeadline: e.target.value })} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2.5 py-1.5 text-white" /></div>
                          </div>
                        )}

                        {apTab === 'menu' && (
                          <div className="max-h-60 overflow-y-auto space-y-1.5 pr-1">
                            {APPS.filter((a) => a.id !== 'home').map((a) => {
                              const locked = ['appearance', 'erp_conn', 'f1492'].includes(a.id);
                              const vis = !ap.hiddenIds.includes(a.id);
                              return (
                                <div key={a.id} className="flex items-center justify-between px-2.5 py-1.5 rounded bg-[#12171c] border border-[#2e3742]">
                                  <div><span className="text-white font-medium">{a.title}</span> <span className="font-mono-num text-[10px] text-[#7F91A4]">({a.code})</span></div>
                                  <label className="flex items-center gap-1.5"><input type="checkbox" disabled={locked} checked={vis} onChange={() => setAp({ ...ap, hiddenIds: vis ? [...ap.hiddenIds, a.id] : ap.hiddenIds.filter((x) => x !== a.id) })} /><span>{locked ? 'Required' : 'Visible'}</span></label>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {apTab === 'logo' && (
                          <div className="space-y-3">
                            <div><label className="text-[#8CA0B5] block mb-1">Background Pattern Preset</label><div className="flex gap-2">{[['grid', 'Fiori Grid'], ['monsoon', 'Monsoon Lines'], ['dots', 'Technical Dots']].map(([k, l]) => <button key={k} onClick={() => setAp({ ...ap, bgPattern: k })} className={`px-3 py-1.5 rounded border ${ap.bgPattern === k ? 'border-[#0070F2] bg-[#0070F2]/15 text-white' : 'border-[#2e3742] bg-[#12171c] text-[#98A6B5]'}`}>{l}</button>)}</div></div>
                            <div><label className="text-[#8CA0B5] block mb-1">Brand Overlay Opacity ({ap.brandOverlay}%)</label><input type="range" min="0" max="95" step="5" value={ap.brandOverlay} onChange={(e) => setAp({ ...ap, brandOverlay: Number(e.target.value) })} className="w-full" /></div>
                          </div>
                        )}

                        <div className="flex justify-between items-center border-t border-[#2e3742] pt-3">
                          <span className="text-[#98A6B5]">{apDirty ? 'Unsaved appearance changes previewing live.' : 'All appearance changes saved.'}</span>
                          <div className="flex gap-2">
                            <button disabled={!apDirty} onClick={() => { setAp(apSaved); notifyToast('Discarded unsaved appearance edits.', 'info'); }} className="px-3 py-1.5 rounded bg-[#232b34] border border-[#394759] disabled:opacity-40">Discard</button>
                            <button disabled={!apDirty} onClick={() => { setApSaved(ap); notifyToast('Saved appearance theme for all QC Module users!', 'ok'); }} style={{ backgroundColor: ap.brandColor }} className="px-4 py-1.5 rounded text-white font-semibold disabled:opacity-40">Save for everyone</button>
                          </div>
                        </div>
                      </div>

                      {/* Right Live Preview Column (5 cols) */}
                      <div className="lg:col-span-5 space-y-4">
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-2.5">
                          <div className="font-semibold text-white">Live Sign-In Page Preview ({ap.loginLayout})</div>
                          <div className={`rounded-lg overflow-hidden border border-[#2e3742] min-h-[175px] flex ${ap.loginLayout === 'right' ? 'flex-row-reverse' : ''}`}>
                            {ap.loginLayout !== 'plain' && (
                              <div style={{ backgroundColor: ap.brandColor, opacity: ap.brandOverlay / 100 + 0.15 }} className={`${ap.loginLayout === 'center' ? 'hidden' : 'w-1/2'} p-3.5 text-white flex flex-col justify-between`}>
                                <div className="text-[9px] uppercase tracking-wider opacity-85">Quality Management</div>
                                <div className="font-display font-bold text-xs leading-snug">{ap.loginHeadline}</div>
                                <div className="flex flex-wrap gap-1">{['QM Plans', '4-Gate', '8D CAPA'].map((t) => <span key={t} className="px-1.5 py-0.5 rounded-full bg-white/20 text-[9px]">{t}</span>)}</div>
                              </div>
                            )}
                            <div className={`flex-1 p-3.5 ${isLightTheme ? 'bg-white text-slate-900' : 'bg-[#12171c] text-white'} flex flex-col justify-center space-y-2`}>
                              <div className="font-display font-bold text-xs">{ap.companyName}</div>
                              <div className="font-semibold text-[11px]">{ap.loginTitle}</div>
                              <div className="text-[9.5px] opacity-70">{ap.loginSub}</div>
                              <div className="h-5 rounded bg-slate-500/20 border border-slate-500/30" />
                              <div className="h-5 rounded bg-slate-500/20 border border-slate-500/30" />
                              <div style={{ backgroundColor: ap.brandColor }} className="h-6 rounded text-white text-[10px] font-semibold flex items-center justify-center">Sign in</div>
                            </div>
                          </div>
                        </div>
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 space-y-2.5">
                          <div className="font-semibold text-white">Sample Controls (Live Shell Preview)</div>
                          <div className="flex flex-wrap items-center gap-2">
                            <button style={{ backgroundColor: ap.brandColor }} className="px-3 py-1.5 rounded text-white font-semibold">Primary Action</button>
                            <button className="px-3 py-1.5 rounded bg-[#232b34] border border-[#394759] text-[#DCE2E8]">Secondary</button>
                            <Pill tone="ok">Approved UD</Pill>
                            <Pill tone="err">AQL LOCKED</Pill>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeApp === 's4_map' && (
                  <div className="space-y-4 max-w-7xl mx-auto">
                    <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <h1 className="font-display text-lg font-bold text-white">Complete 62-Feature S/4HANA Map &amp; 75-Screen Naturub SDD Coverage</h1>
                        <p className="text-xs text-[#98A6B5] mt-0.5">All 62 legacy QC features in S/4HANA order PLUS <b>100% closure of all 7 Naturub SDD Gap Domains (75 Screens · 130 HANA Tables)</b>.</p>
                      </div>
                      <div className="flex flex-wrap gap-1.5 text-xs">
                        <button onClick={() => setMapMode('legacy62')} className={`px-3 py-1.5 rounded font-semibold border ${mapMode === 'legacy62' ? 'bg-[#0070F2] text-white border-[#0070F2]' : 'bg-[#232b34] text-[#C8D1DB] border-[#394759]'}`}>62 Legacy Menus ({MAP_62.length})</button>
                        <button onClick={() => setMapMode('sdd75')} className={`px-3 py-1.5 rounded font-semibold border ${mapMode === 'sdd75' ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-[#232b34] text-[#C8D1DB] border-[#394759]'}`}>Naturub SDD 7-Gap Coverage (7/7 ✓)</button>
                      </div>
                    </div>

                    {mapMode === 'sdd75' ? (
                      <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden text-xs">
                        <table className="w-full">
                          <thead className="bg-[#161c22] text-[#94A7BA] border-b border-[#2e3742]"><tr><th className="p-3 text-left">Gap ID</th><th className="p-3 text-left">SDD Capability Domain</th><th className="p-3 text-left">SDD Screen &amp; Sec Scope</th><th className="p-3 text-left">Filled Inside Wireframe</th><th className="p-3 text-left">Status</th><th className="p-3 text-right">Open</th></tr></thead>
                          <tbody className="divide-y divide-[#25303D]">
                            {SDD_GAP_MAP.map((g) => (
                              <tr key={g.gap} onClick={() => { setMapMode('legacy62'); setActiveApp(g.appId); }} className="hover:bg-[#232b34] cursor-pointer">
                                <td className="p-3 font-mono-num text-[#4db1ff] font-bold">{g.gap}</td><td className="p-3 text-white font-semibold">{g.domain}</td><td className="p-3 font-mono-num text-[#98A6B5]">{g.screens}</td><td className="p-3 text-[#C8D1DB]">{g.target}</td><td className="p-3"><Pill tone="ok">{g.status}</Pill></td><td className="p-3 text-right text-[#4db1ff] font-semibold">Launch →</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <>
                        <div className="flex flex-wrap justify-between items-center gap-2">
                          <input value={mapSearch} onChange={(e) => setMapSearch(e.target.value)} placeholder="Filter 62 menus (e.g. ICI, Gate, Escape, Template, GRPO, Shift)..." className="w-full max-w-md bg-[#1c2228] border border-[#2e3742] rounded-lg px-3 py-2 text-xs text-white" />
                          <div className="flex flex-wrap gap-1.5 text-xs">
                            {[['ALL', `All (${MAP_62.length})`], ['SAP Native', `SAP QM Native (${MAP_62.filter((x) => x.cat === 'SAP Native').length})`], ['ERP Native', `ERP Native / Sync Replaced (${MAP_62.filter((x) => x.cat === 'ERP Native').length})`], ['Clean-Core Custom', `Custom Z-RAP Extensions (${MAP_62.filter((x) => x.cat === 'Clean-Core Custom').length})`]].map(([k, l]) => (
                              <button key={k} onClick={() => setMapFilter(k)} className={`px-2.5 py-1.5 rounded font-semibold border ${mapFilter === k ? 'bg-[#0070F2] text-white border-[#0070F2]' : 'bg-[#232b34] text-[#C8D1DB] border-[#394759]'}`}>{l}</button>
                            ))}
                          </div>
                        </div>
                        <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl overflow-hidden">
                          <table className="w-full text-xs">
                            <thead className="bg-[#161c22] text-[#94A7BA] border-b border-[#2e3742]"><tr><th className="p-2.5 text-left">#</th><th className="p-2.5 text-left">Legacy Group</th><th className="p-2.5 text-left">Existing QC Module Feature</th><th className="p-2.5 text-left">Mapped SAP S/4HANA Target (Ordered Flow)</th><th className="p-2.5 text-left">Classification</th><th className="p-2.5 text-right">Jump</th></tr></thead>
                            <tbody className="divide-y divide-[#25303D]">
                              {filteredMap62.map((m) => (
                                <tr key={m.n} onClick={() => setActiveApp(m.appId)} className="hover:bg-[#232b34] cursor-pointer">
                                  <td className="p-2.5 font-mono-num text-[#7F91A4]">{m.n}</td>
                                  <td className="p-2.5 text-[#98A6B5]">{m.grp}</td>
                                  <td className="p-2.5 text-white font-medium">{m.legacy}</td>
                                  <td className="p-2.5 text-[#4db1ff] font-medium">{m.s4}</td>
                                  <td className="p-2.5"><FitBadge fit={m.cat} /></td>
                                  <td className="p-2.5 text-right text-[#4db1ff] font-semibold">Open →</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </>
                    )}
                  </div>
                )}

              </main>
            </div>
          </div>

          {/* ==================== MODAL 1: Z-POPUP QC INSPECTOR BATCH SPLIT & SERVER CLOCK ==================== */}
          {inspPopupOpen && (
            <div className="fixed inset-0 bg-black/65 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden">
                <div className="px-4 py-3 border-b border-[#2e3742] flex justify-between items-center bg-[#161c22]">
                  <span className="font-display font-semibold text-sm text-white">Clean-Core Side-Panel in QE51N/F1685 — QC Inspector Split</span>
                  <button onClick={() => setInspPopupOpen(false)} className="text-[#98A6B5] hover:text-white"><Icon name="x" className="w-4 h-4" /></button>
                </div>
                <div className="p-4 space-y-3 text-xs">
                  <div className="p-2.5 rounded bg-[#0070F2]/15 border border-[#0070F2]/40 text-[#C8D1DB]">Enforces <code>Sum(QC Qty) &lt;= Batch Qty (1,000 M)</code> with tamper-proof server clock.</div>
                  <div className="grid grid-cols-3 gap-2.5">
                    <div><label className="text-[#8CA0B5] block mb-1">Batch</label><input readOnly value="RM-FAB-881" className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2 py-1.5 font-mono-num" /></div>
                    <div><label className="text-[#8CA0B5] block mb-1">Inspector</label><input readOnly value={role.user} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2 py-1.5" /></div>
                    <div><label className="text-[#8CA0B5] block mb-1">Split Qty</label><input type="number" value={newSplitQty} onChange={(e) => setNewSplitQty(e.target.value)} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-2 py-1.5 font-mono-num text-white" /></div>
                  </div>
                  <table className="w-full text-xs border border-[#2e3742]">
                    <thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-2 text-left">Session</th><th className="p-2 text-left">Inspector</th><th className="p-2 text-left">Status</th><th className="p-2 text-left">Server Window</th><th className="p-2 text-left">Qty</th></tr></thead>
                    <tbody className="divide-y divide-[#25303D]">{inspSplits.map((s) => <tr key={s.sid}><td className="p-2 font-mono-num">{s.sid}</td><td className="p-2">{s.inspector}</td><td className="p-2"><Pill tone={s.status === 'Confirm' ? 'ok' : 'warn'}>{s.status}</Pill></td><td className="p-2 font-mono-num">{s.start} → {s.end}</td><td className="p-2 font-mono-num">{s.qty}</td></tr>)}</tbody>
                  </table>
                </div>
                <div className="px-4 py-3 border-t border-[#2e3742] bg-[#161c22] flex justify-end gap-2">
                  <button onClick={() => setInspPopupOpen(false)} className="px-3 py-1.5 rounded bg-[#232b34] border border-[#394759] text-xs">Close</button>
                  <button onClick={() => {
                    const add = Number(newSplitQty); const cur = inspSplits.reduce((a, b) => a + b.qty, 0);
                    if (add <= 0 || cur + add > 1000) return notifyToast(`Blocked: Split total (${cur + add}) > Batch Qty 1,000!`, 'err');
                    setInspSplits([...inspSplits, { sid: 'SES-' + (101 + inspSplits.length), inspector: role.user, status: 'Confirm', start: '14:01:10 UTC', end: new Date().toISOString().slice(11, 19) + ' UTC', qty: add }]);
                    notifyToast(`Saved session (${add} M) with server timestamps!`, 'ok');
                  }} className="px-3.5 py-1.5 rounded bg-[#0070F2] text-white text-xs font-semibold">Save Session</button>
                </div>
              </div>
            </div>
          )}

          {/* ==================== MODAL 2: TRACE 5 RANDOM DEFECTS ==================== */}
          {traceModalOpen && (
            <div className="fixed inset-0 bg-black/65 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden">
                <div className="px-4 py-3 border-b border-[#2e3742] flex justify-between items-center bg-[#161c22]">
                  <span className="font-display font-semibold text-sm text-white">Backward Genealogy — 5 Random Defects Traced to Source Inspectors</span>
                  <button onClick={() => setTraceModalOpen(false)} className="text-[#98A6B5] hover:text-white"><Icon name="x" className="w-4 h-4" /></button>
                </div>
                <div className="p-4">
                  <table className="w-full text-xs border border-[#2e3742]">
                    <thead className="bg-[#161c22] text-[#94A7BA]"><tr><th className="p-2 text-left">Defect</th><th className="p-2 text-left">Found At</th><th className="p-2 text-left">End Line</th><th className="p-2 text-left">Canopy</th><th className="p-2 text-left">Cut Panel</th><th className="p-2 text-left">Origin 01 Lot / GRPO</th></tr></thead>
                    <tbody className="divide-y divide-[#25303D]">
                      <tr><td className="p-2 font-mono-num text-rose-300">DEF-01 Broken Rib</td><td className="p-2">Final AQL (CON-002)</td><td className="p-2">IN-003 Kasun</td><td className="p-2">IN-002 Nimali</td><td className="p-2">IN-001 Ravi</td><td className="p-2 font-mono-num text-[#4db1ff]">10000004201 (GRPO #5001)</td></tr>
                      <tr><td className="p-2 font-mono-num text-rose-300">DEF-02 Loose Stitch</td><td className="p-2">Final AQL (CON-002)</td><td className="p-2">IN-003 Kasun</td><td className="p-2">IN-002 Nimali</td><td className="p-2">IN-001 Ravi</td><td className="p-2 font-mono-num text-[#4db1ff]">10000004201 (GRPO #5001)</td></tr>
                      <tr><td className="p-2 font-mono-num text-rose-300">DEF-03 Canopy Tear</td><td className="p-2">End Line (END-001)</td><td className="p-2">—</td><td className="p-2">IN-002 Nimali</td><td className="p-2">IN-001 Ravi</td><td className="p-2 font-mono-num text-[#4db1ff]">10000004201 (GRPO #5001)</td></tr>
                      <tr><td className="p-2 font-mono-num text-rose-300">DEF-04 Mis-cut Panel</td><td className="p-2">Canopy (CNY-001)</td><td className="p-2">—</td><td className="p-2">—</td><td className="p-2">IN-001 Ravi</td><td className="p-2 font-mono-num text-[#4db1ff]">10000004201 (GRPO #5001)</td></tr>
                      <tr><td className="p-2 font-mono-num text-rose-300">DEF-05 Handle Snap</td><td className="p-2">Origin 06 Return (#714)</td><td className="p-2">IN-003 Kasun</td><td className="p-2">IN-002 Nimali</td><td className="p-2">IN-001 Ravi</td><td className="p-2 font-mono-num text-[#4db1ff]">10000004201 (GRPO #5001)</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="px-4 py-3 border-t border-[#2e3742] bg-[#161c22] flex justify-end"><button onClick={() => setTraceModalOpen(false)} className="px-3.5 py-1.5 rounded bg-[#0070F2] text-white text-xs font-semibold">Close</button></div>
              </div>
            </div>
          )}

          {/* ==================== MODAL 3: PRINTABLE COA PDF PREVIEW ==================== */}
          {coaModalOpen && (
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden">
                <div className="px-4 py-3 border-b border-[#2e3742] flex justify-between items-center bg-[#161c22]">
                  <span className="font-display font-semibold text-sm text-white">Output Management — Inspection Certificate (COA) inside Lot</span>
                  <div className="flex gap-2">
                    <button onClick={() => notifyToast('COA PDF sent to S/4 Output Management print queue!', 'ok')} className="px-3 py-1 rounded bg-[#0070F2] text-white text-xs font-semibold">Print / Save PDF</button>
                    <button onClick={() => setCoaModalOpen(false)} className="px-2.5 py-1 rounded bg-[#232b34] text-xs">Close</button>
                  </div>
                </div>
                <div className="p-5 bg-[#12171c] max-h-[75vh] overflow-y-auto">
                  <div className="bg-white text-slate-900 p-6 rounded shadow text-xs space-y-4">
                    <div className="flex justify-between border-b border-slate-300 pb-3">
                      <div><div className="text-base font-bold">CERTIFICATE OF ANALYSIS (COA)</div><div className="text-slate-600">Plant 1100 · S/4HANA Quality Management</div></div>
                      <div className="text-right font-mono-num"><div><b>Lot:</b> 10000004201 (ICI-00042)</div><div><b>GRPO:</b> #5001</div><div><b>UD Status:</b> {autoLineStatus}</div></div>
                    </div>
                    <table className="w-full border border-slate-300 text-xs">
                      <thead className="bg-slate-100"><tr><th className="p-2 border border-slate-300 text-left">MIC</th><th className="p-2 border border-slate-300 text-left">Spec</th><th className="p-2 border border-slate-300 text-left">Measured</th><th className="p-2 border border-slate-300 text-left">Valuation</th></tr></thead>
                      <tbody>{evaluatedReadings.map((r) => <tr key={r.id}><td className="p-2 border border-slate-300">{r.name}</td><td className="p-2 border border-slate-300">{r.cond}</td><td className="p-2 border border-slate-300 font-mono-num">{r.val}</td><td className="p-2 border border-slate-300 font-bold">{r.finalRes}</td></tr>)}</tbody>
                    </table>
                    <div className="pt-4 flex justify-between text-slate-600"><div>Technician: {role.user}</div><div>Decision: Flexible Workflow / QA11</div></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== MOBILE SHOP-FLOOR COMPANION OVERLAY (390x844 · M01–M25) ==================== */}
          {mobileMode && (
            <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-40 flex items-center justify-center p-4">
              <div className="w-[390px] h-[760px] max-h-[92vh] bg-[#12171c] border-4 border-[#394759] rounded-[34px] shadow-2xl flex flex-col overflow-hidden">
                <div className="px-4 py-2.5 bg-[#1c2228] border-b border-[#2e3742] flex justify-between items-center text-[11px]">
                  <span className="font-semibold text-white">{lang === 'SI' ? 'ජංගම QC (M01–M25)' : 'Mobile QC (M01–M25)'}</span>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px]">Offline Sync Ready (7d)</span>
                    <button onClick={() => setMobileMode(false)} className="px-2 py-0.5 rounded bg-[#232b34] text-white">Desktop</button>
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-3.5 space-y-3 text-xs">
                  {mobTab === 'myday' && (
                    <>
                      <div className="p-3 rounded-xl bg-gradient-to-r from-[#0040b0] to-[#0070F2] text-white">
                        <div className="text-[11px] opacity-85">{lang === 'SI' ? 'මගේ දිනය · මුරය S1 (M02)' : 'My Day · Shift S1 (M02)'}</div>
                        <div className="font-display text-base font-bold mt-0.5">{role.user} · 96.4% RFT Today</div>
                        <div className="text-[11px] mt-1 opacity-90">Alloc: RM Dock + Dye Lab · 6 Pending · 0 Overdue</div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          ['Scan QR / Box (M04)', 'Open Token Scanner', () => setQrModalOpen(true)],
                          ['Lab Timer (M20–21)', '24.2°C / 62% RH', () => setMobTab('labm')],
                          ['WPY / Shade (M24–25)', 'Barcode Beam & Box', () => setMobTab('floor')],
                          ['Ad-Hoc Hold (M15)', 'Lock + Notice R05', () => { setMobileMode(false); setActiveApp('z_batch'); }],
                        ].map(([t, s, fn]) => (
                          <button key={t} onClick={fn} className="p-2.5 rounded-xl bg-[#1c2228] border border-[#2e3742] hover:border-[#4db1ff] text-left">
                            <div className="font-semibold text-white">{t}</div><div className="text-[10.5px] text-[#98A6B5] mt-0.5">{s}</div>
                          </button>
                        ))}
                      </div>
                      <div className="p-3 rounded-xl bg-[#1c2228] border border-[#2e3742] space-y-1.5">
                        <div className="font-semibold text-white">Next Up Queue (M03)</div>
                        <div className="p-2 rounded bg-[#12171c] flex justify-between"><span>ICI-00042 (RM-FAB-881)</span><Pill tone="warn">Due 25m</Pill></div>
                        <div className="p-2 rounded bg-[#12171c] flex justify-between"><span>LOOM-W04 Audit (M12)</span><Pill tone="err">Due 7m</Pill></div>
                      </div>
                    </>
                  )}
                  {mobTab === 'labm' && (
                    <div className="space-y-2.5">
                      <div className="p-3 rounded-xl bg-[#1c2228] border border-[#2e3742] space-y-2">
                        <div className="font-semibold text-white">M20/M21 Mobile Lab Tester (TRF-2627-0018)</div>
                        <div className="font-mono-num text-[#4db1ff]">Sub-Sample: LS-2627-0018-1 · Rack B2</div>
                        <div>Ambient: {labTemp}°C / {labRh}% RH · Timer: {Math.floor(labElapsedSec / 60)}m</div>
                        <button onClick={() => setMobTab('myday')} className="w-full py-1.5 rounded bg-[#0070F2] text-white font-semibold">Record Greyscale {labGreyscale} → Done</button>
                      </div>
                    </div>
                  )}
                  {mobTab === 'floor' && (
                    <div className="space-y-2.5">
                      <div className="p-3 rounded-xl bg-[#1c2228] border border-[#2e3742] space-y-2">
                        <div className="font-semibold text-white">M24 Shade Boxes &amp; M25 WPY Barcode</div>
                        <div>Beam BEAM-8812-A · Actual {(wpyInput.netKg * 1000 / Math.max(1, wpyInput.lenYds)).toFixed(2)} g/yd</div>
                        <button onClick={() => setMobTab('myday')} className="w-full py-1.5 rounded bg-emerald-600 text-white font-semibold">Confirm Shade A + Release MINI OIGN</button>
                      </div>
                    </div>
                  )}
                </div>
                <div className="px-3 py-2 bg-[#1c2228] border-t border-[#2e3742] grid grid-cols-4 gap-1 text-[10.5px]">
                  {[['myday', 'My Day'], ['labm', 'Lab M20'], ['floor', 'Floor M24'], ['close', 'Desktop']].map(([k, l]) => (
                    <button key={k} onClick={() => k === 'close' ? setMobileMode(false) : setMobTab(k)} className={`py-1.5 rounded font-semibold ${mobTab === k ? 'bg-[#0070F2] text-white' : 'text-[#98A6B5]'}`}>{l}</button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==================== MODAL 4: UNIVERSAL QR & BARCODE RESOLVER (M04 / W29) ==================== */}
          {qrModalOpen && (
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl shadow-2xl w-full max-w-lg overflow-hidden text-xs">
                <div className="px-4 py-3 border-b border-[#2e3742] flex justify-between items-center bg-[#161c22]">
                  <span className="font-display font-semibold text-sm text-white">Universal QR &amp; Code-128 Resolver (M04 · NQC_S_QR)</span>
                  <button onClick={() => setQrModalOpen(false)} className="text-[#98A6B5] hover:text-white"><Icon name="x" className="w-4 h-4" /></button>
                </div>
                <div className="p-4 space-y-3">
                  <div><label className="text-[#8CA0B5] block mb-1">Opaque Token / Barcode Input</label><input value={qrScanCode} onChange={(e) => setQrScanCode(e.target.value)} className="w-full bg-[#12171c] border border-[#2e3742] rounded px-3 py-1.5 font-mono-num text-[#4db1ff]" /></div>
                  <div className="flex flex-wrap gap-1.5">
                    {[['NQC-QR-TRF-2627-0018', 'Lab TRF Sample'], ['QCPASS-CC-2627-0041', 'Tag Card R03'], ['BATCH-RM-FAB-881-B01', 'Batch Hold M14'], ['REVOKED-OLD-DOC-09', 'Cancelled Token']].map(([code, lbl]) => (
                      <button key={code} onClick={() => setQrScanCode(code)} className="px-2.5 py-1 rounded bg-[#232b34] border border-[#394759] text-white">{lbl}</button>
                    ))}
                  </div>
                  <div className="p-3 rounded-lg bg-[#12171c] border border-[#2e3742]">
                    {qrScanCode.includes('REVOKED') ? <span className="text-rose-300 font-semibold">⚠ DOCUMENT CANCELLED / TOKEN REVOKED (NQC_S_QR) — Scan rejected!</span> : <span className="text-emerald-300">Verified Token: <b>{qrScanCode}</b> → Role-filtered actions unlocked ✓</span>}
                  </div>
                </div>
                <div className="px-4 py-3 border-t border-[#2e3742] bg-[#161c22] flex justify-end gap-2">
                  <button onClick={() => setQrModalOpen(false)} className="px-3 py-1.5 rounded bg-[#232b34] border border-[#394759]">Close</button>
                  <button disabled={qrScanCode.includes('REVOKED')} onClick={() => { setQrModalOpen(false); setActiveApp(qrScanCode.includes('TRF') ? 'l01_trf' : qrScanCode.includes('BATCH') ? 'z_batch' : 'z_textile'); notifyToast(`Resolved ${qrScanCode} & navigated to target module!`, 'ok'); }} className="px-3.5 py-1.5 rounded bg-[#0070F2] text-white font-semibold disabled:opacity-40">Resolve &amp; Open Target →</button>
                </div>
              </div>
            </div>
          )}

          {/* ==================== MODAL 5: SEPARATE-LAYER IMAGE MARK-UP (M08) ==================== */}
          {markupModalOpen && (
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-[#1c2228] border border-[#2e3742] rounded-xl shadow-2xl w-full max-w-lg overflow-hidden text-xs">
                <div className="px-4 py-3 border-b border-[#2e3742] flex justify-between items-center bg-[#161c22]">
                  <span className="font-display font-semibold text-sm text-white">Evidence Image Mark-Up Layer (M08 · Original Photo Preserved Intact)</span>
                  <button onClick={() => setMarkupModalOpen(false)} className="text-[#98A6B5] hover:text-white"><Icon name="x" className="w-4 h-4" /></button>
                </div>
                <div className="p-4 space-y-3">
                  <div onClick={(e) => { const rect = e.currentTarget.getBoundingClientRect(); setMarkupAnnotations([...markupAnnotations, { x: Math.round(e.clientX - rect.left), y: Math.round(e.clientY - rect.top), label: `Pin #${markupAnnotations.length + 1}` }]); }} className="relative h-44 rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 border border-[#2e3742] cursor-crosshair overflow-hidden flex items-center justify-center text-[#98A6B5]">
                    <span>Click canvas to add defect circle / arrow overlay (Raw photo untouched)</span>
                    {markupAnnotations.map((a, idx) => (
                      <div key={idx} style={{ left: a.x - 14, top: a.y - 14 }} className="absolute w-7 h-7 rounded-full border-2 border-rose-500 flex items-center justify-center"><span className="text-[9px] text-rose-300 font-bold whitespace-nowrap -mt-8">{a.label}</span></div>
                    ))}
                  </div>
                </div>
                <div className="px-4 py-3 border-t border-[#2e3742] bg-[#161c22] flex justify-between items-center">
                  <span className="text-[#98A6B5]">Stamp: ICI-00042 · MIC-GSM · Original Hash Verified</span>
                  <button onClick={() => { setMarkupModalOpen(false); notifyToast(`Saved ${markupAnnotations.length} vector annotations cleanly over original photo!`, 'ok'); }} className="px-3.5 py-1.5 rounded bg-[#0070F2] text-white font-semibold">Save Annotation Layer</button>
                </div>
              </div>
            </div>
          )}

          {toast && (
            <div className={`fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg shadow-2xl border text-xs font-medium ${toast.tone === 'err' ? 'bg-rose-950/95 border-rose-500 text-rose-100' : toast.tone === 'ok' ? 'bg-emerald-950/95 border-emerald-500 text-emerald-100' : toast.tone === 'warn' ? 'bg-amber-950/95 border-amber-500 text-amber-100' : 'bg-[#1c2228] border-[#4db1ff] text-white'}`}>
              {toast.msg}
            </div>
          )}
        </div>
      );
    }
