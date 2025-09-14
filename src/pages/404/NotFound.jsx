import React from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';

const NotFound = () => {
	return (
		<Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f6fa' }}>
			<Paper elevation={3} sx={{ p: 5, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 3 }}>
				<Typography variant="h2" fontWeight={700} color="primary" mb={1}>
					404
				</Typography>
				<Typography variant="h5" mb={2}>
					Ôi không! Không tìm thấy trang
				</Typography>
				<img
					src="https://cdn.jsdelivr.net/gh/duynguyenfpt/assets-cdn/robot-404.png"
					alt="404 robot"
					style={{ width: 260, marginBottom: 24 }}
					onError={e => { e.target.style.display = 'none'; }}
				/>
				<Button
					variant="contained"
					color="primary"
					size="large"
					href="/"
					sx={{ mt: 2, borderRadius: 8, px: 4 }}
				>
					Về trang chủ
				</Button>
			</Paper>
		</Box>
	);
};

export default NotFound;
