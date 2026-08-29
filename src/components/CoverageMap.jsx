import React, { useState } from 'react';
import { MapPin, Star, MessageSquare, User, DollarSign, X } from 'lucide-react';
import './CoverageMap.css';

// Coordinates mapping for locations on our 800x450 map canvas
const LOCATION_COORDINATES = {
  'Nueva Córdoba, Córdoba': { x: 420, y: 240, name: 'Nueva Córdoba' },
  'Alta Córdoba, Córdoba': { x: 370, y: 140, name: 'Alta Córdoba' },
  'General Paz, Córdoba': { x: 460, y: 190, name: 'General Paz' },
  'Cerro de las Rosas, Córdoba': { x: 260, y: 100, name: 'Cerro de las Rosas' },
  'Villa Belgrano, Córdoba': { x: 210, y: 80, name: 'Villa Belgrano' },
  'Cofico, Córdoba': { x: 390, y: 180, name: 'Cofico' },
  'Alberdi, Córdoba': { x: 300, y: 220, name: 'Alberdi' },
  'Güemes, Córdoba': { x: 380, y: 280, name: 'Güemes' },
  'Urca, Córdoba': { x: 240, y: 130, name: 'Urca' }
};

export default function CoverageMap({ filteredProfessionals, onContact, onViewProfile }) {
  const [activePin, setActivePin] = useState(null); // stores professional id

  // Group professionals by location to avoid overlay overlap
  const professionalsByLocation = React.useMemo(() => {
    const groups = {};
    filteredProfessionals.forEach(p => {
      const loc = p.location;
      if (!groups[loc]) groups[loc] = [];
      groups[loc].push(p);
    });
    return groups;
  }, [filteredProfessionals]);

  const handlePinClick = (prof, e) => {
    e.stopPropagation();
    setActivePin(activePin?.id === prof.id ? null : prof);
  };

  return (
    <div className="map-view-container glass animate-fade-in" onClick={() => setActivePin(null)}>
      <div className="map-view-header">
        <h3>Mapa Interactivo de Especialistas</h3>
        <p>Haz clic en los pines activos para ver el perfil y contactar a los especialistas cercanos.</p>
      </div>

      <div className="map-canvas-wrapper">
        {/* SVG Interactive Canvas */}
        <svg viewBox="0 0 800 450" className="map-svg-canvas">
          {/* Defs for gradients */}
          <defs>
            <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.15" />
              <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Grid Dots Pattern */}
          <pattern id="gridDots" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="rgba(255, 255, 255, 0.05)" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#gridDots)" />

          {/* Abstract futuristic land representation shapes */}
          {/* Rio de la Plata (Light cyan grid lines) */}
          <path d="M 450 0 L 800 200 L 800 450 L 580 450 Z" className="river-shape" />

          {/* Districts nodes/connections */}
          <line x1="100" y1="80" x2="230" y2="70" className="district-link" />
          <line x1="230" y1="70" x2="310" y2="100" className="district-link" />
          <line x1="310" y1="100" x2="370" y2="160" className="district-link" />
          <line x1="370" y1="160" x2="420" y2="210" className="district-link" />
          <line x1="420" y1="210" x2="470" y2="280" className="district-link" />
          <line x1="470" y1="280" x2="520" y2="330" className="district-link" />
          <line x1="290" y1="200" x2="380" y2="260" className="district-link" />
          <line x1="380" y1="260" x2="470" y2="280" className="district-link" />

          {/* District Area Hotspots (Circles) */}
          {Object.entries(LOCATION_COORDINATES).map(([locName, coord]) => {
            const hasProfessionals = !!professionalsByLocation[locName];
            return (
              <g key={locName}>
                {/* Glow under active zones */}
                {hasProfessionals && (
                  <circle cx={coord.x} cy={coord.y} r="40" fill="url(#glowGrad)" className="zone-glow-circle" />
                )}
                {/* District circle boundary */}
                <circle 
                  cx={coord.x} 
                  cy={coord.y} 
                  r="12" 
                  className={`district-node ${hasProfessionals ? 'active' : ''}`}
                />
                {/* Label */}
                <text 
                  x={coord.x} 
                  y={coord.y - 20} 
                  className="district-label-txt"
                >
                  {coord.name}
                </text>
              </g>
            );
          })}

        </svg>

        {/* Dynamic Pulsing Pins overlay */}
        {Object.entries(LOCATION_COORDINATES).map(([locName, coord]) => {
          const pros = professionalsByLocation[locName] || [];
          if (pros.length === 0) return null;

          return pros.map((prof, idx) => {
            // Apply slight offset for multiple professionals in same area
            const offsetMultiplier = 16;
            const offsetX = coord.x + (idx - (pros.length - 1) / 2) * offsetMultiplier;
            const offsetY = coord.y + (idx % 2 === 0 ? 8 : -8);

            const isSelected = activePin?.id === prof.id;

            return (
              <div 
                key={prof.id}
                style={{ left: `${(offsetX / 800) * 100}%`, top: `${(offsetY / 450) * 100}%` }}
                className={`map-marker-pin ${isSelected ? 'selected' : ''}`}
                onClick={(e) => handlePinClick(prof, e)}
              >
                <div className="pin-radar-wave"></div>
                <div className="pin-marker-dot">
                  <MapPin size={14} className="pin-icon" />
                </div>
              </div>
            );
          });
        })}

        {/* Active Pin Popup Detail Card */}
        {activePin && (
          <div className="map-popup-card glass animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <button className="popup-close-btn" onClick={() => setActivePin(null)}>
              <X size={14} />
            </button>
            <div className="popup-card-header">
              <img 
                src={activePin.avatar} 
                alt={activePin.name} 
                className="popup-avatar"
              />
              <div className="popup-header-info">
                <span className="popup-specialty">{activePin.specialty}</span>
                <h4>{activePin.name}</h4>
                <div className="popup-rating-row">
                  <Star size={12} fill="#fbbf24" color="#fbbf24" />
                  <span>{activePin.rating} ({activePin.reviewsCount})</span>
                </div>
              </div>
            </div>

            <div className="popup-pricing">
              <span className="popup-price-value">${activePin.price.toLocaleString()} / hr</span>
              <span className="popup-experience">{activePin.experience} exp</span>
            </div>

            <div className="popup-actions">
              <button 
                className="btn btn-secondary btn-popup-view" 
                onClick={() => onViewProfile(activePin)}
              >
                <span>Ver Perfil</span>
              </button>
              <button 
                className="btn btn-primary btn-popup-contact"
                onClick={() => onContact(activePin)}
              >
                <MessageSquare size={14} />
                <span>Contactar</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
