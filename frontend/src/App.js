import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import AdminDashboard from './components/admin/Dashboard';
import CustomerDashboard from './components/customer/Dashboard';
import CarCatalog from './components/customer/CarCatalog';
import MyRentals from './components/customer/MyRentals';
import Profile from './components/customer/Profile';
import RentalForm from './components/customer/RentalForm';
import CarManagement from './components/admin/CarManagement';
import CustomerManagement from './components/admin/CustomerManagement';
import RentalManagement from './components/admin/RentalManagement';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import './styles/common/Layout.css';

// Авторизацияланған контент үшін жеке компонент жасаймыз
const AuthenticatedApp = () => {
  const { user } = useAuth();
  const [customerView, setCustomerView] = useState('dashboard');
  const [adminView, setAdminView] = useState('dashboard');
  const [selectedCar, setSelectedCar] = useState(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Компоненттерге беру үшін навигация функциялары
  const navigateToView = (view) => {
    setCustomerView(view);
    setMobileSidebarOpen(false);
  };

  // Мобильді навигация
  const toggleMobileSidebar = () => {
    setMobileSidebarOpen(!mobileSidebarOpen);
  };

  // Админ көріністері
  if (user.role === 'admin') {
    return (
      <div className="min-vh-100 d-flex flex-column">
        {/* Мобильді header */}
        <div className="mobile-header d-md-none">
          <div className="mobile-header-content">
            <div className="mobile-user-info">
              <div className="mobile-user-avatar">👨‍💼</div>
              <div className="mobile-user-details">
                <h6>Әкімші</h6>
                <small>{user.name}</small>
              </div>
            </div>
            <button 
              className="mobile-menu-toggle"
              onClick={toggleMobileSidebar}
            >
              ☰
            </button>
          </div>
        </div>

        {/* Мобильді бүйір панель overlay */}
        <div 
          className={`mobile-sidebar-overlay d-md-none ${mobileSidebarOpen ? 'active' : ''}`}
          onClick={() => setMobileSidebarOpen(false)}
        />

        <Navbar />
        <div className="container-fluid py-4 flex-grow-1">
          <div className="row h-100">
            {/* Админ бүйір панелі */}
            <div className={`col-md-3 col-lg-2 d-md-block bg-light sidebar ${mobileSidebarOpen ? 'mobile-open' : ''}`}>
              <div className="position-sticky pt-3">
                <div className="text-center mb-4 d-none d-md-block">
                  <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-2"
                       style={{width: '60px', height: '60px', fontSize: '1.5rem'}}>
                    👨‍💼
                  </div>
                  <h6 className="mb-1">Әкімші</h6>
                  <small className="text-muted">{user.name}</small>
                </div>

                <h6 className="sidebar-heading d-flex justify-content-between align-items-center px-3 mt-4 mb-1 text-muted text-uppercase">
                  <span>Басқару</span>
                </h6>
                <ul className="nav flex-column mb-3">
                  <li className="nav-item">
                    <button 
                      className={`nav-link btn btn-link text-start w-100 ${adminView === 'dashboard' ? 'active' : ''}`}
                      onClick={() => {
                        setAdminView('dashboard');
                        setMobileSidebarOpen(false);
                      }}
                    >
                      <span className="me-2">📊</span>
                      Басқару тақтасы
                    </button>
                  </li>
                  <li className="nav-item">
                    <button 
                      className={`nav-link btn btn-link text-start w-100 ${adminView === 'cars' ? 'active' : ''}`}
                      onClick={() => {
                        setAdminView('cars');
                        setMobileSidebarOpen(false);
                      }}
                    >
                      <span className="me-2">🚗</span>
                      Автокөліктерді басқару
                    </button>
                  </li>
                  <li className="nav-item">
                    <button 
                      className={`nav-link btn btn-link text-start w-100 ${adminView === 'customers' ? 'active' : ''}`}
                      onClick={() => {
                        setAdminView('customers');
                        setMobileSidebarOpen(false);
                      }}
                    >
                      <span className="me-2">👥</span>
                      Тұтынушыларды басқару
                    </button>
                  </li>
                  <li className="nav-item">
                    <button 
                      className={`nav-link btn btn-link text-start w-100 ${adminView === 'rentals' ? 'active' : ''}`}
                      onClick={() => {
                        setAdminView('rentals');
                        setMobileSidebarOpen(false);
                      }}
                    >
                      <span className="me-2">📋</span>
                      Жалға алуды басқару
                    </button>
                  </li>
                </ul>

                <h6 className="sidebar-heading d-flex justify-content-between align-items-center px-3 mt-4 mb-1 text-muted text-uppercase">
                  <span>Жүйе</span>
                </h6>
                <ul className="nav flex-column">
                  <li className="nav-item">
                    <button className="nav-link btn btn-link text-start w-100">
                      <span className="me-2">⚙️</span>
                      Баптаулар
                    </button>
                  </li>
                  <li className="nav-item">
                    <button className="nav-link btn btn-link text-start w-100">
                      <span className="me-2">📈</span>
                      Есептер
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            {/* Админ негізгі контенті */}
            <div className="col-md-9 col-lg-10 px-4 py-4">
              {adminView === 'dashboard' && (
                <AdminDashboard onNavigate={setAdminView} /> 
              )}
              {adminView === 'cars' && <CarManagement />}
              {adminView === 'customers' && <CustomerManagement />}
              {adminView === 'rentals' && <RentalManagement />}
            </div>
          </div>
        </div>

        {/* Мобильді төменгі навигация */}
        <div className="mobile-bottom-nav d-md-none">
          <div className="mobile-nav-items">
            <button 
              className={`mobile-nav-item ${adminView === 'dashboard' ? 'active' : ''}`}
              onClick={() => setAdminView('dashboard')}
            >
              <span className="mobile-nav-icon">📊</span>
              <span className="mobile-nav-label">Тақта</span>
            </button>
            <button 
              className={`mobile-nav-item ${adminView === 'cars' ? 'active' : ''}`}
              onClick={() => setAdminView('cars')}
            >
              <span className="mobile-nav-icon">🚗</span>
              <span className="mobile-nav-label">Көліктер</span>
            </button>
            <button 
              className={`mobile-nav-item ${adminView === 'customers' ? 'active' : ''}`}
              onClick={() => setAdminView('customers')}
            >
              <span className="mobile-nav-icon">👥</span>
              <span className="mobile-nav-label">Тұтынушы</span>
            </button>
            <button 
              className={`mobile-nav-item ${adminView === 'rentals' ? 'active' : ''}`}
              onClick={() => setAdminView('rentals')}
            >
              <span className="mobile-nav-icon">📋</span>
              <span className="mobile-nav-label">Жалға алу</span>
            </button>
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  // Тұтынушы көріністері
  return (
    <div className="min-vh-100 d-flex flex-column">
      {/* Мобильді header */}
      <div className="mobile-header d-md-none">
        <div className="mobile-header-content">
          <div className="mobile-user-info">
            <div className="mobile-user-avatar">👤</div>
            <div className="mobile-user-details">
              <h6>{user.name}</h6>
              <small>Қайта қош келдіңіз!</small>
            </div>
          </div>
          <button 
            className="mobile-menu-toggle"
            onClick={toggleMobileSidebar}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Мобильді бүйір панель overlay */}
      <div 
        className={`mobile-sidebar-overlay d-md-none ${mobileSidebarOpen ? 'active' : ''}`}
        onClick={() => setMobileSidebarOpen(false)}
      />

      <Navbar />
      <div className="container-fluid py-4 flex-grow-1">
        <div className="row h-100">
          {/* Тұтынушы бүйір панелі */}
          <div className={`col-md-3 col-lg-2 d-md-block bg-light sidebar ${mobileSidebarOpen ? 'mobile-open' : ''}`}>
            <div className="position-sticky pt-3">
              <div className="text-center mb-4 d-none d-md-block">
                <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-2"
                     style={{width: '60px', height: '60px', fontSize: '1.5rem'}}>
                  👤
                </div>
                <h6 className="mb-1">{user.name}</h6>
                <small className="text-muted">Қош келдіңіз!</small>
              </div>

              <h6 className="sidebar-heading d-flex justify-content-between align-items-center px-3 mt-4 mb-1 text-muted text-uppercase">
                <span>Навигация</span>
              </h6>
              <ul className="nav flex-column mb-3">
                <li className="nav-item">
                  <button 
                    className={`nav-link btn btn-link text-start w-100 ${customerView === 'dashboard' ? 'active' : ''}`}
                    onClick={() => {
                      setCustomerView('dashboard');
                      setMobileSidebarOpen(false);
                    }}
                  >
                    <span className="me-2">🏠</span>
                    Басқару тақтасы
                  </button>
                </li>
                <li className="nav-item">
                  <button 
                    className={`nav-link btn btn-link text-start w-100 ${customerView === 'catalog' ? 'active' : ''}`}
                    onClick={() => {
                      setCustomerView('catalog');
                      setMobileSidebarOpen(false);
                    }}
                  >
                    <span className="me-2">🚗</span>
                    Автокөліктерді шолу
                  </button>
                </li>
                <li className="nav-item">
                  <button 
                    className={`nav-link btn btn-link text-start w-100 ${customerView === 'rentals' ? 'active' : ''}`}
                    onClick={() => {
                      setCustomerView('rentals');
                      setMobileSidebarOpen(false);
                    }}
                  >
                    <span className="me-2">📋</span>
                    Менің жалға алуларым
                  </button>
                </li>
                <li className="nav-item">
                  <button 
                    className={`nav-link btn btn-link text-start w-100 ${customerView === 'profile' ? 'active' : ''}`}
                    onClick={() => {
                      setCustomerView('profile');
                      setMobileSidebarOpen(false);
                    }}
                  >
                    <span className="me-2">👤</span>
                    Менің профилім
                  </button>
                </li>
              </ul>

              <h6 className="sidebar-heading d-flex justify-content-between align-items-center px-3 mt-4 mb-1 text-muted text-uppercase">
                <span>Қолдау көрсету</span>
              </h6>
              <ul className="nav flex-column">
                <li className="nav-item">
                  <button className="nav-link btn btn-link text-start w-100">
                    <span className="me-2">❓</span>
                    Көмек орталығы
                  </button>
                </li>
                <li className="nav-item">
                  <button className="nav-link btn btn-link text-start w-100">
                    <span className="me-2">📞</span>
                    Қолдау қызметі
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Тұтынушы негізгі контенті */}
          <div className="col-md-9 col-lg-10 px-4 py-4">
            {/* Мобильді жедел әрекеттер */}
            <div className="mobile-quick-actions d-md-none">
              <div className="quick-action-buttons">
                <button 
                  className={`quick-action-btn ${customerView === 'dashboard' ? 'active' : ''}`}
                  onClick={() => setCustomerView('dashboard')}
                >
                  🏠 Тақта
                </button>
                <button 
                  className={`quick-action-btn ${customerView === 'catalog' ? 'active' : ''}`}
                  onClick={() => setCustomerView('catalog')}
                >
                  🚗 Көліктер
                </button>
                <button 
                  className={`quick-action-btn ${customerView === 'rentals' ? 'active' : ''}`}
                  onClick={() => setCustomerView('rentals')}
                >
                  📋 Жалға алу
                </button>
                <button 
                  className={`quick-action-btn ${customerView === 'profile' ? 'active' : ''}`}
                  onClick={() => setCustomerView('profile')}
                >
                  👤 Профиль
                </button>
              </div>
            </div>

            {customerView === 'dashboard' && (
              <CustomerDashboard onNavigate={navigateToView} />
            )}
            {customerView === 'catalog' && (
              <CarCatalog 
                onRentCar={(car) => {
                  setSelectedCar(car);
                  setCustomerView('rent');
                }} 
              />
            )}
            {customerView === 'rentals' && (
  <MyRentals onNavigate={navigateToView} />
)}

            {customerView === 'profile' && (<Profile onNavigate={navigateToView}/>)}
            
            {/* Таңдалған автокөлікпен жалға алу формасы */}
            {customerView === 'rent' && selectedCar && (
              <div className="row">
                <div className="col-12">
                  <div className="d-flex align-items-center mb-4">
                    <button 
                      className="btn btn-outline-secondary me-3"
                      onClick={() => {
                        setSelectedCar(null);
                        setCustomerView('catalog');
                      }}
                    >
                      ← Каталогқа оралу
                    </button>
                    <h4 className="mb-0">
                      {selectedCar.brand} {selectedCar.model} жалға алу
                    </h4>
                  </div>
                  <RentalForm 
                    car={selectedCar}
                    onCancel={() => {
                      setSelectedCar(null);
                      setCustomerView('catalog');
                    }}
                    onSuccess={(rentalData) => {
                      setSelectedCar(null);
                      setCustomerView('rentals');
                    }}
                  />
                </div>
              </div>
            )}

            {/* Нақты автокөліксіз жедел жалға алу */}
            {customerView === 'quick-rent' && (
              <div className="row">
                <div className="col-12">
                  <div className="d-flex align-items-center mb-4">
                    <button 
                      className="btn btn-outline-secondary me-3"
                      onClick={() => setCustomerView('catalog')}
                    >
                      ← Каталогқа оралу
                    </button>
                    <h4 className="mb-0">Жаңа жалға алу</h4>
                  </div>
                  <RentalForm 
                    onCancel={() => setCustomerView('catalog')}
                    onSuccess={() => setCustomerView('rentals')}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Мобильді төменгі навигация */}
      <div className="mobile-bottom-nav d-md-none">
        <div className="mobile-nav-items">
          <button 
            className={`mobile-nav-item ${customerView === 'dashboard' ? 'active' : ''}`}
            onClick={() => setCustomerView('dashboard')}
          >
            <span className="mobile-nav-icon">🏠</span>
            <span className="mobile-nav-label">Тақта</span>
          </button>
          <button 
            className={`mobile-nav-item ${customerView === 'catalog' ? 'active' : ''}`}
            onClick={() => setCustomerView('catalog')}
          >
            <span className="mobile-nav-icon">🚗</span>
            <span className="mobile-nav-label">Көліктер</span>
          </button>
          <button 
            className={`mobile-nav-item ${customerView === 'rentals' ? 'active' : ''}`}
            onClick={() => setCustomerView('rentals')}
          >
            <span className="mobile-nav-icon">📋</span>
            <span className="mobile-nav-label">Жалға алу</span>
          </button>
          <button 
            className={`mobile-nav-item ${customerView === 'profile' ? 'active' : ''}`}
            onClick={() => setCustomerView('profile')}
          >
            <span className="mobile-nav-icon">👤</span>
            <span className="mobile-nav-label">Профиль</span>
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

const AppContent = () => {
  const { user, loading } = useAuth();
  const [authMode, setAuthMode] = useState('login');

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
        <div className="text-center">
          <div className="spinner-border text-primary" style={{width: '3rem', height: '3rem'}}>
            <span className="visually-hidden">Жүктелуде...</span>
          </div>
          <p className="mt-3 text-muted">EliteDrive жүктелуде...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-vh-100 d-flex flex-column">
        <Navbar />
        <div className="flex-grow-1">
          {authMode === 'login' ? (
            <Login onSwitchToRegister={() => setAuthMode('register')} />
          ) : (
            <Register 
              onSwitchToLogin={() => setAuthMode('login')}
              onRegisterSuccess={() => setAuthMode('login')}
            />
          )}
        </div>
        <Footer />
      </div>
    );
  }

  return <AuthenticatedApp />;
};

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
};

export default App;