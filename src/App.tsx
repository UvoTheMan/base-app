function App() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#0052ff',
      color: 'white',
      fontFamily: 'sans-serif',
      gap: '16px'
    }}>
      <h1 style={{fontSize: '48px', margin: 0}}>🔵 Base Mini App</h1>
      <p style={{fontSize: '20px', margin: 0}}>Built on Base Network</p>
      <p style={{fontSize: '14px', opacity: 0.7, margin: 0}}>
        Ready for dashboard.base.org
      </p>
    </div>
  )
}

export default App