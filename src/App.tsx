import { Route, Routes } from 'react-router-dom'

function HomePage() {
  return (
    <main className="page-shell">
      <div className="hero-card">
        <p className="eyebrow">AI Coding Hackathon</p>
        <h1>AI Hackathon</h1>
        <p className="description">
          The project discovery app is scaffolded and ready for the next feature
          increments.
        </p>
      </div>
    </main>
  )
}

function NotFoundPage() {
  return (
    <main className="page-shell">
      <div className="hero-card">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p className="description">This route does not exist in the app yet.</p>
      </div>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
