import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Register.css';

const Register = () => {
  const [formData, setFormData] = useState({
    nickname: '',
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    agreeToTerms: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value
    });
    if (error) setError('');
  };

  const validateForm = () => {
    if (!formData.nickname || !formData.email || !formData.password || !formData.firstName) {
      return 'Iltimos, barcha majburiy maydonlarni to\'ldiring';
    }

    if (formData.nickname.length < 3) {
      return 'Nickname kamida 3 ta belgidan iborat bo\'lishi kerak';
    }

    if (!/^[a-zA-Z0-9_]+$/.test(formData.nickname)) {
      return 'Nickname faqat harflar, raqamlar va _ belgisini o\'z ichiga olishi mumkin';
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      return 'Iltimos, to\'g\'ri email manzilini kiriting';
    }

    if (formData.password.length < 6) {
      return 'Parol kamida 6 ta belgidan iborat bo\'lishi kerak';
    }

    if (formData.password !== formData.confirmPassword) {
      return 'Parollar mos kelmaydi';
    }

    if (!formData.agreeToTerms) {
      return 'Shartlar va qoidalarga rozilik berishingiz kerak';
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      setLoading(false);
      return;
    }

    try {
      const userData = {
        nickname: formData.nickname,
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
      };

      const result = await register(userData);
      
      if (result.success) {
        navigate('/');
      } else {
        setError(result.error || 'Ro\'yxatdan o\'tishda xatolik yuz berdi. Qaytadan urinib ko\'ring.');
      }
    } catch (err) {
      setError('Kutilmagan xatolik yuz berdi. Qaytadan urinib ko\'ring.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-background">
        <div className="background-overlay"></div>
        <img 
          src="https://beastmine.fun/loxcha1.png" 
          alt="Fon rasmi" 
          className="background-image"
        />
      </div>
      
      <div className="register-container">
        <div className="register-card">
          <div className="register-header">
            <div className="brand-icon">
              <span>E</span>
            </div>
            <h1 className="register-title">EPICMINE.FUN ga Qo'shiling</h1>
            <p className="register-subtitle">Hisobingizni yarating va sarguzashtingizni boshlang</p>
          </div>

          <form className="register-form" onSubmit={handleSubmit}>
            {error && (
              <div className="error-message">
                <svg className="error-icon" viewBox="0 0 20 20">
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" />
                </svg>
                {error}
              </div>
            )}

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName" className="form-label">
                  Ism *
                </label>
                <div className="input-wrapper">
                  <svg className="input-icon" viewBox="0 0 20 20">
                    <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                  </svg>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    className="form-input"
                    placeholder="Ismingiz"
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="lastName" className="form-label">
                  Familiya
                </label>
                <div className="input-wrapper">
                  <svg className="input-icon" viewBox="0 0 20 20">
                    <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                  </svg>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    className="form-input"
                    placeholder="Familiyangiz"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="nickname" className="form-label">
                Minecraft Foydalanuvchi Nomi *
              </label>
              <div className="input-wrapper">
                <svg className="input-icon" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <input
                  id="nickname"
                  name="nickname"
                  type="text"
                  required
                  className="form-input"
                  placeholder="minecraft_foydalanuvchi_nomi"
                  value={formData.nickname}
                  onChange={handleChange}
                />
              </div>
              <p className="input-hint">
                3+ belgi, faqat harflar, raqamlar va _
              </p>
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Manzil *
              </label>
              <div className="input-wrapper">
                <svg className="input-icon" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="form-input"
                  placeholder="sizning@emailingiz.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  Parol *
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
                    placeholder="Parol yarating"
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

              <div className="form-group">
                <label htmlFor="confirmPassword" className="form-label">
                  Parolni Tasdiqlang *
                </label>
                <div className="input-wrapper">
                  <svg className="input-icon" viewBox="0 0 20 20">
                    <path d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" />
                  </svg>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    className="form-input"
                    placeholder="Parolni takrorlang"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <svg viewBox="0 0 20 20">
                      {showConfirmPassword ? (
                        <path d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" />
                      ) : (
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      )}
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input
                  name="agreeToTerms"
                  type="checkbox"
                  required
                  className="checkbox-input"
                  checked={formData.agreeToTerms}
                  onChange={handleChange}
                />
                <div className="checkbox-custom"></div>
                Men{' '}
                <Link to="/rules" className="terms-link">
                  Xizmat Shartlari
                </Link>{' '}
                va{' '}
                <Link to="/privacy" className="terms-link">
                  Maxfiylik Siyosati
                </Link>
                ga roziman
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="submit-btn"
            >
              {loading ? (
                <>
                  <div className="spinner"></div>
                  Hisob yaratilmoqda...
                </>
              ) : (
                'Hisob Yaratish'
              )}
            </button>

            <div className="register-footer">
              <p>
                Hisobingiz bormi?{' '}
                <Link to="/login" className="login-link">
                  Tizimga kiring
                </Link>
              </p>
            </div>
          </form>
        </div>

        <div className="register-info">
          <div className="info-card">
            <h3>Nega Bizga Qo'shilish Kerak?</h3>
            <div className="features-list">
              <div className="feature">
                <div className="feature-icon">
                  <svg viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="feature-content">
                  <h4>Premium Tajriba</h4>
                  <p>Professional xodimlar yordami bilan yuqori sifatli o'yin</p>
                </div>
              </div>
              <div className="feature">
                <div className="feature-icon">
                  <svg viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                  </svg>
                </div>
                <div className="feature-content">
                  <h4>Faol Hamjamiyat</h4>
                  <p>Do'stona hamjamiyatimizda yuzlab o'yinchilarga qo'shiling</p>
                </div>
              </div>
              <div className="feature">
                <div className="feature-icon">
                  <svg viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                  </svg>
                </div>
                <div className="feature-content">
                  <h4>24/7 Faollik</h4>
                  <p>Doimiy yangilanishlar va yaxshilanishlar bilan ishonchli serverlar</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
