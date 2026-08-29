import React, { useMemo } from 'react';
import { Star, MapPin, Briefcase, ChevronRight, MessageSquare, Heart, Award, Zap, ShieldCheck, Leaf } from 'lucide-react';
import './ProfessionalCard.css';

const BADGE_ICONS = {
  super_provider: { icon: Award, color: '#fbbf24', text: 'Súper Proveedor: +15 trabajos con +4.8 estrellas' },
  fast_responder: { icon: Zap, color: '#c084fc', text: 'Respuesta Veloz: responde chats en menos de 5 minutos' },
  certified: { icon: ShieldCheck, color: '#34d399', text: 'Matrícula Validada: credenciales e identidad verificadas' }
};

export default function ProfessionalCard({ professional, onContact, isFavorite, onToggleFavorite, onViewProfile }) {
  // Helper to render rating stars
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} size={14} className="star-icon filled" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<Star key={i} size={14} className="star-icon half-filled" />);
      } else {
        stars.push(<Star key={i} size={14} className="star-icon" />);
      }
    }
    return stars;
  };

  // Step 4: Calculate distance and CO2 Footprint
  const distance = useMemo(() => {
    return Number(((professional.id * 1.2) + 0.8).toFixed(1));
  }, [professional.id]);

  const co2Emissions = useMemo(() => {
    if (professional.transport === 'walking' || professional.transport === 'electric_bike') {
      return 0;
    }
    return Math.round(distance * 120); // 120g of CO2 per km for cars
  }, [distance, professional.transport]);

  return (
    <div className="card glass glow-hover animate-fade-in">
      <button 
        className={`favorite-btn ${isFavorite ? 'active' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(professional.id);
        }}
        aria-label={isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"}
      >
        <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
      </button>

      {/* Gamification Badges Overlay */}
      {professional.badges && professional.badges.length > 0 && (
        <div className="professional-card-badges">
          {professional.badges.map((badgeKey) => {
            const badge = BADGE_ICONS[badgeKey];
            if (!badge) return null;
            const Icon = badge.icon;
            return (
              <div key={badgeKey} className="pro-badge-item" title={badge.text}>
                <Icon size={13} color={badge.color} fill={badgeKey === 'super_provider' ? badge.color : 'none'} />
              </div>
            );
          })}
        </div>
      )}

      <div className="card-header">
        <div className="avatar-wrapper">
          <img 
            src={professional.avatar} 
            alt={professional.name} 
            className="professional-avatar"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200';
            }}
          />
          <div className="status-indicator online"></div>
        </div>

        <div className="header-details">
          <span className="specialty-badge">{professional.specialty}</span>
          <h3 className="professional-name">{professional.name}</h3>
          
          <div className="location-row">
            <MapPin size={14} className="location-icon" />
            <span>{professional.location} ({distance} km)</span>
          </div>
        </div>
      </div>

      <div className="card-stats">
        <div className="stat-item">
          <div className="rating-row">
            {renderStars(professional.rating)}
            <span className="rating-number">{professional.rating}</span>
          </div>
          <span className="stat-label">({professional.reviewsCount} reseñas)</span>
        </div>

        <div className="stat-divider"></div>

        <div className="stat-item price-item">
          <span className="price-tag">${professional.price.toLocaleString()}</span>
          <span className="stat-label">por servicio / hr</span>
        </div>
      </div>

      {/* Ecology Carbon Footprint Badge */}
      <div className="card-eco-impact" title={`Transporte: ${professional.transport === 'walking' ? 'Caminando' : professional.transport === 'electric_bike' ? 'Bici Eléctrica' : 'Combustión (Moto/Auto)'}`}>
        {co2Emissions === 0 ? (
          <span className="eco-badge-tag eco-green">
            <Leaf size={11} />
            <span>Eco-Visita (0g CO2)</span>
          </span>
        ) : (
          <span className="eco-badge-tag eco-gray">
            <span>Visita: {co2Emissions}g CO2</span>
          </span>
        )}
      </div>

      <p className="professional-bio">{professional.bio}</p>

      {/* Experience Badge */}
      <div className="experience-row">
        <Briefcase size={14} />
        <span>Experiencia: {professional.experience}</span>
      </div>

      {/* View Details Link */}
      <div className="card-footer-actions">
        <button 
          className="btn btn-secondary btn-card-details"
          onClick={() => onViewProfile(professional)}
        >
          <span>Ver trabajos y opiniones</span>
          <ChevronRight size={16} />
        </button>

        <button 
          className="btn btn-primary btn-card-contact"
          onClick={() => onContact(professional)}
        >
          <MessageSquare size={16} />
          <span>Contactar</span>
        </button>
      </div>
    </div>
  );
}
