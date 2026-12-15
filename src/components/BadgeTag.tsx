import React from 'react';
import { ClassificationBadge } from '../types/qm';

export const ClassificationTag: React.FC<{ type: ClassificationBadge }> = ({ type }) => {
  const styles: Record<ClassificationBadge, string> = {
    'SAP S/4HANA Native': 'bg-[#0070F2]/15 text-[#4db1ff] border-[#0070F2]/35',
    'SAP ERP Native': 'bg-[#2a333d] text-[#c5d0dc] border-[#3d4a58]',
    'Clean-Core Custom (Z-RAP)': 'bg-[#f59e0b]/12 text-[#fbbf24] border-[#f59e0b]/35',
  };
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-[11px] font-medium tracking-tight rounded-[4px] border whitespace-nowrap shrink-0 ${styles[type]}`}
    >
      {type}
    </span>
  );
};

export type SemanticTone = 'positive' | 'negative' | 'warning' | 'info' | 'neutral';

export const ObjectStatus: React.FC<{ label: string; tone: SemanticTone }> = ({ label, tone }) => {
  const styles: Record<SemanticTone, string> = {
    positive: 'bg-[#10b981]/12 text-[#34d399] border-[#10b981]/30',
    negative: 'bg-[#ef4444]/12 text-[#f87171] border-[#ef4444]/30',
    warning: 'bg-[#f59e0b]/12 text-[#fbbf24] border-[#f59e0b]/30',
    info: 'bg-[#0070F2]/15 text-[#4db1ff] border-[#0070F2]/35',
    neutral: 'bg-[#252d36] text-[#9fb0c2] border-[#37424f]',
  };
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-[11px] font-mono font-medium rounded-[4px] border whitespace-nowrap shrink-0 ${styles[tone]}`}
    >
      {label}
    </span>
  );
};
