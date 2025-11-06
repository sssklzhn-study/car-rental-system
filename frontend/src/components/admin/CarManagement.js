// import React, { useState, useEffect } from 'react';
// import { carAPI } from '../../services/api';
// import '../../styles/components/CarManagement.css';

// const CarManagement = () => {
//   const [cars, setCars] = useState([]);
//   const [filteredCars, setFilteredCars] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showForm, setShowForm] = useState(false);
//   const [editingCar, setEditingCar] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [statusFilter, setStatusFilter] = useState('all');
//   const [sortBy, setSortBy] = useState('brand');
//   const [imagePreview, setImagePreview] = useState(null);
//   const [formData, setFormData] = useState({
//     brand: '',
//     model: '',
//     productionYear: new Date().getFullYear(),
//     pricePerDay: 0,
//     available: true,
//     image: '',
//     description: '',
//     fuelType: 'petrol',
//     transmission: 'automatic',
//     seats: 5
//   });

//   useEffect(() => {
//     loadCars();
//   }, []);

//   useEffect(() => {
//     filterAndSortCars();
//   }, [cars, searchTerm, statusFilter, sortBy]);

//   const loadCars = async () => {
//     try {
//       setLoading(true);
//       const response = await carAPI.getAll();
//       console.log('Жүктелген көліктер:', response.data);
//       setCars(response.data);
//     } catch (err) {
//       console.error('Көліктерді жүктеу қателігі:', err);
//       alert('Көліктерді жүктеу сәтсіз аяқталды!');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const filterAndSortCars = () => {
//     let filtered = cars.filter(car => {
//       const matchesSearch = car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                            car.model.toLowerCase().includes(searchTerm.toLowerCase());
//       const matchesStatus = statusFilter === 'all' || 
//                            (statusFilter === 'available' && car.available) ||
//                            (statusFilter === 'rented' && !car.available);
//       return matchesSearch && matchesStatus;
//     });

//     filtered.sort((a, b) => {
//       switch (sortBy) {
//         case 'brand':
//           return a.brand.localeCompare(b.brand);
//         case 'price':
//           return b.pricePerDay - a.pricePerDay;
//         case 'year':
//           return b.productionYear - a.productionYear;
//         default:
//           return 0;
//       }
//     });

//     setFilteredCars(filtered);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       console.log('Жіберілетін деректер:', formData);
      
//       const dataToSend = {
//         ...formData,
//         image: formData.image.startsWith('data:image') ? '' : formData.image
//       };
      
//       if (editingCar) {
//         await carAPI.update(editingCar.id, dataToSend);
//       } else {
//         await carAPI.create(dataToSend);
//       }
      
//       resetForm();
//       loadCars();
//       alert(editingCar ? 'Көлік сәтті жаңартылды! 🎉' : 'Көлік сәтті қосылды! 🎉');
//     } catch (err) {
//       console.error('Сақтау қатесі:', err);
//       alert('Қателік: ' + (err.response?.data?.message || err.message));
//     }
//   };

