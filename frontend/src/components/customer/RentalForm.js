// import React, { useState, useEffect, useCallback } from 'react';
// import { useAuth } from '../../contexts/AuthContext';
// import { rentalAPI, carAPI } from '../../services/api';
// import '../../styles/components/RentalForm.css';

// const RentalForm = ({ car, onCancel, onSuccess }) => {
//   const { user } = useAuth();
//   const [formData, setFormData] = useState({
//     startDate: '',
//     endDate: '',
//     carId: car?.id || '',
//     customerId: user?.id || ''
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [calculatedPrice, setCalculatedPrice] = useState(0);
//   const [availableCars, setAvailableCars] = useState([]);
//   const [rentalDays, setRentalDays] = useState(0);
//   const [showSummary, setShowSummary] = useState(false);

//   useEffect(() => {
//     if (!car) {
//       loadAvailableCars();
//     }
//   }, [car]);

//   const loadAvailableCars = async () => {
//     try {
//       const response = await carAPI.getAvailable();
//       setAvailableCars(response.data);
//     } catch (err) {
//       console.error('Error loading available cars:', err);
//     }
//   };

//   const calculatePrice = useCallback(() => {
//     if (!formData.startDate || !formData.endDate || !formData.carId) {
//       setCalculatedPrice(0);
//       setRentalDays(0);
//       setShowSummary(false);
//       return;
//     }

//     const start = new Date(formData.startDate);
//     const end = new Date(formData.endDate);
    
//     if (start >= end) {
//       setCalculatedPrice(0);
//       setRentalDays(0);
//       setShowSummary(false);
//       return;
//     }

//     const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
//     const selectedCar = car || availableCars.find(c => c.id === formData.carId);
    
//     if (selectedCar && days > 0) {
//       const basePrice = days * selectedCar.pricePerDay;
//       // Apply discounts for longer rentals
//       let discount = 0;
//       if (days >= 7) discount = 0.15;
//       else if (days >= 3) discount = 0.1;
      
//       const finalPrice = basePrice * (1 - discount);
      
//       setCalculatedPrice(finalPrice);
//       setRentalDays(days);
//       setShowSummary(true);
//     } else {
//       setCalculatedPrice(0);
//       setRentalDays(0);
//       setShowSummary(false);
//     }
//   }, [formData.startDate, formData.endDate, formData.carId, car, availableCars]);

//   useEffect(() => {
//     calculatePrice();
//   }, [calculatePrice]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     const start = new Date(formData.startDate);
//     const end = new Date(formData.endDate);
//     const today = new Date();
//     today.setHours(0, 0, 0, 0);

//     // Validation
//     if (start < today) {
//       setError('Start date cannot be in the past');
//       setLoading(false);
//       return;
//     }

//     if (start >= end) {
//       setError('End date must be after start date');
//       setLoading(false);
//       return;
//     }

//     if (calculatedPrice <= 0) {
//       setError('Please check your rental details');
//       setLoading(false);
//       return;
//     }

//     const selectedCar = car || availableCars.find(c => c.id === formData.carId);
//     if (!selectedCar?.available) {
//       setError('Selected car is not available for rental');
//       setLoading(false);
//       return;
//     }

//     try {
//       const rentalData = {
//         carId: formData.carId,
//         customerId: user.id,
//         startDate: formData.startDate,
//         endDate: formData.endDate,
//         totalPrice: calculatedPrice
//       };
      
//       const response = await rentalAPI.create(rentalData);
      
//       if (onSuccess) {
//         onSuccess(response.data);
//       }
      
//     } catch (err) {
//       console.error('Rental creation error:', err);
//       setError('Failed to create rental: ' + (err.response?.data?.message || err.message));
//     } finally {
//       setLoading(false);
//     }
//   };

//   const today = new Date().toISOString().split('T')[0];
//   const selectedCar = car || availableCars.find(c => c.id === formData.carId);
//   const discount = rentalDays >= 7 ? 15 : rentalDays >= 3 ? 10 : 0;

//   return (
//     <div className="rental-form-modern">
//       <div className="form-container">
//         <div className="form-header">
//           <div className="header-content">
//             <h1>{car ? `Rent ${car.brand} ${car.model}` : 'Create New Rental'}</h1>
//             <p>Complete your booking in just a few steps</p>
//           </div>
//           {car && (
//             <div className="car-preview">
//               <div className="car-emoji">🚗</div>
//               <div className="car-info">
//                 <h3>{car.brand} {car.model}</h3>
//                 <span className="car-year">{car.productionYear}</span>
//               </div>
//             </div>
//           )}
//         </div>

//         <form onSubmit={handleSubmit} className="rental-form-content">
//           {error && (
//             <div className="error-message">
//               <span className="error-icon">⚠️</span>
//               <span>{error}</span>
//             </div>
//           )}

