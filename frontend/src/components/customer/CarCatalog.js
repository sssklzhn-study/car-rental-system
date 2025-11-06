import React, { useState, useEffect, useCallback } from 'react';
import { carAPI } from '../../services/api';
import '../../styles/components/CarCatalog.css';

const CarCatalog = ({ onRentCar }) => {
  const [premiumCars, setPremiumCars] = useState([]);
  const [filteredPremiumCars, setFilteredPremiumCars] = useState([]);
  const [premiumLoading, setPremiumLoading] = useState(true);
  const [premiumSearchTerm, setPremiumSearchTerm] = useState('');
  const [selectedPremiumBrand, setSelectedPremiumBrand] = useState('');
  const [selectedPremiumFuelType, setSelectedPremiumFuelType] = useState('');
  const [selectedPremiumTransmission, setSelectedPremiumTransmission] = useState('');
  const [premiumPriceRange, setPremiumPriceRange] = useState([0, 100000]);
  const [premiumSortBy, setPremiumSortBy] = useState('name');
  const [premiumViewMode, setPremiumViewMode] = useState('grid');
  const [premiumImageErrors, setPremiumImageErrors] = useState({});

  const premiumFuelTypes = ['petrol', 'diesel', 'electric', 'hybrid'];
  const premiumTransmissionTypes = ['automatic', 'manual'];

  useEffect(() => {
    loadPremiumCars();
  }, []);

  const loadPremiumCars = async () => {
    try {
      const response = await carAPI.getAvailable();
      console.log('Премиум көліктер:', response.data);
      setPremiumCars(response.data);
      setFilteredPremiumCars(response.data);
      
      const maxCarPrice = Math.max(...response.data.map(car => car.pricePerDay), 100000);
      setPremiumPriceRange([0, maxCarPrice]);
      
      setPremiumLoading(false);
    } catch (err) {
      console.error('Премиум көліктерді жүктеу кезінде қате:', err);
      setPremiumLoading(false);
    }
  };

  const filterPremiumCars = useCallback(() => {
    let filtered = premiumCars.filter(car => 
      car.pricePerDay >= premiumPriceRange[0] && car.pricePerDay <= premiumPriceRange[1] &&
      car.available === true
    );

    if (premiumSearchTerm) {
      filtered = filtered.filter(car =>
        car.brand?.toLowerCase().includes(premiumSearchTerm.toLowerCase()) ||
        car.model?.toLowerCase().includes(premiumSearchTerm.toLowerCase()) ||
        car.description?.toLowerCase().includes(premiumSearchTerm.toLowerCase())
      );
    }

    if (selectedPremiumBrand) {
      filtered = filtered.filter(car => car.brand === selectedPremiumBrand);
    }

    if (selectedPremiumFuelType) {
      filtered = filtered.filter(car => car.fuelType === selectedPremiumFuelType);
    }

    if (selectedPremiumTransmission) {
      filtered = filtered.filter(car => car.transmission === selectedPremiumTransmission);
    }

    filtered.sort((a, b) => {
      switch (premiumSortBy) {
        case 'price-low':
          return a.pricePerDay - b.pricePerDay;
        case 'price-high':
          return b.pricePerDay - a.pricePerDay;
        case 'year':
          return b.productionYear - a.productionYear;
        case 'seats':
          return b.seats - a.seats;
        default:
          return a.brand?.localeCompare(b.brand);
      }
    });

    setFilteredPremiumCars(filtered);
  }, [premiumCars, premiumSearchTerm, selectedPremiumBrand, selectedPremiumFuelType, selectedPremiumTransmission, premiumPriceRange, premiumSortBy]);

  useEffect(() => {
    filterPremiumCars();
  }, [filterPremiumCars]);

  const premiumBrands = [...new Set(premiumCars.map(car => car.brand).filter(Boolean))];
  const premiumMaxPrice = Math.max(...premiumCars.map(car => car.pricePerDay), 100000);

  const getPremiumCarImage = (car) => {
    if (car.image && car.image.trim() !== '') {
      if (car.image.startsWith('data:image')) {
        return car.image;
      }
      if (car.image.startsWith('http')) {
        return car.image;
      }
    }
    
    return generatePremiumPlaceholder(car.brand, car.model, car.fuelType);
  };

  const generatePremiumPlaceholder = (brand, model, fuelType) => {
    const premiumColors = {
      petrol: '3B82F6',
      diesel: '6366F1', 
      electric: '10B981',
      hybrid: 'F59E0B',
      default: '6B7280'
    };

    const color = premiumColors[fuelType] || premiumColors.default;
    
    const safeBrand = (brand || 'Көлік').replace(/[^a-zA-Z0-9ҚқҒғҰұӘәӨөҢңҺһ]/g, ' ').substring(0, 15);
    const safeModel = (model || 'Модель').replace(/[^a-zA-Z0-9ҚқҒғҰұӘәӨөҢңҺһ]/g, ' ').substring(0, 20);

    const svgString = `
      <svg width="400" height="250" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="premiumGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#${color}" />
            <stop offset="100%" stop-color="#${parseInt(color, 16) - 0x222222}" />
          </linearGradient>
        </defs>
        
        <rect width="100%" height="100%" fill="url(#premiumGradient)"/>
        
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
          Премиум сурет
        </text>
      </svg>
    `;
    
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
  };

  const handlePremiumImageError = (carId) => {
    setPremiumImageErrors(prev => ({
      ...prev,
      [carId]: true
    }));
  };

  const getPremiumFuelEmoji = (fuelType) => {
    const premiumEmojis = {
      'petrol': '⛽',
      'diesel': '🛢️',
      'electric': '⚡',
      'hybrid': '🔋'
    };
    return premiumEmojis[fuelType] || '⛽';
  };

  const getPremiumTransmissionEmoji = (transmission) => {
    return transmission === 'automatic' ? '⚙️' : '🎛️';
  };

  const PremiumCarCard = ({ car }) => {
    const premiumCarImage = getPremiumCarImage(car);
    const hasPremiumImageError = premiumImageErrors[car.id];
    const hasPremiumRealImage = car.image && car.image.trim() !== '';

    return (
      <div className="premium-car-card">
        <div className="premium-car-image-section">
          <div className="premium-car-badge">{car.fuelType || 'petrol'}</div>
          <div className="premium-car-image-container">
            {!hasPremiumImageError ? (
              <img 
                src={premiumCarImage} 
                alt={`${car.brand} ${car.model}`}
                className="premium-car-image"
                onError={() => handlePremiumImageError(car.id)}
                loading="lazy"
              />
            ) : (
              <div className="premium-car-image-placeholder">
                <div className="premium-placeholder-icon">{getPremiumFuelEmoji(car.fuelType)}</div>
                <div className="premium-placeholder-text">
                  <div className="premium-brand">{car.brand}</div>
                  <div className="premium-model">{car.model}</div>
                </div>
              </div>
            )}
            
            <div className="premium-image-type-indicator">
              {hasPremiumRealImage ? '📷' : '🎨 Иллюстрация'}
            </div>
          </div>
          
          {!car.available && (
            <div className="premium-car-overlay">
              <span className="premium-status-badge rented">Қазір жалға алынған</span>
            </div>
          )}
        </div>

        <div className="premium-car-content">
          <div className="premium-car-header">
            <h3>{car.brand} {car.model}</h3>
            <span className="premium-car-year">{car.productionYear}</span>
          </div>

          <p className="premium-car-description">
            {car.description || `${car.brand} ${car.model} - ${car.seats} орынды, ${car.fuelType} жанармайы бар және ${car.transmission} трансмиссиясы бар премиум көлік.`}
          </p>

          <div className="premium-car-specs">
            <div className="premium-spec-item">
              <span className="premium-spec-icon">{getPremiumFuelEmoji(car.fuelType)}</span>
              <span>{car.fuelType === 'petrol' ? 'Бензин' : 
                     car.fuelType === 'diesel' ? 'Дизель' : 
                     car.fuelType === 'electric' ? 'Электр' : 'Гибрид'}</span>
            </div>
            <div className="premium-spec-item">
              <span className="premium-spec-icon">{getPremiumTransmissionEmoji(car.transmission)}</span>
              <span>{car.transmission === 'automatic' ? 'Автомат' : 'Механика'}</span>
            </div>
            <div className="premium-spec-item">
              <span className="premium-spec-icon">👥</span>
              <span>{car.seats || 5} орын</span>
            </div>
          </div>

          <div className="premium-car-footer">
            <div className="premium-price-section">
              <span className="premium-current-price">₸{car.pricePerDay?.toLocaleString()}</span>
              <span className="premium-price-label">күніне</span>
            </div>

            <button
              className={`premium-rent-btn ${!car.available ? 'premium-disabled' : ''}`}
              onClick={() => onRentCar(car)}
              disabled={!car.available}
            >
              {car.available ? (
                <>
                  <span>Жалға алу</span>
                  <span className="premium-btn-icon">→</span>
                </>
              ) : (
                'Қолжетімсіз'
              )}
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (premiumLoading) {
    return (
      <div className="premium-catalog-loading">
        <div className="premium-loading-spinner"></div>
        <p>Біздің эксклюзивті автопарк жүктелуде...</p>
      </div>
    );
  }

  return (
    <div className="premium-car-catalog">
      <div className="premium-catalog-header">
        <div className="premium-header-content">
          <h1>Эксклюзивті Премиум Автопарк</h1>
          <p>Сіздің сәтті сапарыңыз үшін ерекше көліктер</p>
        </div>
        <div className="premium-view-controls">
          <button 
            className={`premium-view-btn ${premiumViewMode === 'grid' ? 'premium-active' : ''}`}
            onClick={() => setPremiumViewMode('grid')}
          >
            ◼️ Топ
          </button>
          <button 
            className={`premium-view-btn ${premiumViewMode === 'list' ? 'premium-active' : ''}`}
            onClick={() => setPremiumViewMode('list')}
          >
            ☰ Тізім
          </button>
        </div>
      </div>

      <div className="premium-filters-section">
        <div className="premium-search-box">
          <input
            type="text"
            placeholder="Премиум көлік іздеу..."
            value={premiumSearchTerm}
            onChange={(e) => setPremiumSearchTerm(e.target.value)}
          />
        </div>

        <div className="premium-filter-controls">
          <select
            value={selectedPremiumBrand}
            onChange={(e) => setSelectedPremiumBrand(e.target.value)}
          >
            <option value="">Барлық премиум брендтер</option>
            {premiumBrands.map(brand => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>

          <select
            value={selectedPremiumFuelType}
            onChange={(e) => setSelectedPremiumFuelType(e.target.value)}
          >
            <option value="">Барлық жанармай түрлері</option>
            {premiumFuelTypes.map(type => (
              <option key={type} value={type}>
                {type === 'petrol' ? 'Бензин' : 
                 type === 'diesel' ? 'Дизель' : 
                 type === 'electric' ? 'Электр' : 'Гибрид'}
              </option>
            ))}
          </select>

          <select
            value={selectedPremiumTransmission}
            onChange={(e) => setSelectedPremiumTransmission(e.target.value)}
          >
            <option value="">Барлық трансмиссиялар</option>
            {premiumTransmissionTypes.map(type => (
              <option key={type} value={type}>
                {type === 'automatic' ? 'Автомат' : 'Механика'}
              </option>
            ))}
          </select>

          <select
            value={premiumSortBy}
            onChange={(e) => setPremiumSortBy(e.target.value)}
          >
            <option value="name">Аты бойынша</option>
            <option value="price-low">Баға: Төменнен жоғары</option>
            <option value="price-high">Баға: Жоғарыдан төмен</option>
            <option value="year">Жаңадан ескіге</option>
            <option value="seats">Орын саны бойынша</option>
          </select>

          <button 
            className="premium-clear-filters"
            onClick={() => {
              setPremiumSearchTerm('');
              setSelectedPremiumBrand('');
              setSelectedPremiumFuelType('');
              setSelectedPremiumTransmission('');
              setPremiumPriceRange([0, premiumMaxPrice]);
              setPremiumImageErrors({});
            }}
          >
            Фильтрлерді тазалау
          </button>
        </div>

        <div className="premium-price-filter">
          <label>Баға ауқымы: ₸{premiumPriceRange[0].toLocaleString()} - ₸{premiumPriceRange[1].toLocaleString()}</label>
          <input
            type="range"
            min="0"
            max={premiumMaxPrice}
            value={premiumPriceRange[1]}
            onChange={(e) => setPremiumPriceRange([0, parseInt(e.target.value)])}
          />
        </div>
      </div>

      <div className="premium-results-info">
        <span>{filteredPremiumCars.length} премиум көлік табылды</span>
        <span className="premium-filter-tags">
          {selectedPremiumBrand && <span className="premium-filter-tag">Бренд: {selectedPremiumBrand}</span>}
          {selectedPremiumFuelType && <span className="premium-filter-tag">Жанармай: {selectedPremiumFuelType === 'petrol' ? 'Бензин' : selectedPremiumFuelType === 'diesel' ? 'Дизель' : selectedPremiumFuelType === 'electric' ? 'Электр' : 'Гибрид'}</span>}
          {selectedPremiumTransmission && <span className="premium-filter-tag">Трансмиссия: {selectedPremiumTransmission === 'automatic' ? 'Автомат' : 'Механика'}</span>}
          {premiumSearchTerm && <span className="premium-filter-tag">Іздеу: "{premiumSearchTerm}"</span>}
        </span>
      </div>

      {filteredPremiumCars.length === 0 ? (
        <div className="premium-no-results">
          <div className="premium-no-results-icon">🔍</div>
          <h3>Премиум көліктер табылмады</h3>
          <p>Іздеу шарттарыңызды өзгертіп көріңіз</p>
          <button 
            className="premium-btn premium-btn-primary"
            onClick={() => {
              setPremiumSearchTerm('');
              setSelectedPremiumBrand('');
              setSelectedPremiumFuelType('');
              setSelectedPremiumTransmission('');
              setPremiumPriceRange([0, premiumMaxPrice]);
            }}
          >
            Фильтрлерді тазалау
          </button>
        </div>
      ) : (
        <div className={`premium-cars-grid ${premiumViewMode}`}>
          {filteredPremiumCars.map(car => (
            <PremiumCarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CarCatalog;