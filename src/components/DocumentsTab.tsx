import * as React from 'react';

type DocEntry = {
  title: string;
  initiative: string;
  color: string;
  bgColor: string;
  link: string;
  linkLabel: string;
  uxNeeds: string;
};

const DOCUMENTS: DocEntry[] = [
  // ── Search Tab Redesign ──
  {
    title: 'Search Tab Redesign PRD',
    initiative: 'Branded Search Board',
    color: '#0f62fe',
    bgColor: '#edf5ff',
    link: 'https://confluence.walmart.com/display/DSIDVL/Search+Tab+Redesign+%7C+Product+Requirements',
    linkLabel: 'Open in Confluence',
    uxNeeds: 'Pending review',
  },

  // ── Tender Analysis ──
  {
    title: 'Tender Analysis PRD',
    initiative: 'Tender Analysis Board',
    color: '#007d79',
    bgColor: '#d9fbfb',
    link: 'https://confluence.walmart.com/display/DSIDVL/FY27Q1-DV_RB+-+RB+Boards',
    linkLabel: 'Open in Confluence',
    uxNeeds: 'Pending review',
  },
  {
    title: 'Tender Analysis Metrics',
    initiative: 'Tender Analysis Board',
    color: '#007d79',
    bgColor: '#d9fbfb',
    link: 'https://confluence.walmart.com/display/DSIDVL/Tender+Analysis',
    linkLabel: 'Open in Confluence',
    uxNeeds: 'Pending review',
  },

  // ── Business Overview ──
  {
    title: 'Business Overview PRD',
    initiative: 'Business Overview Board',
    color: '#6929c4',
    bgColor: '#f6f2ff',
    link: 'https://confluence.walmart.com/pages/viewpage.action?pageId=3189633862',
    linkLabel: 'Open in Confluence',
    uxNeeds: 'Pending review',
  },

  // ── End-to-End Inventory ──
  {
    title: 'End-to-End Inventory PRD',
    initiative: 'E2E Inventory Board',
    color: '#8a3ffc',
    bgColor: '#f6f2ff',
    link: 'http://confluence.walmart.com/display/DSIDVL/End-to-End+Inventory',
    linkLabel: 'Open in Confluence',
    uxNeeds: 'Pending review',
  },

  // ── Returns Analysis (local files) ──
  {
    title: 'Returns Dashboard PRD',
    initiative: 'Returns Analysis Board',
    color: '#d12771',
    bgColor: '#fff0f7',
    link: '',
    linkLabel: 'Local file — Returns_Analysis_Docs/Returns_Dashboard_PRD.docx',
    uxNeeds: 'Pending review',
  },
  {
    title: 'Returns Dashboard Metrics',
    initiative: 'Returns Analysis Board',
    color: '#d12771',
    bgColor: '#fff0f7',
    link: '',
    linkLabel: 'Local file — Returns_Analysis_Docs/Returns Dashboard Data.xlsx',
    uxNeeds: 'Pending review',
  },
  {
    title: 'RAD (Canada)',
    initiative: 'Returns Analysis Board',
    color: '#d12771',
    bgColor: '#fff0f7',
    link: 'https://rad.walmart.com/',
    linkLabel: 'Open RAD Canada',
    uxNeeds: 'Pending review',
  },
  {
    title: 'Dunnhumby Customer Loyalty',
    initiative: 'Returns Analysis Board',
    color: '#d12771',
    bgColor: '#fff0f7',
    link: 'https://app.powerbi.com/groups/cdb8da3a-20ce-46a1-91c2-5b6d2c2f9409/reports/eed1dc2a-00cc-479f-ace2-9d1355811107/9cade687892153a700e2?ctid=457a65b9-e5e8-45e1-83fb-85aa42633e5b&experience=power-bi',
    linkLabel: 'Open in Power BI',
    uxNeeds: 'Pending review',
  },
  {
    title: 'Dunnhumby Dashboard',
    initiative: 'Returns Analysis Board',
    color: '#d12771',
    bgColor: '#fff0f7',
    link: 'https://app.powerbi.com/groups/cdb8da3a-20ce-46a1-91c2-5b6d2c2f9409/reports/4fbd2e2c-6f70-45f4-b21c-57bc5c2f1e6c/b5f841d6131c08e02ddd?ctid=457a65b9-e5e8-45e1-83fb-85aa42633e5b&experience=power-bi',
    linkLabel: 'Open in Power BI',
    uxNeeds: 'Pending review',
  },
  {
    title: 'Quality Dashboard',
    initiative: 'Returns Analysis Board',
    color: '#d12771',
    bgColor: '#fff0f7',
    link: 'https://app.powerbi.com/groups/me/apps/b90de12c-780e-41a1-b8fa-c242cf91a05a/dashboards/316273a7-2d4d-42dc-a267-76309072594b?ctid=3cbcc3d3-094d-4006-9849-0d11d61f484d&experience=power-bi',
    linkLabel: 'Open in Power BI',
    uxNeeds: 'Pending review',
  },
];

export function DocumentsTab() {
  return (
    <div className="container" style={{ paddingTop: 24 }}>
      {/* Documents */}
      <div className="overview-section">
        <div className="overview-section-title">Documents</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {DOCUMENTS.map((doc, i) => (
            <div key={i} style={{ background: 'var(--cds-layer-01)', border: '1px solid var(--cds-border-subtle)', borderRadius: 8, padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 16, color: 'var(--cds-text-secondary)' }}>&#128196;</span>
                  <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--cds-text-primary)' }}>{doc.title}</span>
                </div>
                <span style={{ fontSize: 11, fontWeight: 500, padding: '2px 10px', borderRadius: 1000, background: doc.bgColor, color: doc.color }}>{doc.initiative}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--cds-text-secondary)', lineHeight: 1.5, paddingLeft: 26 }}>
                <strong style={{ color: 'var(--cds-text-primary)' }}>UX Needs:</strong> {doc.uxNeeds}
              </div>
              <div style={{ paddingLeft: 26 }}>
                {doc.link ? (
                  <a href={doc.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: doc.color, textDecoration: 'underline' }}>{doc.linkLabel}</a>
                ) : (
                  <span style={{ fontSize: 12, color: 'var(--cds-text-secondary)', fontStyle: 'italic' }}>{doc.linkLabel}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
