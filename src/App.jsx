import { Routes, Route } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import AppLayout from './layouts/AppLayout'
import Landing from './pages/Landing'
import Home from './pages/Home'
import OrchestraDashboard from './pages/OrchestraDashboard'
import Profile from './pages/Profile'
import Login from './pages/Login'
import Register from './pages/Register'
import EmailVerified from './pages/EmailVerified'
import GoogleAuthCallback from './pages/GoogleAuthCallback'

function App() {
  return (
    <Routes>

      {/* Landing page */}
      <Route path="/" element={<Landing />} />

      {/* Public routes */}
      <Route element={<PublicLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/email/verified" element={<EmailVerified />} />
        <Route path="/auth/callback" element={<GoogleAuthCallback />} />
      </Route>

      {/* Private app routes */}
      <Route element={<AppLayout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/orchestras/:id" element={<OrchestraDashboard />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

    </Routes>
  )
}

export default App