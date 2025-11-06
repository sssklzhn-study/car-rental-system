import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { rentalAPI, carAPI } from '../../services/api';
import '../../styles/components/MyRentals.css';



// const MyRentals = () => {
//   const { user } = useAuth();
//   const [rentals, setRentals] = useState([]);
//   const [cars, setCars] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [extendingRental, setExtendingRental] = useState(null);
//   const [activeTab, setActiveTab] = useState('all');
//   const [selectedRental, setSelectedRental] = useState(null);
//   const [extendingDays, setExtendingDays] = useState(1);
const MyRentals = ({ onNavigate }) => {
  const { user } = useAuth();
  const [rentals, setRentals] = useState([]);
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [extendingRental, setExtendingRental] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  const [selectedRental, setSelectedRental] = useState(null);
  const [extendingDays, setExtendingDays] = useState(1);


  const loadData = useCallback(async () => {
    try {
      const [rentalsRes, carsRes] = await Promise.all([
        rentalAPI.getByCustomerId(user.id),
        carAPI.getAll()
      ]);
      
      setRentals(rentalsRes.data);
      setCars(carsRes.data);
      setLoading(false);
    } catch (err) {
      console.error('Жалға алуларды жүктеу кезінде қате:', err);
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user, loadData]);

  const getCarInfo = (carId) => {
    const car = cars.find(c => c.id === carId);
    return car || {};
  };

  const getCarImage = (car) => {
    if (car.image && car.image.trim() !== '' && car.image.startsWith('http')) {
      return car.image;
    }
    
    const colors = {
      petrol: '3B82F6',
      diesel: '6366F1', 
      electric: '10B981',
      hybrid: 'F59E0B',
      default: '6B7280'
    };

    const color = colors[car.fuelType] || colors.default;
    
    const safeBrand = (car.brand || 'Көлік').replace(/[^a-zA-Z0-9ҚқҒғҰұӘәӨөҢңҺһ]/g, ' ').substring(0, 15);
    const safeModel = (car.model || 'Модель').replace(/[^a-zA-Z0-9ҚқҒғҰұӘәӨөҢңҺһ]/g, ' ').substring(0, 20);

    const svgString = `
      <svg width="400" height="250" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#${color}" />
            <stop offset="100%" stop-color="#${parseInt(color, 16) - 0x222222}" />
          </linearGradient>
        </defs>
        
        <rect width="100%" height="100%" fill="url(#gradient)"/>
        
        <g transform="translate(200, 80)" fill="white" opacity="0.9">
          <path d="M -60 20 L 60 20 L 50 0 L -50 0 Z" fill="white" opacity="0.8"/>
          <circle cx="-35" cy="35" r="12" fill="white" opacity="0.7"/>
          <circle cx="35" cy="35" r="12" fill="white" opacity="0.7"/>
          <rect x="-60" y="-10" width="120" height="15" fill="white" opacity="0.6"/>
        </g>
        
        <text x="50%" y="65%" text-anchor="middle" fill="white" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="bold">
          ${safeBrand}
        </text>
        <text x="50%" y="80%" text-anchor="middle" fill="white" font-family="Arial, Helvetica, sans-serif" font-size="14" opacity="0.9">
          ${safeModel}
        </text>
        <text x="50%" y="92%" text-anchor="middle" fill="rgba(255,255,255,0.7)" font-family="Arial, Helvetica, sans-serif" font-size="10">
          Сурет жүктелмеді
        </text>
      </svg>
    `;
    
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
  };

  const handleExtendRental = async (rentalId, additionalDays) => {
  try {
    setExtendingRental(null);
    
    const rental = rentals.find(r => r.id === rentalId);
    const car = getCarInfo(rental.carId);
    
    if (!rental || !car) {
      throw new Error('Аренда или автомобиль не найдены');
    }

    // Рассчитываем новую дату окончания
    const currentEndDate = new Date(rental.endDate);
    const newEndDate = new Date(currentEndDate);
    newEndDate.setDate(newEndDate.getDate() + additionalDays);
    
    const additionalCost = car.pricePerDay * additionalDays;

    // Используем правильный метод extend из API
    // Преобразуем дату в формат YYYY-MM-DD для LocalDate
    const formattedDate = newEndDate.toISOString().split('T')[0];
    
    await rentalAPI.extend(rentalId, formattedDate);
    
    alert(`Жалға алу ${additionalDays} күнге сәтті ұзартылды! Қосымша төлем: ₸${additionalCost.toFixed(2)}`);
    loadData(); // Перезагружаем данные
  } catch (err) {
    console.error('Жалға алуды ұзарту кезінде қате:', err);
    
    if (err.response?.status === 400) {
      alert('Қате: ' + (err.response.data || 'Жарамсыз сұраныс'));
    } else if (err.response?.status === 404) {
      alert('Жалға алу табылмады');
    } else {
      alert('Жалға алуды ұзарту сәтсіз аяқталды: ' + (err.response?.data?.message || err.message || 'Сервер қатесі'));
    }
  }
};

  const calculateRemainingDays = (endDate) => {
    const end = new Date(endDate);
    const now = new Date();
    const diffTime = end - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const getRentalStatus = (rental) => {
    const remainingDays = calculateRemainingDays(rental.endDate);
    
    if (rental.status === 'ACTIVE') {
      if (remainingDays <= 1) return 'ending-today';
      if (remainingDays <= 3) return 'ending-soon';
      return 'active';
    }
    return rental.status.toLowerCase();
  };

  const filteredRentals = rentals.filter(rental => {
    if (activeTab === 'all') return true;
    if (activeTab === 'active') return rental.status === 'ACTIVE';
    if (activeTab === 'upcoming') return rental.status === 'UPCOMING';
    if (activeTab === 'completed') return rental.status === 'COMPLETED';
    return true;
  });

  const RentalDetailsModal = ({ rental, onClose }) => {
    const car = getCarInfo(rental.carId);
    const startDate = new Date(rental.startDate);
    const endDate = new Date(rental.endDate);
    const totalDays = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
    const remainingDays = calculateRemainingDays(rental.endDate);

    return (
      <div className="myrentals-modal-overlay" onClick={onClose}>
        <div className="myrentals-modal-content" onClick={e => e.stopPropagation()}>
          <div className="myrentals-modal-header">
            <h2>Жалға алу туралы толық ақпарат</h2>
            <button className="myrentals-close-btn" onClick={onClose}>×</button>
          </div>

          <div className="myrentals-modal-body">
            <div className="myrentals-car-info-section">
              <div className="myrentals-car-image-large">
                <img src={getCarImage(car)} alt={`${car.brand} ${car.model}`} />
              </div>
              <div className="myrentals-car-details-large">
                <h3>{car.brand} {car.model} ({car.productionYear})</h3>
                <div className="myrentals-car-specs-grid">
                  <div className="myrentals-spec-item">
                    <span className="myrentals-spec-label">Жанармай түрі:</span>
                    <span className="myrentals-spec-value">
                      {car.fuelType === 'petrol' ? 'Бензин' : 
                       car.fuelType === 'diesel' ? 'Дизель' : 
                       car.fuelType === 'electric' ? 'Электр' : 'Гибрид'}
                    </span>
                  </div>
                  <div className="myrentals-spec-item">
                    <span className="myrentals-spec-label">Трансмиссия:</span>
                    <span className="myrentals-spec-value">
                      {car.transmission === 'automatic' ? 'Автомат' : 'Механика'}
                    </span>
                  </div>
                  <div className="myrentals-spec-item">
                    <span className="myrentals-spec-label">Орындар саны:</span>
                    <span className="myrentals-spec-value">{car.seats || 5}</span>
                  </div>
                  <div className="myrentals-spec-item">
                    <span className="myrentals-spec-label">Күніне бағасы:</span>
                    <span className="myrentals-spec-value myrentals-price">₸{car.pricePerDay?.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="myrentals-rental-details-section">
              <h4>Жалға алу мәліметтері</h4>
              <div className="myrentals-details-grid">
                <div className="myrentals-detail-item">
                  <span className="myrentals-detail-label">Жалға алу ID:</span>
                  <span className="myrentals-detail-value">{rental.id}</span>
                </div>
                <div className="myrentals-detail-item">
                  <span className="myrentals-detail-label">Қабылдау күні:</span>
                  <span className="myrentals-detail-value">{startDate.toLocaleDateString('kk-KZ')}</span>
                </div>
                <div className="myrentals-detail-item">
                  <span className="myrentals-detail-label">Қайтару күні:</span>
                  <span className="myrentals-detail-value">{endDate.toLocaleDateString('kk-KZ')}</span>
                </div>
                <div className="myrentals-detail-item">
                  <span className="myrentals-detail-label">Жалпы күндер:</span>
                  <span className="myrentals-detail-value">{totalDays} күн</span>
                </div>
                <div className="myrentals-detail-item">
                  <span className="myrentals-detail-label">Қалған күндер:</span>
                  <span className="myrentals-detail-value">{remainingDays} күн</span>
                </div>
                <div className="myrentals-detail-item">
                  <span className="myrentals-detail-label">Статус:</span>
                  <span className={`myrentals-detail-value myrentals-status-${getRentalStatus(rental)}`}>
                    {getRentalStatus(rental) === 'active' && 'Белсенді'}
                    {getRentalStatus(rental) === 'ending-soon' && 'Жуықтап тұр'}
                    {getRentalStatus(rental) === 'ending-today' && 'Бүгін аяқталады'}
                    {getRentalStatus(rental) === 'completed' && 'Аяқталған'}
                  </span>
                </div>
              </div>
            </div>

            <div className="myrentals-payment-section">
              <h4>Төлем мәліметтері</h4>
              <div className="myrentals-payment-details">
                <div className="myrentals-payment-item">
                  <span>Күнтізбелік төлем:</span>
                  <span>₸{(car.pricePerDay * totalDays).toFixed(2)}</span>
                </div>
                <div className="myrentals-payment-item">
                  <span>Қосымша қызметтер:</span>
                  <span>₸0.00</span>
                </div>
                <div className="myrentals-payment-item myrentals-total">
                  <span>Жалпы сома:</span>
                  <span className="myrentals-total-price">₸{rental.totalPrice?.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="myrentals-modal-actions">
            <button className="myrentals-btn myrentals-btn-primary" onClick={() => {
              setExtendingRental(rental.id);
              onClose();
            }}>
              Жалға алуды ұзарту
            </button>
            <button className="myrentals-btn myrentals-btn-outline" onClick={onClose}>
              Жабу
            </button>
          </div>
        </div>
      </div>
    );
  };

  const ExtensionPanel = ({ rental }) => {
    const car = getCarInfo(rental.carId);
    const [selectedDays, setSelectedDays] = useState(1);

    return (
      <div className="myrentals-extension-panel">
        <div className="myrentals-extension-header">
          <h5>Жалға алуды ұзартыңыз</h5>
          <p>{car.brand} {car.model} көлігін қосымша күндерге ұзартыңыз</p>
        </div>
        
        <div className="myrentals-extension-options">
          {[1, 2, 3, 7].map(days => (
            <button
              key={days}
              className={`myrentals-extension-option ${selectedDays === days ? 'myrentals-selected' : ''}`}
              onClick={() => setSelectedDays(days)}
            >
              <span className="myrentals-days">{days} күн</span>
              <span className="myrentals-price">+₸{(car.pricePerDay * days).toFixed(2)}</span>
            </button>
          ))}
        </div>

        <div className="myrentals-extension-summary">
          <div className="myrentals-summary-item">
            <span>Ағымдағы қайтару күні:</span>
            <span>{new Date(rental.endDate).toLocaleDateString('kk-KZ')}</span>
          </div>
          <div className="myrentals-summary-item">
            <span>Жаңа қайтару күні:</span>
            <span>
              {new Date(new Date(rental.endDate).setDate(new Date(rental.endDate).getDate() + selectedDays)).toLocaleDateString('kk-KZ')}
            </span>
          </div>
          <div className="myrentals-summary-item myrentals-total">
            <span>Қосымша төлем:</span>
            <span className="myrentals-additional-price">₸{(car.pricePerDay * selectedDays).toFixed(2)}</span>
          </div>
        </div>

        <div className="myrentals-extension-actions">
          <button
            className="myrentals-btn myrentals-btn-primary"
            onClick={() => handleExtendRental(rental.id, selectedDays)}
          >
            ✅ Ұзартуды растау
          </button>
          <button
            className="myrentals-btn myrentals-btn-text"
            onClick={() => setExtendingRental(null)}
          >
            Бас тарту
          </button>
        </div>
      </div>
    );
  };

  const RentalCard = ({ rental }) => {
    const car = getCarInfo(rental.carId);
    const status = getRentalStatus(rental);
    const remainingDays = calculateRemainingDays(rental.endDate);

    return (
      <div className="myrentals-card">
        <div className="myrentals-card-header">
          <div className="myrentals-car-info">
            <div className="myrentals-car-image">
              <img src={getCarImage(car)} alt={`${car.brand} ${car.model}`} />
            </div>
            <div className="myrentals-car-details">
              <h4>{car.brand} {car.model}</h4>
              <p className="myrentals-car-type">
                {car.fuelType === 'petrol' ? 'Бензин' : 
                 car.fuelType === 'diesel' ? 'Дизель' : 
                 car.fuelType === 'electric' ? 'Электр' : 'Гибрид'} • 
                {car.transmission === 'automatic' ? 'Автомат' : 'Механика'} • 
                {car.productionYear}
              </p>
            </div>
          </div>
          <div className={`myrentals-status-badge myrentals-${status}`}>
            {status === 'active' && `${remainingDays} күн қалды`}
            {status === 'ending-soon' && `${remainingDays} күнде аяқталады`}
            {status === 'ending-today' && 'Бүгін аяқталады'}
            {status === 'completed' && 'Аяқталған'}
            {status === 'upcoming' && 'Жуықтаған'}
          </div>
        </div>

        <div className="myrentals-card-details">
          <div className="myrentals-detail-row">
            <div className="myrentals-detail-item">
              <span className="myrentals-label">Қабылдау күні</span>
              <span className="myrentals-value">{new Date(rental.startDate).toLocaleDateString('kk-KZ')}</span>
            </div>
            <div className="myrentals-detail-item">
              <span className="myrentals-label">Қайтару күні</span>
              <span className="myrentals-value">{new Date(rental.endDate).toLocaleDateString('kk-KZ')}</span>
            </div>
            <div className="myrentals-detail-item">
              <span className="myrentals-label">Жалпы сома</span>
              <span className="myrentals-value myrentals-price">₸{rental.totalPrice?.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="myrentals-card-actions">
          <button
            className="myrentals-btn myrentals-btn-outline"
            onClick={() => setSelectedRental(rental)}
          >
            Толығырақ
          </button>
          {rental.status === 'ACTIVE' && (
            <button
              className="myrentals-btn myrentals-btn-primary"
              onClick={() => setExtendingRental(rental.id)}
            >
              Ұзарту
            </button>
          )}
        </div>

        {extendingRental === rental.id && (
          <ExtensionPanel rental={rental} />
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="myrentals-loading">
        <div className="myrentals-loading-spinner"></div>
        <p>Жалға алуларыңыз жүктелуде...</p>
      </div>
    );
  }

  return (
    <div className="myrentals-container">
      {/* Header */}
      <div className="myrentals-header">
        <div className="myrentals-header-content">
          <h1>Менің жалға алуларым</h1>
          <p>Ағымдағы және бұрынғы көлік жалға алуларды басқарыңыз</p>
        </div>
        <button className="myrentals-btn myrentals-btn-primary" onClick={loadData}>
          🔄 Жаңарту
        </button>
      </div>

      {/* Stats */}
      <div className="myrentals-stats">
        <div className="myrentals-stat-card">
          <div className="myrentals-stat-icon">📋</div>
          <div className="myrentals-stat-info">
            <h3>{rentals.length}</h3>
            <span>Барлық жалға алулар</span>
          </div>
        </div>
        <div className="myrentals-stat-card">
          <div className="myrentals-stat-icon">⏳</div>
          <div className="myrentals-stat-info">
            <h3>{rentals.filter(r => r.status === 'ACTIVE').length}</h3>
            <span>Қазір белсенді</span>
          </div>
        </div>
        <div className="myrentals-stat-card">
          <div className="myrentals-stat-icon">💰</div>
          <div className="myrentals-stat-info">
            <h3>₸{rentals.reduce((sum, r) => sum + (r.totalPrice || 0), 0).toFixed(2)}</h3>
            <span>Жиналған сома</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="myrentals-tabs">
        {[
          { id: 'all', label: 'Барлық жалға алулар', count: rentals.length },
          { id: 'active', label: 'Белсенді', count: rentals.filter(r => r.status === 'ACTIVE').length },
          { id: 'upcoming', label: 'Жуықтаған', count: rentals.filter(r => r.status === 'UPCOMING').length },
          { id: 'completed', label: 'Аяқталған', count: rentals.filter(r => r.status === 'COMPLETED').length }
        ].map(tab => (
          <button
            key={tab.id}
            className={`myrentals-tab ${activeTab === tab.id ? 'myrentals-active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
            <span className="myrentals-tab-count">{tab.count}</span>
          </button>
        ))}
      </div>

      {/* Rentals List */}
      {filteredRentals.length === 0 ? (
        <div className="myrentals-empty">
          <div className="myrentals-empty-icon">🚗</div>
          <h3>Жалға алулар табылмады</h3>
          <p>
            {activeTab === 'all' 
              ? "Сіз әлі ешқандай жалға алу жасаған жоқсыз. Біздің автопаркты зерттеуді бастаңыз!"
              : `${activeTab} жалға алулар табылмады.`
            }
          </p>
          <button 
  className="myrentals-btn myrentals-btn-primary"
  onClick={() => onNavigate('catalog')}
>
  Қолжетімді көліктерге шолу
</button>
        </div>
      ) : (
        <div className="myrentals-grid">
          {filteredRentals.map(rental => (
            <RentalCard key={rental.id} rental={rental} />
          ))}
        </div>
      )}

      {/* Модальное окно с подробной информацией */}
      {selectedRental && (
        <RentalDetailsModal 
          rental={selectedRental} 
          onClose={() => setSelectedRental(null)} 
        />
      )}
    </div>
  );
};

export default MyRentals;