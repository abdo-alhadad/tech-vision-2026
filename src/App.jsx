import { Fragment, useMemo, useState } from 'react';
import data from './data.json';

const money = (value) => `$${value.toFixed(2)}M`;

function Sparkbars({ values, active }) {
  const max = Math.max(...values);
  return (
    <div className="bars">
      {values.map((value, index) => (
        <div key={index} className={`bars__col ${index === active ? 'is-active' : ''}`}>
          <span className="bars__value">{money(value)}</span>
          <span className="bars__bar" style={{ height: `${Math.round((value / max) * 100)}%` }} />
          <span className="bars__label">Q{index + 1}</span>
        </div>
      ))}
    </div>
  );
}

function StatusPill({ status }) {
  const tone = status === 'Healthy' ? 'ok' : status === 'Degraded' ? 'bad' : 'warn';
  return <span className={`status status--${tone}`}>{status}</span>;
}

export default function App() {
  const [quarter, setQuarter] = useState(3);
  const [openService, setOpenService] = useState(null);

  const uptime = useMemo(
    () => data.services.reduce((sum, service) => sum + service.uptime, 0) / data.services.length,
    [],
  );

  const selected = data.quarters[quarter];
  const revenueDelta = quarter === 0
    ? 0
    : ((data.revenue[quarter] - data.revenue[quarter - 1]) / data.revenue[quarter - 1]) * 100;

  return (
    <div className="app">
      <aside className="rail">
        <div className="rail__brand">
          <span className="rail__mark" aria-hidden="true" />
          <span>
            <strong>Tech Vision</strong>
            <small>2026</small>
          </span>
        </div>
        <nav className="rail__nav">
          <span className="is-active">Overview</span>
          <span>Services</span>
          <span>Regions</span>
          <span>Risks</span>
          <span>Settings</span>
        </nav>
        <div className="rail__foot">
          <span className="eyebrow">Reporting period</span>
          <strong>{selected}</strong>
          <span className="rail__note">Data from a local JSON snapshot</span>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <span className="eyebrow">Operations overview</span>
            <h1>{selected}</h1>
          </div>
          <div className="topbar__right">
            <div className="segmented">
              {data.quarters.map((label, index) => (
                <button
                  key={label}
                  type="button"
                  className={index === quarter ? 'is-active' : ''}
                  onClick={() => setQuarter(index)}
                >
                  {label.replace(' 2026', '')}
                </button>
              ))}
            </div>
            <span className="topbar__meta">Updated 07:00</span>
          </div>
        </header>

        <section className="kpis">
          <div>
            <span>Revenue</span>
            <strong>{money(data.revenue[quarter])}</strong>
            <small className={revenueDelta >= 0 ? 'up' : 'down'}>
              {quarter === 0 ? 'baseline quarter' : `${revenueDelta >= 0 ? '+' : ''}${revenueDelta.toFixed(1)}% on the previous quarter`}
            </small>
          </div>
          <div>
            <span>Headcount</span>
            <strong>{data.headcount[quarter]}</strong>
            <small>across six regions</small>
          </div>
          <div>
            <span>Support tickets</span>
            <strong>{data.tickets[quarter].toLocaleString()}</strong>
            <small>closed within SLA</small>
          </div>
          <div>
            <span>Mean uptime</span>
            <strong>{uptime.toFixed(2)}%</strong>
            <small>six services</small>
          </div>
        </section>

        <section className="grid">
          <div className="card card--chart">
            <div className="card__head">
              <h2>Revenue by quarter</h2>
              <span>USD, millions</span>
            </div>
            <Sparkbars values={data.revenue} active={quarter} />
          </div>

          <div className="card">
            <div className="card__head">
              <h2>Open risks</h2>
              <span>{data.risks.length}</span>
            </div>
            <ul className="risks">
              {data.risks.map((risk) => (
                <li key={risk.title}>
                  <span className={`dot dot--${risk.severity}`} aria-hidden="true" />
                  <div>
                    <strong>{risk.title}</strong>
                    <span>{risk.owner} · {risk.note}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="card">
          <div className="card__head">
            <h2>Service health</h2>
            <span>Click a service to see regional load</span>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Uptime</th>
                <th>p95 latency</th>
                <th>Status</th>
                <th>Regional load</th>
              </tr>
            </thead>
            <tbody>
              {data.services.map((service) => (
                <Fragment key={service.name}>
                  <tr
                    className={openService === service.name ? 'is-open' : ''}
                    onClick={() => setOpenService(openService === service.name ? null : service.name)}
                  >
                    <td className="table__name">{service.name}</td>
                    <td>{service.uptime.toFixed(2)}%</td>
                    <td>{service.p95} ms</td>
                    <td><StatusPill status={service.status} /></td>
                    <td>
                      <span className="mini">
                        {service.regions.map((load, index) => (
                          <span key={index} style={{ height: `${Math.max(12, load)}%` }} />
                        ))}
                      </span>
                    </td>
                  </tr>
                  {openService === service.name ? (
                    <tr className="detailRow">
                      <td colSpan={5}>
                        <div className="detail">
                          {data.regions.map((region, index) => (
                            <div key={region}>
                              <span>{region}</span>
                              <span className="detail__bar">
                                <span style={{ width: `${service.regions[index]}%` }} />
                              </span>
                              <strong>{service.regions[index]}%</strong>
                            </div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ) : null}
                </Fragment>
              ))}
            </tbody>
          </table>
        </section>

        <footer className="footer">
          <span>Tech Vision 2026 — an operations dashboard built in React on a local JSON snapshot.</span>
          <a href="https://github.com/abdo-alhadad/tech-vision-2026">Source on GitHub</a>
        </footer>
      </main>
    </div>
  );
}
