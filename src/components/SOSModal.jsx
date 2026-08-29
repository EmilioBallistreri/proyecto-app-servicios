import React, { useState, useEffect } from 'react';
import { AlertTriangle, ShieldCheck, Flame, Droplets, Zap, Key, RefreshCw, X } from 'lucide-react';
import './SOSModal.css';

const EMERGENCY_TYPES = [
  { id: 'Plomero', label: 'Inundación / Caño Roto', icon: Droplets, color: '#3b82f6', desc: 'Filtraciones mayores y roturas de cañerías de agua' },
  { id: 'Electricista', label: 'Cortocircuito / Apagón', icon: Zap, color: '#eab308', desc: 'Tableros eléctricos caídos, disyuntores quemados o chispas' },
  { id: 'Gasista', label: 'Fuga de Gas / Estufa rota', icon: Flame, color: '#ef4444', desc: 'Olor a gas, fugas de aire comprimido o calefón apagado' },
  { id: 'Carpintero', label: 'Cerradura Trabada / Llaves', icon: Key, color: '#a855f7', desc: 'Puertas de acceso trabadas o problemas de cerrajería urgente' }
];

export default function SOSModal({ isOpen, onClose, professionalsList, onMatch }) {
  const [step, setStep] = useState(1); // 1: Choose category, 2: Scanning radar, 3: Match Success
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [matchedPro, setMatchedPro] = useState(null);

  useEffect(() => {
    if (!isOpen) {
      setStep(1);
      setSelectedCategory(null);
      setMatchedPro(null);
    }
  }, [isOpen]);

  const handleSelectCategory = (cat) => {
    setSelectedCategory(cat);
    setStep(2);

    // Simulate Radar Scan for 3 seconds
    setTimeout(() => {
      // Find eligible professionals of the selected trade
      const eligible = professionalsList.filter(p => p.specialty === cat.id);
      
      // Select the nearest or best rated one (simulation: just pick the first verified matching category)
      const selected = eligible.length > 0 
        ? eligible[Math.floor(Math.random() * eligible.length)] 
        : professionalsList[0];

      setMatchedPro(selected);
      setStep(3);
    }, 3000);
  };

  const handleConfirmMatch = () => {
    if (onMatch && matchedPro && selectedCategory) {
      onMatch(matchedPro, selectedCategory.label);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="sos-modal-overlay animate-fade-in">
      <div className="sos-modal-card glass animate-scale-up">
        
        {/* Step 1: Choose category */}
        {step === 1 && (
          <>
            <div className="sos-modal-header">
              <div className="sos-header-title">
                <AlertTriangle className="alert-red-pulse" size={22} color="#ef4444" />
                <h3>Urgencia Doméstica SOS</h3>
              </div>
              <button className="sos-close-btn" onClick={onClose}>
                <X size={18} />
              </button>
            </div>
            
            <p className="sos-modal-desc">
              Selecciona el tipo de emergencia. Nuestro motor de emparejamiento inteligente asignará automáticamente al profesional verificado de guardia más cercano en tu zona.
            </p>

            <div className="emergency-categories-grid">
              {EMERGENCY_TYPES.map((type) => {
                const IconComponent = type.icon;
                return (
                  <button
                    key={type.id}
                    onClick={() => handleSelectCategory(type)}
                    className="emergency-category-card glass"
                    style={{ '--hover-accent': type.color }}
                  >
                    <div className="emergency-icon-wrapper" style={{ backgroundColor: `${type.color}15`, color: type.color }}>
                      <IconComponent size={24} />
                    </div>
                    <div className="emergency-card-info">
                      <h4>{type.label}</h4>
                      <p>{type.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* Step 2: Scanning radar */}
        {step === 2 && (
          <div className="sos-radar-container">
            <div className="radar-waves">
              <div className="radar-circle circle-1"></div>
              <div className="radar-circle circle-2"></div>
              <div className="radar-circle circle-3"></div>
              <div className="radar-sweeper"></div>
              <div className="radar-center-icon">
                {selectedCategory && React.createElement(selectedCategory.icon, { size: 30, color: selectedCategory.color })}
              </div>
            </div>

            <div className="radar-status">
              <RefreshCw className="spinner-radar" size={16} />
              <span>Escaneando especialistas de guardia cercanos...</span>
            </div>
            
            <p className="radar-subtext">
              Rastreador GPS ServiLink localizando profesionales en <strong>Córdoba y alrededores</strong>...
            </p>
          </div>
        )}

        {/* Step 3: Match Success */}
        {step === 3 && matchedPro && (
          <div className="sos-success-container animate-fade-in">
            <div className="success-badge-wrapper">
              <ShieldCheck size={32} className="shield-success-icon" />
              <h3>¡Especialista Asignado!</h3>
              <p>Hemos localizado al profesional de guardia más cercano listo para responder.</p>
            </div>

            <div className="sos-pro-matched-card glass">
              <img src={matchedPro.avatar} alt={matchedPro.name} className="sos-matched-avatar" />
              <div className="sos-matched-details">
                <span className="matched-specialty">{matchedPro.specialty} de Guardia</span>
                <h4>{matchedPro.name}</h4>
                <div className="matched-location">
                  <span>Distancia: <strong>1.4 km</strong> ({matchedPro.location})</span>
                </div>
              </div>
            </div>

            <button 
              onClick={handleConfirmMatch} 
              className="btn btn-primary btn-start-sos-chat"
            >
              <span>Abrir Canal Prioritario SOS</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
