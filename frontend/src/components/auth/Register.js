import React, { useState } from 'react';
import { customerAPI } from '../../services/api';
import '../../styles/components/Auth.css';

const Register = ({ onSwitchToLogin, onRegisterSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Құпия сөздер сәйкес келмейді');
      setLoading(false);
      return;
    }

    try {
      const customerData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password
      };

      await customerAPI.create(customerData);
      
      setFormData({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
      });
      
      if (onRegisterSuccess) {
        onRegisterSuccess();
      }
      
      alert('Тіркелу сәтті аяқталды! Кіру бетіне өтіңіз.');
      onSwitchToLogin();
    } catch (err) {
      setError('Тіркелу сәтсіз аяқталды: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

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
          <h2>Тіркелу</h2>
          <p>EliteDrive автокөлік жалдау қызметіне қосылыңыз</p>
        </div>
        
        <form onSubmit={handleSubmit} className="auth-form">
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}
          
          <div className="form-group-elitedrive">
            <label htmlFor="name" className="form-label-elitedrive">Аты-жөніңіз</label>
            <input
              type="text"
              className="form-control-elitedrive"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Толық аты-жөніңізді енгізіңіз"
            />
          </div>
          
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
            <label htmlFor="phone" className="form-label-elitedrive">Телефон нөмірі</label>
            <input
              type="tel"
              className="form-control-elitedrive"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="Телефон нөміріңізді енгізіңіз"
            />
          </div>

          <div className="form-group-elitedrive">
            <label htmlFor="password" className="form-label-elitedrive">Құпия сөз</label>
            <input
              type="password"
              className="form-control-elitedrive"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Құпия сөз енгізіңіз"
            />
          </div>

          <div className="form-group-elitedrive">
            <label htmlFor="confirmPassword" className="form-label-elitedrive">Құпия сөзді қайталау</label>
            <input
              type="password"
              className="form-control-elitedrive"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              placeholder="Құпия сөзді қайталаңыз"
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
                Тіркелу...
              </div>
            ) : (
              'Тіркелу'
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p className="text-center mb-3">
            Аккаунтыңыз бар ма?{' '}
            <button 
              className="auth-switch-btn" 
              onClick={onSwitchToLogin}
            >
              Кіру
            </button>
          </p>
          
          <div className="demo-credentials">
            <h6>💡 Жылдам бастау</h6>
            <small>
              Тіркелгеннен кейін сіз бірден біздің премиум флотымыздан автокөліктерді шолуды және жалға алуды бастай аласыз.
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;