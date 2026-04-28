import * as React from 'react';
import { Badge } from '../components/ld/Badge';
import { Card, CardContent, CardHeader } from '../components/ld/Card';
import { Container } from '../components/ld/Container';

// ── Types ──────────────────────────────────────────────────────────────────

type MilestoneStatus = 'done' | 'active' | 'upcoming';

interface Milestone {
  date: string;
  week: string;
  label: string;
  initiative: 'boards' | 'datavis' | 'both';
  status: MilestoneStatus;
  pmNote?: string;
}

// ── Data ───────────────────────────────────────────────────────────────────

const milestones: Milestone[] = [
  {
    date: 'Apr 14',
    week: 'Now',
    label: 'Boards: Design in progress',
    initiative: 'boards',
    status: 'active',
    pmNote: 'PM input on priority logic, views, and status labels needed this week',
  },
  {
    date: 'Apr 21',
    week: 'Week of Apr 21',
    label: 'Design review with PM partners',
    initiative: 'boards',
    status: 'upcoming',
    pmNote: 'Async Figma review or live walkthrough — link shared via Slack',
  },
  {
    date: 'Apr 28',
    week: 'Week of Apr 28',
    label: 'DataVis: Chart Library v1 ready',
    initiative: 'datavis',
    status: 'upcoming',
    pmNote: 'Covers bar, line, pie, heatmap, combo, and table chart types',
  },
  {
    date: 'May 5',
    week: 'Week of May 5',
    label: 'Boards: Prototype ready for feedback',
    initiative: 'boards',
    status: 'upcoming',
    pmNote: 'Interactive prototype — link shared via Slack for async review',
  },
  {
    date: 'May 12',
    week: 'Week of May 12',
    label: 'DataVis: Control Panel prototype',
    initiative: 'datavis',
    status: 'upcoming',
    pmNote: 'PMs can configure and export chart settings interactively',
  },
  {
    date: 'May 19',
    week: 'Week of May 19',
    label: 'Both: Final handoff',
    initiative: 'both',
    status: 'upcoming',
    pmNote: 'Finalized specs and assets delivered to engineering for both initiatives',
  },
];

// ── Helpers ────────────────────────────────────────────────────────────────

const initiativeConfig = {
  boards: { label: 'Boards', color: '#1d4ed8', bg: '#eff6ff', border: '#bfdbfe' },
  datavis: { label: 'DataVis', color: '#7c3aed', bg: '#f5f3ff', border: '#ddd6fe' },
  both: { label: 'Both', color: '#065f46', bg: '#ecfdf5', border: '#a7f3d0' },
};

const statusDotConfig: Record<MilestoneStatus, { bg: string; border: string; size: number }> = {
  done: { bg: '#16a34a', border: '#16a34a', size: 14 },
  active: { bg: '#1d4ed8', border: '#1d4ed8', size: 18 },
  upcoming: { bg: '#ffffff', border: '#d1d5db', size: 14 },
};

// ── Initiative Legend ──────────────────────────────────────────────────────

function InitiativeLegend() {
  return (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '32px' }}>
      {(Object.entries(initiativeConfig) as [keyof typeof initiativeConfig, typeof initiativeConfig['boards']][]).map(
        ([key, cfg]) => (
          <div
            key={key}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              background: cfg.bg,
              border: `1px solid ${cfg.border}`,
              borderRadius: '20px',
              fontSize: '13px',
              fontWeight: 600,
              color: cfg.color,
            }}
          >
            {cfg.label}
          </div>
        )
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: '#6b7280' }}>
          <span style={{ display: 'inline-block', width: 12, height: 12, borderRadius: '50%', background: '#1d4ed8' }} />
          Active
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: '#6b7280' }}>
          <span style={{ display: 'inline-block', width: 12, height: 12, borderRadius: '50%', background: '#fff', border: '2px solid #d1d5db' }} />
          Upcoming
        </div>
      </div>
    </div>
  );
}

// ── Timeline Item ──────────────────────────────────────────────────────────

function TimelineItem({
  milestone,
  isLast,
}: {
  milestone: Milestone;
  isLast: boolean;
}) {
  const dot = statusDotConfig[milestone.status];
  const cfg = initiativeConfig[milestone.initiative];

  return (
    <div style={{ display: 'flex', gap: '0' }}>
      {/* Spine column */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          flexShrink: 0,
          width: '36px',
        }}
      >
        <div
          style={{
            width: dot.size,
            height: dot.size,
            borderRadius: '50%',
            background: dot.bg,
            border: `2px solid ${dot.border}`,
            flexShrink: 0,
            boxShadow: milestone.status === 'active' ? '0 0 0 4px #dbeafe' : 'none',
            zIndex: 1,
            marginTop: '2px',
          }}
        />
        {!isLast && (
          <div
            style={{
              width: '2px',
              flex: 1,
              background: '#e5e7eb',
              marginTop: '4px',
              marginBottom: '-4px',
              minHeight: '32px',
            }}
          />
        )}
      </div>

      {/* Content */}
      <div style={{ flex: 1, paddingLeft: '16px', paddingBottom: isLast ? '0' : '28px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
            flexWrap: 'wrap',
            marginBottom: '6px',
          }}
        >
          <span
            style={{
              fontSize: '12px',
              fontWeight: 700,
              color: '#9ca3af',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              whiteSpace: 'nowrap',
              marginTop: '2px',
            }}
          >
            {milestone.week === 'Now' ? '▶ Now' : milestone.date}
          </span>
          <span
            style={{
              fontSize: '15px',
              fontWeight: milestone.status === 'active' ? 700 : 500,
              color: milestone.status === 'active' ? '#111827' : '#374151',
            }}
          >
            {milestone.label}
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '2px 10px',
              background: cfg.bg,
              border: `1px solid ${cfg.border}`,
              borderRadius: '20px',
              fontSize: '11px',
              fontWeight: 700,
              color: cfg.color,
              whiteSpace: 'nowrap',
            }}
          >
            {cfg.label}
          </span>
        </div>

        {milestone.pmNote && (
          <p
            style={{
              margin: 0,
              fontSize: '13px',
              color: '#6b7280',
              lineHeight: 1.5,
            }}
          >
            {milestone.pmNote}
          </p>
        )}
      </div>
    </div>
  );
}

