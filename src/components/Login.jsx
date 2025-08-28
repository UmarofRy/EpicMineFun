import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!formData.email || !formData.password) {
      setError('Iltimos, barcha maydonlarni to\'ldiring');
      setLoading(false);
      return;
    }

    try {
      const result = await login(formData.email, formData.password);
      
      if (result.success) {
        navigate('/');
      } else {
        setError(result.error || 'Kirishda xatolik yuz berdi. Qaytadan urinib ko\'ring.');
      }
    } catch (err) {
      setError('Kutilmagan xatolik yuz berdi. Qaytadan urinib ko\'ring.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-background">
        <div className="background-overlay"></div>
        <img 
          src="https://beastmine.fun/loxcha1.png" 
          alt="Fon rasmi" 
          className="background-image"
        />
      </div>
      
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <div className="brand-icon">
              <span>E</span>
            </div>
            <h1 className="login-title">Xush Kelibsiz</h1>
            <p className="login-subtitle">EPICMINE.FUN hisobingizga kiring</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            {error && (
              <div className="error-message">
                <svg className="error-icon" viewBox="0 0 20 20">
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" />
                </svg>
                {error}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email yoki Foydalanuvchi nomi
              </label>
              <div className="input-wrapper">
                <svg className="input-icon" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <input
                  id="email"
                  name="email"
                  type="text"
                  required
                  className="form-input"
                  placeholder="Email manzilingiz yoki foydalanuvchi nomingizni kiriting"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Parol
              </label>
              <div className="input-wrapper">
                <svg className="input-icon" viewBox="0 0 20 20">
                  <path d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" />
                </svg>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="form-input"
                  placeholder="Parolingizni kiriting"
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <svg viewBox="0 0 20 20">
                    {showPassword ? (
                      <path d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" />
                    ) : (
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    )}
                  </svg>
                </button>
              </div>
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  className="checkbox-input"
                />
                <div className="checkbox-custom"></div>
                Meni eslab qol
              </label>
              
              <Link to="/forgot-password" className="forgot-link">
                Parolni unutdingizmi?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="submit-btn"
            >
              {loading ? (
                <>
                  <div className="spinner"></div>
                  Kirilmoqda...
                </>
              ) : (
                'Kirish'
              )}
            </button>

            <div className="login-footer">
              <p>
                Hisobingiz yo'qmi?{' '}
                <Link to="/register" className="register-link">
                  Ro'yxatdan o'ting
                </Link>
              </p>
            </div>
          </form>
        </div>

        <div className="login-info">
          <div className="info-card">
            <h3>EPICMINE.FUN ga Qo'shiling</h3>
            <p>
              Premium server xususiyatlari, faol hamjamiyat va professional xodimlar yordami bilan mukammal Minecraft sarguzashtini boshdan kechiring.
            </p>
            <div className="info-stats">
              <div className="stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Faol O'yinchilar</span>
              </div>
              <div className="stat">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Server Faollik Vaqti</span>
              </div>
              <div className="stat">
                <span className="stat-number">Premium</span>
                <span className="stat-label">Tajriba</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
