import { Route, Routes } from 'react-router-dom'
import './App.css'
import CountrySelectionPage from './pages/CountrySelectionPage'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import OtpPage from './pages/OtpPage'
import SignUpPage from './pages/SignUpPage'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/verify" element={<OtpPage />} />
      <Route path="/jurisdiction" element={<CountrySelectionPage />} />
    </Routes>
  )
}

export default App