//   const handleEdit = (car) => {
//     console.log('Өңделетін көлік:', car);
//     setEditingCar(car);
//     setFormData({
//       brand: car.brand,
//       model: car.model,
//       productionYear: car.productionYear,
//       pricePerDay: car.pricePerDay,
//       available: car.available,
//       image: car.image || '',
//       description: car.description || '',
//       fuelType: car.fuelType || 'petrol',
//       transmission: car.transmission || 'automatic',
//       seats: car.seats || 5
//     });
//     setImagePreview(car.image || null);
//     setShowForm(true);
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm('Бұл көлікті шынымен жойғыңыз келе ме? Бұл әрекетті қайтару мүмкін емес!')) {
//       try {
//         await carAPI.delete(id);
//         loadCars();
//         alert('Көлік сәтті жойылды! 🗑️');
//       } catch (err) {
//         alert('Қателік: ' + (err.response?.data?.message || err.message));
//       }
//     }
//   };

//   const handleToggleAvailability = async (car) => {
//     try {
//       await carAPI.update(car.id, { ...car, available: !car.available });
//       loadCars();
//       alert(`Көлік ${!car.available ? 'қолжетімді' : 'жалға алынған'} деп белгіленді!`);
//     } catch (err) {
//       alert('Қателік: ' + (err.response?.data?.message || err.message));
//     }
//   };

//   const handleImageUrlChange = (e) => {
//     const url = e.target.value;
//     setFormData(prev => ({
//       ...prev,
//       image: url
//     }));
//     setImagePreview(url);
//   };

//   const handleRemoveImage = () => {
//     setFormData(prev => ({
//       ...prev,
//       image: ''
//     }));
//     setImagePreview(null);
//   };

//   const generateLocalPlaceholder = (brand, model) => {
//     const colors = ['007bff', '28a745', 'dc3545', 'ffc107', '6f42c1', 'fd7e14'];
//     const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
//     const safeBrand = (brand || 'Көлік').replace(/[^a-zA-Z0-9]/g, ' ').substring(0, 10);
//     const safeModel = (model || 'Модель').replace(/[^a-zA-Z0-9]/g, ' ').substring(0, 10);
    
//     const svgString = `
//       <svg width="300" height="200" xmlns="http://www.w3.org/2000/svg">
//         <rect width="100%" height="100%" fill="#${randomColor}"/>
//         <text x="50%" y="45%" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="16" font-weight="bold">
//           ${safeBrand}
//         </text>
//         <text x="50%" y="65%" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="12">
//           ${safeModel}
//         </text>
//         <text x="50%" y="85%" text-anchor="middle" fill="rgba(255,255,255,0.7)" font-family="Arial, sans-serif" font-size="10">
//           Сурет жоқ
//         </text>
//       </svg>
//     `;
    
//     return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
//   };

//   const getCarImage = (car) => {
//     if (car.image && car.image.trim() !== '' && car.image.startsWith('http')) {
//       return car.image;
//     }
    
//     return generateLocalPlaceholder(car.brand, car.model);
//   };

//   const resetForm = () => {
//     setFormData({
//       brand: '',
//       model: '',
//       productionYear: new Date().getFullYear(),
//       pricePerDay: 0,
//       available: true,
//       image: '',
//       description: '',
//       fuelType: 'petrol',
//       transmission: 'automatic',
//       seats: 5
//     });
//     setImagePreview(null);
//     setEditingCar(null);
//     setShowForm(false);
//   };

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : 
//               type === 'number' ? parseFloat(value) : value
//     }));
//   };

//   if (loading) {
//     return (
//       <div className="car-management-loading-modern">
//         <div className="car-loading-spinner-modern"></div>
//         <p>Көліктер жүктелуде...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="car-management-modern">
//       {/* Header Section */}
//       <div className="car-management-header-modern">
//         <div className="car-header-content-modern">
//           <h1>Автокөлікті басқару</h1>
//           <p>Автопаркіңізді тиімді басқарыңыз</p>
//         </div>
//         <button 
//           className="car-add-btn-modern"
//           onClick={() => setShowForm(true)}
//         >
//           <span className="car-btn-icon-modern">+</span>
//           Жаңа көлік қосу
//         </button>
//       </div>

//       {/* Stats Cards */}
//       <div className="car-stats-cards-modern">
//         <div className="car-stat-card-modern">
//           <div className="car-stat-icon-modern car-total-modern">🚗</div>
//           <div className="car-stat-info-modern">
//             <h3>{cars.length}</h3>
//             <p>Барлық көліктер</p>
//           </div>
//         </div>
//         <div className="car-stat-card-modern">
//           <div className="car-stat-icon-modern car-available-modern">✅</div>
//           <div className="car-stat-info-modern">
//             <h3>{cars.filter(c => c.available).length}</h3>
//             <p>Қолжетімді</p>
//           </div>
//         </div>
//         <div className="car-stat-card-modern">
//           <div className="car-stat-icon-modern car-rented-modern">🔑</div>
//           <div className="car-stat-info-modern">
//             <h3>{cars.filter(c => !c.available).length}</h3>
//             <p>Жалға алынған</p>
//           </div>
//         </div>
//       </div>

//       {/* Filters Section */}
//       <div className="car-filters-section-modern">
//         <div className="car-search-box-modern">
//           <input
//             type="text"
//             placeholder="Көлік іздеу..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="car-search-input-modern"
//           />
//           <span className="car-search-icon-modern">🔍</span>
//         </div>
//         <div className="car-filter-controls-modern">
//           <select 
//             value={statusFilter} 
//             onChange={(e) => setStatusFilter(e.target.value)}
//             className="car-filter-select-modern"
//           >
//             <option value="all">Барлық статус</option>
//             <option value="available">Қолжетімді</option>
//             <option value="rented">Жалға алынған</option>
//           </select>
//           <select 
//             value={sortBy} 
//             onChange={(e) => setSortBy(e.target.value)}
//             className="car-filter-select-modern"
//           >
//             <option value="brand">Бренд бойынша</option>
//             <option value="price">Баға бойынша</option>
//             <option value="year">Жыл бойынша</option>
//           </select>
//         </div>
//       </div>

//       {/* Modal Form */}
//       {showForm && (
//         <div className="car-modal-overlay-modern">
//           <div className="car-modal-content-modern">
//             <div className="car-modal-header-modern">
//               <h2>{editingCar ? 'Көлікті өңдеу' : 'Жаңа көлік қосу'}</h2>
//               <button className="car-close-btn-modern" onClick={resetForm}>×</button>
//             </div>
//             <form onSubmit={handleSubmit} className="car-form-modern">
//               <div className="car-form-grid-modern">
//                 <div className="car-form-group-modern">
//                   <label>Бренд *</label>
//                   <input
//                     type="text"
//                     name="brand"
//                     value={formData.brand}
//                     onChange={handleChange}
//                     required
//                   />
//                 </div>
//                 <div className="car-form-group-modern">
//                   <label>Модель *</label>
//                   <input
//                     type="text"
//                     name="model"
//                     value={formData.model}
//                     onChange={handleChange}
//                     required
//                   />
//                 </div>
//                 <div className="car-form-group-modern">
//                   <label>Өндіріс жылы *</label>
//                   <input
//                     type="number"
//                     name="productionYear"
//                     value={formData.productionYear}
//                     onChange={handleChange}
//                     min="2000"
//                     max={new Date().getFullYear() + 1}
//                     required
//                   />
//                 </div>
//                 <div className="car-form-group-modern">
//                   <label>Күніне бағасы (₸) *</label>
//                   <input
//                     type="number"
//                     name="pricePerDay"
//                     value={formData.pricePerDay}
//                     onChange={handleChange}
//                     min="0"
//                     step="1000"
//                     required
//                   />
//                 </div>
//                 <div className="car-form-group-modern">
//                   <label>Отын түрі</label>
//                   <select name="fuelType" value={formData.fuelType} onChange={handleChange}>
//                     <option value="petrol">Бензин</option>
//                     <option value="diesel">Дизель</option>
//                     <option value="electric">Электр</option>
//                     <option value="hybrid">Гибрид</option>
//                   </select>
//                 </div>
//                 <div className="car-form-group-modern">
//                   <label>Трансмиссия</label>
//                   <select name="transmission" value={formData.transmission} onChange={handleChange}>
//                     <option value="automatic">Автомат</option>
//                     <option value="manual">Механика</option>
//                   </select>
//                 </div>
//                 <div className="car-form-group-modern">
//                   <label>Орындар саны</label>
//                   <input
//                     type="number"
//                     name="seats"
//                     value={formData.seats}
//                     onChange={handleChange}
//                     min="1"
//                     max="9"
//                   />
//                 </div>

//                 <div className="car-form-group-modern car-full-width-modern">
//                   <label>Көлік суреті (URL)</label>
//                   <div className="car-image-upload-section-modern">
//                     {imagePreview && (
//                       <div className="car-image-preview-modern">
//                         <img src={imagePreview} alt="Preview" />
//                         <button 
//                           type="button"
//                           className="car-remove-image-btn-modern"
//                           onClick={handleRemoveImage}
//                         >
//                           ×
//                         </button>
//                       </div>
//                     )}
                    
//                     <div className="car-upload-options-modern">
//                       <div className="car-upload-option-modern">
//                         <label>Интернеттен фото URL енгізіңіз</label>
//                         <input
//                           type="url"
//                           placeholder="https://example.com/car-image.jpg"
//                           value={formData.image}
//                           onChange={handleImageUrlChange}
//                           className="car-url-input-modern"
//                         />
//                         <small className="url-help-text-modern">
//                           Мысалдар: <br/>
//                           • https://example.com/car.jpg<br/>
//                           • https://images.unsplash.com/photo-1503376780353-7e6692767b70<br/>
//                           • https://cdn.pixabay.com/photo/2012/11/02/13/02/car-63930_1280.jpg
//                         </small>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="car-form-group-modern car-full-width-modern">
//                   <label>Сипаттама</label>
//                   <textarea
//                     name="description"
//                     value={formData.description}
//                     onChange={handleChange}
//                     rows="3"
//                     placeholder="Көлік туралы қосымша ақпарат..."
//                   />
//                 </div>
//               </div>
//               <div className="car-form-checkbox-modern">
//                 <label>
//                   <input
//                     type="checkbox"
//                     name="available"
//                     checked={formData.available}
//                     onChange={handleChange}
//                   />
//                   Жалға алуға қолжетімді
//                 </label>
//               </div>
//               <div className="car-form-actions-modern">
//                 <button type="submit" className="car-btn-modern car-btn-primary-modern">
//                   {editingCar ? 'Көлікті жаңарту' : 'Көлікті қосу'}
//                 </button>
//                 <button type="button" className="car-btn-modern car-btn-secondary-modern" onClick={resetForm}>
//                   Болдырмау
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Cars Grid */}
//       <div className="car-grid-container-modern">
//         {filteredCars.map(car => {
//           const carImage = getCarImage(car);
          
