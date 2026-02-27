import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { authAPI } from '../../services/api';
import '../../styles/components/Auth.css';

const Login = ({ onSwitchToRegister }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resetStep, setResetStep] = useState('login');
  const [resetData, setResetData] = useState({
    email: '',
    code: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [resetMessage, setResetMessage] = useState('');
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleResetChange = (e) => {
    setResetData({
      ...resetData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Admin login
      if (formData.email === 'admin@carrental.com' && formData.password === 'admin123') {
        login({
          id: 'admin',
          email: 'admin@carrental.com',
          name: 'Administrator',
          role: 'admin'
        });
        return;
      }
      
      // Customer login using authAPI
      const response = await authAPI.login({
        email: formData.email,
        password: formData.password
      });
      
      if (response.data && response.data.success) {
        login(response.data.user);
      } else {
        setError(response.data?.message || 'Қате email немесе құпия сөз');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError(err.response?.data?.message || 'Қате email немесе құпия сөз');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!resetData.email) {
      setResetMessage('Email енгізіңіз');
      return;
    }

    setLoading(true);
    setResetMessage('');

    try {
      await authAPI.forgotPassword(resetData.email);
      setResetMessage('Құпия сөзді қалпына келтіру коды email-ге жіберілді');
      setResetStep('verify');
    } catch (err) {
      setResetMessage('Email жіберу кезінде қате орын алды. Кейінірек қайталаңыз.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e) => {
    e.preventDefault();
    if (!resetData.code) {
      setResetMessage('Кодты енгізіңіз');
      return;
    }

    setLoading(true);
    setResetMessage('');

    try {
      await authAPI.verifyResetCode(resetData.email, resetData.code);
      setResetStep('newPassword');
      setResetMessage('');
    } catch (err) {
      setResetMessage('Қате код. Қайтадан тексеріңіз.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!resetData.newPassword || !resetData.confirmPassword) {
      setResetMessage('Барлық өрістерді толтырыңыз');
      return;
    }

    if (resetData.newPassword !== resetData.confirmPassword) {
      setResetMessage('Құпия сөздер сәйкес келмейді');
      return;
    }

    setLoading(true);
    setResetMessage('');

    try {
      await authAPI.resetPassword(resetData.email, resetData.code, resetData.newPassword);
      setResetMessage('Құпия сөз сәтті өзгертілді! Енді кіре аласыз.');
      setTimeout(() => {
        setResetStep('login');
        setResetData({
          email: '',
          code: '',
          newPassword: '',
          confirmPassword: ''
        });
      }, 2000);
    } catch (err) {
      setResetMessage('Құпия сөзді өзгерту кезінде қате орын алды.');
    } finally {
      setLoading(false);
    }
  };

  const renderLoginForm = () => (
    <>
      <form onSubmit={handleSubmit} className="auth-form">
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
        
        <div className="form-group-elitedrive">
          <label htmlFor="email" className="form-label-elitedrive">Email</label>
          <input
            type="email"
            className="form-control-elitedrive"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Email енгізіңіз"
          />
        </div>
        
        <div className="form-group-elitedrive">
          <div className="password-header">
            <label htmlFor="password" className="form-label-elitedrive">Құпия сөз</label>
            <button 
              type="button"
              className="forgot-password-btn"
              onClick={() => setResetStep('forgot')}
            >
              Құпия сөзді ұмыттыңыз ба?
            </button>
          </div>
          <input
            type="password"
            className="form-control-elitedrive"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            placeholder="Құпия сөзді енгізіңіз"
          />
        </div>

        <button 
          type="submit" 
          className="auth-btn"
          disabled={loading}
        >
          {loading ? (
            <div className="auth-btn-loading">
              <div className="spinner-auth"></div>
              Кіру...
            </div>
          ) : (
            'Кіру'
          )}
        </button>
      </form>

      <div className="auth-footer">
        <p className="text-center mb-3">
          Аккаунт жоқ па?{' '}
          <button 
            className="auth-switch-btn" 
            onClick={onSwitchToRegister}
          >
            Тіркелу
          </button>
        </p>
        
       
      </div>
    </>
  );

  const renderForgotPassword = () => (
    <div className="forgot-password-section">
      <div className="auth-header">
        <h2>Құпия сөзді қалпына келтіру</h2>
        <p>Құпия сөзді қалпына келтіру кодын алу үшін email енгізіңіз</p>
      </div>

      <form onSubmit={handleForgotPassword} className="auth-form">
        {resetMessage && (
          <div className="error-message">
            {resetMessage}
          </div>
        )}
        
        <div className="form-group-elitedrive">
          <label htmlFor="resetEmail" className="form-label-elitedrive">Email</label>
          <input
            type="email"
            className="form-control-elitedrive"
            id="resetEmail"
            name="email"
            value={resetData.email}
            onChange={handleResetChange}
            required
            placeholder="Email енгізіңіз"
          />
        </div>

        <div className="forgot-password-actions">
          <button 
            type="submit" 
            className="auth-btn"
            disabled={loading}
          >
            {loading ? (
              <div className="auth-btn-loading">
                <div className="spinner-auth"></div>
                Жіберу...
              </div>
            ) : (
              'Код жіберу'
            )}
          </button>
          
          <button 
            type="button"
            className="auth-back-btn"
            onClick={() => setResetStep('login')}
          >
            Артқа
          </button>
        </div>
      </form>
    </div>
  );

  const renderVerifyCode = () => (
    <div className="forgot-password-section">
      <div className="auth-header">
        <h2>Кодты растау</h2>
        <p>{resetData.email} email-ге жіберілген 4 таңбалы кодты енгізіңіз</p>
      </div>

      <form onSubmit={handleVerifyCode} className="auth-form">
        {resetMessage && (
          <div className="error-message">
            {resetMessage}
          </div>
        )}
        
        <div className="form-group-elitedrive">
          <label htmlFor="code" className="form-label-elitedrive">4 таңбалы код</label>
          <input
            type="text"
            className="form-control-elitedrive"
            id="code"
            name="code"
            value={resetData.code}
            onChange={handleResetChange}
            required
            maxLength={4}
            placeholder="1234"
          />
        </div>

        <div className="forgot-password-actions">
          <button 
            type="submit" 
            className="auth-btn"
            disabled={loading}
          >
            {loading ? (
              <div className="auth-btn-loading">
                <div className="spinner-auth"></div>
                Тексеру...
              </div>
            ) : (
              'Кодты тексеру'
            )}
          </button>
          
          <button 
            type="button"
            className="auth-back-btn"
            onClick={() => setResetStep('forgot')}
          >
            Артқа
          </button>
        </div>
      </form>
    </div>
  );

  const renderNewPassword = () => (
    <div className="forgot-password-section">
      <div className="auth-header">
        <h2>Жаңа құпия сөз</h2>
        <p>Жаңа құпия сөзді енгізіңіз</p>
      </div>

      <form onSubmit={handleResetPassword} className="auth-form">
        {resetMessage && (
          <div className={`message ${resetMessage.includes('сәтті') ? 'success-message' : 'error-message'}`}>
            {resetMessage}
          </div>
        )}
        
        <div className="form-group-elitedrive">
          <label htmlFor="newPassword" className="form-label-elitedrive">Жаңа құпия сөз</label>
          <input
            type="password"
            className="form-control-elitedrive"
            id="newPassword"
            name="newPassword"
            value={resetData.newPassword}
            onChange={handleResetChange}
            required
            placeholder="Жаңа құпия сөз"
          />
        </div>

        <div className="form-group-elitedrive">
          <label htmlFor="confirmPassword" className="form-label-elitedrive">Құпия сөзді қайталаңыз</label>
          <input
            type="password"
            className="form-control-elitedrive"
            id="confirmPassword"
            name="confirmPassword"
            value={resetData.confirmPassword}
            onChange={handleResetChange}
            required
            placeholder="Құпия сөзді қайта енгізіңіз"
          />
        </div>

        <div className="forgot-password-actions">
          <button 
            type="submit" 
            className="auth-btn"
            disabled={loading}
          >
            {loading ? (
              <div className="auth-btn-loading">
                <div className="spinner-auth"></div>
                Сақтау...
              </div>
            ) : (
              'Құпия сөзді өзгерту'
            )}
          </button>
          
          <button 
            type="button"
            className="auth-back-btn"
            onClick={() => setResetStep('verify')}
          >
            Артқа
          </button>
        </div>
      </form>
    </div>
  );

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <img 
              src="/images/logo.jpg" 
              alt="EliteDrive Logo" 
              className="auth-logo" 
            />
          </div>
          <h2>Қош келдіңіз</h2>
          <p>Аккаунтыңызға кіріңіз</p>
        </div>
        
        {resetStep === 'login' && renderLoginForm()}
        {resetStep === 'forgot' && renderForgotPassword()}
        {resetStep === 'verify' && renderVerifyCode()}
        {resetStep === 'newPassword' && renderNewPassword()}
      </div>
    </div>
  );
};

export default Login;