import * as React from 'react';

export function QuestionsTab() {
  return (
    <div className="container" style={{ paddingTop: 24 }}>
      {/* Open Questions */}
      <div className="overview-section">
        <div className="overview-section-title">Open Questions</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { question: 'What level of hierarchy filtering is needed for the Hierarchy Deep Dive page — category, subcategory, or fineline?', initiative: 'Hierarchy Deep Dive Page', color: '#8a3ffc', bgColor: '#f6f2ff', owner: 'Greg + Rajat', status: 'Open' },
            { question: 'Are the returns data fields finalized, or are there additional metrics the business wants surfaced on the Returns Analysis Board?', initiative: 'Returns Analysis Board', color: '#8a3ffc', bgColor: '#f6f2ff', owner: 'Greg', status: 'Open' },
            { question: 'What branded content types need to be displayed on the Branded Search Board — ads, sponsored products, brand pages?', initiative: 'Branded Search Board', color: '#0f62fe', bgColor: '#edf5ff', owner: 'Rajat', status: 'Open' },
            { question: 'What is the scope of the Feature Board — is it feature flags, feature adoption metrics, or feature comparison?', initiative: 'Feature Board', color: '#8a3ffc', bgColor: '#f6f2ff', owner: 'Greg', status: 'Open' },
            { question: 'Should the OOS Tab show real-time inventory status or historical OOS trends, or both?', initiative: 'OOS Tab for E2E Inventory', color: '#8a3ffc', bgColor: '#f6f2ff', owner: 'Greg', status: 'Open' },
            { question: 'What shared components from Connect Team should be audited for reuse in V3 boards?', initiative: 'Connect Team Collaboration', color: '#0072c3', bgColor: '#e5f6ff', owner: 'Connect Team', status: 'Open' },
          ].map((q, i) => (
            <div key={i} style={{ background: 'var(--cds-layer-01)', border: '1px solid var(--cds-border-subtle)', borderRadius: 8, padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <span style={{ fontSize: 14, color: '#b28600', flexShrink: 0, marginTop: 1 }}>&#10067;</span>
                <span style={{ fontSize: 13, color: 'var(--cds-text-primary)', lineHeight: 1.5 }}>{q.question}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 24, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 11, fontWeight: 500, padding: '2px 10px', borderRadius: 1000, background: q.bgColor, color: q.color }}>{q.initiative}</span>
                <span style={{ fontSize: 11, color: 'var(--cds-text-secondary)' }}>Owner: <strong>{q.owner}</strong></span>
                <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 1000, background: '#fcf4d6', color: '#b28600' }}>{q.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