//           return (
//             <div key={car.id} className="car-card-modern">
//               <div className="car-card-image-modern">
//                 <img 
//                   src={carImage} 
//                   alt={`${car.brand} ${car.model}`}
//                   onError={(e) => {
//                     console.log('Фото жүктелмеді, placeholder қолданылады');
//                     e.target.src = generateLocalPlaceholder(car.brand, car.model);
//                   }}
//                 />
//                 <div className={`car-card-status-modern ${car.available ? 'car-available-modern' : 'car-rented-modern'}`}>
//                   {car.available ? 'Қолжетімді' : 'Жалға алынған'}
//                 </div>
//               </div>
//               <div className="car-card-info-modern">
//                 <h3>{car.brand} {car.model}</h3>
//                 <div className="car-card-details-modern">
//                   <div className="car-detail-modern">
//                     <span className="car-detail-label-modern">Жылы:</span>
//                     <span className="car-detail-value-modern">{car.productionYear}</span>
//                   </div>
//                   <div className="car-detail-modern">
//                     <span className="car-detail-label-modern">Баға:</span>
//                     <span className="car-detail-value-modern car-price-modern">₸{car.pricePerDay?.toLocaleString()}/күн</span>
//                   </div>
//                   <div className="car-detail-modern">
//                     <span className="car-detail-label-modern">Отын:</span>
//                     <span className="car-detail-value-modern">
//                       {car.fuelType === 'petrol' ? 'Бензин' : 
//                        car.fuelType === 'diesel' ? 'Дизель' : 
//                        car.fuelType === 'electric' ? 'Электр' : 'Гибрид'}
//                     </span>
//                   </div>
//                   <div className="car-detail-modern">
//                     <span className="car-detail-label-modern">Трансмиссия:</span>
//                     <span className="car-detail-value-modern">
//                       {car.transmission === 'automatic' ? 'Автомат' : 'Механика'}
//                     </span>
//                   </div>
//                 </div>
//                 {car.description && (
//                   <p className="car-card-description-modern">{car.description}</p>
//                 )}
//                 <div className="car-image-status-modern">
//                   <small className={car.image ? 'text-success' : 'text-warning'}>
//                     {car.image ? '✅ Фото бар' : '📷 Фото жоқ'}
//                   </small>
//                 </div>
//               </div>
//               <div className="car-card-actions-modern">
//                 <button
//                   className="car-btn-modern car-btn-outline-modern car-edit-btn-modern"
//                   onClick={() => handleEdit(car)}
//                 >
//                   Өңдеу
//                 </button>
//                 <button
//                   className={`car-btn-modern car-btn-outline-modern ${car.available ? 'car-rent-btn-modern' : 'car-return-btn-modern'}`}
//                   onClick={() => handleToggleAvailability(car)}
//                 >
//                   {car.available ? 'Жалға берілді' : 'Қайтару'}
//                 </button>
//                 <button
//                   className="car-btn-modern car-btn-outline-modern car-delete-btn-modern"
//                   onClick={() => handleDelete(car.id)}
//                   disabled={!car.available}
//                   title={!car.available ? "Жалға алынған көлікті жою мүмкін емес" : "Көлікті жою"}
//                 >
//                   Жою
//                 </button>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Empty State */}
//       {filteredCars.length === 0 && (
//         <div className="car-empty-state-modern">
//           <div className="car-empty-icon-modern">🚗</div>
//           <h3>Көліктер табылмады</h3>
//           <p>Сіздің іздеу шарттарыңыз бойынша көліктер табылмады</p>
//           <button 
//             className="car-btn-modern car-btn-primary-modern"
//             onClick={() => {
//               setSearchTerm('');
//               setStatusFilter('all');
//             }}
//           >
//             Барлық көліктерді көрсету
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CarManagement;

