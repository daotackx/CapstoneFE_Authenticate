import { Routes, Route, Navigate, Outlet } from 'react-router-dom'
import ErrorBoundary from './components/ErrorBoundary'
import Index from './pages/Index'
import AccountVerification from './pages/Auth/AccountVerification'
import Register from './pages/Auth/Register'
import Login from './pages/Auth/Login'
import { ForgotPassword, ResetPassword } from './pages/Auth/ForgotPassword'
import '@ant-design/v5-patch-for-react-19'
import ChangePassword from './pages/Auth/ChangePassword'
// const ProtectedRoute = () => {
//   const user = JSON.parse(localStorage.getItem('user'))
//   if (!user) {
//     return <Navigate to="/login" replace />
//   }
//   return <Outlet />
// }

// const UnauthorizedRoute = () => {
//   const user = JSON.parse(localStorage.getItem('user'))
//   if (user) {
//     return <Navigate to="/dashboard" replace />
//   }
//   return <Outlet />
// }

function App() {
  return (
    <ErrorBoundary>
      <Routes>
        {/* Redirect tất cả "/" về Index luôn */}
        <Route path="/" element={<Index />} />

        {/* Routes cho chưa đăng nhập */}
        {/* <Route element={<UnauthorizedRoute />}> */}
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/verify-email" element={<AccountVerification />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/change-password" element={<ChangePassword />} />
        {/* </Route> */}

        {/* Routes cho đã đăng nhập */}
        {/* <Route element={<ProtectedRoute />}> */}
        {/* </Route> */}

        {/* Nếu path không khớp route nào */}
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </ErrorBoundary>
  )
}

export default App
