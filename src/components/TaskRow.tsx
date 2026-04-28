import * as React from 'react';
import { useChecklist } from '../context';

interface TaskContext {
  ws: string;
  pi: number;
  mId: string | null;
  ti: number;
  keys: string[];
  groupKey: string;
}

interface TaskRowProps {
  taskKey: string;
  text: string;
  color: string;
  context: TaskContext;
  onOpenModal: (key: string, text: string, context: TaskContext) => void;
}

function CheckIcon() {
  return (
    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
      <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

export function TaskRow({ taskKey, text, color, context, onOpenModal }: TaskRowProps) {
  const { isChecked, toggleChecked, getComments, getEditedText, isDeleted } = useChecklist();

  if (isDeleted(taskKey)) return null;

  const done = isChecked(taskKey);
  const comments = getComments(taskKey);
  const hasComments = comments.length > 0;
  const displayText = getEditedText(taskKey) || text;

  return (
    <div
      className={`task-row${done ? ' done' : ''}`}
      onClick={() => toggleChecked(taskKey)}
    >
      <div className="drag-handle" onClick={e => e.stopPropagation()}>⁞⁞</div>
      <div
        className={`chk${done ? ' on' : ''}`}
        onClick={e => { e.stopPropagation(); toggleChecked(taskKey); }}
      >
        {done && <CheckIcon />}
      </div>
      <span className="task-label">{displayText}</span>
      <div className="task-actions">
        <div
          className={`comment-btn${hasComments ? ' has-comment' : ''}`}
          onClick={e => { e.stopPropagation(); onOpenModal(taskKey, displayText, context); }}
        >
          💬{hasComments && <span className="comment-count">{comments.length}</span>}
        </div>
      </div>
    </div>
  );
}