//           {/* Car Selection */}
//           {!car && (
//             <div className="form-section">
//               <div className="section-header">
//                 <h3>1. Select Your Car</h3>
//                 <span className="section-badge">{availableCars.length} available</span>
//               </div>
//               <div className="car-selection">
//                 <select
//                   className="car-select"
//                   name="carId"
//                   value={formData.carId}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">Choose your perfect car...</option>
//                   {availableCars.map(car => (
//                     <option key={car.id} value={car.id}>
//                       {car.brand} {car.model} • ${car.pricePerDay}/day • {car.type}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>
//           )}

//           {/* Selected Car Display */}
//           {selectedCar && (
//             <div className="form-section">
//               <div className="selected-car-card">
//                 <div className="car-display">
//                   <div className="car-image">
//                     <span className="car-emoji-large">🚗</span>
//                   </div>
//                   <div className="car-details">
//                     <h4>{selectedCar.brand} {selectedCar.model}</h4>
//                     <div className="car-specs">
//                       <span className="spec">{selectedCar.type}</span>
//                       <span className="spec">{selectedCar.productionYear}</span>
//                       <span className="spec">{selectedCar.fuelType || 'Petrol'}</span>
//                     </div>
//                     <div className="price-tag">${selectedCar.pricePerDay}/day</div>
//                   </div>
//                 </div>
//                 <div className={`availability-badge ${selectedCar.available ? 'available' : 'unavailable'}`}>
//                   {selectedCar.available ? '✅ Available' : '❌ Not Available'}
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Date Selection */}
//           <div className="form-section">
//             <div className="section-header">
//               <h3>2. Choose Rental Period</h3>
//             </div>
//             <div className="date-selection">
//               <div className="date-input-group">
//                 <div className="input-field">
//                   <label htmlFor="startDate">Pickup Date</label>
//                   <input
//                     type="date"
//                     id="startDate"
//                     name="startDate"
//                     value={formData.startDate}
//                     onChange={handleChange}
//                     min={today}
//                     required
//                   />
//                 </div>
//                 <div className="input-field">
//                   <label htmlFor="endDate">Return Date</label>
//                   <input
//                     type="date"
//                     id="endDate"
//                     name="endDate"
//                     value={formData.endDate}
//                     onChange={handleChange}
//                     min={formData.startDate || today}
//                     required
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Price Summary */}
//           {showSummary && (
//             <div className="form-section">
//               <div className="section-header">
//                 <h3>3. Rental Summary</h3>
//               </div>
//               <div className="price-summary">
//                 <div className="summary-grid">
//                   <div className="summary-item">
//                     <span className="label">Rental Duration</span>
//                     <span className="value">{rentalDays} days</span>
//                   </div>
//                   <div className="summary-item">
//                     <span className="label">Daily Rate</span>
//                     <span className="value">${selectedCar?.pricePerDay}</span>
//                   </div>
//                   {discount > 0 && (
//                     <div className="summary-item discount">
//                       <span className="label">Long Rental Discount</span>
//                       <span className="value">-{discount}%</span>
//                     </div>
//                   )}
//                   <div className="summary-item total">
//                     <span className="label">Total Amount</span>
//                     <span className="value">${calculatedPrice.toFixed(2)}</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Terms and Conditions */}
//           <div className="form-section">
//             <div className="terms-agreement">
//               <div className="checkbox-group">
//                 <input
//                   type="checkbox"
//                   id="terms"
//                   required
//                   className="terms-checkbox"
//                 />
//                 <label htmlFor="terms" className="terms-label">
//                   I agree to the <a href="#" className="terms-link">Terms and Conditions</a> and 
//                   understand the rental policies including insurance coverage and cancellation policy.
//                 </label>
//               </div>
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="form-actions">
//             <button 
//               type="submit" 
//               className="submit-button"
//               disabled={loading || !selectedCar?.available || calculatedPrice <= 0}
//             >
//               {loading ? (
//                 <>
//                   <div className="button-spinner"></div>
//                   Processing Your Rental...
//                 </>
//               ) : (
//                 <>
//                   <span className="button-icon">🚀</span>
//                   Confirm Rental - ${calculatedPrice.toFixed(2)}
//                 </>
//               )}
//             </button>
            
//             {onCancel && (
//               <button 
//                 type="button" 
//                 className="cancel-button"
//                 onClick={onCancel}
//               >
//                 ← Back to Catalog
//               </button>
//             )}
//           </div>

//           {/* Security Notice */}
//           <div className="security-notice">
//             <span className="lock-icon">🔒</span>
//             <span>Your payment is secure. Free cancellation up to 24 hours before pickup.</span>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default RentalForm;

import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { rentalAPI, carAPI } from '../../services/api';
import '../../styles/components/RentalForm.css';

