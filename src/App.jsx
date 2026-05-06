import { useState, useEffect } from 'react'
import SurveyTable from './components/SurveyTable'
import RiskAnalysis from './components/RiskAnalysis'
import Report from './components/Report'

const API = 'http://localhost:5000'

export default function App() {
  const [showMap, setShowMap]       = useState(false)
  const [screen, setScreen]         = useState('home')   // 'home' | 'risk' | 'report'
  const [surveyData, setSurveyData] = useState([])
  const [riskData, setRiskData]     = useState([])
  const [reportData, setReportData] = useState(null)
  const [loading, setLoading]       = useState(false)
  const [loadMsg, setLoadMsg]       = useState('')

  useEffect(() => {
    setLoadMsg('Loading survey data…')
    setLoading(true)
    fetch(`${API}/api/survey`)
      .then(r => r.json())
      .then(d => { setSurveyData(d); setLoading(false) })
      .catch(() => { setLoading(false) })
  }, [])

  const handleFindRisk = async () => {
    setLoadMsg('Running logistic regression model…')
    setLoading(true)
    const data = await fetch(`${API}/api/risk`).then(r => r.json())
    setRiskData(data)
    setLoading(false)
    setScreen('risk')
  }

  const handleReport = async () => {
    setLoadMsg('Generating full analysis report…')
    setLoading(true)
    const data = await fetch(`${API}/api/report`).then(r => r.json())
    setReportData(data)
    setLoading(false)
    setScreen('report')
  }

  return (
    <div className="content">
      {/* ── ACTION BAR ── */}
      <div className="action-bar">
        <span className="action-bar-icon">♻</span>
        <div style={{ flex: 1 }}>
          <div className="action-bar-title">Plastic Waste Mapper</div>
          <div className="action-bar-sub">Veerapuram Village</div>
        </div>
        {screen !== 'home' && (
          <button className="back-btn" onClick={() => setScreen('home')}>◀ Back</button>
        )}
      </div>

      {/* ── HOME SCREEN ── */}
      {screen === 'home' && (
        <>
          {/* Village badge */}
          <div className="village-badge">
            <span>📍</span>
            <span>Veerapuram, Thiruvallur Dist., Tamil Nadu</span>
          </div>

          {/* Satellite map screenshot */}
          <div className="map-preview">
            <img src="/map-veerapuram.png" alt="Waste accumulation map of Veerapuram" />
            <div className="map-overlay-label">📌 Accumulation Zones</div>
          </div>

          {/* 3 primary action buttons */}
          <div className="btn-row">
            <button
              className={`btn-holo btn-map ${showMap ? 'active-map' : ''}`}
              onClick={() => setShowMap(v => !v)}
            >
              🗺 {showMap ? 'Hide Map' : 'Show Map'}
            </button>
            <button
              className={`btn-holo btn-risk ${screen === 'risk' ? 'active-risk' : ''}`}
              onClick={handleFindRisk}
              disabled={loading}
            >
              ⚠ Find Risk
            </button>
            <button
              className={`btn-holo btn-report ${screen === 'report' ? 'active-report' : ''}`}
              onClick={handleReport}
              disabled={loading}
            >
              📋 Report
            </button>
          </div>

          {/* Google My Maps Iframe */}
          {showMap && (
            <div className="map-frame-wrap">
              <iframe
                src="https://www.google.com/maps/d/embed?mid=1eL6-Cikse4JZuEl_glOh45W3Ki6nqhU&ehbc=2E312F"
                title="Veerapuram Plastic Waste Map"
                allowFullScreen
              />
            </div>
          )}

          {/* Survey table header */}
          <div className="section-hdr">
            <span>📊</span>
            <span>Real-Time Waste Survey Data</span>
            {surveyData.length > 0 && (
              <span className="count-badge">{surveyData.length} Records</span>
            )}
          </div>

          {/* Loading or table */}
          {loading ? (
            <div className="loading-wrap">
              <div className="spinner" />
              <div style={{ fontSize: 12 }}>{loadMsg}</div>
            </div>
          ) : (
            <SurveyTable data={surveyData} />
          )}

          {/* Bottom report/risk row */}
          <div className="btn-row" style={{ borderTop: '1px solid #333' }}>
            <button className="btn-holo btn-risk" onClick={handleFindRisk} disabled={loading}>
              ⚠ Find Risk Analysis
            </button>
            <button className="btn-holo btn-report" onClick={handleReport} disabled={loading}>
              📋 Full Report
            </button>
          </div>

          <div className="footer">
            CSP Project · Veerapuram · 2025 — 21 Households Surveyed
          </div>
        </>
      )}

      {/* ── RISK SCREEN ── */}
      {screen === 'risk' && (
        loading ? (
          <div className="loading-wrap" style={{ marginTop: 40 }}>
            <div className="spinner" />
            <div style={{ fontSize: 12 }}>{loadMsg}</div>
          </div>
        ) : (
          <RiskAnalysis data={riskData} onReport={handleReport} />
        )
      )}

      {/* ── REPORT SCREEN ── */}
      {screen === 'report' && (
        loading ? (
          <div className="loading-wrap" style={{ marginTop: 40 }}>
            <div className="spinner" />
            <div style={{ fontSize: 12 }}>{loadMsg}</div>
          </div>
        ) : (
          <Report data={reportData} riskData={riskData} onLoadRisk={handleFindRisk} />
        )
      )}
    </div>
  )
}
