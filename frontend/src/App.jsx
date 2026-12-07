import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { StripProvider } from './features/strips/StripContext'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import TemplatePage from './pages/TemplatePage'
import CapturePage from './pages/CapturePage'
import ReviewPage from './pages/ReviewPage'
import StripPage from './pages/StripPage'
import './App.css'
export default function App() {
  return (
    <BrowserRouter>
      <StripProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/templates" element={<TemplatePage />} />
            <Route path="/capture" element={<CapturePage />} />
            <Route path="/review" element={<ReviewPage />} />
            <Route path="/invite/:id/capture" element={<CapturePage />} />
            <Route path="/invite/:id/review" element={<ReviewPage />} />
            <Route path="/strips/:id" element={<StripPage />} />
            <Route path="/invite/:id" element={<StripPage partnerView />} />
          </Route>
        </Routes>
      </StripProvider>
    </BrowserRouter>
  )
}
