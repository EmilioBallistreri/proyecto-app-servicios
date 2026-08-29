import React, { useState, useMemo } from 'react';
import { X, MapPin, Briefcase, Star, MessageSquare, Calendar, ShieldCheck, Award, Zap, Leaf } from 'lucide-react';
import BookingCalendar from './BookingCalendar';
import './ProfileDetailsModal.css';

const BADGE_ICONS = {
  super_provider: { icon: Award, color: '#fbbf24', text: 'Súper Proveedor: +15 trabajos con +4.8 estrellas' },
  fast_responder: { icon: Zap, color: '#c084fc', text: 'Respuesta Veloz: responde chats en menos de 5 minutos' },
  certified: { icon: ShieldCheck, color: '#34d399', text: 'Matrícula Validada: credenciales e identidad verificadas' }
};

export default function ProfileDetailsModal({ professional, onClose, onContact }) {
  const [showCalendar, setShowCalendar] = useState(false);

  const handleConfirmBooking = (bookingData) => {
    onContact(professional, bookingData);
  };

  // Helper to render rating stars
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star 
          key={i} 
          size={16} 
          className={`star-icon ${i <= fullStars ? 'filled' : ''}`} 
          fill={i <= fullStars ? "#fbbf24" : "none"}
        />
      );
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
    <div className="modal-overlay profile-modal-overlay">
      <div className="profile-modal-content glass animate-fade-in">
        
        {/* Cover Photo */}
        <div className="profile-cover-section">
          <img 
            src={professional.coverImage} 
            alt="Cover background" 
            className="profile-cover-img"
          />
          <div className="cover-gradient-overlay"></div>
          <button className="profile-close-btn" onClick={onClose} aria-label="Cerrar detalles">
            <X size={20} />
          </button>
        </div>

        {/* Profile Avatar & Primary Details Overlaid */}
        <div className="profile-header-container">
          <div className="profile-avatar-row">
            <img 
              src={professional.avatar} 
              alt={professional.name} 
              className="profile-lg-avatar"
            />
            <div className="profile-badge-row">
              <span className="profile-spec-tag">{professional.specialty}</span>
              <div className="verification-badge">
                <ShieldCheck size={14} />
                <span>Verificado</span>
              </div>
            </div>
          </div>

          <div className="profile-meta-details">
            <h2 className="profile-name-title">{professional.name}</h2>
            
            {/* Achievements badges row */}
            {professional.badges && professional.badges.length > 0 && (
              <div className="profile-header-badges" style={{ display: 'flex', gap: '8px', marginTop: '6px', marginBottom: '8px', flexWrap: 'wrap' }}>
                {professional.badges.map((badgeKey) => {
                  const badge = BADGE_ICONS[badgeKey];
                  if (!badge) return null;
                  const Icon = badge.icon;
                  return (
                    <div 
                      key={badgeKey} 
                      className="profile-badge-tag" 
                      title={badge.text}
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '6px', 
                        fontSize: '0.7rem', 
                        padding: '4px 10px', 
                        borderRadius: '20px', 
                        background: 'rgba(255,255,255,0.03)', 
                        border: '1px solid var(--border-light)', 
                        color: badge.color 
                      }}
                    >
                      <Icon size={12} fill={badgeKey === 'super_provider' ? badge.color : 'none'} />
                      <span>{badgeKey === 'super_provider' ? 'Súper Proveedor' : badgeKey === 'fast_responder' ? 'Respuesta Veloz' : 'Matrícula Validada'}</span>
                    </div>
                  );
                })}
              </div>
            )}
            
            <div className="profile-sub-info">
              <div className="info-pill">
                <MapPin size={14} />
                <span>{professional.location} ({distance} km de distancia)</span>
              </div>
              <div className="info-pill">
                <Briefcase size={14} />
                <span>Experiencia: {professional.experience}</span>
              </div>
              <div className="info-pill rating-pill">
                <Star size={14} fill="#fbbf24" color="#fbbf24" />
                <span>{professional.rating} ({professional.reviewsCount} opiniones)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Grid Body */}
        <div className="profile-body-grid">
          {/* Left Column: Bio & Reviews */}
          <div className="profile-left-column">
            <section className="profile-section">
              <h3 className="section-title">Sobre mí</h3>
              <p className="profile-full-bio">{professional.bio}</p>
            </section>

            {/* Testimonials Feed */}
            <section className="profile-section">
              <h3 className="section-title">Opiniones de Clientes</h3>
              <div className="reviews-feed-container">
                {professional.reviews && professional.reviews.length > 0 ? (
                  professional.reviews.map((rev) => (
                    <div key={rev.id} className="review-card glass">
                      <div className="review-card-header">
                        <div className="review-author-info">
                          <span className="author-avatar">{rev.author.charAt(0)}</span>
                          <div>
                            <h4 className="review-author-name">{rev.author}</h4>
                            <div className="review-date-row">
                              <Calendar size={12} />
                              <span>{rev.date}</span>
                            </div>
                          </div>
                        </div>
                        <div className="review-rating">
                          {renderStars(rev.rating)}
                        </div>
                      </div>
                      <p className="review-comment">"{rev.comment}"</p>
                    </div>
                  ))
                ) : (
                  <p className="no-reviews-txt">Aún no hay opiniones escritas para este profesional.</p>
                )}
              </div>
            </section>
          </div>

          {/* Right Column: Portfolio & Price card */}
          <div className="profile-right-column">
            <div className="sticky-sidebar">
              <div className="price-estimate-card glass">
                <span className="estimate-label">Tarifa Estándar</span>
                <div className="price-large-display">
                  <span className="price-number">${professional.price.toLocaleString()}</span>
                  <span className="price-unit">/ servicio o hora</span>
                </div>
                <p className="price-disclaimer">Precios de referencia sujetos a presupuesto final.</p>
                
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <button 
                    className="btn btn-primary btn-cta-contact"
                    onClick={() => onContact(professional)}
                  >
                    <MessageSquare size={16} />
                    <span>Contactar Ahora</span>
                  </button>

                  <button 
                    className={`btn btn-secondary btn-cta-booking ${showCalendar ? 'active' : ''}`}
                    onClick={() => setShowCalendar(!showCalendar)}
                    style={{ width: '100%' }}
                  >
                    <Calendar size={16} />
                    <span>{showCalendar ? 'Cancelar Reserva' : 'Agendar Visita'}</span>
                  </button>
                </div>

                {/* Ecology carbon footprint block */}
                <div className="profile-eco-footprint-block" style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px dashed var(--border-light)', fontSize: '0.8rem', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
                    <span>Transporte habitual:</span>
                    <strong>{professional.transport === 'walking' ? '🚶 Caminando' : professional.transport === 'electric_bike' ? '🚲 Bici Eléctrica' : '🚗 Auto / Moto'}</strong>
                  </div>
                  {co2Emissions === 0 ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#34d399', fontWeight: '700' }}>
                      <Leaf size={12} />
                      <span>Eco-Visita: 0g CO2 de impacto ambiental</span>
                    </div>
                  ) : (
                    <div style={{ color: 'var(--text-secondary)' }}>
                      Emisiones estimadas de visita: <strong>{co2Emissions}g CO2</strong>
                    </div>
                  )}
                </div>

                {showCalendar && (
                  <div style={{ width: '100%', marginTop: '16px' }}>
                    <BookingCalendar onConfirm={handleConfirmBooking} />
                  </div>
                )}
              </div>

              <section className="profile-section portfolio-gallery-section">
                <h3 className="section-title">Trabajos Realizados</h3>
                <div className="portfolio-visual-grid">
                  {professional.portfolio && professional.portfolio.map((proj, idx) => (
                    <div key={idx} className="portfolio-visual-card">
                      <div className="portfolio-img-wrapper">
                        <img 
                          src={proj.image} 
                          alt={proj.title} 
                          className="portfolio-project-img"
                        />
                        <div className="portfolio-hover-overlay">
                          <span className="view-project-label">{proj.title}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
