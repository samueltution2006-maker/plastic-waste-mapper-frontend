export default function SurveyTable({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="loading-wrap">
        <div style={{ fontSize: 12, color: '#616161' }}>No survey data loaded.</div>
      </div>
    )
  }

  const maxKg = Math.max(...data.map(r => r['Garbage Produced (kg)/Month']))

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>House Owner</th>
            <th>Street</th>
            <th>Garbage (kg/mo)</th>
            <th>Zone</th>
            <th>Members</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => {
            const kg = row['Garbage Produced (kg)/Month']
            const isHigh = kg > 12
            return (
              <tr key={i} className={isHigh ? 'high-row' : ''}>
                <td style={{ color: '#616161' }}>{i + 1}</td>
                <td>{row['House Owner']}</td>
                <td style={{ color: '#9e9e9e', fontSize: 11 }}>{row['Street']}</td>
                <td className="kg-cell">{kg} kg</td>
                <td className="ap-cell">AP {row['Accumulation Point']}</td>
                <td style={{ color: '#9e9e9e' }}>{row['Total Members']}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <div style={{
        padding: '8px 12px',
        fontSize: 10,
        color: '#616161',
        background: '#111',
        borderTop: '1px solid #222',
        display: 'flex',
        gap: 16
      }}>
        <span style={{ color: '#ff4444' }}>■ RED = High Risk (&gt;12 kg/mo)</span>
        <span style={{ color: '#99cc00' }}>■ GREEN = Normal</span>
      </div>
    </div>
  )
}
