import React from 'react';

// Hình ảnh minh họa cho trang login (SVG hoặc PNG, không chứa khuôn mặt)
// Bạn có thể thay thế bằng hình ảnh phù hợp hơn nếu muốn
const LoginIllustration = () => (
    <svg width="260" height="200" viewBox="0 0 260 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="260" height="200" rx="24" fill="#e3f2fd"/>
        <g>
            <rect x="30" y="150" width="40" height="30" rx="6" fill="#1976d2"/>
            <rect x="80" y="140" width="40" height="40" rx="6" fill="#64b5f6"/>
            <rect x="130" y="160" width="50" height="20" rx="6" fill="#1976d2"/>
            <rect x="190" y="150" width="30" height="30" rx="6" fill="#64b5f6"/>
            <rect x="60" y="60" width="140" height="60" rx="12" fill="#fff" stroke="#1976d2" strokeWidth="2"/>
            <rect x="80" y="80" width="100" height="20" rx="4" fill="#e3f2fd"/>
            <rect x="100" y="100" width="60" height="10" rx="3" fill="#e3f2fd"/>
            <rect x="120" y="120" width="20" height="10" rx="3" fill="#e3f2fd"/>
        </g>
        <text x="130" y="45" textAnchor="middle" fontSize="32" fill="#1976d2" fontWeight="bold">Học tập</text>
    </svg>
);

export default LoginIllustration;
