import * as React from 'react';
import { useEffect, useState } from 'react';

interface StickyBarProps {
  pct: number;
  activeTab: string;
}

export function StickyBar({ pct, activeTab }: StickyBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 180 && activeTab === 'checklist');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeTab]);

  return (
    <div className={`sticky-bar${visible ? ' visible' : ''}`}>
      <span className="sticky-bar-title">V3 Initiatives Checklist</span>
      <div className="sticky-bar-track">
        <div className="sticky-bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="sticky-bar-pct">{pct}%</span>
    </div>
  );
}
