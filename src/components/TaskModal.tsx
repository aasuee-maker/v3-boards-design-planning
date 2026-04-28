import * as React from 'react';
import { useState, useEffect, useRef } from 'react';
import { useChecklist } from '../context';
import { formatTimestamp } from '../state';

interface TaskContext {
  ws: string;
  pi: number;
  mId: string | null;
  ti: number;
  keys: string[];
  groupKey: string;
}

interface TaskModalProps {
  taskKey: string;
  taskText: string;
  context: TaskContext;
  onClose: () => void;
}

export function TaskModal({ taskKey, taskText, context, onClose }: TaskModalProps) {
  const { getComments, setComments, setEditedText, setDeleted, getOrder, setOrder } = useChecklist();
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(taskText);
  const [commentText, setCommentText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const comments = getComments(taskKey);
  const idx = context.keys.indexOf(taskKey);
  const canMoveUp = idx > 0;
  const canMoveDown = idx < context.keys.length - 1;

  useEffect(() => {
    if (!isEditing && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isEditing]);

  const handleAddComment = () => {
    const text = commentText.trim();
    if (!text) return;
    const updated = [...comments, { text, timestamp: new Date().toISOString() }];
    setComments(taskKey, updated);
    setCommentText('');
  };

  const handleDeleteComment = (i: number) => {
    if (!confirm('Delete this comment?')) return;
    const updated = [...comments];
    updated.splice(i, 1);
    setComments(taskKey, updated);
  };

  const handleSaveEdit = () => {
    const text = editValue.trim();
    if (!text) return;
    setEditedText(taskKey, text);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (!confirm('Delete this task? This will also remove all its comments.')) return;
    setDeleted(taskKey, true);
    onClose();
  };

  const handleMove = (dir: 'up' | 'down') => {
    const targetIdx = dir === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= context.keys.length) return;
    const currentOrder = getOrder(taskKey) ?? idx;
    const targetKey = context.keys[targetIdx];
    const targetOrder = getOrder(targetKey) ?? targetIdx;
    setOrder(taskKey, targetOrder);
    setOrder(targetKey, currentOrder);
  };

  return (
    <div className="comment-modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="comment-modal" onClick={e => e.stopPropagation()}>
        <div className="comment-modal-header">
          <div className="comment-modal-title">
            {!isEditing && <div className="comment-modal-task">{taskText}</div>}
            {isEditing && (
              <input
                type="text"
                className="task-edit-input"
                style={{ display: 'block' }}
                value={editValue}
                onChange={e => setEditValue(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') handleSaveEdit(); if (e.key === 'Escape') setIsEditing(false); }}
                autoFocus
              />
            )}
            <div className="task-actions-row">
              {!isEditing ? (
                <>
                  <button className="task-action-btn edit" onClick={() => setIsEditing(true)}>Edit</button>
                  <button className="task-action-btn delete" onClick={handleDelete}>Delete</button>
                  {canMoveUp && <button className="task-action-btn" onClick={() => handleMove('up')}>Move Up</button>}
                  {canMoveDown && <button className="task-action-btn" onClick={() => handleMove('down')}>Move Down</button>}
                </>
              ) : (
                <>
                  <button className="task-action-btn save" onClick={handleSaveEdit}>Save</button>
                  <button className="task-action-btn cancel" onClick={() => setIsEditing(false)}>Cancel</button>
                </>
              )}
            </div>
          </div>
          <button className="comment-close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="comment-modal-body">
          <div className="section-label">Comments ({comments.length})</div>
          <div className="comment-list">
            {comments.length > 0 ? comments.map((c, i) => (
              <div className="comment-item" key={i}>
                <div className="comment-item-header">
                  <span className="comment-timestamp">{formatTimestamp(c.timestamp)}</span>
                  <button className="comment-delete-btn" onClick={() => handleDeleteComment(i)}>Delete</button>
                </div>
                <div className="comment-text">{c.text}</div>
              </div>
            )) : (
              <div className="empty-comments">No comments yet. Add one below.</div>
            )}
          </div>
        </div>

        <div className="comment-input-wrap">
          <textarea
            ref={textareaRef}
            className="comment-textarea"
            placeholder="Add a comment..."
            value={commentText}
            onChange={e => setCommentText(e.target.value)}
            onKeyDown={e => { if (e.metaKey && e.key === 'Enter') handleAddComment(); }}
          />
          <div className="comment-actions">
            <button className="comment-cancel-btn" onClick={onClose}>Close</button>
            <button className="comment-submit-btn" onClick={handleAddComment} disabled={!commentText.trim()}>Add Comment</button>
          </div>
        </div>
      </div>
    </div>
  );
}