const RentalForm = ({ car, onCancel, onSuccess }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    carId: car?.id || '',
    customerId: user?.id || ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [calculatedPrice, setCalculatedPrice] = useState(0);
  const [availableCars, setAvailableCars] = useState([]);
  const [rentalDays, setRentalDays] = useState(0);
  const [showSummary, setShowSummary] = useState(false);

  useEffect(() => {
    if (!car) {
      loadAvailableCars();
    }
  }, [car]);

  const loadAvailableCars = async () => {
    try {
      const response = await carAPI.getAvailable();
      setAvailableCars(response.data);
    } catch (err) {
      console.error('Қолжетімді көліктерді жүктеу кезінде қате:', err);
    }
  };

  const calculatePrice = useCallback(() => {
    if (!formData.startDate || !formData.endDate || !formData.carId) {
      setCalculatedPrice(0);
      setRentalDays(0);
      setShowSummary(false);
      return;
    }

    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    
    if (start >= end) {
      setCalculatedPrice(0);
      setRentalDays(0);
      setShowSummary(false);
      return;
    }

    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const selectedCar = car || availableCars.find(c => c.id === formData.carId);
    
    if (selectedCar && days > 0) {
      const basePrice = days * selectedCar.pricePerDay;
      // Ұзақ мерзімді жалға алу үшін жеңілдіктерді қолдану
      let discount = 0;
      if (days >= 7) discount = 0.15;
      else if (days >= 3) discount = 0.1;
      
      const finalPrice = basePrice * (1 - discount);
      
      setCalculatedPrice(finalPrice);
      setRentalDays(days);
      setShowSummary(true);
    } else {
      setCalculatedPrice(0);
      setRentalDays(0);
      setShowSummary(false);
    }
  }, [formData.startDate, formData.endDate, formData.carId, car, availableCars]);

  useEffect(() => {
    calculatePrice();
  }, [calculatePrice]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Тексеру
    if (start < today) {
      setError('Бастау күні өткен уақытта болмауы керек');
      setLoading(false);
      return;
    }

    if (start >= end) {
      setError('Аяқталу күні басталу күнінен кейін болуы керек');
      setLoading(false);
      return;
    }

    if (calculatedPrice <= 0) {
      setError('Жалға алу мәліметтерін тексеріңіз');
      setLoading(false);
      return;
    }

    const selectedCar = car || availableCars.find(c => c.id === formData.carId);
    if (!selectedCar?.available) {
      setError('Таңдалған көлік жалға алуға қолжетімді емес');
      setLoading(false);
      return;
    }

    try {
      const rentalData = {
        carId: formData.carId,
        customerId: user.id,
        startDate: formData.startDate,
        endDate: formData.endDate,
        totalPrice: calculatedPrice
      };
      
      const response = await rentalAPI.create(rentalData);
      
      if (onSuccess) {
        onSuccess(response.data);
      }
      
    } catch (err) {
      console.error('Жалға алуды жасау кезіндегі қате:', err);
      setError('Жалға алуды жасау сәтсіз аяқталды: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];
  const selectedCar = car || availableCars.find(c => c.id === formData.carId);
  const discount = rentalDays >= 7 ? 15 : rentalDays >= 3 ? 10 : 0;

  return (
    <div className="rental-form-modern">
      <div className="form-container">
        <div className="form-header">
          <div className="header-content">
            <h1>{car ? `${car.brand} ${car.model} жалға алу` : 'Жаңа жалға алуды жасау'}</h1>
            <p>Брондауыңызды бірнеше қадаммен аяқтаңыз</p>
          </div>
          {car && (
            <div className="car-preview">
              <div className="car-emoji">🚗</div>
              <div className="car-info">
                <h3>{car.brand} {car.model}</h3>
                <span className="car-year">{car.productionYear}</span>
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="rental-form-content">
          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Көлік таңдау */}
          {!car && (
            <div className="form-section">
              <div className="section-header">
                <h3>1. Көлікті таңдаңыз</h3>
                <span className="section-badge">{availableCars.length} қолжетімді</span>
              </div>
              <div className="car-selection">
                <select
                  className="car-select"
                  name="carId"
                  value={formData.carId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Тамаша көлікті таңдаңыз...</option>
                  {availableCars.map(car => (
                    <option key={car.id} value={car.id}>
                      {car.brand} {car.model} • ₸{car.pricePerDay}/күн • {car.type === 'SUV' ? 'Джип' : 
                                                                        car.type === 'Sports' ? 'Спорттық' : 
                                                                        car.type === 'Luxury' ? 'Люкс' : 
                                                                        car.type === 'Electric' ? 'Электр' : 
                                                                        car.type === 'Compact' ? 'Компакт' : 
                                                                        car.type === 'Sedan' ? 'Седан' : car.type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Таңдалған көлік */}
          {selectedCar && (
            <div className="form-section">
              <div className="selected-car-card">
                <div className="car-display">
                  <div className="car-image">
                    <span className="car-emoji-large">🚗</span>
                  </div>
                  <div className="car-details">
                    <h4>{selectedCar.brand} {selectedCar.model}</h4>
                    <div className="car-specs">
                      <span className="spec">
                        {selectedCar.type === 'SUV' ? 'Джип' : 
                         selectedCar.type === 'Sports' ? 'Спорттық' : 
                         selectedCar.type === 'Luxury' ? 'Люкс' : 
                         selectedCar.type === 'Electric' ? 'Электр' : 
                         selectedCar.type === 'Compact' ? 'Компакт' : 
                         selectedCar.type === 'Sedan' ? 'Седан' : selectedCar.type}
                      </span>
                      <span className="spec">{selectedCar.productionYear}</span>
                      <span className="spec">
                        {selectedCar.fuelType === 'petrol' ? 'Бензин' : 
                         selectedCar.fuelType === 'diesel' ? 'Дизель' : 
                         selectedCar.fuelType === 'electric' ? 'Электр' : 
                         selectedCar.fuelType === 'hybrid' ? 'Гибрид' : 'Бензин'}
                      </span>
                    </div>
                    <div className="price-tag">₸{selectedCar.pricePerDay}/күн</div>
                  </div>
                </div>
                <div className={`availability-badge ${selectedCar.available ? 'available' : 'unavailable'}`}>
                  {selectedCar.available ? '✅ Қолжетімді' : '❌ Қолжетімсіз'}
                </div>
              </div>
            </div>
          )}

          {/* Күндерді таңдау */}
          <div className="form-section">
            <div className="section-header">
              <h3>2. Жалға алу мерзімін таңдаңыз</h3>
            </div>
            <div className="date-selection">
              <div className="date-input-group">
                <div className="input-field">
                  <label htmlFor="startDate">Қабылдау күні</label>
                  <input
                    type="date"
                    id="startDate"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    min={today}
                    required
                  />
                </div>
                <div className="input-field">
                  <label htmlFor="endDate">Қайтару күні</label>
                  <input
                    type="date"
                    id="endDate"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    min={formData.startDate || today}
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Баға қорытындысы */}
          {showSummary && (
            <div className="form-section">
              <div className="section-header">
                <h3>3. Жалға алу қорытындысы</h3>
              </div>
              <div className="price-summary">
                <div className="summary-grid">
                  <div className="summary-item">
                    <span className="label">Жалға алу ұзақтығы</span>
                    <span className="value">{rentalDays} күн</span>
                  </div>
                  <div className="summary-item">
                    <span className="label">Күндік баға</span>
                    <span className="value">₸{selectedCar?.pricePerDay}</span>
                  </div>
                  {discount > 0 && (
                    <div className="summary-item discount">
                      <span className="label">Ұзақ мерзімді жеңілдік</span>
                      <span className="value">-{discount}%</span>
                    </div>
                  )}
                  <div className="summary-item total">
                    <span className="label">Жалпы сома</span>
                    <span className="value">₸{calculatedPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Ережелер мен шарттар */}
          <div className="form-section">
            <div className="terms-agreement">
              <div className="checkbox-group">
                <input
                  type="checkbox"
                  id="terms"
                  required
                  className="terms-checkbox"
                />
                <label htmlFor="terms" className="terms-label">
                  Мен <a href="#" className="terms-link">Ережелер мен шарттарға</a> келісемін және
                  сақтандыру қамтылуы мен бас тарту саясатын қоса алғанда, жалға алу саясатын түсінемін.
                </label>
              </div>
            </div>
          </div>

          {/* Әрекет батырмалары */}
          <div className="form-actions">
            <button 
              type="submit" 
              className="submit-button"
              disabled={loading || !selectedCar?.available || calculatedPrice <= 0}
            >
              {loading ? (
                <>
                  <div className="button-spinner"></div>
                  Жалға алу өңделуде...
                </>
              ) : (
                <>
                  <span className="button-icon">🚀</span>
                  Жалға алуды растау - ₸{calculatedPrice.toFixed(2)}
                </>
              )}
            </button>
            
            {onCancel && (
              <button 
                type="button" 
                className="cancel-button"
                onClick={onCancel}
              >
                ← Каталогқа оралу
              </button>
            )}
          </div>

          {/* Қауіпсіздік туралы хабарлама */}
          <div className="security-notice">
            <span className="lock-icon">🔒</span>
            <span>Сіздің төлеміңіз қауіпсіз. Қабылдауға 24 сағат қалғанша тегін бас тарту.</span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RentalForm;
