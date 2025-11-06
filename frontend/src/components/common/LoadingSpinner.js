import React from 'react';
import '../../styles/common/LoadingSpinner.css';

const LoadingSpinner = ({ 
  size = 'md',
  variant = 'primary',
  text = 'Жүктелуде...',
  centered = false,
  overlay = false,
  pulse = false
}) => {
  const spinnerClass = `
    spinner-modern 
    spinner-size-${size}
    spinner-${variant}
    ${pulse ? 'spinner-pulse' : ''}
  `.trim().replace(/\s+/g, ' ');

  const content = (
    <div className={`loading-spinner-modern ${text ? 'd-flex align-items-center gap-3' : ''}`}>
      <div className={spinnerClass} role="status">
        <span className="visually-hidden">Жүктелуде...</span>
      </div>
      {text && <span className="text-muted fw-medium">{text}</span>}
    </div>
  );

  if (overlay) {
    return (
      <div className="loading-overlay-modern">
        <div className="text-center">
          <div className={spinnerClass} role="status">
            <span className="visually-hidden">Жүктелуде...</span>
          </div>
          {text && <div className="mt-3 text-muted fw-medium">{text}</div>}
        </div>
      </div>
    );
  }

  if (centered) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <div className="text-center">
          <div className={spinnerClass} role="status">
            <span className="visually-hidden">Жүктелуде...</span>
          </div>
          {text && <div className="mt-3 text-muted fw-medium">{text}</div>}
        </div>
      </div>
    );
  }

  return content;
};

// Enhanced Page Loader
export const PageLoader = ({ logo = "🚗", text = "EliteDrive Rentals" }) => (
  <div className="page-loader-modern">
    <div className="page-loader-content">
      <div className="spinner-modern spinner-size-xl spinner-gradient mb-4"></div>
      {logo && <div className="page-loader-logo">{logo}</div>}
      {text && <div className="page-loader-text">{text}</div>}
    </div>
  </div>
);

// Enhanced Button Loader
export const ButtonLoader = ({ text = 'Өңделуде...', size = 'sm' }) => (
  <div className="button-loader-modern">
    <div className={`spinner-modern spinner-size-${size} spinner-white`}></div>
    <span>{text}</span>
  </div>
);

// Enhanced Table Loader
export const TableLoader = ({ colSpan = 6 }) => (
  <tr className="table-loader-modern">
    <td colSpan={colSpan} className="table-loader-row">
      <div className="table-loader-content">
        <LoadingSpinner size="lg" text="Деректер жүктелуде..." />
      </div>
    </td>
  </tr>
);

// Enhanced Card Loader
export const CardLoader = ({ title = true, content = true, actions = true }) => (
  <div className="card-loader-modern">
    <div className="card-loader-body">
      <LoadingSpinner size="lg" text="Контент жүктелуде..." />
    </div>
  </div>
);

// Skeleton Loader
export const SkeletonLoader = ({ type = 'text', width, height, className = '' }) => (
  <div 
    className={`skeleton-loader skeleton-${type} ${className}`}
    style={{ width, height }}
  ></div>
);

// Progress Bar Loader
export const ProgressLoader = () => (
  <div className="progress-loader-modern">
    <div className="progress-loader-fill"></div>
  </div>
);

// Dots Loader
export const DotsLoader = ({ color = '#3b82f6', size = 'md' }) => (
  <div className="dots-loader">
    <div className="dot" style={{ backgroundColor: color }}></div>
    <div className="dot" style={{ backgroundColor: color }}></div>
    <div className="dot" style={{ backgroundColor: color }}></div>
  </div>
);

export default LoadingSpinner;