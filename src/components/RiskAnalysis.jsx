import { useState } from 'react'
import ZoneDetailModal from './ZoneDetailModal'

function riskColor(level) {
  return { CRITICAL: '#ff4444', HIGH: '#ff8800', MODERATE: '#ffbb33', LOW: '#99cc00' }[level] || '#33b5e5'
}

export default function RiskAnalysis({ data, onReport }) {
  const [selected, setSelected] = useState(null)

  if (!data || data.length === 0) {
    return <div className="loading-wrap"><div className="spinner" /></div>
  }

  const highRisk = data.filter(z => z.risk_probability >= 50)
  const safeZone = data.filter(z => z.risk_probability < 50)

  return (
    <>
      {/* Header banner */}
      <div style={{
        background: highRisk.length > 0 ? 'rgba(204,0,0,0.15)' : 'rgba(153,204,0,0.1)',
        borderBottom: `2px solid ${highRisk.length > 0 ? '#cc0000' : '#99cc00'}`,
        padding: '12px 16px',
        fontSize: 13,
        fontWeight: 700,
        color: highRisk.length > 0 ? '#ff4444' : '#99cc00',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}>
        <span style={{ fontSize: 22 }}>{highRisk.length > 0 ? '🚨' : '✅'}</span>
        <div>
          <div>
            {highRisk.length > 0
              ? `${highRisk.length} ZONE${highRisk.length > 1 ? 'S' : ''} AT HIGH RISK — RAISE CONCERN`
              : 'ALL ZONES WITHIN SAFE LIMITS'}
          </div>
          <div style={{ fontWeight: 400, fontSize: 11, color: '#9e9e9e', marginTop: 2 }}>
            Logistic Regression Model · Feature: Avg Garbage kg/Household
          </div>
        </div>
      </div>

      {/* Zone cards */}
      <div className="section-hdr">
        <span>⚠</span>
        <span>Risk Probability by Accumulation Zone</span>
        <span className="count-badge">{data.length} Zones</span>
      </div>

      <div className="risk-list">
        {data.map(zone => {
          const col = riskColor(zone.risk_level)
          const prob = zone.risk_probability
          return (
            <div
              key={zone.accumulation_point}
              className="risk-card"
              style={{ borderColor: prob >= 50 ? col : '#2d2d2d' }}
              onClick={() => setSelected(zone)}
            >
              <div className="risk-card-header">
                <div>
                  <div className="risk-zone-label">Zone</div>
                  <div className="risk-zone-num">AP {zone.accumulation_point}</div>
                </div>

                <div style={{ flex: 1, padding: '0 12px' }}>
                  <div className="risk-bar-wrap">
                    <div
                      className="risk-bar-fill"
                      style={{ width: `${prob}%`, background: col }}
                    />
                  </div>
                  <div style={{ fontSize: 10, color: '#616161', marginTop: 3 }}>
                    {zone.num_houses} houses · {zone.total_members} members
                  </div>
                </div>

                <div className="risk-prob-wrap">
                  <div className="risk-prob-val" style={{ color: col }}>{prob}%</div>
                  <div className="risk-prob-label">Risk</div>
                </div>
              </div>

              <div className="risk-card-body">
                <div style={{ marginBottom: 8 }}>
                  <span
                    className="risk-level-badge"
                    style={{ background: col, color: '#000' }}
                  >
                    {zone.risk_level}
                  </span>
                  {zone.is_high_risk && (
                    <span style={{
                      marginLeft: 8, fontSize: 10, color: '#ff4444', fontWeight: 700, letterSpacing: 1
                    }}>
                      ⚠ RAISE AS CONCERN — TAKE NECESSARY ACTION
                    </span>
                  )}
                </div>

                <div className="risk-meta">
                  <div className="risk-meta-item">
                    Total waste: <span>{zone.total_garbage} kg</span>
                  </div>
                  <div className="risk-meta-item">
                    Avg/house: <span>{zone.avg_garbage.toFixed(1)} kg</span>
                  </div>
                  <div className="risk-meta-item">
                    Houses: <span>{zone.num_houses}</span>
                  </div>
                </div>

                <div className="risk-recommendation">
                  💡 {zone.recommendation}
                </div>
              </div>

              <div className="risk-card-footer">
                Tap for detailed zone analysis →
              </div>
            </div>
          )
        })}
      </div>

      {/* Report button */}
      <div style={{ padding: '12px' }}>
        <button
          onClick={onReport}
          style={{
            width: '100%',
            background: '#99cc00',
            color: '#000',
            border: 'none',
            padding: '14px',
            fontFamily: 'Roboto, sans-serif',
            fontSize: 13,
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: 1,
            cursor: 'pointer',
            borderRadius: 2,
          }}
        >
          📋 Generate Full Report with Charts
        </button>
      </div>

      <div className="footer">
        Risk threshold: &gt;12 kg/household/month · Model: Logistic Regression
      </div>

      {/* Zone detail modal */}
      {selected && (
        <ZoneDetailModal
          zone={selected}
          onClose={() => setSelected(null)}
          onReport={onReport}
        />
      )}
    </>
  )
}
