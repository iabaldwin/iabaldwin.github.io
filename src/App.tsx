import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import DivergencePage from './pages/Divergence'
import Experiments from './pages/Experiments'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL} future={{ v7_startTransition: true, v7_relativeSplatPath: true } as any}>
      <Routes>
        <Route path="/" element={<DivergencePage />} />
        <Route path="/experiments" element={<Experiments />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        {/* <Route path="/experiments/placeholder" element={<Placeholder />} /> */}
      </Routes>
    </BrowserRouter>
  )
}
