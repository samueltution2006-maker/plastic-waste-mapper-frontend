import { useEffect, useState } from 'react'

function riskColor(level) {
  return { CRITICAL: '#ff4444', HIGH: '#ff8800', MODERATE: '#ffbb33', LOW: '#99cc00' }[level] || '#33b5e5'
}

// Simple animated bar chart using div widths
function BarChart({ zones }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setTimeout(() => setMounted(true), 100) }, [])

  const maxGarbage = Math.max(...zones.map(z => z.total_garbage))

  return (
    <div className="chart-wrap">
      <div className="chart-title">📊 Total Garbage (kg/month) by Accumulation Zone</div>
      {zones.map(z => {
        const pct = (z.total_garbage / maxGarbage) * 100
        const col = riskColor(z.risk_level)
        return (
          <div className="bar-row" key={z.accumulation_point}>
            <div className="bar-label">AP {z.accumulation_point}</div>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{
                  width: mounted ? `${pct}%` : '0%',
                  background: col,
                }}
              >
                {pct > 15 ? `${z.total_garbage}kg` : ''}
              </div>
            </div>
            <div className="bar-val">{z.total_garbage}kg</div>
          </div>
        )
      })}
    </div>
  )
}

// Risk probability bar chart
function RiskChart({ zones }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setTimeout(() => setMounted(true), 200) }, [])

  return (
    <div className="chart-wrap">
      <div className="chart-title">🔴 Risk Probability (%) by Accumulation Zone</div>
      {zones.map(z => {
        const col = riskColor(z.risk_level)
        return (
          <div className="bar-row" key={z.accumulation_point}>
            <div className="bar-label">AP {z.accumulation_point}</div>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{
                  width: mounted ? `${z.risk_probability}%` : '0%',
                  background: col,
                }}
              >
                {z.risk_probability > 20 ? `${z.risk_probability}%` : ''}
              </div>
            </div>
            <div className="bar-val" style={{ color: col }}>{z.risk_probability}%</div>
          </div>
        )
      })}
    </div>
  )
}

// Households per zone bar chart
function HousesChart({ zones }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setTimeout(() => setMounted(true), 300) }, [])

  const max = Math.max(...zones.map(z => z.num_houses))
  return (
    <div className="chart-wrap">
      <div className="chart-title">🏠 Households per Accumulation Zone</div>
      {zones.map(z => {
        const pct = (z.num_houses / max) * 100
        return (
          <div className="bar-row" key={z.accumulation_point}>
            <div className="bar-label">AP {z.accumulation_point}</div>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{
                  width: mounted ? `${pct}%` : '0%',
                  background: '#33b5e5',
                }}
              >
                {pct > 20 ? `${z.num_houses}` : ''}
              </div>
            </div>
            <div className="bar-val">{z.num_houses}</div>
          </div>
        )
      })}
    </div>
  )
}

