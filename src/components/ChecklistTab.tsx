import * as React from 'react';
import { useState } from 'react';
import { useChecklist } from '../context';
import { Workstream } from '../data';
import { WorkstreamBlock } from './WorkstreamBlock';
import { TaskModal } from './TaskModal';

interface TaskContext {
  ws: string;
  pi: number;
  mId: string | null;
  ti: number;
  keys: string[];
  groupKey: string;
}

interface ChecklistTabProps {
  filteredWS: Workstream[];
}

export function ChecklistTab({ filteredWS }: ChecklistTabProps) {
  const { resetAll } = useChecklist();
  const [modal, setModal] = useState<{ key: string; text: string; context: TaskContext } | null>(null);

  const handleOpenModal = (key: string, text: string, context: TaskContext) => {
    setModal({ key, text, context });
  };

  return (
    <div className="container" style={{ paddingTop: 24 }}>
      {/* Workstreams */}
      {filteredWS.map(ws => (
        <WorkstreamBlock key={ws.id} ws={ws} onOpenModal={handleOpenModal} />
      ))}

      {/* Footer */}
      <div className="footer">
        Each phase maps to a row group in your Airtable Gantt. CP = sister team alignment checkpoint.<br />
        Progress is saved automatically in your browser.
        <br />
        <button className="reset-btn" onClick={() => { if (confirm('Reset all checkboxes? This cannot be undone.')) resetAll(); }}>
          Reset all checkboxes
        </button>
      </div>

      {/* Modal */}
      {modal && (
        <TaskModal
          taskKey={modal.key}
          taskText={modal.text}
          context={modal.context}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
