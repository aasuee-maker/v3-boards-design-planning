import * as React from 'react';

export function OverviewTab() {
  return (
    <div className="container" style={{ paddingTop: 24 }}>
      {/* Active Initiatives */}
      <div className="overview-section">
        <div className="overview-section-title">Active Initiatives</div>

        {/* V2 Design Support */}
        <div className="initiative-card" style={{ '--init-color': '#b28600' } as React.CSSProperties}>
          <div className="initiative-card-header">
            <div>
              <div className="initiative-card-title">V2 Boards — Design Support</div>
              <div className="initiative-card-desc">
                Ongoing design support for the existing V2 Boards product. Includes triaging incoming requests, addressing design issues and inconsistencies, and documenting known V2 issues to inform V3 decisions.
              </div>
            </div>
            <span className="initiative-card-label" style={{ background: '#fcf4d6', color: '#b28600' }}>Ongoing</span>
          </div>
          <div className="callout-box" style={{ background: '#fcf4d6', borderColor: '#b28600', color: '#684e00' }}>
            <div className="callout-box-title">Scope</div>
            <ul>
              <li>Triage incoming V2 design support requests</li>
              <li>Address design issues and inconsistencies as they arise</li>
              <li>Maintain design continuity between V2 and V3</li>
              <li>Document known V2 issues to inform V3 decisions</li>
            </ul>
          </div>

          {/* Progress to Release */}
          <div className="phase-stepper">
            {[
              { num: '✓', name: 'Triage', status: 'Complete', dotClass: 'complete', lineClass: 'complete' },
              { num: '2', name: 'Design Fixes', status: 'In Progress', dotClass: 'in-progress', lineClass: '' },
              { num: '3', name: 'QA Review', status: 'Up Next', dotClass: 'upcoming', lineClass: '' },
              { num: '4', name: 'Sign-off', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '5', name: 'Release', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
            ].map((step, i) => (
              <div className="phase-step" key={i}>
                <div className={`phase-step-dot ${step.dotClass}`}>{step.num}</div>
                <div className={`phase-step-line ${step.lineClass}`} />
                <div className="phase-step-name">{step.name}</div>
                <div className="phase-step-status">{step.status}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Data Visualization */}
        <div className="initiative-card" style={{ '--init-color': '#198038' } as React.CSSProperties}>
          <div className="initiative-card-header">
            <div>
              <div className="initiative-card-title">Data Visualization Patterns &amp; Guidelines</div>
              <div className="initiative-card-desc">
                Internal tool that standardizes how charts and data visuals are built across product teams. Includes a chart catalog, interactive configuration panel, usage guidelines, and a custom chart builder. Runs in parallel with board work during waiting periods.
              </div>
            </div>
            <span className="initiative-card-label" style={{ background: '#defbe6', color: '#198038' }}>40% BW</span>
          </div>
          <div className="phase-stepper">
            {[
              { num: '✓', name: 'Foundation', status: 'Phase A', dotClass: 'complete', lineClass: 'complete' },
              { num: 'B', name: 'Per-Chart Specs', status: 'In Progress', dotClass: 'in-progress', lineClass: '' },
              { num: 'C', name: 'Cross-Cutting', status: 'Up Next', dotClass: 'upcoming', lineClass: '' },
            ].map((step, i) => (
              <div className="phase-step" key={i}>
                <div className={`phase-step-dot ${step.dotClass}`}>{step.num}</div>
                <div className={`phase-step-line ${step.lineClass}`} />
                <div className="phase-step-name">{step.name}</div>
                <div className="phase-step-status">{step.status}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Returns Analysis Board */}
        <div className="initiative-card" style={{ '--init-color': '#8a3ffc' } as React.CSSProperties}>
          <div className="initiative-card-header">
            <div>
              <div className="initiative-card-title">Returns Analysis Board</div>
              <div className="initiative-card-desc">
                New board focused on returns data and analysis. Data is ready with high business impact. Led by Greg's team.
              </div>
            </div>
            <span className="initiative-card-label" style={{ background: '#f6f2ff', color: '#8a3ffc' }}>Greg's Team</span>
          </div>
          <div className="phase-stepper">
            {[
              { num: '1', name: 'PRD Review', status: 'In Progress', dotClass: 'in-progress', lineClass: '' },
              { num: '2', name: 'Concept & Test', status: 'Up Next', dotClass: 'upcoming', lineClass: '' },
              { num: '3', name: 'Stakeholder Review', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '4', name: 'Feasibility', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '5', name: 'Iteration & Test', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '6', name: 'Stakeholder Signoff', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '7', name: 'Leadership Sign Off', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '8', name: 'Spec & Handoff', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
            ].map((step, i) => (
              <div className="phase-step" key={i}>
                <div className={`phase-step-dot ${step.dotClass}`}>{step.num}</div>
                <div className={`phase-step-line ${step.lineClass}`} />
                <div className="phase-step-name">{step.name}</div>
                <div className="phase-step-status">{step.status}</div>
              </div>
            ))}
          </div>
          <div className="callout-box purple">
            <div className="callout-box-title">Status</div>
            <ul>
              <li><strong>Data is ready</strong> — Backend data pipeline complete, ready for design</li>
              <li>High business impact — prioritized for V3 delivery</li>
            </ul>
          </div>
        </div>

        {/* Branded Search */}
        <div className="initiative-card" style={{ '--init-color': '#0f62fe' } as React.CSSProperties}>
          <div className="initiative-card-header">
            <div>
              <div className="initiative-card-title">Branded Search Board</div>
              <div className="initiative-card-desc">
                Board design for the Branded Search experience. Led by Rajat's team — focused on delivering a cohesive search-driven board layout with branded content integration.
              </div>
            </div>
            <span className="initiative-card-label" style={{ background: '#edf5ff', color: '#0f62fe' }}>Rajat's Team</span>
          </div>
          <div className="phase-stepper">
            {[
              { num: '1', name: 'PRD Review', status: 'In Progress', dotClass: 'in-progress', lineClass: '' },
              { num: '2', name: 'Concept & Test', status: 'Up Next', dotClass: 'upcoming', lineClass: '' },
              { num: '3', name: 'Stakeholder Review', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '4', name: 'Feasibility', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '5', name: 'Iteration & Test', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '6', name: 'Stakeholder Signoff', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '7', name: 'Leadership Sign Off', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '8', name: 'Spec & Handoff', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
            ].map((step, i) => (
              <div className="phase-step" key={i}>
                <div className={`phase-step-dot ${step.dotClass}`}>{step.num}</div>
                <div className={`phase-step-line ${step.lineClass}`} />
                <div className="phase-step-name">{step.name}</div>
                <div className="phase-step-status">{step.status}</div>
              </div>
            ))}
          </div>
          <div className="callout-box blue">
            <div className="callout-box-title">Status</div>
            <ul><li>Placeholder — tasks and milestones to be defined</li></ul>
          </div>
        </div>

        {/* Hierarchy Deep Dive Page */}
        <div className="initiative-card" style={{ '--init-color': '#8a3ffc' } as React.CSSProperties}>
          <div className="initiative-card-header">
            <div>
              <div className="initiative-card-title">Hierarchy Deep Dive Page</div>
              <div className="initiative-card-desc">
                Feature parity with the existing Hierarchy Deep Dive in the current product, with potential for additional data and a redesign to align with the V3 design system. Joint effort between Greg's and Rajat's teams.
              </div>
            </div>
            <span className="initiative-card-label" style={{ background: '#f6f2ff', color: '#8a3ffc' }}>Greg's + Rajat's Team</span>
          </div>
          <div className="phase-stepper">
            {[
              { num: '1', name: 'PRD Review', status: 'In Progress', dotClass: 'in-progress', lineClass: '' },
              { num: '2', name: 'Concept & Test', status: 'Up Next', dotClass: 'upcoming', lineClass: '' },
              { num: '3', name: 'Stakeholder Review', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '4', name: 'Feasibility', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '5', name: 'Iteration & Test', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '6', name: 'Stakeholder Signoff', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '7', name: 'Leadership Sign Off', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '8', name: 'Spec & Handoff', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
            ].map((step, i) => (
              <div className="phase-step" key={i}>
                <div className={`phase-step-dot ${step.dotClass}`}>{step.num}</div>
                <div className={`phase-step-line ${step.lineClass}`} />
                <div className="phase-step-name">{step.name}</div>
                <div className="phase-step-status">{step.status}</div>
              </div>
            ))}
          </div>
          <div className="callout-box purple">
            <div className="callout-box-title">Status</div>
            <ul>
              <li><strong>Feature parity</strong> — Already exists in the current product</li>
              <li>Potential for additional data integration</li>
              <li>Redesign to align with V3 design system</li>
            </ul>
          </div>
        </div>

        {/* Feature Board */}
        <div className="initiative-card" style={{ '--init-color': '#8a3ffc' } as React.CSSProperties}>
          <div className="initiative-card-header">
            <div>
              <div className="initiative-card-title">Feature Board</div>
              <div className="initiative-card-desc">
                New Feature Board for V3. Led by Greg's team — scoping and design to be defined.
              </div>
            </div>
            <span className="initiative-card-label" style={{ background: '#f6f2ff', color: '#8a3ffc' }}>Greg's Team</span>
          </div>
          <div className="phase-stepper">
            {[
              { num: '1', name: 'PRD Review', status: 'In Progress', dotClass: 'in-progress', lineClass: '' },
              { num: '2', name: 'Concept & Test', status: 'Up Next', dotClass: 'upcoming', lineClass: '' },
              { num: '3', name: 'Stakeholder Review', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '4', name: 'Feasibility', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '5', name: 'Iteration & Test', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '6', name: 'Stakeholder Signoff', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '7', name: 'Leadership Sign Off', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '8', name: 'Spec & Handoff', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
            ].map((step, i) => (
              <div className="phase-step" key={i}>
                <div className={`phase-step-dot ${step.dotClass}`}>{step.num}</div>
                <div className={`phase-step-line ${step.lineClass}`} />
                <div className="phase-step-name">{step.name}</div>
                <div className="phase-step-status">{step.status}</div>
              </div>
            ))}
          </div>
          <div className="callout-box purple">
            <div className="callout-box-title">Status</div>
            <ul><li>Placeholder — scope and milestones to be defined</li></ul>
          </div>
        </div>

        {/* OOS Tab for E2E Inventory */}
        <div className="initiative-card" style={{ '--init-color': '#8a3ffc' } as React.CSSProperties}>
          <div className="initiative-card-header">
            <div>
              <div className="initiative-card-title">OOS Tab for E2E Inventory</div>
              <div className="initiative-card-desc">
                New Out-of-Stock tab addition to the E2E Inventory board. Led by Greg's team — extending inventory visibility with dedicated OOS tracking and analysis.
              </div>
            </div>
            <span className="initiative-card-label" style={{ background: '#f6f2ff', color: '#8a3ffc' }}>Greg's Team</span>
          </div>
          <div className="phase-stepper">
            {[
              { num: '1', name: 'PRD Review', status: 'In Progress', dotClass: 'in-progress', lineClass: '' },
              { num: '2', name: 'Concept & Test', status: 'Up Next', dotClass: 'upcoming', lineClass: '' },
              { num: '3', name: 'Stakeholder Review', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '4', name: 'Feasibility', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '5', name: 'Iteration & Test', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '6', name: 'Stakeholder Signoff', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '7', name: 'Leadership Sign Off', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
              { num: '8', name: 'Spec & Handoff', status: 'Not Started', dotClass: 'not-started', lineClass: '' },
            ].map((step, i) => (
              <div className="phase-step" key={i}>
                <div className={`phase-step-dot ${step.dotClass}`}>{step.num}</div>
                <div className={`phase-step-line ${step.lineClass}`} />
                <div className="phase-step-name">{step.name}</div>
                <div className="phase-step-status">{step.status}</div>
              </div>
            ))}
          </div>
          <div className="callout-box purple">
            <div className="callout-box-title">Status</div>
            <ul><li>Placeholder — scope and milestones to be defined</li></ul>
          </div>
        </div>

        {/* Connect Team */}
        <div className="initiative-card" style={{ '--init-color': '#0072c3' } as React.CSSProperties}>
          <div className="initiative-card-header">
            <div>
              <div className="initiative-card-title">Connect Team Collaboration</div>
              <div className="initiative-card-desc">
                Ongoing cross-team collaboration throughout V3 — sharing design progress, aligning on shared components, co-reviewing visualization standards, and maintaining design language consistency.
              </div>
            </div>
            <span className="initiative-card-label" style={{ background: '#e5f6ff', color: '#0072c3' }}>10% BW</span>
          </div>
          <div className="callout-box" style={{ background: '#e5f6ff', borderColor: '#0072c3', color: '#003a6c' }}>
            <div className="callout-box-title">Key Activities</div>
            <ul>
              <li>Regular sync cadence with Connect Team</li>
              <li>Share V3 design progress and patterns work for input</li>
              <li>Co-review visualization standards and documentation</li>
              <li>Final alignment session before documentation publish</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Key Milestones */}
      <div className="overview-section">
        <div className="overview-section-title">Board Workflows</div>
        <div className="milestone-spine">
          {[
            { dotClass: 'active', date: 'PRD Review', label: 'Review product requirements for all V3 boards', note: 'Returns Analysis, Branded Search, Hierarchy Deep Dive, Feature Board, OOS Tab — align on PRD scope with Greg\'s and Rajat\'s teams' },
            { dotClass: '', date: 'Concept & Test', label: 'Initial design concepts and early validation', note: 'Explore design directions, low-fi concepts, and early usability testing for each board use case' },
            { dotClass: '', date: 'Stakeholder Review', label: 'Present concepts to stakeholders for feedback', note: 'Share design explorations with PMs, engg leads, and business stakeholders — collect structured feedback' },
            { dotClass: '', date: 'Data & Engg Feasibility', label: 'Validate data availability and engineering feasibility', note: 'Confirm data pipelines, API readiness, and technical constraints for each board — coordinate with engg teams' },
            { dotClass: '', date: 'Iteration & Test', label: 'Refine designs based on feedback and feasibility', note: 'Incorporate stakeholder feedback, adjust for technical constraints, and run usability tests on refined designs' },
            { dotClass: '', date: 'Stakeholder Signoff', label: 'Final stakeholder approval on board designs', note: 'Present iterated designs for formal signoff from PMs and business stakeholders across all boards' },
            { dotClass: '', date: 'Design Leadership Sign Off', label: 'Design leadership review and approval', note: 'Final design quality review and sign off from design leadership before moving to handoff' },
            { dotClass: '', date: 'Design Spec & Handoff', label: 'Complete design specs and handoff to engineering', note: 'Finalize Figma specs, redlines, interaction documentation, and component mapping for all V3 boards' },
          ].map((item, i) => (
            <div className="spine-item" key={i}>
              <div className={`spine-dot ${item.dotClass}`} />
              <div className="spine-date">{item.date}</div>
              <div className="spine-label">{item.label}</div>
              <div className="spine-note">{item.note}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Milestones — All V3 Initiatives */}
      <div className="overview-section">
        <div className="overview-section-title">Key Milestones</div>
        <div className="milestone-spine">
          {[
            { dotClass: 'active', date: 'V2 Design Support Handoff Plan', label: 'Document V2 known issues and transition roadmap', note: 'Catalog remaining V2 design debt and define handoff criteria so V2 support can wind down as V3 boards go live', color: '#b28600' },
            { dotClass: 'active', date: 'Data Viz — Phase B: Per-Chart Specs', label: 'Complete individual chart type specifications', note: 'Deliver interactive specs for bar, line, donut, scatter, and table charts with configuration panels and usage guidelines', color: '#198038' },
            { dotClass: '', date: 'Data Viz — Phase C: Cross-Cutting Patterns', label: 'Finalize shared patterns across all chart types', note: 'Responsive behavior, theming, accessibility, empty states, loading states, and error handling across all visualizations', color: '#198038' },
            { dotClass: 'active', date: 'Board PRDs Reviewed & Aligned', label: 'All 5 board PRDs reviewed with product teams', note: 'Returns Analysis, Branded Search, Hierarchy Deep Dive, Feature Board, OOS Tab — PRD alignment complete with Greg\'s and Rajat\'s teams', color: '#8a3ffc' },
            { dotClass: '', date: 'Returns Analysis — Design Concepts Ready', label: 'First board to reach concept stage (data ready)', note: 'Returns Analysis has backend data pipeline complete — prioritized as first board to move through design process', color: '#8a3ffc' },
            { dotClass: '', date: 'Branded Search — Design Concepts Ready', label: 'Search board concepts delivered for review', note: 'Rajat\'s team — branded content integration layout and search-driven board experience design concepts', color: '#0f62fe' },
            { dotClass: '', date: 'Hierarchy Deep Dive — V3 Redesign Concepts', label: 'Feature-parity redesign aligned with V3 system', note: 'Joint Greg + Rajat effort — existing feature ported to V3 design system with potential for new data integration', color: '#8a3ffc' },
            { dotClass: '', date: 'Feature Board & OOS Tab — Scoping Complete', label: 'Scope and design direction defined', note: 'Greg\'s team — Feature Board and OOS Tab for E2E Inventory scope locked, ready for concept phase', color: '#8a3ffc' },
            { dotClass: '', date: 'All Boards — Stakeholder Signoff', label: 'Formal approval on all 5 board designs', note: 'PM and business stakeholder signoff across Returns Analysis, Branded Search, Hierarchy Deep Dive, Feature Board, and OOS Tab', color: '#8a3ffc' },
            { dotClass: '', date: 'Design Leadership Sign Off', label: 'Design quality review and approval for all boards', note: 'Final design leadership review covering visual quality, consistency, accessibility, and V3 design system adherence', color: '#8a3ffc' },
            { dotClass: '', date: 'Connect Team — Final Alignment', label: 'Cross-team alignment session before handoff', note: 'Shared component review, visualization standards co-review, and design language consistency check with Connect Team', color: '#0072c3' },
            { dotClass: '', date: 'V3 Design Spec & Handoff Complete', label: 'All boards and patterns handed off to engineering', note: 'Figma specs, redlines, interaction docs, component mapping, and data viz guidelines delivered across all initiatives', color: '#8a3ffc' },
          ].map((item, i) => (
            <div className="spine-item" key={i}>
              <div className={`spine-dot ${item.dotClass}`} style={{ borderColor: item.color, background: item.dotClass === 'active' ? item.color : undefined }} />
              <div className="spine-date" style={{ color: item.color }}>{item.date}</div>
              <div className="spine-label">{item.label}</div>
              <div className="spine-note">{item.note}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Feedback */}
      <div className="overview-section">
        <div className="overview-section-title">How to Give Feedback</div>
        <div className="feedback-grid">
          <div className="feedback-card">
            <div className="feedback-card-icon">💬</div>
            <div className="feedback-card-title">Slack</div>
            <div className="feedback-card-desc">Drop questions or reactions in the design channel. Tag the designer directly for anything time-sensitive.</div>
          </div>
          <div className="feedback-card">
            <div className="feedback-card-icon">🎨</div>
            <div className="feedback-card-title">Figma</div>
            <div className="feedback-card-desc">Comment directly on frames during review phases. Links will be shared when ready.</div>
          </div>
          <div className="feedback-card">
            <div className="feedback-card-icon">📷</div>
            <div className="feedback-card-title">Live Review</div>
            <div className="feedback-card-desc">Schedule a walkthrough session. Best for complex feedback or alignment discussions.</div>
          </div>
        </div>
      </div>

      <div className="footer" style={{ marginTop: 'var(--cds-spacing-06)' }}>
        <em>For design-specific details (component specs, token exports, accessibility annotations), reach out to the design team directly.</em>
      </div>
    </div>
  );
}
