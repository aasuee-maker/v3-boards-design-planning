import * as React from 'react';
import { Badge } from '../components/ld/Badge';
import { Card, CardContent, CardHeader } from '../components/ld/Card';
import { Container } from '../components/ld/Container';
import { Divider } from '../components/ld/Divider';

// ── Types ──────────────────────────────────────────────────────────────────

type PhaseStatus = 'complete' | 'in-progress' | 'up-next' | 'not-started';

interface Phase {
  phase: string;
  description: string;
  status: PhaseStatus;
  pmInput: boolean;
}

interface InputItem {
  question: string;
}

interface Initiative {
  id: string;
  title: string;
  tag: string;
  isPrimary?: boolean;
  phases: Phase[];
  pmInputItems?: InputItem[];
  highlights?: string[];
}

// ── Data ───────────────────────────────────────────────────────────────────

const initiatives: Initiative[] = [
  {
    id: 'boards',
    title: 'Boards — V3 Design Checklist',
    tag: 'Primary Initiative',
    isPrimary: true,
    phases: [
      {
        phase: '1. Define',
        description: 'Align on scope, success metrics, and key user flows',
        status: 'complete',
        pmInput: false,
      },
      {
        phase: '2. Design',
        description:
          'Build core UI using Living Design system; establish component structure and layout patterns',
        status: 'in-progress',
        pmInput: true,
      },
      {
        phase: '3. Prototype & Review',
        description:
          'Interactive prototype for stakeholder walkthroughs and usability feedback',
        status: 'up-next',
        pmInput: true,
      },
      {
        phase: '4. Finalize & Handoff',
        description: 'Deliver finalized specs and assets to engineering',
        status: 'not-started',
        pmInput: false,
      },
    ],
    pmInputItems: [
      { question: 'Priority & Sorting Logic — What\'s the most important signal for ranking tasks on the board? (Due date, team, status, etc.)' },
      { question: 'Stakeholder View vs. Designer View — Should PMs see a simplified read-only view, or full task detail?' },
      { question: 'Status Labels — Are the current labels (Not Started, In Progress, In Review, Done) the right vocabulary for your team?' },
    ],
  },
  {
    id: 'datavis',
    title: 'Data Visualization Design System',
    tag: 'Parallel Initiative',
    phases: [
      {
        phase: '1. Requirements',
        description:
          'Full feature scope documented — chart types, control panel specs, guidelines, role-based access',
        status: 'complete',
        pmInput: false,
      },
      {
        phase: '2. Design & Build',
        description:
          'Chart library catalog, interactive control panel, and guidelines section',
        status: 'in-progress',
        pmInput: false,
      },
      {
        phase: '3. Stakeholder Preview',
        description: 'Share working prototype for PM and design team review',
        status: 'up-next',
        pmInput: true,
      },
      {
        phase: '4. Handoff',
        description:
          'Final component specs and token export delivered to engineering',
        status: 'not-started',
        pmInput: false,
      },
    ],
    highlights: [
      'No engineering dependency to try it — works entirely in the browser, client-side.',
      'Role-based access already scoped — PMs get a read/configure/export role.',
      'Approval workflow built in — changes go through review before going live.',
    ],
  },
];

// ── Status helpers ─────────────────────────────────────────────────────────

const statusConfig: Record<
  PhaseStatus,
  { label: string; color: 'positive' | 'info' | 'warning' | 'neutral' }
> = {
  complete: { label: '✓ Complete', color: 'positive' },
  'in-progress': { label: '● In Progress', color: 'info' },
  'up-next': { label: '◎ Up Next', color: 'warning' },
  'not-started': { label: '○ Not Started', color: 'neutral' },
};

function StatusBadge({ status }: { status: PhaseStatus }) {
  const { label, color } = statusConfig[status];
  return <Badge color={color}>{label}</Badge>;
}

// ── Sub-components ─────────────────────────────────────────────────────────

