import React from 'react';
import { ClassificationBadge } from '../types/qm';

export const ClassificationTag: React.FC<{ type: ClassificationBadge }> = ({ type }) => {
  const styles: Record<ClassificationBadge, string> = {
    'SAP S/4HANA Native':
      'bg-[#e6f0fc] text-[#0057b8] border-[#9ec5f8] dark:bg-[#0070F2]/15 dark:text-[#4db1ff] dark:border-[#0070F2]/35',
    'SAP ERP Native':
      'bg-[#e9eef4] text-[#334155] border-[#cbd5e1] dark:bg-[#2a333d] dark:text-[#c5d0dc] dark:border-[#3d4a58]',
    'Clean-Core Custom (Z-RAP)':
      'bg-[#fef3c7] text-[#92400e] border-[#fcd34d] dark:bg-[#f59e0b]/12 dark:text-[#fbbf24] dark:border-[#f59e0b]/35',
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
    positive:
      'bg-[#ecfdf5] text-[#047857] border-[#a7f3d0] dark:bg-[#10b981]/12 dark:text-[#34d399] dark:border-[#10b981]/30',
    negative:
      'bg-[#fef2f2] text-[#b91c1c] border-[#fecaca] dark:bg-[#ef4444]/12 dark:text-[#f87171] dark:border-[#ef4444]/30',
    warning:
      'bg-[#fffbeb] text-[#b45309] border-[#fde68a] dark:bg-[#f59e0b]/12 dark:text-[#fbbf24] dark:border-[#f59e0b]/30',
    info: 'bg-[#eff6ff] text-[#0057b8] border-[#bfdbfe] dark:bg-[#0070F2]/15 dark:text-[#4db1ff] dark:border-[#0070F2]/35',
    neutral:
      'bg-[#eef2f6] text-[#475569] border-[#cbd5e1] dark:bg-[#252d36] dark:text-[#9fb0c2] dark:border-[#37424f]',
  };
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-[11px] font-mono font-medium rounded-[4px] border whitespace-nowrap shrink-0 ${styles[tone]}`}
    >
      {label}
    </span>
  );
};
