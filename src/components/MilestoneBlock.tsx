import * as React from 'react';
import { useChecklist } from '../context';
import { Workstream, Milestone as MilestoneType } from '../data';
import { taskKey } from '../state';
import { TaskRow } from './TaskRow';

interface TaskContext {
  ws: string;
  pi: number;
  mId: string | null;
  ti: number;
  keys: string[];
  groupKey: string;
}

interface MilestoneBlockProps {
  ws: Workstream;
  pi: number;
  milestone: MilestoneType;
  onOpenModal: (key: string, text: string, context: TaskContext) => void;
}

export function MilestoneBlock({ ws, pi, milestone, onOpenModal }: MilestoneBlockProps) {
  const { isMsExpanded, toggleMs, isChecked, isDeleted, getOrder } = useChecklist();
  const mk = `${ws.id}|p${pi}|${milestone.id}`;
  const open = isMsExpanded(mk);

  const keys = milestone.tasks
    .map((_, ti) => taskKey(ws.id, pi, milestone.id, ti))
    .filter(k => !isDeleted(k))
    .sort((a, b) => {
      const oa = getOrder(a) ?? 999999;
      const ob = getOrder(b) ?? 999999;
      return oa !== ob ? oa - ob : a.localeCompare(b);
    });

  const done = keys.filter(k => isChecked(k)).length;
  const tot = keys.length;

  return (
    <div className="milestone-block">
      <div className="milestone-header" onClick={() => toggleMs(mk)}>
        <span className="m-badge" style={{ background: ws.color }}>{milestone.id}</span>
        <span className="m-title">{milestone.label}</span>
        <div className="m-tags">
          <span className="m-tag">{milestone.weeks}</span>
          <span className="m-tag">{done}/{tot}</span>
          {milestone.cp && <span className="m-tag cp" title={milestone.cpNote || ''}>CP Checkpoint</span>}
        </div>
        <span className={`m-chev${open ? ' open' : ''}`}>▾</span>
      </div>
      {open && (
        <div className="milestone-tasks">
          {keys.map(k => {
            const parts = k.split('|');
            const ti = parseInt(parts[3].substring(1));
            const context: TaskContext = { ws: ws.id, pi, mId: milestone.id, ti, keys, groupKey: mk };
            return <TaskRow key={k} taskKey={k} text={milestone.tasks[ti]} color={ws.color} context={context} onOpenModal={onOpenModal} />;
          })}
        </div>
      )}
    </div>
  );
}
