import React, { useState } from 'react'
import { registerAPI } from '../../apis/Auth/authApi'
import Alert from '@mui/material/Alert'
import CheckIcon from '@mui/icons-material/Check'
import { Box, Button, TextField, Typography, Paper, Divider, Link, IconButton } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import GitHubIcon from '@mui/icons-material/GitHub';
import CloudIcon from '@mui/icons-material/Cloud';

const Register = () => {
  // State cho các trường đăng ký
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [alert, setAlert] = useState(null);

  // Xử lý khi submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    try {
      await registerAPI({
        email,
        password,
        full_name: fullName,
        phone_number: phoneNumber
      });
      setAlert(
        <Alert severity="success" icon={<CheckIcon fontSize="inherit" />} sx={{ mb: 2 }}>
          Đăng ký tài khoản thành công! Vui lòng kiểm tra email để xác thực.
        </Alert>
      );
      setEmail(''); setPassword(''); setFullName(''); setPhoneNumber('');
    } catch (err) {
      setAlert(
        <Alert severity="error" sx={{ mb: 2 }}>
          {err.response?.data?.message || 'Đã có lỗi xảy ra. Vui lòng thử lại.'}
        </Alert>
      );
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f5f6fa'
      }}
    >
      <Paper
        elevation={6}
        sx={{
          display: 'flex',
          p: 0,
          borderRadius: 3,
          overflow: 'hidden',
          minWidth: 800
        }}
      >
        {/* Phần form đăng ký */}
        <Box
          sx={{
            width: 400,
            p: 4,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}
        >
          <Typography
            variant="h4"
            align="center"
            fontWeight={700}
            mb={2}
            color="primary"
          >
            Đăng ký tài khoản
          </Typography>
          <Typography variant="h6" align="center" mb={3}>
            Tạo tài khoản mới
          </Typography>
          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              label="Họ và tên"
              variant="outlined"
              fullWidth
              margin="normal"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <TextField
              label="Số điện thoại"
              variant="outlined"
              fullWidth
              margin="normal"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              required
            />
            <TextField
              label="Email"
              type="email"
              variant="outlined"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <TextField
              label="Mật khẩu"
              type="password"
              variant="outlined"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {alert}
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              size="large"
              sx={{ mt: 2 }}
            >
              Đăng ký
            </Button>
          </Box>
          <Divider sx={{ my: 3 }}>Hoặc đăng ký bằng</Divider>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
            <IconButton color="primary" size="large">
              <GoogleIcon />
            </IconButton>
            <IconButton color="primary" size="large">
              <GitHubIcon />
            </IconButton>
            <IconButton color="primary" size="large">
              <CloudIcon />
            </IconButton>
          </Box>
          <Typography align="center" mt={3} fontSize={15}>
            Đã có tài khoản?{' '}
            <Link
              href="/login"
              underline="hover"
              color="secondary"
              fontWeight={600}
            >
              Đăng nhập
            </Link>
          </Typography>
        </Box>
        {/* Phần hình ảnh minh họa */}
        <Box
          sx={{
            background: '#e3eafc',
            width: 350,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            p: 3
          }}
        >
          <img
            src="https://cdn.pixabay.com/photo/2017/01/31/13/14/owl-2027368_1280.png"
            alt="Owl"
            style={{ width: 180, marginBottom: 16 }}
          />
          <Box
            sx={{
              display: 'flex',
              gap: 1,
              flexWrap: 'wrap',
              justifyContent: 'center'
            }}
          >
            <span role="img" aria-label="globe">
              🌍
            </span>
            <span role="img" aria-label="music">
              🎵
            </span>
            <span role="img" aria-label="science">
              ⚗️
            </span>
            <span role="img" aria-label="atom">
              ⚛️
            </span>
            <span role="img" aria-label="book">
              📘
            </span>
            <span role="img" aria-label="compass">
              🧭
            </span>
          </Box>
        </Box>
      </Paper>
    </Box>
  )
}

export default Register
