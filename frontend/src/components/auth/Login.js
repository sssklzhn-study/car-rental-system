// import React, { useState } from 'react';
// import { useAuth } from '../../contexts/AuthContext';
// import { customerAPI } from '../../services/api';
// import '../../styles/components/Auth.css';

// const Login = ({ onSwitchToRegister }) => {
//   const [formData, setFormData] = useState({
//     email: '',
//     password: ''
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const { login } = useAuth();

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     try {
//       if (formData.email === 'admin@carrental.com' && formData.password === 'admin123') {
//         login({
//           id: 'admin',
//           email: 'admin@carrental.com',
//           name: 'Administrator',
//           role: 'admin'
//         });
//         return;
//       }
//       try {
//         const response = await customerAPI.getByEmail(formData.email);
//         if (response.data) {
//           login({
//             id: response.data.id,
//             email: response.data.email,
//             name: response.data.name,
//             role: 'customer'
//           });
//         } else {
//           setError('Invalid credentials - customer not found');
//         }
//       } catch (customerError) {
//         try {
//           const allCustomers = await customerAPI.getAll();
//           const customer = allCustomers.data.find(c => c.email === formData.email);
//           if (customer) {
//             login({
//               id: customer.id,
//               email: customer.email,
//               name: customer.name,
//               role: 'customer'
//             });
//           } else {
//             setError('Invalid credentials');
//           }
//         } catch (fallbackError) {
//           setError('Invalid credentials');
//         }
//       }
//     } catch (err) {
//       setError('Login failed. Please check your credentials.');
//       console.error('Login error:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="auth-container">
//       <div className="auth-card">
//         <div className="auth-header">
//           <div className="auth-logo"><img 
//            src="/images/logo.jpg" 
//           alt="EliteDrive Logo" 
//           className="auth-logo" 
//     /></div>
//           <h2>Қош келдіңіз</h2>
//           <p>Аккаунтыңызға кіріңіз</p>
//         </div>
        
//         <form onSubmit={handleSubmit} className="auth-form">
//           {error && (
//             <div className="error-message">
//               {error}
//             </div>
//           )}
          
//           <div className="form-group-elitedrive">
//             <label htmlFor="email" className="form-label-elitedrive">Email</label>
//             <input
//               type="email"
//               className="form-control-elitedrive"
//               id="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//               placeholder="Еmail енгізіңіз"
//             />
//           </div>
          
//           <div className="form-group-elitedrive">
//             <label htmlFor="password" className="form-label-elitedrive">Құпия сөз</label>
//             <input
//               type="password"
//               className="form-control-elitedrive"
//               id="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               required
//               placeholder="Құпия сөзді енгізіңіз"
//             />
//           </div>

//           <button 
//             type="submit" 
//             className="auth-btn"
//             disabled={loading}
//           >
//             {loading ? (
//               <div className="auth-btn-loading">
//                 <div className="spinner-auth"></div>
//                 Кіру...
//               </div>
//             ) : (
//               'Кіру'
//             )}
//           </button>
//         </form>

//         <div className="auth-footer">
//           <p className="text-center mb-3">
//             Аккаунт жоқ па?{' '}
//             <button 
//               className="auth-switch-btn" 
//               onClick={onSwitchToRegister}
//             >
//               Тіркелу
//             </button>
//           </p>
          
//           <div className="demo-credentials">
//             <h6>🔐 Демо тіркелу деректері</h6>
//             <small>
//               <strong>Админ:</strong> admin@carrental.com / admin123<br />
//               <strong>Тұтынушы:</strong> Алдымен тіркеліңіз, содан кейін электрондық поштаңызды пайдаланыңыз
//             </small>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { customerAPI, authAPI } from '../../services/api';
import '../../styles/components/Auth.css';

const Login = ({ onSwitchToRegister }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resetStep, setResetStep] = useState('login'); // 'login', 'forgot', 'verify', 'newPassword'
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
      if (formData.email === 'admin@carrental.com' && formData.password === 'admin123') {
        login({
          id: 'admin',
          email: 'admin@carrental.com',
          name: 'Administrator',
          role: 'admin'
        });
        return;
      }
      
      try {
        const response = await customerAPI.getByEmail(formData.email);
        if (response.data && response.data.password === formData.password) {
          login({
            id: response.data.id,
            email: response.data.email,
            name: response.data.name,
            role: 'customer'
          });
        } else {
          setError('Қате email немесе құпия сөз');
        }
      } catch (error) {
        setError('Қате email немесе құпия сөз');
      }
    } catch (err) {
      setError('Кіру кезінде қате орын алды.');
      console.error('Login error:', err);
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
            placeholder="Еmail енгізіңіз"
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
        
        <div className="demo-credentials">
          <h6>🔐 Демо тіркелу деректері</h6>
          <small>
            <strong>Админ:</strong> admin@carrental.com / admin123<br />
            <strong>Тұтынушы:</strong> Алдымен тіркеліңіз, содан кейін электрондық поштаңызды пайдаланыңыз
          </small>
        </div>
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
            placeholder="Еmail енгізіңіз"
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