// ── Summary Bar ────────────────────────────────────────────────────────────

function SummaryBar() {
  const weeks = [
    { label: 'Apr 14', sublabel: 'Now', boards: true, datavis: false },
    { label: 'Apr 21', sublabel: '', boards: true, datavis: false },
    { label: 'Apr 28', sublabel: '', boards: false, datavis: true },
    { label: 'May 5', sublabel: '', boards: true, datavis: false },
    { label: 'May 12', sublabel: '', boards: false, datavis: true },
    { label: 'May 19', sublabel: 'Handoff', boards: true, datavis: true },
  ];

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${weeks.length}, 1fr)`,
        gap: '0',
        marginBottom: '32px',
        borderRadius: '10px',
        overflow: 'hidden',
        border: '1px solid #e5e7eb',
      }}
    >
      {weeks.map((w, i) => (
        <div
          key={i}
          style={{
            padding: '12px 8px',
            borderRight: i < weeks.length - 1 ? '1px solid #e5e7eb' : 'none',
            background: w.sublabel === 'Now' ? '#f0f9ff' : '#fff',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontSize: '11px',
              fontWeight: 700,
              color: w.sublabel === 'Now' ? '#1d4ed8' : '#374151',
              marginBottom: '8px',
            }}
          >
            {w.sublabel === 'Now' ? '▶ ' : ''}{w.label}
            {w.sublabel && w.sublabel !== 'Now' && (
              <div style={{ fontSize: '10px', color: '#9ca3af', fontWeight: 400 }}>{w.sublabel}</div>
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', alignItems: 'center' }}>
            {w.boards && (
              <div
                style={{
                  width: '100%',
                  height: '6px',
                  borderRadius: '3px',
                  background: '#1d4ed8',
                  opacity: 0.8,
                }}
              />
            )}
            {w.datavis && (
              <div
                style={{
                  width: '100%',
                  height: '6px',
                  borderRadius: '3px',
                  background: '#7c3aed',
                  opacity: 0.8,
                }}
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────

export default function TimelinePage() {
  return (
    <Container>
      <div style={{ padding: '32px 0' }}>
        <h2
          style={{
            fontSize: '22px',
            fontWeight: 700,
            color: '#111827',
            margin: '0 0 6px 0',
          }}
        >
          Timeline
        </h2>
        <p style={{ color: '#6b7280', fontSize: '14px', margin: '0 0 28px 0' }}>
          Key milestones across both V3 design initiatives. Updated as work progresses.
        </p>

        {/* Summary bar */}
        <Card size="large">
          <CardHeader title="At a Glance" />
          <CardContent>
            <SummaryBar />
            <div style={{ display: 'flex', gap: '16px', fontSize: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: 24, height: 6, borderRadius: 3, background: '#1d4ed8' }} />
                <span style={{ color: '#374151' }}>Boards milestone</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: 24, height: 6, borderRadius: 3, background: '#7c3aed' }} />
                <span style={{ color: '#374151' }}>DataVis milestone</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detailed timeline */}
        <div style={{ marginTop: '24px' }}>
          <Card size="large">
            <CardHeader title="Milestone Detail" />
            <CardContent>
              <InitiativeLegend />
              <div>
                {milestones.map((milestone, i) => (
                  <TimelineItem
                    key={i}
                    milestone={milestone}
                    isLast={i === milestones.length - 1}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* How to give feedback */}
        <div
          style={{
            marginTop: '24px',
            padding: '20px 24px',
            background: '#f9fafb',
            border: '1px solid #e5e7eb',
            borderRadius: '10px',
          }}
        >
          <p
            style={{
              margin: '0 0 10px 0',
              fontWeight: 700,
              fontSize: '13px',
              color: '#374151',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            How to Give Feedback
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              { channel: 'Slack', detail: 'Drop questions in the design channel. Tag the designer directly for anything time-sensitive.' },
              { channel: 'Figma', detail: 'Comment directly on frames during review phases. Links shared when ready.' },
              { channel: 'This page', detail: 'Will be updated at each phase transition. Check the date at the top for freshness.' },
            ].map((item) => (
              <div key={item.channel} style={{ display: 'flex', gap: '10px', fontSize: '14px' }}>
                <span style={{ fontWeight: 600, color: '#111827', minWidth: '56px' }}>{item.channel}</span>
                <span style={{ color: '#6b7280' }}>{item.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
