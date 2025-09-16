import React, { useState } from 'react';
import axios from 'axios';
import './AuthForm.css';

const AuthForm = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = isLogin ? 'http://localhost:3002/api/users/login' : 'http://localhost:3002/api/users/register';

    try {
      const response = await axios.post(url, form);
      alert(isLogin ? 'Đăng nhập thành công!' : 'Đăng ký thành công!');
      console.log(response.data);

      if (isLogin) {
        const user = response.data.user;
        const token = response.data.token;
        
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', token);
        // Encode user để truyền qua URL (vì localStorage không chia sẻ giữa các port)
        const encodedUser = encodeURIComponent(JSON.stringify(user));
        const encodedToken = encodeURIComponent(token);
        if (user.loainguoidung === 1) {
          window.location.href = `http://localhost:3006?user=${encodedUser}&token=${encodedToken}`;
          return;
        }
        if (user.loainguoidung === 2) {
          window.location.href = `/home`;
          return;
        }
    
      }
    } catch (err) {
      alert('Lỗi: ' + (err?.response?.data?.message || 'Lỗi máy chủ'));
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2 className="auth-title">{isLogin ? 'Đăng nhập' : 'Đăng ký'}</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Tên người dùng"
              className="auth-input"
              value={form.name}
              onChange={handleChange}
              required
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="auth-input"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Mật khẩu"
            className="auth-input"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit" className="auth-button">
            {isLogin ? 'Đăng nhập' : 'Đăng ký'}
          </button>
        </form>
        <p className="auth-toggle">
          {isLogin ? 'Chưa có tài khoản?' : 'Đã có tài khoản?'}{' '}
          <button onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Đăng ký' : 'Đăng nhập'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthForm;
