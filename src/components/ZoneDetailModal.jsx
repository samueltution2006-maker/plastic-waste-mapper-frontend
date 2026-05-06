function riskColor(level) {
  return { CRITICAL: '#ff4444', HIGH: '#ff8800', MODERATE: '#ffbb33', LOW: '#99cc00' }[level] || '#33b5e5'
}

export default function ZoneDetailModal({ zone, onClose, onReport }) {
  const col = riskColor(zone.risk_level)
  const alertClass = `alert-${zone.risk_level.toLowerCase()}`

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        {/* Modal action bar */}
        <div className="modal-bar">
          <button className="back-btn" onClick={onClose}>✕ Close</button>
          <div className="modal-title">Zone AP {zone.accumulation_point} — Detail</div>
          <span
            className="risk-level-badge"
            style={{ background: col, color: '#000', padding: '4px 10px', fontSize: 10, fontWeight: 700, letterSpacing: 1 }}
          >
            {zone.risk_level}
          </span>
        </div>

        <div className="modal-body">
          {/* Risk Alert Banner */}
          <div className={`alert-box ${alertClass}`}>
            {zone.risk_level === 'CRITICAL' && '🚨 CRITICAL: '}
            {zone.risk_level === 'HIGH'     && '⚠ HIGH RISK: '}
            {zone.risk_level === 'MODERATE' && '⚡ MODERATE: '}
            {zone.risk_level === 'LOW'      && '✅ LOW RISK: '}
            Risk probability of <strong>{zone.risk_probability}%</strong> detected in{' '}
            <strong>Accumulation Point {zone.accumulation_point}</strong>.{' '}
            {zone.is_high_risk
              ? 'This zone may face serious waste accumulation issues. Raise as concern and take immediate necessary action.'
              : 'Zone is within manageable limits. Continue monitoring.'}
          </div>

          {/* Zone Stats */}
          <div className="modal-section-hdr">📊 Zone Statistics</div>
          <div className="detail-row">
            <span className="detail-label">Risk Probability</span>
            <span className="detail-value" style={{ color: col }}>{zone.risk_probability}%</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Total Garbage/Month</span>
            <span className="detail-value">{zone.total_garbage} kg</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Avg. Garbage/Household</span>
            <span className="detail-value">{zone.avg_garbage.toFixed(2)} kg</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Number of Households</span>
            <span className="detail-value">{zone.num_houses}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Total Members</span>
            <span className="detail-value">{zone.total_members}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Waste per Member</span>
            <span className="detail-value">
              {(zone.total_garbage / zone.total_members).toFixed(2)} kg
            </span>
          </div>

          {/* Recommendation */}
          <div className="modal-section-hdr">💡 Recommendation</div>
          <div style={{
            padding: '12px',
            background: 'rgba(255,187,51,0.08)',
            border: '1px solid #ffbb33',
            borderRadius: 2,
            fontSize: 13,
            color: '#ffbb33',
            lineHeight: 1.6,
          }}>
            {zone.recommendation}
          </div>

          {/* Households in this zone */}
          <div className="modal-section-hdr" style={{ marginTop: 16 }}>
            🏠 Households in Zone AP {zone.accumulation_point}
          </div>
          {zone.households.map((hh, i) => {
            const kg = hh['Garbage Produced (kg)/Month']
            const isHigh = kg > 12
            return (
              <div className="household-item" key={i}>
                <div>
                  <div className="household-name">{hh['House Owner']}</div>
                  <div className="household-street">{hh['Street']}</div>
                </div>
                <div>
                  <div
                    className="household-kg"
                    style={{ color: isHigh ? '#ff4444' : '#99cc00' }}
                  >
                    {kg} kg
                  </div>
                  <div style={{ fontSize: 10, color: '#616161', textAlign: 'right' }}>
                    {hh['Total Members']} pax
                  </div>
                </div>
              </div>
            )
          })}

          {/* Risk bar visual */}
          <div className="modal-section-hdr" style={{ marginTop: 16 }}>📈 Model Output</div>
          <div style={{ padding: '8px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#9e9e9e', marginBottom: 6 }}>
              <span>Low Risk</span><span>Threshold (50%)</span><span>High Risk</span>
            </div>
            <div style={{ height: 20, background: '#222', borderRadius: 2, overflow: 'hidden', position: 'relative' }}>
              <div style={{
                height: '100%',
                width: `${zone.risk_probability}%`,
                background: `linear-gradient(90deg, #99cc00 0%, #ffbb33 40%, ${col} 100%)`,
                borderRadius: 2,
                transition: 'width 0.6s ease'
              }} />
              {/* 50% line */}
              <div style={{
                position: 'absolute', top: 0, left: '50%', height: '100%',
                width: 2, background: '#fff', opacity: 0.3
              }} />
            </div>
            <div style={{ fontSize: 13, color: col, fontWeight: 700, textAlign: 'center', marginTop: 8, fontFamily: 'Roboto Mono, monospace' }}>
              {zone.risk_probability}% — {zone.risk_level}
            </div>
          </div>

          {/* Generate report button */}
          <button
            className="modal-report-btn"
            onClick={() => { onClose(); onReport(); }}
          >
            📋 Generate Full Analysis Report
          </button>
        </div>
      </div>
    </div>
  )
}


