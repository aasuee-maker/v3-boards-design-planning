import * as React from 'react';
import { useChecklist } from '../context';
import { Workstream } from '../data';
import { taskKey } from '../state';
import { PhaseBlock } from './PhaseBlock';

interface TaskContext {
  ws: string;
  pi: number;
  mId: string | null;
  ti: number;
  keys: string[];
  groupKey: string;
}

interface WorkstreamBlockProps {
  ws: Workstream;
  onOpenModal: (key: string, text: string, context: TaskContext) => void;
}

export function WorkstreamBlock({ ws, onOpenModal }: WorkstreamBlockProps) {
  const { isWsExpanded, toggleWs, isChecked, isDeleted } = useChecklist();
  const open = isWsExpanded(ws.id);

  // Calculate all keys
  const keys: string[] = [];
  ws.phases.forEach((ph, pi) => {
    if (ws.type === 'milestones' && ph.milestones) {
      ph.milestones.forEach(m => m.tasks.forEach((_, ti) => keys.push(taskKey(ws.id, pi, m.id, ti))));
    } else if (ph.tasks) {
      ph.tasks.forEach((_, ti) => keys.push(taskKey(ws.id, pi, null, ti)));
    }
  });
  const activeKeys = keys.filter(k => !isDeleted(k));
  const done = activeKeys.filter(k => isChecked(k)).length;
  const tot = activeKeys.length;
  const pct = tot ? Math.round(done / tot * 100) : 0;

  return (
    <div className="workstream" id={`ws_${ws.id}`} style={{ '--ws-accent': ws.color } as React.CSSProperties}>
      <div className="ws-header" style={{ background: ws.soft }} onClick={() => toggleWs(ws.id)}>
        <div className="ws-header-left">
          <div className="ws-icon" style={{ background: ws.mid, color: ws.color }}>{ws.icon}</div>
          <div>
            <div className="ws-title">{ws.label}</div>
            <div className="ws-meta">
              <span className="ws-bw" style={{ background: ws.mid, color: ws.color }}>{ws.bw}</span>
              <span className="ws-prog-text">{done} / {tot} tasks</span>
            </div>
          </div>
        </div>
        <div className="ws-right">
          <div className="ws-mini-bar">
            <div className="ws-mini-fill" style={{ width: `${pct}%`, background: ws.color }} />
          </div>
          <div className={`ws-chevron${open ? ' open' : ''}`} style={{ color: ws.color }}>▾</div>
        </div>
      </div>
      {open && (
        <div className="ws-body">
          {ws.note && (
            <div className="ws-note" style={{ background: ws.soft, border: `1px solid ${ws.mid}` }}>
              {ws.note}
            </div>
          )}
          {ws.phases.map((_, pi) => (
            <PhaseBlock key={pi} ws={ws} pi={pi} onOpenModal={onOpenModal} />
          ))}
        </div>
      )}
    </div>
  );
}
