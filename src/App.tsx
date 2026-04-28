import * as React from 'react';
import { useState, useMemo } from 'react';
import { ChecklistProvider, useChecklist } from './context';
import { WS, Workstream } from './data';
import { taskKey } from './state';
import { StickyBar } from './components/StickyBar';
import { PageHeader } from './components/PageHeader';
import { TabNav } from './components/TabNav';
import { OverviewTab } from './components/OverviewTab';
import { ChecklistTab } from './components/ChecklistTab';
import { DocumentsTab } from './components/DocumentsTab';
import { QuestionsTab } from './components/QuestionsTab';

function AppInner() {
  const [activeTab, setActiveTab] = useState('overview');
  const [filterWs, setFilterWs] = useState<string | null>(null);
  const { isChecked, isDeleted } = useChecklist();

  const filteredWS: Workstream[] = useMemo(() => {
    if (!filterWs) return WS;
    return WS.filter(ws => ws.id === filterWs);
  }, [filterWs]);

  const { totalTasks, doneTasks, pct } = useMemo(() => {
    let total = 0;
    let done = 0;
    filteredWS.forEach(ws => {
      ws.phases.forEach((ph, pi) => {
        if (ws.type === 'milestones' && ph.milestones) {
          ph.milestones.forEach(m => {
            m.tasks.forEach((_, ti) => {
              const k = taskKey(ws.id, pi, m.id, ti);
              if (!isDeleted(k)) {
                total++;
                if (isChecked(k)) done++;
              }
            });
          });
        } else if (ph.tasks) {
          ph.tasks.forEach((_, ti) => {
            const k = taskKey(ws.id, pi, null, ti);
            if (!isDeleted(k)) {
              total++;
              if (isChecked(k)) done++;
            }
          });
        }
      });
    });
    return { totalTasks: total, doneTasks: done, pct: total > 0 ? Math.round((done / total) * 100) : 0 };
  }, [filteredWS, isChecked, isDeleted]);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <StickyBar pct={pct} activeTab={activeTab} />
      <PageHeader totalTasks={totalTasks} doneTasks={doneTasks} pct={pct} filterWs={filterWs} onFilterChange={setFilterWs} />
      <TabNav activeTab={activeTab} onTabChange={handleTabChange} />
      {activeTab === 'overview' && <OverviewTab />}
      {activeTab === 'documents' && <DocumentsTab />}
      {activeTab === 'questions' && <QuestionsTab />}
      {activeTab === 'checklist' && <ChecklistTab filteredWS={filteredWS} />}
    </>
  );
}

export default function App() {
  return (
    <ChecklistProvider>
      <AppInner />
    </ChecklistProvider>
  );
}
