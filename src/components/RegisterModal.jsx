import React, { useState } from 'react';
import { X, User, Mail, Phone, Briefcase, MapPin, DollarSign, Award, CheckCircle, FileText } from 'lucide-react';
import './RegisterModal.css';

const CATEGORIES = [
  'Arquitecto',
  'Carpintero',
  'Plomero',
  'Gasista',
  'Electricista',
  'Sodero'
];

export default function RegisterModal({ onClose, onRegister }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialty: 'Electricista',
    location: '',
    price: '',
    experience: '1 año',
    bio: ''
  });
  const [isSuccess, setIsSuccess] = useState(false);

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Assign generic premium cover and avatar images for the demo
    const newProfessional = {
      ...formData,
      price: Number(formData.price),
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600',
      reviewsCount: 0,
      rating: 5.0,
      portfolio: [
        { title: "Primer Trabajo Registrado", desc: "Inicio de actividades en la plataforma ServiLink.", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400" }
      ],
      reviews: [],
      contactInfo: {
        phone: formData.phone,
        email: formData.email
      }
    };

    onRegister(newProfessional);
    setIsSuccess(true);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content register-modal-content glass animate-fade-in">
        <button className="close-btn" onClick={onClose} aria-label="Cerrar modal">
          <X size={20} />
        </button>

        {!isSuccess ? (
          <>
            <div className="register-modal-header">
              <h2 className="modal-title">Únete como Profesional</h2>
              <div className="step-indicator">
                <span className={`step-dot ${step >= 1 ? 'active' : ''}`}>1</span>
                <span className="step-line"></span>
                <span className={`step-dot ${step >= 2 ? 'active' : ''}`}>2</span>
                <span className="step-line"></span>
                <span className={`step-dot ${step >= 3 ? 'active' : ''}`}>3</span>
              </div>
            </div>

            <form onSubmit={step === 3 ? handleSubmit : (e) => e.preventDefault()} className="register-form">
              {/* Step 1: Contact Info */}
              {step === 1 && (
                <div className="step-container animate-fade-in">
                  <h3 className="step-title">Paso 1: Información de Contacto</h3>
                  <div className="form-group">
                    <label className="form-label">
                      <User size={14} />
                      <span>Nombre Completo</span>
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="Ej. Carlos Bilardo"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      <Mail size={14} />
                      <span>Correo Electrónico</span>
                    </label>
                    <input 
                      type="email" 
                      required
                      placeholder="Ej. carlos@servicios.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      <Phone size={14} />
                      <span>Teléfono de Contacto (WhatsApp)</span>
                    </label>
                    <input 
                      type="tel" 
                      required
                      placeholder="Ej. +54 11 5555-5555"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="form-input"
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Service details */}
              {step === 2 && (
                <div className="step-container animate-fade-in">
                  <h3 className="step-title">Paso 2: Detalles del Servicio</h3>
                  <div className="form-group">
                    <label className="form-label">
                      <Briefcase size={14} />
                      <span>Rubro / Especialidad</span>
                    </label>
                    <select 
                      value={formData.specialty}
                      onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                      className="form-input"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      <MapPin size={14} />
                      <span>Ubicación (Ej. Barrio, Ciudad)</span>
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="Ej. Belgrano, CABA o San Isidro, GBA"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      <DollarSign size={14} />
                      <span>Tarifa por hora o Servicio ($)</span>
                    </label>
                    <input 
                      type="number" 
                      required
                      min={1000}
                      placeholder="Ej. 15000"
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: e.target.value})}
                      className="form-input"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Experience & Bio */}
              {step === 3 && (
                <div className="step-container animate-fade-in">
                  <h3 className="step-title">Paso 3: Presentación Profesional</h3>
                  <div className="form-group">
                    <label className="form-label">
                      <Award size={14} />
                      <span>Años de Experiencia</span>
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="Ej. 5 años"
                      value={formData.experience}
                      onChange={(e) => setFormData({...formData, experience: e.target.value})}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      <FileText size={14} />
                      <span>Biografía / Presentación</span>
                    </label>
                    <textarea 
                      required
                      rows={4}
                      placeholder="Cuéntale a los clientes quién eres, en qué te especializas y qué tipo de herramientas utilizas para garantizar un servicio premium..."
                      value={formData.bio}
                      onChange={(e) => setFormData({...formData, bio: e.target.value})}
                      className="form-textarea"
                    ></textarea>
                  </div>
                </div>
              )}

              {/* Nav Buttons */}
              <div className="register-actions-row">
                {step > 1 ? (
                  <button type="button" onClick={handlePrev} className="btn btn-secondary btn-nav-form">
                    Atrás
                  </button>
                ) : (
                  <div></div>
                )}
                
                {step < 3 ? (
                  <button 
                    type="button" 
                    onClick={handleNext} 
                    disabled={!formData.name || (step === 1 && (!formData.email || !formData.phone)) || (step === 2 && (!formData.location || !formData.price))}
                    className="btn btn-primary btn-nav-form"
                  >
                    Siguiente
                  </button>
                ) : (
                  <button 
                    type="submit" 
                    disabled={!formData.experience || !formData.bio}
                    className="btn btn-primary btn-nav-form"
                  >
                    Crear Perfil
                  </button>
                )}
              </div>
            </form>
          </>
        ) : (
          <div className="success-state register-successanimate-fade-in">
            <div className="success-icon-wrapper">
              <CheckCircle size={64} className="success-icon" />
            </div>
            <h2 className="success-title">¡Registro Exitoso!</h2>
            <p className="success-message">
              Tu perfil ha sido registrado con éxito. Ya puedes buscarte e interactuar dentro de la grilla de profesionales de <strong>ServiLink</strong>.
            </p>
            <div className="summary-box">
              <p><strong>Nombre:</strong> {formData.name}</p>
              <p><strong>Rubro:</strong> {formData.specialty}</p>
              <p><strong>Tarifa:</strong> ${Number(formData.price).toLocaleString()} / hr</p>
              <p><strong>Ubicación:</strong> {formData.location}</p>
            </div>
            <button className="btn btn-secondary close-success-btn" onClick={onClose}>
              Cerrar y Ver Directorio
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
