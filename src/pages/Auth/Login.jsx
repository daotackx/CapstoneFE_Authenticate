import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import { Box, Button, TextField, Typography, Paper, IconButton, Divider, Link } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import { useAuth } from '../../context/authContext';

// Component Đăng nhập sử dụng Material UI
const Login = () => {
  // State cho email và mật khẩu
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const { login, loginGoogle } = useAuth();
  const navigate = useNavigate();

  // Xử lý khi submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await login(email, password);
      navigate('/'); 
    } catch (err) {
      setError(err.response?.data?.message || 'Đăng nhập thất bại. Vui lòng thử lại.');
    }
  };

  const handleGoogleLogin = async (credentialResponse) => {
    try {
      await loginGoogle(credentialResponse.credential);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Đăng nhập Google thất bại.');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(90deg, #e3f2fd 0%, #f5fafd 100%)' }}>
      <Paper elevation={6} sx={{ display: 'flex', p: 0, borderRadius: 3, overflow: 'hidden', minWidth: 950, maxWidth: '98vw' }}>
        {/* Bên trái: Logo + minh họa */}
        <Box sx={{ flex: 1.2, background: 'linear-gradient(120deg, #1976d2 60%, #e3f2fd 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 6, px: 3 }}>
          <Typography variant="h2" sx={{ color: '#b71c1c', fontWeight: 700, fontFamily: 'serif', letterSpacing: 2, mb: 2, fontSize: { xs: 36, md: 60 } }}>
            L<span style={{ fontSize: 80, color: '#b71c1c', fontFamily: 'serif' }}>I</span>NGORA
          </Typography>
          <Box sx={{ width: 320, maxWidth: '90%', display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 2 }}>
            {/* Hình minh họa có thể thay đổi */}
            <img src="/src/assets/login-illustration.png" alt="Minh họa học tập" style={{ width: '100%', maxHeight: 260, objectFit: 'contain' }} />
          </Box>
        </Box>
        {/* Bên phải: Form đăng nhập */}
        <Box sx={{ flex: 1, background: 'rgba(255,255,255,0.95)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', px: 5, py: 6 }}>
          <Box sx={{ background: '#e3f2fd', borderRadius: '50%', width: 54, height: 54, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2, boxShadow: 2 }}>
            <GoogleIcon sx={{ color: '#1976d2', fontSize: 32 }} />
          </Box>
          <Typography variant="h5" fontWeight={700} color="#1976d2" mb={1} align="center">
            Đăng Nhập
          </Typography>
          <Typography fontSize={15} color="#333" mb={3} align="center">
            Chào mừng bạn quay trở lại Lingora
          </Typography>
          <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%', maxWidth: 340 }}>
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
            )}
            <TextField
              label="Email hoặc mã sinh viên"
              variant="outlined"
              fullWidth
              margin="normal"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <TextField
              label="Mật khẩu"
              type="password"
              variant="outlined"
              fullWidth
              margin="normal"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
              <Link href="/forgot-password" underline="hover" color="primary" fontSize={14}>
                Quên mật khẩu?
              </Link>
            </Box>
            <Button type="submit" variant="contained" color="primary" fullWidth size="large" sx={{ fontWeight: 600, fontSize: 17, py: 1.5, borderRadius: 2, mb: 1 }}>
              Đăng nhập
            </Button>
          </Box>
          <Divider sx={{ my: 3, width: '100%', maxWidth: 340 }}>Hoặc đăng nhập bằng</Divider>
          <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
            <GoogleLogin
              onSuccess={handleGoogleLogin}
              onError={() => setError('Đăng nhập Google thất bại.')}
              width={300}
              locale="vi"
              useOneTap
            />
          </GoogleOAuthProvider>
          <Typography align="center" mt={3} fontSize={15}>
            Chưa có tài khoản?{' '}
            <span style={{ color: '#1976d2', fontWeight: 600, cursor: 'pointer' }}>Đăng ký ngay</span>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default Login;
