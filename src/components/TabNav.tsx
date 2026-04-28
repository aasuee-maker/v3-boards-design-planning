import * as React from 'react';

interface TabNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function TabNav({ activeTab, onTabChange }: TabNavProps) {
  return (
    <div className="tab-nav">
      <div className="container" style={{ display: 'flex', gap: 0, padding: '0 var(--cds-spacing-05)' }}>
        <button
          className={`tab-btn${activeTab === 'overview' ? ' active' : ''}`}
          onClick={() => onTabChange('overview')}
        >
          <span className="tab-icon">◎</span> Overview
        </button>
        <button
          className={`tab-btn${activeTab === 'documents' ? ' active' : ''}`}
          onClick={() => onTabChange('documents')}
        >
          <span className="tab-icon">&#128196;</span> Documents
        </button>
        <button
          className={`tab-btn${activeTab === 'questions' ? ' active' : ''}`}
          onClick={() => onTabChange('questions')}
        >
          <span className="tab-icon">&#10067;</span> Open Questions
        </button>
        <button
          className={`tab-btn${activeTab === 'checklist' ? ' active' : ''}`}
          onClick={() => onTabChange('checklist')}
        >
          <span className="tab-icon">☑</span> Checklist
        </button>
      </div>
    </div>
  );
}
