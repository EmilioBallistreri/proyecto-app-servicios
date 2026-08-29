import React, { useState, useMemo } from 'react';
import { Calculator, X, ArrowRight } from 'lucide-react';
import './BudgetCalculatorModal.css';

const WORK_TYPES = [
  { id: 'Pintura', label: 'Pintura General (Pared/Cielo)', rate: 3200, unit: 'm²', defaultVal: 20, icon: '🎨', specialty: 'Carpintero', desc: 'Pintado de ambientes y aberturas con terminaciones finas' },
  { id: 'Plomero', label: 'Tendido de Agua Termofusión', rate: 4500, unit: 'metros', defaultVal: 5, icon: '🔧', specialty: 'Plomero', desc: 'Instalaciones de cañerías IPS agua fría/caliente' },
  { id: 'Electricista', label: 'Cableado y Bocas Nuevas', rate: 3800, unit: 'bocas/tomas', defaultVal: 8, icon: '⚡', specialty: 'Electricista', desc: 'Instalación de cables ignífugos y cajas rectangulares' },
  { id: 'Gasista', label: 'Instalación de Artefactos Gas', rate: 9500, unit: 'estufas/hornos', defaultVal: 1, icon: '🔥', specialty: 'Gasista', desc: 'Colocación segura de estufas tiro balanceado, calefones y cocinas' }
];

export default function BudgetCalculatorModal({ isOpen, onClose, professionalsList, onRecommend }) {
  const [selectedWorkId, setSelectedWorkId] = useState('Pintura');
  const [quantity, setQuantity] = useState(20);

  const selectedWork = useMemo(() => {
    return WORK_TYPES.find(w => w.id === selectedWorkId) || WORK_TYPES[0];
  }, [selectedWorkId]);

  // Handle auto adjusting default quantities when work category changes
  const handleWorkChange = (workId) => {
    setSelectedWorkId(workId);
    const work = WORK_TYPES.find(w => w.id === workId);
    if (work) {
      setQuantity(work.defaultVal);
    }
  };

  const calculatedCosts = useMemo(() => {
    const labor = selectedWork.rate * quantity;
    const materials = Math.round(labor * 0.45); // simulated material index
    const total = labor + materials;
    const recommendedHours = Math.max(4, Math.round(quantity * 0.8));
    return { labor, materials, total, recommendedHours };
  }, [selectedWork, quantity]);

  // Find matching professionals in our database
  const matchingPros = useMemo(() => {
    // If painting, we match carpentry/handymen for simulation
    const specialtyToMatch = selectedWork.specialty;
    return professionalsList.filter(p => p.specialty === specialtyToMatch).slice(0, 2);
  }, [selectedWork, professionalsList]);

  if (!isOpen) return null;

  const handleRecommendClick = (pro) => {
    if (onRecommend) {
      const detailsMsg = `Hola ${pro.name}, coticé un presupuesto estimado de ${quantity} ${selectedWork.unit} de ${selectedWork.label}. El estimado sugerido es de $${calculatedCosts.total.toLocaleString()} ARS (Mano de obra + Materiales). ¿Me podrías brindar una visita técnica?`;
      onRecommend(pro, detailsMsg);
      onClose();
    }
  };

  return (
    <div className="calc-modal-overlay animate-fade-in">
      <div className="calc-modal-card glass animate-scale-up">
        
        {/* Header */}
        <div className="calc-modal-header">
          <div className="calc-header-title">
            <Calculator size={20} className="text-gradient" />
            <h3>Calculador Inteligente de Presupuestos</h3>
          </div>
          <button className="calc-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <p className="calc-modal-desc">
          Ingresá los requerimientos físicos de la obra. Nuestro motor calculará el valor estimado del mercado argentino actual (Mano de obra + Materiales) de referencia.
        </p>

        {/* Content columns */}
        <div className="calc-columns-grid">
          
          {/* Left Column: inputs */}
          <div className="calc-inputs-panel">
            <div className="form-group">
              <label className="form-label">Categoría del Trabajo</label>
              <div className="work-type-selector-list">
                {WORK_TYPES.map((work) => (
                  <button 
                    key={work.id}
                    type="button"
                    className={`work-type-btn glass ${selectedWorkId === work.id ? 'active' : ''}`}
                    onClick={() => handleWorkChange(work.id)}
                  >
                    <span className="work-icon">{work.icon}</span>
                    <span className="work-label">{work.id === 'Pintura' ? 'Pintura' : work.id}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '16px' }}>
              <label className="form-label">
                Cantidad a realizar: <strong>{quantity} {selectedWork.unit}</strong>
              </label>
              <input 
                type="range"
                min={selectedWork.id === 'Gasista' ? 1 : 2}
                max={selectedWork.id === 'Gasista' ? 5 : selectedWork.id === 'Pintura' ? 100 : 40}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="calc-range-slider"
              />
              <span className="range-bounds-label">
                <span>Min: {selectedWork.id === 'Gasista' ? 1 : 2}</span>
                <span>Max: {selectedWork.id === 'Gasista' ? 5 : selectedWork.id === 'Pintura' ? 100 : 40}</span>
              </span>
            </div>

            {/* Price breakdown display */}
            <div className="calc-pricing-display glass">
              <div className="calc-price-row">
                <span>Mano de obra estimada:</span>
                <strong>${calculatedCosts.labor.toLocaleString()} ARS</strong>
              </div>
              <div className="calc-price-row">
                <span>Materiales de base (sug.):</span>
                <strong>${calculatedCosts.materials.toLocaleString()} ARS</strong>
              </div>
              <div className="calc-price-divider"></div>
              <div className="calc-price-row total-row">
                <span>Presupuesto Referencia:</span>
                <span className="calc-grand-total">${calculatedCosts.total.toLocaleString()} ARS</span>
              </div>
              <span className="calc-disclaimer">
                *Cálculo promedio de referencia. Horas de labor estimadas: {calculatedCosts.recommendedHours} hs.
              </span>
            </div>
          </div>

          {/* Right Column: recommendations */}
          <div className="calc-recommendations-panel">
            <h4>Especialistas Sugeridos</h4>
            <span className="recom-subtitle">Profesionales de ServiLink disponibles para este trabajo:</span>

            <div className="recom-pros-list">
              {matchingPros.length === 0 ? (
                <p className="no-recom-txt">No se encontraron profesionales coincidentes.</p>
              ) : (
                matchingPros.map((pro) => (
                  <div key={pro.id} className="recom-pro-card glass">
                    <img src={pro.avatar} alt={pro.name} className="recom-pro-avatar" />
                    <div className="recom-pro-details">
                      <h5>{pro.name}</h5>
                      <span>Experiencia: {pro.experience} • ★ {pro.rating}</span>
                      
                      <button 
                        className="btn btn-primary btn-recom-contact"
                        onClick={() => handleRecommendClick(pro)}
                      >
                        <span>Contratar con esta Cotización</span>
                        <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
