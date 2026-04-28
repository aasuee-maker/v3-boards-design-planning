export interface Task {
  text: string;
}

export interface Milestone {
  id: string;
  label: string;
  weeks: string;
  dur: string;
  cp: boolean;
  cpNote?: string;
  tasks: string[];
}

export interface Phase {
  name: string;
  sched?: string;
  tasks?: string[];
  milestones?: Milestone[];
}

export interface Workstream {
  id: string;
  label: string;
  bw: string;
  color: string;
  soft: string;
  mid: string;
  icon: string;
  type: 'std' | 'milestones';
  note?: string;
  phases: Phase[];
}

export const WS: Workstream[] = [
  {
    id:'v2', label:'V2 Boards — Design Support',
    bw:'Ongoing', color:'#b28600', soft:'#fcf4d6', mid:'#f1c21b', icon:'⚫',
    type:'std',
    phases:[
      { name:'Ongoing Design Support — Throughout V3', tasks:[
        'Triage incoming V2 design support requests',
        'Address design issues and inconsistencies as they arise',
        'Maintain design continuity between V2 and V3',
        'Document known V2 issues to inform V3 decisions'
      ]}
    ]
  },
  {
    id:'viz', label:'Data Visualization Patterns & Guidelines',
    bw:'40% BW', color:'#198038', soft:'#defbe6', mid:'#6fdc8c', icon:'◈',
    type:'milestones',
    note:'Run in parallel with V3 Boards during waiting periods. Phase A foundation work (M1-M4) must be substantially complete before per-chart specs in Phase B begin.',
    phases:[
      {
        name:'Phase A / Foundation — Tokens, Rules & Decisions', sched:'Wk 1-7',
        milestones:[
          { id:'M1', label:'Chart Type Inventory & Selection Framework', weeks:'Wk 1-2', dur:'1.5 wks', cp:true, cpNote:'Sister team: walk through inventory, selection tree, and anti-patterns',
            tasks:[
              'Confirm all 12 chart types in scope: line, bar, horizontal bar, vertical bar, grouped bars, vertical grouped bars, map, heat map in table, KPI tiles, tables, waterfall, sankey',
              'Decide which net-new chart types to add in V3 (candidates: stacked bar, area, donut, combo chart, funnel, sparklines, scatter plot)',
              'Document chart types explicitly out of scope for V3 and why',
              'Map each chart type to its data relationship intent: comparison, trend over time, part-to-whole, distribution, correlation, flow/process, geospatial, single value',
              "Write 'when to use' guidance per chart type (2-3 sentences)",
              "Write 'when NOT to use' guidance per chart type",
              'Define fallback rules — e.g. line chart with 7+ series -> filter or degrade to table',
              'List explicitly forbidden uses per chart type (anti-patterns)',
              "Create a one-page 'chart picker' reference card for designers and stakeholders"
            ]
          },
          { id:'M3', label:'Typography, Labeling & Number Formatting', weeks:'Wk 4-6', dur:'1.5 wks', cp:false,
            tasks:[
              'Define font size, weight, and color for: chart title, subtitle, axis labels (x and y), data labels, legend labels, tooltip text, annotation text, footnote/source',
              'Document minimum readable font size at each responsive breakpoint',
              'Define truncation rules for long category names on axes (max chars, tooltip-on-hover to reveal full label)',
              'Define when data labels appear inline on chart elements vs. tooltip-only vs. never',
              'Define label placement rules per chart type (above bar, inside bar, end of line, center of segment)',
              'Define threshold rule: if an element is too small (<20px), label moves outside',
              'Define contrast rule: at what fill darkness does an inside label flip dark/light?',
              'Define number shorthand thresholds: 1,200 -> 1.2K; 1,200,000 -> 1.2M',
              'Define decimal places per metric type: integers, percentages, currency, ratios',
              'Define currency symbol placement and format',
              'Define percentage formatting (12% vs. 12.0% vs. 12.34%)',
              'Define delta/change formatting (absolute vs. %, +/- prefix, when to show both)',
              'Define display format per time grain: hour, day, week, month, quarter, year',
              'Define axis label density rules per time grain and chart width',
              "Define comparison period label format ('vs. prior period', 'YoY', 'MoM')",
              'Define legend placement options per chart type (right, bottom, top, inline)',
              'Define max legend items before truncation/collapse and legend interaction (click to hide/show series)'
            ]
          },
          { id:'M4', label:'Axes, Grid & Layout Rules', weeks:'Wk 6-7', dur:'1.5 wks', cp:true, cpNote:'Sister team: Phase A ratification — full foundation package for sign-off',
            tasks:[
              'Document Y-axis baseline policy: bar charts always start at zero; define when line charts may truncate',
              'Define visual treatment when Y-axis is truncated (broken axis indicator?)',
              'Define dual Y-axis policy: when allowed, how the two axes are visually differentiated',
              'Define major vs. minor gridline stroke weight and opacity',
              'Define gridline color token and rule that gridlines always sit behind chart elements',
              'Define which chart types use horizontal-only / vertical-only / both / no gridlines',
              'Define tick mark style (inward, outward, crossing, or none) and density guidance',
              'Define inner padding (space between chart edge and first/last data point or bar)',
              'Define outer margin (space between chart canvas and container edge) per chart type',
              'Define three responsive breakpoints for all charts: full-width, medium (panel/sidebar), compact/mobile',
              'Document what changes at each breakpoint: label rotation, legend repositioning, data label visibility',
              'Define minimum viable width per chart type below which it degrades to a list or summary',
              'Define when log scale is permitted and how to signal it to the reader visually'
            ]
          }
        ]
      },
      {
        name:'Phase B / Per-Chart Anatomy & Behavior Specs', sched:'Wk 8-18',
        milestones:[
          { id:'M5', label:'Line Graph Spec', weeks:'Wk 8-9', dur:'2 wks', cp:false,
            tasks:[
              'Define stroke weights: default (2px), secondary series (1.5px), reference/target line (1px dashed)',
              'Lock line style encoding: solid = actual data, dashed = forecast/estimate, dotted = target',
              'Decide and lock curve style: linear vs. monotone — document that cardinal/spline is forbidden',
              'Define node/dot markers: always visible vs. on-hover only vs. never',
              'Define max recommended series (hard cap: 5-6 lines)',
              'Design the fallback pattern for 7+ series: collapse to "top N + other", add series filter, or degrade to table',
              'Document color assignment order from categorical palette',
              'Define when a line chart gets an area fill and area fill opacity rules',
              'Document stacked area vs. overlapping area rules and when each is appropriate',
              'Define null/gap handling policy: break the line / connect with dashed segment / interpolate',
              'Define horizontal reference lines (targets/benchmarks): style, label placement, interaction',
              'Define vertical reference lines (events): style, label placement, interaction',
              'Define max annotation count before the chart becomes unreadable',
              'Spec all states: default, hover, selected series, null/gap, empty, loading, error',
              'Spec responsive frames at all three breakpoints'
            ]
          },
          { id:'M6', label:'Bar Family — Bar, Horizontal Bar, Grouped Bars, Waterfall', weeks:'Wk 10-12', dur:'3 wks', cp:true, cpNote:'Sister team: present M5 + M6 together — line graph and full bar family',
            tasks:[
              'Lock min bar width (8px) and max bar width (48-64px)',
              'Define spacing ratio: gap between bars ~30-50% of bar width',
              'Decide corner radius (0px vs. 2px rounded top only) and lock it',
              'Define negative value treatment: color encoding, baseline shift, label placement',
              'Define default sort order and whether users can change it',
              'Define vertical bar value label placement and threshold',
              'Define orientation trigger: when does vertical bar -> horizontal bar?',
              'Define long-list behavior for vertical bar at 20+ categories',
              'Define horizontal bar: category label column max chars, truncation',
              'Define horizontal bar: show or suppress X-axis gridlines',
              'Define horizontal bar height min (24px) and max (48px) and row spacing',
              'Define grouped bar three-distance spacing',
              'Specify all three grouped bar spacing values in pixels or proportions',
              'Define max bars per group (hard cap: 4) and design the fallback pattern for 5+',
              'Lock color assignment: colors map to series not groups',
              'Decide if stacked / 100% stacked bar is in scope',
              'Define waterfall three bar types: starting, positive, negative, total',
              'Spec waterfall connector lines (bridges between bars)',
              'Connect waterfall color encoding to semantic color system',
              'Define waterfall value labels placement for positive and negative bars',
              'Define waterfall subtotal bars visual treatment',
              'Document waterfall hard rule: Y-axis must include zero',
              'Spec all states for each bar variant',
              'Spec responsive frames at all three breakpoints for each variant'
            ]
          },
          { id:'M7', label:'Relational & Spatial — Map, Heat Map, Sankey', weeks:'Wk 13-15', dur:'3 wks', cp:true, cpNote:'Sister team: highest complexity milestone — maps, heatmaps, and sankey specs',
            tasks:[
              'Decide map types in scope: choropleth / point-bubble / flow map',
              'Decide and document map projection (Mercator vs. alternatives)',
              'Define choropleth color scale: steps, palette choice, midpoint anchor, null treatment',
              'Define zoom behavior: default zoom, min/max zoom, zoom controls',
              'Define map tooltip: what data appears and format',
              'Define boundary rendering: stroke weight, color, visibility at zoom levels',
              'Define map legend: continuous gradient vs. stepped buckets, placement',
              'Define map responsive minimum width below which it degrades',
              'Define heat map cell color scale: steps, ramp, midpoint anchor',
              'Define heat map cell minimum dimensions for readability',
              'Define heat map text in cell: always show / hover only / never',
              'Define null cell visual treatment: missing vs. zero vs. not-applicable',
              'Define heat map total row/column style differentiation',
              'Define heat map sorting interaction and visual indicator',
              'Define sankey node rules: width, height, min height, vertical padding',
              'Lock sankey node color assignment rule',
              'Define sankey link opacity, color, curve style',
              'Define sankey label placement',
              'Decide if bidirectional flows are in scope',
              'Define sankey complexity cap: max nodes/columns and fallback',
              'Define sankey hover behavior',
              'Define sankey click behavior',
              'Spec all states for each chart type',
              'Spec responsive frames at all three breakpoints'
            ]
          },
          { id:'M8', label:'Summary Components — KPI Tiles & Tables', weeks:'Wk 16-18', dur:'2.5 wks', cp:true, cpNote:'Sister team: Phase B wrap — KPI tiles and tables',
            tasks:[
              'Define KPI tile four-layer information hierarchy',
              'Define what gets cut first when space is tight',
              'Define max information density per tile size',
              'Define KPI grid layout: tiles per row at each breakpoint',
              'Define delta encoding: direction of "good" must be configurable per metric',
              'Ensure BOTH color AND icon encode delta direction — never color alone',
              'Connect KPI semantic state to color system',
              'Define visual treatment for neutral / no-change state',
              'Apply M3 number formatting rules to KPI primary values',
              'Define KPI min and max tile width',
              'Define KPI reflow behavior at narrow widths',
              'Spec KPI loading skeleton',
              'Spec all KPI states',
              'Define table column type alignment and format rules',
              'Define column widths: min/max per type, fixed vs. flexible',
              'Define behavior for too many columns',
              'Define row density options: compact, default, comfortable',
              'Define frozen columns and sticky headers',
              'Define sorting: single vs. multi-column, visual indicator',
              'Define row selection: single / multi / none',
              'Define pagination vs. virtual scroll threshold',
              'Define in-cell visualization rules',
              'Spec table loading state',
              'Spec all table states'
            ]
          }
        ]
      },
      {
        name:'Phase C / Expansion, Context & Governance', sched:'Wk 19-22',
        milestones:[
          { id:'M9', label:'Interaction & Behavior Standards', weeks:'Wk 19-20', dur:'2 wks', cp:false,
            tasks:[
              'Define tooltip trigger standard per chart type',
              'Define tooltip content hierarchy',
              'Apply M3 number and date formatting inside tooltips',
              'Define max tooltip content for multi-series',
              'Define tooltip position behavior',
              'Design the tooltip component and add to component library',
              'Define hover treatment per chart type',
              'Define dim-others behavior on hover',
              'Define hover cursor type per chart type',
              'Define single-select state visual treatment',
              'Define multi-select: Cmd/Ctrl+click or drag-to-select',
              'Define deselect behavior',
              'Make product decision: does clicking filter other charts?',
              'If cross-chart filtering: define visual treatment',
              'Define dashboard filtered-state indicator',
              'Define which chart types support click-to-drill',
              'Define drill-down navigation pattern',
              'Define breadcrumb/back navigation for drill-down flows',
              'Decide if zoom/pan is supported on line charts',
              'Define reset zoom behavior'
            ]
          },
          { id:'M10', label:'Data States & Responsive Fallbacks', weeks:'Wk 20-21', dur:'1.5 wks', cp:false,
            tasks:[
              'Design loading skeleton for each chart type',
              'Define skeleton animation style',
              'Define loading duration threshold for extended message',
              'Design empty state for each chart type',
              'Make empty state message contextual',
              'Define whether an action is offered on empty state',
              'Distinguish zero-value state from empty state',
              'Define how near-zero values render per chart type',
              'Design error state for each chart type',
              'Design filtered-to-nothing state',
              'Define minimum viable width for each chart type',
              'Design degraded mobile state for complex charts',
              'Document all responsive fallback decisions in selection framework'
            ]
          },
          { id:'M11', label:'Documentation, Anti-Patterns & Governance', weeks:'Wk 21-22', dur:'1.5 wks', cp:true, cpNote:'Sister team: full system launch — documentation walkthrough and governance handoff',
            tasks:[
              'Create master reference page linking all specs from M1-M10',
              "Write one-page 'quick start' guide for designers",
              "Finalize and publish the 'chart picker' reference card",
              'Compile all anti-patterns into a Do / Don\'t reference section',
              'Anti-patterns must cover: baseline manipulation, overloaded series, dual-Y misuse, color misuse, label overload, forbidden chart types',
              'Run WCAG 2.1 AA accessibility audit across all chart specs',
              'Verify color contrast for all text roles',
              'Verify color-blind safe alternatives for all palettes',
              'Document keyboard navigation standards for interactive charts',
              'Document ARIA label standards per chart type',
              'Define the process for requesting a new chart type',
              'Define approval criteria for new chart types',
              'Define the exception process',
              'Define review cadence and assign an ongoing owner',
              'Confirm token handoff format',
              'Create implementation checklist for engineers',
              'Prepare stakeholder summary'
            ]
          }
        ]
      }
    ]
  },
  {
    id:'returns-analysis', label:'Returns Analysis Board',
    bw:"Greg's Team", color:'#8a3ffc', soft:'#f6f2ff', mid:'#d4bbff', icon:'⟲',
    type:'std',
    phases:[
      { name:'Phase 1 / Discovery & Requirements', tasks:[
        "Review Returns Analysis PRD with Greg's team",
        'Map key user flows for returns data consumption',
        'Audit existing returns data pipeline and available fields',
        'Document requirements and success metrics for returns board'
      ]},
      { name:'Phase 2 / Design Exploration', tasks:[
        'Create low-fi wireframes for returns analysis layout',
        'Explore data visualization options for returns metrics',
        'Run internal design review session',
        'Collect feedback and refine direction'
      ]},
      { name:'Phase 3 / Design Iterations & Review', tasks:[
        'Build mid-fi designs based on feedback',
        "Review with Greg's team and stakeholders",
        'Incorporate feedback and finalize design direction',
        'Engineering feasibility check'
      ]},
      { name:'Phase 4 / Spec & Handoff', tasks:[
        'Spec final designs with annotations',
        'Document interactions, states, and edge cases',
        'Prepare handoff assets',
        'Handoff to engineering'
      ]}
    ]
  },
  {
    id:'branded-search', label:'Branded Search Board',
    bw:"Rajat's Team", color:'#0f62fe', soft:'#edf5ff', mid:'#a6c8ff', icon:'⚚',
    type:'std',
    phases:[
      { name:'Phase 1 / Discovery & Requirements', tasks:[
        "Align with Rajat's team on branded search board scope",
        'Identify key user flows and personas',
        'Review existing branded search patterns and constraints',
        'Document requirements and success metrics'
      ]},
      { name:'Phase 2 / Design Exploration', tasks:[
        'Create low-fi wireframes for branded search layout',
        'Explore branded content integration patterns',
        'Run internal design review session',
        'Collect feedback and refine direction'
      ]},
      { name:'Phase 3 / Design Iterations & Review', tasks:[
        'Build mid-fi designs based on feedback',
        "Review with Rajat's team and stakeholders",
        'Incorporate feedback and finalize design direction',
        'Engineering feasibility check'
      ]},
      { name:'Phase 4 / Spec & Handoff', tasks:[
        'Spec final designs with annotations',
        'Document interactions, states, and edge cases',
        'Prepare handoff assets',
        'Handoff to engineering'
      ]}
    ]
  },
  {
    id:'hierarchy-deep-dive', label:'Hierarchy Deep Dive Page',
    bw:"Greg's + Rajat's Team", color:'#8a3ffc', soft:'#f6f2ff', mid:'#d4bbff', icon:'⊞',
    type:'std',
    phases:[
      { name:'Phase 1 / Discovery & Requirements', tasks:[
        'Audit existing Hierarchy Deep Dive feature for parity requirements',
        'Identify additional data opportunities for V3 version',
        "Align with Greg's and Rajat's teams on scope and priorities",
        'Document requirements for V3 redesign'
      ]},
      { name:'Phase 2 / Design Exploration', tasks:[
        'Create low-fi wireframes for redesigned Hierarchy Deep Dive',
        'Explore new data integration patterns',
        'Run internal design review session',
        'Collect feedback and refine direction'
      ]},
      { name:'Phase 3 / Design Iterations & Review', tasks:[
        'Build mid-fi designs aligned with V3 design system',
        'Review with both teams and stakeholders',
        'Incorporate feedback and finalize design direction',
        'Engineering feasibility check'
      ]},
      { name:'Phase 4 / Spec & Handoff', tasks:[
        'Spec final designs with annotations',
        'Document interactions, states, and edge cases',
        'Prepare handoff assets',
        'Handoff to engineering'
      ]}
    ]
  },
  {
    id:'feature-board', label:'Feature Board',
    bw:"Greg's Team", color:'#8a3ffc', soft:'#f6f2ff', mid:'#d4bbff', icon:'⬡',
    type:'std',
    phases:[
      { name:'Phase 1 / Discovery & Requirements', tasks:[
        "Review Feature Board PRD with Greg's team",
        'Define scope and key use cases for Feature Board',
        'Identify data requirements and dependencies',
        'Document requirements and success metrics'
      ]},
      { name:'Phase 2 / Design Exploration', tasks:[
        'Create low-fi wireframes for Feature Board layout',
        'Explore feature presentation and navigation patterns',
        'Run internal design review session',
        'Collect feedback and refine direction'
      ]},
      { name:'Phase 3 / Design Iterations & Review', tasks:[
        'Build mid-fi designs based on feedback',
        "Review with Greg's team and stakeholders",
        'Incorporate feedback and finalize design direction',
        'Engineering feasibility check'
      ]},
      { name:'Phase 4 / Spec & Handoff', tasks:[
        'Spec final designs with annotations',
        'Document interactions, states, and edge cases',
        'Prepare handoff assets',
        'Handoff to engineering'
      ]}
    ]
  },
  {
    id:'oos-tab', label:'OOS Tab for E2E Inventory',
    bw:"Greg's Team", color:'#8a3ffc', soft:'#f6f2ff', mid:'#d4bbff', icon:'⊘',
    type:'std',
    phases:[
      { name:'Phase 1 / Discovery & Requirements', tasks:[
        "Review OOS Tab requirements with Greg's team",
        'Map out-of-stock data availability and tracking needs',
        'Audit existing E2E Inventory board for integration points',
        'Document requirements and success metrics for OOS tab'
      ]},
      { name:'Phase 2 / Design Exploration', tasks:[
        'Create low-fi wireframes for OOS tab layout',
        'Explore OOS data visualization and alert patterns',
        'Run internal design review session',
        'Collect feedback and refine direction'
      ]},
      { name:'Phase 3 / Design Iterations & Review', tasks:[
        'Build mid-fi designs based on feedback',
        "Review with Greg's team and stakeholders",
        'Incorporate feedback and finalize design direction',
        'Engineering feasibility check'
      ]},
      { name:'Phase 4 / Spec & Handoff', tasks:[
        'Spec final designs with annotations',
        'Document interactions, states, and edge cases',
        'Prepare handoff assets',
        'Handoff to engineering'
      ]}
    ]
  },
  {
    id:'connect', label:'Connect Team Collaboration',
    bw:'10% BW', color:'#8a3ffc', soft:'#f6f2ff', mid:'#d4bbff', icon:'❐',
    type:'std',
    phases:[
      { name:'Ongoing Collaboration — Throughout V3', tasks:[
        'Establish regular sync cadence with Connect Team',
        'Share V3 design progress and patterns work for input',
        'Align on shared components and design language',
        'Co-review visualization standards and documentation',
        'Final alignment session before documentation publish'
      ]}
    ]
  }
];
