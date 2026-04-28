import * as React from 'react';
import { useState, useRef } from 'react';
import { useChecklist } from '../context';
import { Workstream } from '../data';
import { taskKey, formatDateForInput, formatDateForDisplay } from '../state';
import { TaskRow } from './TaskRow';
import { MilestoneBlock } from './MilestoneBlock';

interface TaskContext {
  ws: string;
  pi: number;
  mId: string | null;
  ti: number;
  keys: string[];
  groupKey: string;
}

interface PhaseBlockProps {
  ws: Workstream;
  pi: number;
  onOpenModal: (key: string, text: string, context: TaskContext) => void;
}

export function PhaseBlock({ ws, pi, onOpenModal }: PhaseBlockProps) {
  const { isPhExpanded, togglePh, isChecked, isDeleted, getOrder, getTimeline, setTimeline } = useChecklist();
  const ph = ws.phases[pi];
  const pk = `${ws.id}|p${pi}`;
  const open = isPhExpanded(pk);
  const [isEditing, setIsEditing] = useState(false);
  const startRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLInputElement>(null);

  // Build keys
  let keys: string[];
  if (ws.type === 'milestones' && ph.milestones) {
    keys = ph.milestones.flatMap(m =>
      m.tasks.map((_, ti) => taskKey(ws.id, pi, m.id, ti))
    ).filter(k => !isDeleted(k));
  } else if (ph.tasks) {
    keys = ph.tasks.map((_, ti) => taskKey(ws.id, pi, null, ti)).filter(k => !isDeleted(k));
  } else {
    keys = [];
  }

  const done = keys.filter(k => isChecked(k)).length;
  const tot = keys.length;

  const timeline = getTimeline(pk);

  const handleSave = () => {
    const start = startRef.current?.value.trim() || '';
    const end = endRef.current?.value.trim() || '';
    if (start && end) {
      setTimeline(pk, { start, end });
    } else {
      setTimeline(pk, null);
    }
    setIsEditing(false);
  };

  const sortedKeys = [...keys].sort((a, b) => {
    const oa = getOrder(a) ?? 999999;
    const ob = getOrder(b) ?? 999999;
    return oa !== ob ? oa - ob : a.localeCompare(b);
  });

  return (
    <div className="phase-block">
      <div
        className="phase-header"
        onClick={() => { if (!isEditing) togglePh(pk); }}
      >
        <span className="phase-name" style={{ color: ws.color }}>{ph.name}</span>

        {!isEditing && (
          timeline ? (
            <span className="phase-schedule">
              <span>{formatDateForDisplay(timeline.start)} → {formatDateForDisplay(timeline.end)}</span>
              <span className="phase-schedule-edit-icon" onClick={e => { e.stopPropagation(); setIsEditing(true); }}>✎</span>
            </span>
          ) : (
            <span
              className="phase-schedule clickable"
              onClick={e => { e.stopPropagation(); setIsEditing(true); }}
            >
              {ph.sched || 'Add timeline'}
            </span>
          )
        )}

        {isEditing && (
          <div className="phase-timeline-edit active" style={{ flexDirection: 'column', gap: 6 }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
              <input
                type="date"
                ref={startRef}
                className="phase-timeline-input"
                defaultValue={timeline ? formatDateForInput(timeline.start) : ''}
                autoFocus
                onKeyDown={e => { if (e.key === 'Enter') handleSave(); if (e.key === 'Escape') setIsEditing(false); }}
              />
              <span style={{ color: 'var(--cds-text-helper)' }}>→</span>
              <input
                type="date"
                ref={endRef}
                className="phase-timeline-input"
                defaultValue={timeline ? formatDateForInput(timeline.end) : ''}
                onKeyDown={e => { if (e.key === 'Enter') handleSave(); if (e.key === 'Escape') setIsEditing(false); }}
              />
              <button className="phase-timeline-btn save" onClick={handleSave}>✓</button>
              <button className="phase-timeline-btn cancel" onClick={() => setIsEditing(false)}>✕</button>
            </div>
          </div>
        )}

        <span className="phase-count">{done}/{tot}</span>
        <span className={`phase-chev${open ? ' open' : ''}`}>▾</span>
      </div>

      {open && (
        <div className="phase-tasks">
          {ws.type === 'milestones' && ph.milestones
            ? ph.milestones.map(m => (
                <MilestoneBlock key={m.id} ws={ws} pi={pi} milestone={m} onOpenModal={onOpenModal} />
              ))
            : ph.tasks && sortedKeys.map(k => {
                const parts = k.split('|');
                const ti = parseInt(parts[2].substring(1));
                const context: TaskContext = { ws: ws.id, pi, mId: null, ti, keys: sortedKeys, groupKey: pk };
                return <TaskRow key={k} taskKey={k} text={ph.tasks![ti]} color={ws.color} context={context} onOpenModal={onOpenModal} />;
              })
          }
        </div>
      )}
    </div>
  );
}
