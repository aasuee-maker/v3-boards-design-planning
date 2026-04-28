import { useState, useCallback, useRef, useEffect } from 'react';

const KEY = 'q3_checklist_v2';

export interface Comment {
  text: string;
  timestamp: string;
}

interface ChecklistState {
  ck: Record<string, boolean>;      // checked tasks
  ws: Record<string, boolean>;      // workstream expanded
  ph: Record<string, boolean>;      // phase expanded
  ms: Record<string, boolean>;      // milestone expanded
  cm: Record<string, Comment[]>;    // comments
  et: Record<string, string>;       // edited text
  dt: Record<string, boolean>;      // deleted tasks
  ord: Record<string, number>;      // custom order
  tl: Record<string, { start: string; end: string } | null>; // timelines
}

function load(): ChecklistState {
  try {
    const r = localStorage.getItem(KEY);
    const parsed = r ? JSON.parse(r) : {};
    return {
      ck: parsed.ck || {},
      ws: parsed.ws || {},
      ph: parsed.ph || {},
      ms: parsed.ms || {},
      cm: parsed.cm || {},
      et: parsed.et || {},
      dt: parsed.dt || {},
      ord: parsed.ord || {},
      tl: parsed.tl || {},
    };
  } catch {
    return { ck: {}, ws: {}, ph: {}, ms: {}, cm: {}, et: {}, dt: {}, ord: {}, tl: {} };
  }
}

export function useChecklistState() {
  const [state, setState] = useState<ChecklistState>(load);
  const stateRef = useRef(state);
  stateRef.current = state;

  const save = useCallback((newState: ChecklistState) => {
    try { localStorage.setItem(KEY, JSON.stringify(newState)); } catch {}
  }, []);

  const update = useCallback((updater: (prev: ChecklistState) => ChecklistState) => {
    setState(prev => {
      const next = updater(prev);
      save(next);
      return next;
    });
  }, [save]);

  // Checked
  const isChecked = useCallback((k: string) => !!stateRef.current.ck[k], []);
  const toggleChecked = useCallback((k: string) => {
    update(s => ({ ...s, ck: { ...s.ck, [k]: !s.ck[k] } }));
  }, [update]);

  // Workstream expanded (default true)
  const isWsExpanded = useCallback((id: string) => stateRef.current.ws[id] !== false, []);
  const toggleWs = useCallback((id: string) => {
    update(s => ({ ...s, ws: { ...s.ws, [id]: s.ws[id] === false ? true : false } }));
  }, [update]);

  // Phase expanded (default true)
  const isPhExpanded = useCallback((k: string) => stateRef.current.ph[k] !== false, []);
  const togglePh = useCallback((k: string) => {
    update(s => ({ ...s, ph: { ...s.ph, [k]: s.ph[k] === false ? true : false } }));
  }, [update]);

  // Milestone expanded (default true)
  const isMsExpanded = useCallback((k: string) => stateRef.current.ms[k] !== false, []);
  const toggleMs = useCallback((k: string) => {
    update(s => ({ ...s, ms: { ...s.ms, [k]: s.ms[k] === false ? true : false } }));
  }, [update]);

  // Comments
  const getComments = useCallback((k: string): Comment[] => stateRef.current.cm[k] || [], []);
  const setComments = useCallback((k: string, comments: Comment[]) => {
    update(s => ({ ...s, cm: { ...s.cm, [k]: comments } }));
  }, [update]);

  // Edited text
  const getEditedText = useCallback((k: string): string | undefined => stateRef.current.et[k], []);
  const setEditedText = useCallback((k: string, text: string) => {
    update(s => ({ ...s, et: { ...s.et, [k]: text } }));
  }, [update]);

  // Deleted
  const isDeleted = useCallback((k: string) => !!stateRef.current.dt[k], []);
  const setDeleted = useCallback((k: string, deleted: boolean) => {
    update(s => ({ ...s, dt: { ...s.dt, [k]: deleted } }));
  }, [update]);

  // Order
  const getOrder = useCallback((k: string): number | undefined => stateRef.current.ord[k], []);
  const setOrder = useCallback((k: string, order: number) => {
    update(s => ({ ...s, ord: { ...s.ord, [k]: order } }));
  }, [update]);

  // Timeline
  const getTimeline = useCallback((k: string) => stateRef.current.tl[k], []);
  const setTimeline = useCallback((k: string, timeline: { start: string; end: string } | null) => {
    update(s => ({ ...s, tl: { ...s.tl, [k]: timeline } }));
  }, [update]);

  // Reset
  const resetAll = useCallback(() => {
    update(s => ({ ...s, ck: {} }));
  }, [update]);

  return {
    state,
    isChecked, toggleChecked,
    isWsExpanded, toggleWs,
    isPhExpanded, togglePh,
    isMsExpanded, toggleMs,
    getComments, setComments,
    getEditedText, setEditedText,
    isDeleted, setDeleted,
    getOrder, setOrder,
    getTimeline, setTimeline,
    resetAll,
  };
}

// Key generation helpers
export function taskKey(wsId: string, pi: number, mId: string | null, ti: number): string {
  return mId ? `${wsId}|p${pi}|${mId}|t${ti}` : `${wsId}|p${pi}|t${ti}`;
}

// Date formatting helpers
export function formatDateForInput(dateStr: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  const date = new Date(dateStr);
  if (!isNaN(date.getTime())) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  return '';
}

export function formatDateForDisplay(dateStr: string): string {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return `${monthNames[date.getMonth()]} ${date.getDate()} (${dayNames[date.getDay()]})`;
}

export function formatTimestamp(isoString: string): string {
  const date = new Date(isoString);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