export default function Report({ data, riskData, onLoadRisk }) {
  if (!data) {
    return (
      <div className="loading-wrap">
        <div className="spinner" />
        <div style={{ fontSize: 12 }}>Loading report…</div>
      </div>
    )
  }

  const zones = data.zone_data || []
  const sortedByGarbage  = [...zones].sort((a,b) => b.total_garbage - a.total_garbage)
  const sortedByRisk     = [...zones].sort((a,b) => b.risk_probability - a.risk_probability)
  const highRiskZones    = zones.filter(z => z.risk_probability >= 50)
  const criticalZones    = zones.filter(z => z.risk_probability >= 80)

  return (
    <div className="report-page">
      {/* Report header */}
      <div style={{
        background: '#111',
        borderBottom: '2px solid #33b5e5',
        padding: '14px 16px',
      }}>
        <div style={{ fontSize: 11, color: '#33b5e5', textTransform: 'uppercase', letterSpacing: 1, fontWeight: 700 }}>
          📋 Full Analysis Report
        </div>
        <div style={{ fontSize: 12, color: '#9e9e9e', marginTop: 4 }}>
          Veerapuram Village · Plastic Waste Survey · CSP Project 2025
        </div>
        <div style={{ fontSize: 11, color: '#616161', marginTop: 2 }}>
          {new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'long', year:'numeric' })}
        </div>
      </div>

      {/* High level alert */}
      {highRiskZones.length > 0 && (
        <div style={{
          background: 'rgba(204,0,0,0.15)',
          borderBottom: '2px solid #cc0000',
          padding: '10px 16px',
          fontSize: 12,
          color: '#ff4444',
          fontWeight: 700,
        }}>
          🚨 ALERT: {highRiskZones.length} ZONE{highRiskZones.length > 1 ? 'S' : ''} EXCEEDING RISK THRESHOLD.
          {' '}RAISE AS CONCERN — IMMEDIATE ACTION REQUIRED.
          {criticalZones.length > 0 && (
            <span style={{ color: '#ff0000' }}>
              {' '}({criticalZones.length} CRITICAL)
            </span>
          )}
        </div>
      )}

      {/* Summary stat grid */}
      <div className="section-hdr"><span>📈</span><span>Summary Statistics</span></div>
      <div className="stat-grid">
        <div className="stat-cell">
          <div className="stat-val">{data.total_waste_kg}</div>
          <div className="stat-lbl">Total Waste (kg/mo)</div>
        </div>
        <div className="stat-cell">
          <div className="stat-val">{data.total_households}</div>
          <div className="stat-lbl">Households Surveyed</div>
        </div>
        <div className="stat-cell">
          <div className="stat-val">{data.total_members}</div>
          <div className="stat-lbl">Total Residents</div>
        </div>
        <div className="stat-cell">
          <div className="stat-val">{data.avg_waste_per_house}</div>
          <div className="stat-lbl">Avg Waste/House (kg)</div>
        </div>
        <div className="stat-cell danger">
          <div className="stat-val">{data.high_risk_zones}</div>
          <div className="stat-lbl">High Risk Zones</div>
        </div>
        <div className="stat-cell">
          <div className="stat-val">{data.num_zones}</div>
          <div className="stat-lbl">Accumulation Zones</div>
        </div>
      </div>

      {/* Bar Charts */}
      <div className="section-hdr"><span>📊</span><span>Garbage per Zone</span></div>
      <div style={{ background: '#111', borderBottom: '1px solid #222' }}>
        <BarChart zones={sortedByGarbage} />
      </div>

      <div className="section-hdr"><span>⚠</span><span>Risk Probability by Zone</span></div>
      <div style={{ background: '#111', borderBottom: '1px solid #222' }}>
        <RiskChart zones={sortedByRisk} />
      </div>

      <div className="section-hdr"><span>🏠</span><span>Households per Zone</span></div>
      <div style={{ background: '#111', borderBottom: '1px solid #222' }}>
        <HousesChart zones={sortedByGarbage} />
      </div>

      {/* Detailed zone table */}
      <div className="section-hdr"><span>🗂</span><span>Zone-by-Zone Breakdown</span></div>
      <div className="report-zone-table">
        {sortedByRisk.map(zone => {
          const col = riskColor(zone.risk_level)
          return (
            <div className="rzone-row" key={zone.accumulation_point}>
              <div className="rzone-num" style={{ background: col }}>{zone.accumulation_point}</div>
              <div className="rzone-info">
                <div className="rzone-main">
                  Accumulation Point {zone.accumulation_point}
                </div>
                <div className="rzone-sub">
                  {zone.num_houses} households · {zone.total_members} members ·{' '}
                  Total: {zone.total_garbage}kg · Avg: {zone.avg_garbage.toFixed(1)}kg
                </div>
              </div>
              <div className="rzone-risk">
                <div className="rzone-risk-val" style={{ color: col }}>
                  {zone.risk_probability}%
                </div>
                <div style={{
                  fontSize: 9,
                  fontWeight: 700,
                  color: col,
                  letterSpacing: 0.5,
                  textTransform: 'uppercase',
                }}>
                  {zone.risk_level}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Top risky zones detail */}
      {highRiskZones.length > 0 && (
        <>
          <div className="section-hdr">
            <span>🚨</span>
            <span>High Risk Zones — Action Required</span>
          </div>
          <div style={{ padding: '8px 12px' }}>
            {highRiskZones.map(zone => {
              const col = riskColor(zone.risk_level)
              return (
                <div key={zone.accumulation_point} style={{
                  marginBottom: 10,
                  border: `1px solid ${col}`,
                  borderRadius: 2,
                  padding: 12,
                  background: 'rgba(204,0,0,0.06)',
                }}>
                  <div style={{ color: col, fontWeight: 700, fontSize: 14, marginBottom: 4 }}>
                    ⚠ Accumulation Point {zone.accumulation_point} — {zone.risk_probability}% RISK
                  </div>
                  <div style={{ fontSize: 12, color: '#9e9e9e', marginBottom: 6 }}>
                    {zone.num_houses} households producing {zone.total_garbage}kg/month
                    · Avg {zone.avg_garbage.toFixed(1)}kg/household
                  </div>
                  <div style={{
                    fontSize: 12,
                    color: '#ffbb33',
                    borderLeft: '2px solid #ffbb33',
                    paddingLeft: 8,
                    lineHeight: 1.5,
                  }}>
                    💡 {zone.avg_garbage > 12
                      ? 'Average household waste exceeds safe threshold of 12 kg/month. '
                      : ''}
                    {zone.risk_probability >= 80
                      ? 'IMMEDIATE municipal intervention required. Deploy additional waste collection units and enforce waste segregation.'
                      : 'Schedule priority waste pickup. Conduct community awareness programme in this zone.'}
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}

      {/* Model info box */}
      {data.model_info && (
        <>
          <div className="section-hdr"><span>🤖</span><span>ML Model Information</span></div>
          <div className="model-info-box">
            <div className="model-info-title">Trained Model Details</div>
            <div className="model-info-row">
              <span>Algorithm</span>
              <span>{data.model_info.type}</span>
            </div>
            <div className="model-info-row">
              <span>Feature (X)</span>
              <span>{data.model_info.feature}</span>
            </div>
            <div className="model-info-row">
              <span>Risk Threshold</span>
              <span>&gt; {data.model_info.threshold_kg} kg/month</span>
            </div>
            <div className="model-info-row">
              <span>Coefficient (β₁)</span>
              <span>{data.model_info.coef?.toFixed(5)}</span>
            </div>
            <div className="model-info-row">
              <span>Intercept (β₀)</span>
              <span>{data.model_info.intercept?.toFixed(5)}</span>
            </div>
            <div className="model-info-row">
              <span>Decision Rule</span>
              <span>P(risk) = σ(β₀ + β₁·X)</span>
            </div>
          </div>
        </>
      )}

      {/* Street coverage */}
      {data.streets && data.streets.length > 0 && (
        <>
          <div className="section-hdr"><span>🛣</span><span>Streets Surveyed</span></div>
          <div style={{ padding: '8px 12px' }}>
            {data.streets.map((s, i) => (
              <div key={i} style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '8px 0',
                borderBottom: '1px solid #222',
                fontSize: 12,
              }}>
                <span style={{ color: '#ccc' }}>{s.name}</span>
                <span style={{ color: '#33b5e5', fontFamily: 'Roboto Mono, monospace', fontWeight: 700 }}>
                  {s.count} household{s.count > 1 ? 's' : ''}
                </span>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="footer" style={{ marginTop: 20 }}>
        Generated by Plastic Waste Mapper · CSP Project · Veerapuram 2025
        <br />Powered by Flask + Logistic Regression + React JS
      </div>
    </div>
  )
}
