import React, { useState } from 'react';
import { X, Send, User, Mail, Calendar, AlertTriangle } from 'lucide-react';
import ChatWindow from './ChatWindow';
import './ContactModal.css';

export default function ContactModal({ professional, onClose, onAddReview, initialBooking, onStartPayment, isPaid, onStartSignature, requestSignature, initialDetails }) {
  const [formData, setFormData] = useState({
    name: 'Usuario',
    email: 'usuario@servilink.com',
    details: initialDetails || (initialBooking ? `Visita técnica agendada para el día ${initialBooking.date} a las ${initialBooking.time.split(' ')[0]}hs.` : ''),
    urgency: 'normal'
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(!!initialBooking);
  const [selectedImgUrl, setSelectedImgUrl] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="modal-overlay">
      <div className={`modal-content glass animate-fade-in ${isSuccess ? 'chat-mode' : ''}`}>
        <button className="close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {!isSuccess ? (
          <>
            <div className="modal-header">
              <h2 className="modal-title">Solicitud de Contacto</h2>
              <p className="modal-subtitle">
                Estás contactando a <strong className="text-gradient">{professional.name}</strong> para el rubro de <strong>{professional.specialty}</strong>.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="contact-form">
              {/* Name */}
              <div className="form-group">
                <label className="form-label">
                  <User size={14} />
                  <span>Tu Nombre Completo</span>
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="Ej. Juan Pérez"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="form-input"
                />
              </div>

              {/* Email */}
              <div className="form-group">
                <label className="form-label">
                  <Mail size={14} />
                  <span>Tu Correo Electrónico</span>
                </label>
                <input 
                  type="email" 
                  required
                  placeholder="Ej. juan.perez@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="form-input"
                />
              </div>

              {/* Urgency */}
              <div className="form-group">
                <label className="form-label">
                  <AlertTriangle size={14} />
                  <span>Nivel de Urgencia</span>
                </label>
                <div className="urgency-selector">
                  <label className={`urgency-option ${formData.urgency === 'normal' ? 'selected' : ''}`}>
                    <input 
                      type="radio" 
                      name="urgency" 
                      value="normal"
                      checked={formData.urgency === 'normal'}
                      onChange={() => setFormData({...formData, urgency: 'normal'})}
                    />
                    <span>Normal (Presupuesto)</span>
                  </label>
                  
                  <label className={`urgency-option urgency-urgent ${formData.urgency === 'urgent' ? 'selected' : ''}`}>
                    <input 
                      type="radio" 
                      name="urgency" 
                      value="urgent"
                      checked={formData.urgency === 'urgent'}
                      onChange={() => setFormData({...formData, urgency: 'urgent'})}
                    />
                    <span>Urgente (Emergencia)</span>
                  </label>
                </div>
              </div>

              {/* Job Details */}
              <div className="form-group">
                <label className="form-label">
                  <Calendar size={14} />
                  <span>Detalles del Trabajo</span>
                </label>
                <textarea 
                  required
                  rows={4}
                  placeholder="Describe brevemente lo que necesitas (ej. instalación de grifería en baño principal, filtración en techo, etc.)."
                  value={formData.details}
                  onChange={(e) => setFormData({...formData, details: e.target.value})}
                  className="form-textarea"
                ></textarea>
              </div>

              {/* Attached Image Selector for Diagnostics */}
              <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                <label className="form-label" style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-secondary)' }}>
                  <span>📸 Adjuntar Foto del Problema (Opcional)</span>
                </label>
                <div className="attached-gallery-selector" style={{ display: 'flex', gap: '10px' }}>
                  {[
                    { id: 'gotera', label: 'Gotera', url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=300' },
                    { id: 'enchufe', label: 'Enchufe Roto', url: 'https://images.unsplash.com/photo-1558244661-d248897f7bc4?auto=format&fit=crop&q=80&w=300' },
                    { id: 'estufa', label: 'Estufa/Gas', url: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=300' },
                    { id: 'deck', label: 'Madera Dañada', url: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=300' }
                  ].map((img) => (
                    <button
                      key={img.id}
                      type="button"
                      className={`attached-img-option-btn ${selectedImgUrl === img.url ? 'selected' : ''}`}
                      onClick={() => setSelectedImgUrl(selectedImgUrl === img.url ? null : img.url)}
                      style={{ 
                        backgroundImage: `url(${img.url})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        width: '60px',
                        height: '60px',
                        borderRadius: 'var(--radius-md)',
                        border: selectedImgUrl === img.url ? '2px solid var(--accent-primary)' : '1px solid var(--border-light)',
                        cursor: 'pointer',
                        position: 'relative',
                        transition: 'all 0.2s',
                        outline: 'none'
                      }}
                      title={img.label}
                    >
                      {selectedImgUrl === img.url && (
                        <div style={{
                          position: 'absolute',
                          bottom: '0',
                          right: '0',
                          background: 'var(--accent-primary)',
                          color: 'white',
                          fontSize: '8px',
                          padding: '1px 3px',
                          borderTopLeftRadius: '4px'
                        }}>✓</div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="btn btn-primary submit-btn"
              >
                {isSubmitting ? (
                  <div className="spinner"></div>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Enviar Solicitud</span>
                  </>
                )}
              </button>
            </form>
          </>
        ) : (
          <ChatWindow 
            professional={professional}
            initialMessage={formData.details}
            userName={formData.name || 'Usuario'}
            onAddReview={onAddReview}
            booking={initialBooking}
            onStartPayment={onStartPayment}
            isPaid={isPaid}
            onStartSignature={onStartSignature}
            requestSignature={requestSignature}
            attachedImage={selectedImgUrl}
          />
        )}
      </div>
    </div>
  );
}