function PhaseTable({ phases }: { phases: Phase[] }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
            {['Phase', 'Description', 'Status', 'PM Input?'].map((h) => (
              <th
                key={h}
                style={{
                  textAlign: 'left',
                  padding: '10px 16px',
                  color: '#6b7280',
                  fontWeight: 600,
                  fontSize: '12px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  whiteSpace: 'nowrap',
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {phases.map((row, i) => (
            <tr
              key={i}
              style={{
                borderBottom: '1px solid #f3f4f6',
                backgroundColor: i % 2 === 1 ? '#fafafa' : 'transparent',
              }}
            >
              <td
                style={{
                  padding: '14px 16px',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  color: '#111827',
                }}
              >
                {row.phase}
              </td>
              <td style={{ padding: '14px 16px', color: '#374151', lineHeight: 1.5 }}>
                {row.description}
              </td>
              <td style={{ padding: '14px 16px', whiteSpace: 'nowrap' }}>
                <StatusBadge status={row.status} />
              </td>
              <td style={{ padding: '14px 16px', textAlign: 'center' }}>
                {row.pmInput ? (
                  <span style={{ color: '#1d4ed8', fontWeight: 700, fontSize: '16px' }}>✓</span>
                ) : (
                  <span style={{ color: '#d1d5db' }}>—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PMInputSection({ items }: { items: InputItem[] }) {
  return (
    <div
      style={{
        marginTop: '20px',
        padding: '16px 20px',
        background: '#eff6ff',
        borderRadius: '8px',
        borderLeft: '4px solid #1d4ed8',
      }}
    >
      <p
        style={{
          margin: '0 0 12px 0',
          fontWeight: 700,
          fontSize: '13px',
          color: '#1e40af',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}
      >
        Where PM Input Is Needed Now
      </p>
      <ol style={{ margin: 0, paddingLeft: '20px' }}>
        {items.map((item, i) => (
          <li
            key={i}
            style={{ color: '#1e3a8a', fontSize: '14px', lineHeight: 1.6, marginBottom: '6px' }}
          >
            {item.question}
          </li>
        ))}
      </ol>
    </div>
  );
}

function HighlightsSection({ highlights }: { highlights: string[] }) {
  return (
    <div
      style={{
        marginTop: '20px',
        padding: '16px 20px',
        background: '#f0fdf4',
        borderRadius: '8px',
        borderLeft: '4px solid #16a34a',
      }}
    >
      <p
        style={{
          margin: '0 0 12px 0',
          fontWeight: 700,
          fontSize: '13px',
          color: '#15803d',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}
      >
        PM-Relevant Highlights
      </p>
      <ul style={{ margin: 0, paddingLeft: '20px' }}>
        {highlights.map((item, i) => (
          <li key={i} style={{ color: '#14532d', fontSize: '14px', lineHeight: 1.6, marginBottom: '6px' }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── Legend ─────────────────────────────────────────────────────────────────

function Legend() {
  return (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '28px' }}>
      {(Object.entries(statusConfig) as [PhaseStatus, typeof statusConfig[PhaseStatus]][]).map(
        ([key]) => (
          <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <StatusBadge status={key} />
          </div>
        )
      )}
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────

export default function ChecklistPage() {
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
          Design Checklist
        </h2>
        <p style={{ color: '#6b7280', fontSize: '14px', margin: '0 0 28px 0' }}>
          Phase-by-phase status for all active V3 design initiatives.
        </p>

        <Legend />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {initiatives.map((initiative) => (
            <Card key={initiative.id} size="large">
              <CardHeader
                title={initiative.title}
                trailing={
                  <Badge color={initiative.isPrimary ? 'brand' : 'gray'}>
                    {initiative.tag}
                  </Badge>
                }
              />
              <CardContent>
                <PhaseTable phases={initiative.phases} />
                {initiative.pmInputItems && (
                  <PMInputSection items={initiative.pmInputItems} />
                )}
                {initiative.highlights && (
                  <HighlightsSection highlights={initiative.highlights} />
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Container>
  );
}
