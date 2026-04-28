import * as React from 'react';
import { WS } from '../data';

interface PageHeaderProps {
  totalTasks: number;
  doneTasks: number;
  pct: number;
  filterWs: string | null;
  onFilterChange: (ws: string | null) => void;
}

export function PageHeader({ totalTasks, doneTasks, pct, filterWs, onFilterChange }: PageHeaderProps) {
  return (
    <div className="page-header">
      <div className="container">
        <div className="page-header-top">
          <div>
            <div className="eyebrow">V3 / Design Planning</div>
            <h1>V3 Boards Design Planning</h1>
            <p className="subtitle">
              Designer: Jiaxin Li<br />
              Product Managers: Greg, Sudhir, Shikha, Rajat, Raghav, Anne
            </p>
          </div>
        </div>

        <div className="stats-row">
          <div className="stat-card stat-card--filter">
            <select
              className="stat-filter-select"
              value={filterWs ?? ''}
              onChange={(e) => onFilterChange(e.target.value || null)}
            >
              <option value="">All ({WS.length})</option>
              {WS.map(ws => (
                <option key={ws.id} value={ws.id}>
                  {ws.label.split('\u2014')[0].trim()}
                </option>
              ))}
            </select>
            <div className="stat-label">Workstreams</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{totalTasks}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{doneTasks}</div>
            <div className="stat-label">Completed</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">22 wks</div>
            <div className="stat-label">Timeline</div>
          </div>
        </div>

        <div>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="progress-stats">
            <span className="progress-label">{doneTasks} of {totalTasks} tasks complete</span>
            <span className="progress-pct">{pct}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
