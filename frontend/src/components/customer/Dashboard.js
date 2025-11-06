import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { rentalAPI, carAPI } from '../../services/api';
import '../../styles/components/CustomerDashboard.css';

const CustomerDashboard = ({ onNavigate }) => {
  const { user } = useAuth();
  const [activeRentals, setActiveRentals] = useState([]);
  const [upcomingRentals, setUpcomingRentals] = useState([]);
  const [recommendedCars, setRecommendedCars] = useState([]);
  const [stats, setStats] = useState({
    totalRentals: 0,
    loyaltyPoints: 0,
    savings: 0,
    activeCount: 0
  });
  const [loading, setLoading] = useState(true);
  const [viewState, setViewState] = useState('entering');

  useEffect(() => {
    setViewState('entering');
    const timer = setTimeout(() => setViewState('entered'), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Mock data - нақты API шақыруларға ауыстырыңыз
      const mockRentals = [
        {
          id: '1',
          carId: 'car1',
          carName: 'BMW X5',
          startDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'ACTIVE',
          totalPrice: 450
        },
        {
          id: '2',
          carId: 'car2',
          carName: 'Audi A4',
          startDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
          endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'UPCOMING',
          totalPrice: 280
        }
      ];

      const mockCars = [
        {
          id: 'car3',
          brand: 'Mercedes',
          model: 'C-Class',
          type: 'Luxury',
          pricePerDay: 95,
          productionYear: 2023,
          available: true
        },
        {
          id: 'car4',
          brand: 'Tesla',
          model: 'Model 3',
          type: 'Electric',
          pricePerDay: 89,
          productionYear: 2024,
          available: true
        },
        {
          id: 'car5',
          brand: 'Toyota',
          model: 'RAV4',
          type: 'SUV',
          pricePerDay: 65,
          productionYear: 2023,
          available: true
        }
      ];

      const active = mockRentals.filter(r => r.status === 'ACTIVE');
      const upcoming = mockRentals.filter(r => r.status === 'UPCOMING');
      
      setActiveRentals(active);
      setUpcomingRentals(upcoming);
      setRecommendedCars(mockCars);
      setStats({
        totalRentals: mockRentals.length,
        loyaltyPoints: Math.floor(mockRentals.length * 150),
        savings: mockRentals.reduce((sum, r) => sum + (r.discount || 0), 0),
        activeCount: active.length
      });
      setLoading(false);
    } catch (error) {
      console.error('Бақылау тақтасын жүктеу кезінде қате:', error);
      setLoading(false);
    }
  };

  // Навигация обработчиктері
  const navigateToCatalog = () => {
    setViewState('exiting');
    setTimeout(() => onNavigate('catalog'), 300);
  };

  const navigateToRentals = () => {
    setViewState('exiting');
    setTimeout(() => onNavigate('rentals'), 300);
  };

  const navigateToProfile = () => {
    setViewState('exiting');
    setTimeout(() => onNavigate('profile'), 300);
  };

  const navigateToQuickRent = () => {
    setViewState('exiting');
    setTimeout(() => onNavigate('quick-rent'), 300);
  };

  const QuickActionCard = ({ icon, title, description, action, color = 'primary', onClick }) => (
    <div className={`quick-action-card action-${color} hover-lift`} onClick={onClick}>
      <div className="action-icon">{icon}</div>
      <h6>{title}</h6>
      <p>{description}</p>
      <button className={`btn btn-${color} btn-sm`}>{action}</button>
    </div>
  );

  const RentalCard = ({ rental, type }) => {
    const remainingDays = Math.ceil((new Date(rental.endDate) - new Date()) / (1000 * 60 * 60 * 24));
    
    return (
      <div className={`rental-card ${type}`} onClick={navigateToRentals}>
        <div className="rental-header">
          <div className="car-info">
            <h6>{rental.carName}</h6>
            <span className={`badge ${type === 'active' ? 'bg-success' : 'bg-info'}`}>
              {type === 'active' ? `${remainingDays}күн қалды` : 'Жуықтап'}
            </span>
          </div>
          <div className="car-image-placeholder">
            🚗
          </div>
        </div>
        <div className="rental-details">
          <div className="detail-item">
            <span>📅</span>
            <div>
              <small>{type === 'active' ? 'Басталды' : 'Басталады'}</small>
              <div>{new Date(rental.startDate).toLocaleDateString('kk-KZ')}</div>
            </div>
          </div>
          <div className="detail-item">
            <span>📅</span>
            <div>
              <small>{type === 'active' ? 'Аяқталады' : 'Аяқталады'}</small>
              <div>{new Date(rental.endDate).toLocaleDateString('kk-KZ')}</div>
            </div>
          </div>
          <div className="detail-item">
            <span>💰</span>
            <div>
              <small>Барлығы</small>
              <div>₸{rental.totalPrice?.toFixed(2)}</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const RecommendedCarCard = ({ car }) => (
    <div className="recommended-car-card" onClick={navigateToCatalog}>
      <div className="car-image">🚗</div>
      <div className="car-info">
        <h6>{car.brand} {car.model}</h6>
        <p className="car-type">
          {car.type === 'Luxury' ? 'Люкс' : 
           car.type === 'Electric' ? 'Электр' : 
           car.type === 'SUV' ? 'SUV' : car.type}
        </p>
        <div className="car-price">
          <span className="price">₸{car.pricePerDay}/күн</span>
          <span className="discount">15% үнемдеңіз</span>
        </div>
        <button className="btn btn-primary btn-sm w-100 mt-2">
          Жалға алу
        </button>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Бақылау тақтасы жүктелуде...</p>
      </div>
    );
  }

  return (
    <div className={`customer-dashboard-modern ${viewState}`}>
      {/* Header Section */}
      <div className="dashboard-header">
        <div className="header-content">
          <div className="welcome-section">
            <h1>Қайта оралуыңызбен, {user.name}!</h1>
            <p className="subtitle">Міне, бүгін сіздің жалға алуларыңызбен не болып жатқаны</p>
          </div>
          <div className="header-stats">
            <div className="stat-item">
              <div className="stat-icon">📋</div>
              <div>
                <h3>{stats.totalRentals}</h3>
                <span>Барлық жалға алулар</span>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">⭐</div>
              <div>
                <h3>{stats.loyaltyPoints}</h3>
                <span>Лоялдылық ұпайлары</span>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">💰</div>
              <div>
                <h3>₸{stats.savings.toFixed(2)}</h3>
                <span>Жалпы үнемдеу</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="dashboard-grid">
        
        {/* Left Column - Quick Actions & Active Rentals */}
        <div className="dashboard-column">
          
          {/* Quick Actions */}
          <div className="dashboard-card quick-actions-section">
            <h5>Жедел әрекеттер</h5>
            <div className="quick-actions-grid">
              <QuickActionCard
                icon="🚗"
                title="Көлік жалға алу"
                description="Тамаша көлікті табыңыз"
                action="Көліктерге шолу"
                color="primary"
                onClick={navigateToCatalog}
              />
              <QuickActionCard
                icon="📋"
                title="Менің брондауларым"
                description="Жалға алуларды басқару"
                action="Барлығын көру"
                color="success"
                onClick={navigateToRentals}
              />
              <QuickActionCard
                icon="⚡"
                title="Жедел жалға алу"
                description="Жалға алуды бірден бастау"
                action="Жалға алу"
                color="warning"
                onClick={navigateToQuickRent}
              />
              <QuickActionCard
                icon="👤"
                title="Менің профилім"
                description="Ақпаратыңызды жаңартыңыз"
                action="Профильді көру"
                color="info"
                onClick={navigateToProfile}
              />
            </div>
          </div>

          {/* Active Rentals */}
          {activeRentals.length > 0 && (
            <div className="dashboard-card active-rentals">
              <div className="card-header-with-action">
                <h5>Белсенді жалға алулар</h5>
                <button className="btn btn-link" onClick={navigateToRentals}>Барлығын көру</button>
              </div>
              <div className="rentals-list">
                {activeRentals.map(rental => (
                  <RentalCard key={rental.id} rental={rental} type="active" />
                ))}
              </div>
            </div>
          )}

          {/* Special Offers */}
          <div className="dashboard-card special-offer">
            <div className="offer-badge">Уақыт шектеулі</div>
            <h5>Апта соңы арнайы ұсынысы! 🎉</h5>
            <p>Апта соңына люкс көліктерді 25% жеңілдікпен алыңыз</p>
            <button className="btn btn-warning" onClick={navigateToCatalog}>Ұсынысты алу</button>
          </div>

        </div>

        {/* Right Column - Upcoming & Recommended */}
        <div className="dashboard-column">
          
          {/* Upcoming Rentals */}
          {upcomingRentals.length > 0 && (
            <div className="dashboard-card upcoming-rentals">
              <div className="card-header-with-action">
                <h5>Жуықтаған жалға алулар</h5>
                <button className="btn btn-link" onClick={navigateToRentals}>Барлығын көру</button>
              </div>
              <div className="rentals-list">
                {upcomingRentals.map(rental => (
                  <RentalCard key={rental.id} rental={rental} type="upcoming" />
                ))}
              </div>
            </div>
          )}

          {/* Recommended Cars */}
          <div className="dashboard-card recommended-cars">
            <div className="card-header-with-action">
              <h5>Сізге ұсынылады</h5>
              <button className="btn btn-link" onClick={navigateToCatalog}>Барлығын көру</button>
            </div>
            <div className="cars-grid">
              {recommendedCars.map(car => (
                <RecommendedCarCard key={car.id} car={car} />
              ))}
            </div>
          </div>

          {/* Loyalty Program */}
          <div className="dashboard-card loyalty-program">
            <div className="loyalty-header">
              <div className="loyalty-icon">🏆</div>
              <div>
                <h5>EliteDrive Марапаттары</h5>
                <p>Сізде {stats.loyaltyPoints} ұпай бар</p>
              </div>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{width: `${Math.min((stats.loyaltyPoints / 1000) * 100, 100)}%`}}
              ></div>
            </div>
            <div className="loyalty-info">
              <span>{stats.loyaltyPoints}/1000 ұпай</span>
              <span>Алтын мәртебе</span>
            </div>
            <button className="btn btn-outline-primary btn-sm" onClick={navigateToProfile}>
              Ұпайларды айырбастау
            </button>
          </div>

        </div>

      </div>

      {/* Bottom Section - Recent Activity */}
      <div className="dashboard-card recent-activity">
        <div className="card-header-with-action">
          <h5>Соңғы белсенділік</h5>
          <button className="btn btn-link" onClick={navigateToRentals}>Барлығын көру</button>
        </div>
        <div className="activity-timeline">
          <div className="activity-item">
            <div className="activity-icon success">✓</div>
            <div className="activity-content">
              <p>BMW X5 үшін жалға алуыңыз расталды</p>
              <small>2 сағат бұрын</small>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon info">💰</div>
            <div className="activity-content">
              <p>Сіз 150 лоялдылық ұпайы жинадыңыз</p>
              <small>1 күн бұрын</small>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon warning">⏰</div>
            <div className="activity-content">
              <p>Еске салу: Audi A4 көлігіңізді ертең қайтарыңыз</p>
              <small>2 күн бұрын</small>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default CustomerDashboard;