import React, { useState, useEffect } from 'react';
import { carAPI } from '../../services/api';
import '../../styles/components/CarManagement.css';

const CarManagement = () => {
  const [cars, setCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('brand');
  const [imagePreview, setImagePreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    productionYear: new Date().getFullYear(),
    pricePerDay: 0,
    available: true,
    image: '',
    description: '',
    fuelType: 'petrol',
    transmission: 'automatic',
    seats: 5
  });

  useEffect(() => {
    loadCars();
  }, []);

  useEffect(() => {
    filterAndSortCars();
  }, [cars, searchTerm, statusFilter, sortBy]);

  const loadCars = async () => {
    try {
      setLoading(true);
      const response = await carAPI.getAll();
      console.log('Жүктелген көліктер:', response.data);
      setCars(response.data);
    } catch (err) {
      console.error('Көліктерді жүктеу қателігі:', err);
      alert('Көліктерді жүктеу сәтсіз аяқталды!');
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortCars = () => {
    let filtered = cars.filter(car => {
      const matchesSearch = car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           car.model.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || 
                           (statusFilter === 'available' && car.available) ||
                           (statusFilter === 'rented' && !car.available);
      return matchesSearch && matchesStatus;
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'brand':
          return a.brand.localeCompare(b.brand);
        case 'price':
          return b.pricePerDay - a.pricePerDay;
        case 'year':
          return b.productionYear - a.productionYear;
        default:
          return 0;
      }
    });

    setFilteredCars(filtered);
  };

  // Функция для загрузки файла и конвертации в Base64
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Проверка типа файла
    if (!file.type.startsWith('image/')) {
      alert('Тек сурет файлдарын жүктеуге болады!');
      return;
    }

    // Проверка размера файла (макс. 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Суреттің өлшемі 5MB-тан аспауы керек!');
      return;
    }

    setUploading(true);

    const reader = new FileReader();
    reader.onload = (e) => {
      const base64Image = e.target.result;
      setFormData(prev => ({
        ...prev,
        image: base64Image
      }));
      setImagePreview(base64Image);
      setUploading(false);
    };
    reader.onerror = () => {
      alert('Суретті жүктеу кезінде қателік орын алды!');
      setUploading(false);
    };
    reader.readAsDataURL(file);
  };

  // Функция для загрузки случайного изображения из Unsplash
  const loadRandomCarImage = async () => {
    try {
      setUploading(true);
      const searchQuery = `${formData.brand}+${formData.model}+car`.replace(/\s+/g, '+');
      const unsplashUrl = `https://source.unsplash.com/featured/600x400/?${searchQuery}`;
      
      // Создаем временное изображение для проверки
      const img = new Image();
      img.onload = () => {
        setFormData(prev => ({
          ...prev,
          image: unsplashUrl
        }));
        setImagePreview(unsplashUrl);
        setUploading(false);
      };
      img.onerror = () => {
        // Если не нашли конкретное изображение, используем общее
        const fallbackUrl = 'https://source.unsplash.com/featured/600x400/?car';
        setFormData(prev => ({
          ...prev,
          image: fallbackUrl
        }));
        setImagePreview(fallbackUrl);
        setUploading(false);
      };
      img.src = unsplashUrl;
    } catch (error) {
      console.error('Unsplash суретін жүктеу қателігі:', error);
      alert('Суретті жүктеу сәтсіз аяқталды!');
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log('Жіберілетін деректер:', formData);
      
      // Подготавливаем данные для отправки
      const dataToSend = {
        ...formData,
        // Если изображение - base64, убедимся что оно правильно обрабатывается
        image: formData.image || ''
      };
      
      if (editingCar) {
        await carAPI.update(editingCar.id, dataToSend);
      } else {
        await carAPI.create(dataToSend);
      }
      
      resetForm();
      loadCars();
      alert(editingCar ? 'Көлік сәтті жаңартылды! 🎉' : 'Көлік сәтті қосылды! 🎉');
    } catch (err) {
      console.error('Сақтау қатесі:', err);
      alert('Қателік: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleEdit = (car) => {
    console.log('Өңделетін көлік:', car);
    setEditingCar(car);
    setFormData({
      brand: car.brand,
      model: car.model,
      productionYear: car.productionYear,
      pricePerDay: car.pricePerDay,
      available: car.available,
      image: car.image || '',
      description: car.description || '',
      fuelType: car.fuelType || 'petrol',
      transmission: car.transmission || 'automatic',
      seats: car.seats || 5
    });
    setImagePreview(car.image || null);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Бұл көлікті шынымен жойғыңыз келе ме? Бұл әрекетті қайтару мүмкін емес!')) {
      try {
        await carAPI.delete(id);
        loadCars();
        alert('Көлік сәтті жойылды! 🗑️');
      } catch (err) {
        alert('Қателік: ' + (err.response?.data?.message || err.message));
      }
    }
  };

  const handleToggleAvailability = async (car) => {
    try {
      await carAPI.update(car.id, { ...car, available: !car.available });
      loadCars();
      alert(`Көлік ${!car.available ? 'қолжетімді' : 'жалға алынған'} деп белгіленді!`);
    } catch (err) {
      alert('Қателік: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleImageUrlChange = (e) => {
    const url = e.target.value;
    setFormData(prev => ({
      ...prev,
      image: url
    }));
    setImagePreview(url);
  };

  const handleRemoveImage = () => {
    setFormData(prev => ({
      ...prev,
      image: ''
    }));
    setImagePreview(null);
  };

  const generateLocalPlaceholder = (brand, model) => {
    const colors = ['007bff', '28a745', 'dc3545', 'ffc107', '6f42c1', 'fd7e14'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    const safeBrand = (brand || 'Көлік').replace(/[^a-zA-Z0-9]/g, ' ').substring(0, 10);
    const safeModel = (model || 'Модель').replace(/[^a-zA-Z0-9]/g, ' ').substring(0, 10);
    
    const svgString = `
      <svg width="300" height="200" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#${randomColor}"/>
        <text x="50%" y="45%" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="16" font-weight="bold">
          ${safeBrand}
        </text>
        <text x="50%" y="65%" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="12">
          ${safeModel}
        </text>
        <text x="50%" y="85%" text-anchor="middle" fill="rgba(255,255,255,0.7)" font-family="Arial, sans-serif" font-size="10">
          Сурет жоқ
        </text>
      </svg>
    `;
    
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
  };

  const getCarImage = (car) => {
    // Если есть изображение и оно валидное
    if (car.image && car.image.trim() !== '') {
      // Проверяем, является ли изображение base64 или URL
      if (car.image.startsWith('data:image') || car.image.startsWith('http')) {
        return car.image;
      }
    }
    
    // Если изображения нет, генерируем placeholder
    return generateLocalPlaceholder(car.brand, car.model);
  };

  const resetForm = () => {
    setFormData({
      brand: '',
      model: '',
      productionYear: new Date().getFullYear(),
      pricePerDay: 0,
      available: true,
      image: '',
      description: '',
      fuelType: 'petrol',
      transmission: 'automatic',
      seats: 5
    });
    setImagePreview(null);
    setEditingCar(null);
    setShowForm(false);
    setUploading(false);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : 
              type === 'number' ? parseFloat(value) : value
    }));
  };

  if (loading) {
    return (
      <div className="car-management-loading-modern">
        <div className="car-loading-spinner-modern"></div>
        <p>Көліктер жүктелуде...</p>
      </div>
    );
  }

  return (
    <div className="car-management-modern">
      {/* Header Section */}
      <div className="car-management-header-modern">
        <div className="car-header-content-modern">
          <h1>Автокөлікті басқару</h1>
          <p>Автопаркіңізді тиімді басқарыңыз</p>
        </div>
        <button 
          className="car-add-btn-modern"
          onClick={() => setShowForm(true)}
        >
          <span className="car-btn-icon-modern">+</span>
          Жаңа көлік қосу
        </button>
      </div>

      {/* Stats Cards */}
      <div className="car-stats-cards-modern">
        <div className="car-stat-card-modern">
          <div className="car-stat-icon-modern car-total-modern">🚗</div>
          <div className="car-stat-info-modern">
            <h3>{cars.length}</h3>
            <p>Барлық көліктер</p>
          </div>
        </div>
        <div className="car-stat-card-modern">
          <div className="car-stat-icon-modern car-available-modern">✅</div>
          <div className="car-stat-info-modern">
            <h3>{cars.filter(c => c.available).length}</h3>
            <p>Қолжетімді</p>
          </div>
        </div>
        <div className="car-stat-card-modern">
          <div className="car-stat-icon-modern car-rented-modern">🔑</div>
          <div className="car-stat-info-modern">
            <h3>{cars.filter(c => !c.available).length}</h3>
            <p>Жалға алынған</p>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="car-filters-section-modern">
        <div className="car-search-box-modern">
          <input
            type="text"
            placeholder="Көлік іздеу..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="car-search-input-modern"
          />
          <span className="car-search-icon-modern">🔍</span>
        </div>
        <div className="car-filter-controls-modern">
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            className="car-filter-select-modern"
          >
            <option value="all">Барлық статус</option>
            <option value="available">Қолжетімді</option>
            <option value="rented">Жалға алынған</option>
          </select>
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="car-filter-select-modern"
          >
            <option value="brand">Бренд бойынша</option>
            <option value="price">Баға бойынша</option>
            <option value="year">Жыл бойынша</option>
          </select>
        </div>
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="car-modal-overlay-modern">
          <div className="car-modal-content-modern">
            <div className="car-modal-header-modern">
              <h2>{editingCar ? 'Көлікті өңдеу' : 'Жаңа көлік қосу'}</h2>
              <button className="car-close-btn-modern" onClick={resetForm}>×</button>
            </div>
            <form onSubmit={handleSubmit} className="car-form-modern">
              <div className="car-form-grid-modern">
                <div className="car-form-group-modern">
                  <label>Бренд *</label>
                  <input
                    type="text"
                    name="brand"
                    value={formData.brand}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="car-form-group-modern">
                  <label>Модель *</label>
                  <input
                    type="text"
                    name="model"
                    value={formData.model}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="car-form-group-modern">
                  <label>Өндіріс жылы *</label>
                  <input
                    type="number"
                    name="productionYear"
                    value={formData.productionYear}
                    onChange={handleChange}
                    min="2000"
                    max={new Date().getFullYear() + 1}
                    required
                  />
                </div>
                <div className="car-form-group-modern">
                  <label>Күніне бағасы (₸) *</label>
                  <input
                    type="number"
                    name="pricePerDay"
                    value={formData.pricePerDay}
                    onChange={handleChange}
                    min="0"
                    step="1000"
                    required
                  />
                </div>
                <div className="car-form-group-modern">
                  <label>Отын түрі</label>
                  <select name="fuelType" value={formData.fuelType} onChange={handleChange}>
                    <option value="petrol">Бензин</option>
                    <option value="diesel">Дизель</option>
                    <option value="electric">Электр</option>
                    <option value="hybrid">Гибрид</option>
                  </select>
                </div>
                <div className="car-form-group-modern">
                  <label>Трансмиссия</label>
                  <select name="transmission" value={formData.transmission} onChange={handleChange}>
                    <option value="automatic">Автомат</option>
                    <option value="manual">Механика</option>
                  </select>
                </div>
                <div className="car-form-group-modern">
                  <label>Орындар саны</label>
                  <input
                    type="number"
                    name="seats"
                    value={formData.seats}
                    onChange={handleChange}
                    min="1"
                    max="9"
                  />
                </div>

                <div className="car-form-group-modern car-full-width-modern">
                  <label>Көлік суреті</label>
                  <div className="car-image-upload-section-modern">
                    {imagePreview && (
                      <div className="car-image-preview-modern">
                        <img src={imagePreview} alt="Preview" />
                        <button 
                          type="button"
                          className="car-remove-image-btn-modern"
                          onClick={handleRemoveImage}
                        >
                          ×
                        </button>
                      </div>
                    )}
                    
                    <div className="car-upload-options-modern">
                      {/* Загрузка файла
                      <div className="car-upload-option-modern">
                        <label className="car-upload-label-modern">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileUpload}
                            className="car-file-input-modern"
                            disabled={uploading}
                          />
                          <span className="car-upload-button-modern">
                            {uploading ? 'Жүктелуде...' : 'Компьютерден жүктеу'}
                          </span>
                        </label>
                        <small>PNG, JPG, JPEG (макс. 5MB)</small>
                      </div> */}

                      {/* Ручной ввод URL */}
                      <div className="car-upload-option-modern">
                        <label>URL мекенжайы енгізіңіз</label>
                        <input
                          type="url"
                          placeholder="https://example.com/car-image.jpg"
                          value={formData.image}
                          onChange={handleImageUrlChange}
                          className="car-url-input-modern"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="car-form-group-modern car-full-width-modern">
                  <label>Сипаттама</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Көлік туралы қосымша ақпарат..."
                  />
                </div>
              </div>
              <div className="car-form-checkbox-modern">
                <label>
                  <input
                    type="checkbox"
                    name="available"
                    checked={formData.available}
                    onChange={handleChange}
                  />
                  Жалға алуға қолжетімді
                </label>
              </div>
              <div className="car-form-actions-modern">
                <button type="submit" className="car-btn-modern car-btn-primary-modern" disabled={uploading}>
                  {uploading ? 'Жүктелуде...' : (editingCar ? 'Көлікті жаңарту' : 'Көлікті қосу')}
                </button>
                <button type="button" className="car-btn-modern car-btn-secondary-modern" onClick={resetForm}>
                  Болдырмау
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Cars Grid */}
      <div className="car-grid-container-modern">
        {filteredCars.map(car => {
          const carImage = getCarImage(car);
          
          return (
            <div key={car.id} className="car-card-modern">
              <div className="car-card-image-modern">
                <img 
                  src={carImage} 
                  alt={`${car.brand} ${car.model}`}
                  onError={(e) => {
                    console.log('Фото жүктелмеді, placeholder қолданылады');
                    e.target.src = generateLocalPlaceholder(car.brand, car.model);
                  }}
                />
                <div className={`car-card-status-modern ${car.available ? 'car-available-modern' : 'car-rented-modern'}`}>
                  {car.available ? 'Қолжетімді' : 'Жалға алынған'}
                </div>
              </div>
              <div className="car-card-info-modern">
                <h3>{car.brand} {car.model}</h3>
                <div className="car-card-details-modern">
                  <div className="car-detail-modern">
                    <span className="car-detail-label-modern">Жылы:</span>
                    <span className="car-detail-value-modern">{car.productionYear}</span>
                  </div>
                  <div className="car-detail-modern">
                    <span className="car-detail-label-modern">Баға:</span>
                    <span className="car-detail-value-modern car-price-modern">₸{car.pricePerDay?.toLocaleString()}/күн</span>
                  </div>
                  <div className="car-detail-modern">
                    <span className="car-detail-label-modern">Отын:</span>
                    <span className="car-detail-value-modern">
                      {car.fuelType === 'petrol' ? 'Бензин' : 
                       car.fuelType === 'diesel' ? 'Дизель' : 
                       car.fuelType === 'electric' ? 'Электр' : 'Гибрид'}
                    </span>
                  </div>
                  <div className="car-detail-modern">
                    <span className="car-detail-label-modern">Трансмиссия:</span>
                    <span className="car-detail-value-modern">
                      {car.transmission === 'automatic' ? 'Автомат' : 'Механика'}
                    </span>
                  </div>
                </div>
                {car.description && (
                  <p className="car-card-description-modern">{car.description}</p>
                )}
                <div className="car-image-status-modern">
                  <small className={car.image ? 'text-success' : 'text-warning'}>
                    {car.image ? '✅ Фото бар' : '📷 Фото жоқ'}
                  </small>
                </div>
              </div>
              <div className="car-card-actions-modern">
                <button
                  className="car-btn-modern car-btn-outline-modern car-edit-btn-modern"
                  onClick={() => handleEdit(car)}
                >
                  Өңдеу
                </button>
                <button
                  className={`car-btn-modern car-btn-outline-modern ${car.available ? 'car-rent-btn-modern' : 'car-return-btn-modern'}`}
                  onClick={() => handleToggleAvailability(car)}
                >
                  {car.available ? 'Жалға берілді' : 'Қайтару'}
                </button>
                <button
                  className="car-btn-modern car-btn-outline-modern car-delete-btn-modern"
                  onClick={() => handleDelete(car.id)}
                  disabled={!car.available}
                  title={!car.available ? "Жалға алынған көлікті жою мүмкін емес" : "Көлікті жою"}
                >
                  Жою
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredCars.length === 0 && (
        <div className="car-empty-state-modern">
          <div className="car-empty-icon-modern">🚗</div>
          <h3>Көліктер табылмады</h3>
          <p>Сіздің іздеу шарттарыңыз бойынша көліктер табылмады</p>
          <button 
            className="car-btn-modern car-btn-primary-modern"
            onClick={() => {
              setSearchTerm('');
              setStatusFilter('all');
            }}
          >
            Барлық көліктерді көрсету
          </button>
        </div>
      )}
    </div>
  );
};

export default CarManagement;