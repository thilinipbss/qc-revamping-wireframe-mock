import React from 'react';
import { QMProvider, useQM } from './context/QMContext';
import { ShellLayout } from './components/ShellLayout';
import { CoaPdfModal } from './components/CoaPdfModal';
import { Space0Home } from './screens/Space0Home';
import { Space1MasterData } from './screens/Space1MasterData';
import { Space2GoodsMovement } from './screens/Space2GoodsMovement';
import { Space3TechExecution } from './screens/Space3TechExecution';
import { Space4EngineerCapa } from './screens/Space4EngineerCapa';
import { Space5CustomZRap } from './screens/Space5CustomZRap';
import { Space6SystemAdmin } from './screens/Space6SystemAdmin';

const ScreenRouter: React.FC = () => {
  const { route } = useQM();

  switch (route.screenId) {
    // Space 0
    case 'shell-home':
    case 'f2360-tech-overview':
    case 'f2361-eng-overview':
      return <Space0Home />;

    // Space 1
    case 'qp03-plans':
    case 'qs23-mics':
    case 'qs41-catalogs':
    case 'qs51-selected-sets':
    case 'qdv2-sampling':
    case 'mm02-masters':
      return <Space1MasterData />;

    // Space 2
    case 'migo-goods-movement':
    case 'f1077-outbox':
      return <Space2GoodsMovement />;

    // Space 3
    case 'f2343-lots':
    case 'f1685-results':
      return <Space3TechExecution />;

    // Space 4
    case 'qa11-inbox':
    case 'qm01-capa':
      return <Space4EngineerCapa />;

    // Space 5
    case 'zqc-gate-lot':
    case 'zqc-eval-setup':
    case 'zqc-perf-rpt':
      return <Space5CustomZRap />;

    // Space 6
    case 'f1492-admin':
    case 'fit-gap-62':
    case 'sm59-erp-connections':
    case 'flp-appearance':
      return <Space6SystemAdmin />;

    default:
      return <Space0Home />;
  }
};

export default function App() {
  return (
    <QMProvider>
      <ShellLayout>
        <ScreenRouter />
      </ShellLayout>
      <CoaPdfModal />
    </QMProvider>
  );
}
