import React, { useState, useMemo } from 'react';
import { Calculator, CheckCircle2, ChevronRight, DollarSign, HelpCircle } from 'lucide-react';
import './QuoteBuilder.css';

const CATEGORIES = [
  { id: 'Arquitecto', name: 'Arquitectura y Dirección de Obra' },
  { id: 'Carpintero', name: 'Carpintería a Medida' },
  { id: 'Plomero', name: 'Plomería y Cañerías' },
  { id: 'Gasista', name: 'Instalaciones de Gas' },
  { id: 'Electricista', name: 'Electricidad Matriculada' },
  { id: 'Sodero', name: 'Reparto de Soda / Agua' }
];

export default function QuoteBuilder({ professionalsList, onApplyFilters }) {
  const [selectedSpecialty, setSelectedSpecialty] = useState('Electricista');
  const [complexity, setComplexity] = useState('medium'); // low, medium, high
  const [urgency, setUrgency] = useState('normal'); // normal, urgent
  const [materials, setMaterials] = useState('no'); // yes, no
  const [showResult, setShowResult] = useState(false);

  // Calculate dynamic average rate for the selected trade
  const averageRate = useMemo(() => {
    const tradePros = professionalsList.filter(p => p.specialty === selectedSpecialty);
    if (tradePros.length === 0) return 15000; // fallback default average rate
    const sum = tradePros.reduce((acc, p) => acc + p.price, 0);
    return Math.round(sum / tradePros.length);
  }, [selectedSpecialty, professionalsList]);

  // Estimate the job total
  const estimation = useMemo(() => {
    let complexityMultiplier = 1.0;
    if (complexity === 'low') complexityMultiplier = 0.8;
    if (complexity === 'high') complexityMultiplier = 2.5;

    let urgencyMultiplier = urgency === 'urgent' ? 1.4 : 1.0;
    let materialsMultiplier = materials === 'yes' ? 1.35 : 1.0;

    // Base estimated hour count for calculation
    let baseHours = 4; // standard job takes around 4 hours
    if (selectedSpecialty === 'Arquitecto') baseHours = 10; // architecture estimates represent design/consultation packs (e.g. 10 hours)
    if (selectedSpecialty === 'Sodero') baseHours = 1; // delivery represents small units

    const baseCost = averageRate * baseHours * complexityMultiplier * urgencyMultiplier * materialsMultiplier;
    
    return {
      min: Math.round(baseCost * 0.85),
      max: Math.round(baseCost * 1.15)
    };
  }, [averageRate, selectedSpecialty, complexity, urgency, materials]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowResult(true);
  };

  const handleFilterSubmit = () => {
    if (onApplyFilters) {
      // Apply specialty filter and set the slider to twice the hourly rate of the estimate to make sure we include compatible providers
      onApplyFilters(selectedSpecialty, Math.round(averageRate * 1.2));
    }
  };

  return (
    <div className="quote-builder-container glass animate-fade-in">
      <div className="quote-header">
        <div className="quote-title-wrapper">
          <Calculator className="quote-icon text-gradient" size={22} />
          <h2 className="quote-title">Simulador de Presupuestos</h2>
        </div>
        <p className="quote-subtitle">
          Calcula un estimado del costo de tu proyecto basado en las tarifas de mercado actuales de la plataforma.
        </p>
      </div>

      <div className="quote-body-layout">
        {/* Form Inputs */}
        <form onSubmit={handleSubmit} className="quote-form">
          <div className="quote-form-grid">
            {/* Specialty */}
            <div className="form-group">
              <label className="form-label">
                <span>Seleccionar Servicio</span>
              </label>
              <select 
                value={selectedSpecialty}
                onChange={(e) => {
                  setSelectedSpecialty(e.target.value);
                  setShowResult(false);
                }}
                className="filter-select"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            {/* Complexity */}
            <div className="form-group">
              <label className="form-label">
                <span>Complejidad del Trabajo</span>
              </label>
              <div className="complexity-buttons">
                <button
                  type="button"
                  className={`complexity-btn ${complexity === 'low' ? 'active' : ''}`}
                  onClick={() => { setComplexity('low'); setShowResult(false); }}
                >
                  <span>Baja (Reparación)</span>
                </button>
                <button
                  type="button"
                  className={`complexity-btn ${complexity === 'medium' ? 'active' : ''}`}
                  onClick={() => { setComplexity('medium'); setShowResult(false); }}
                >
                  <span>Media (Instalación)</span>
                </button>
                <button
                  type="button"
                  className={`complexity-btn ${complexity === 'high' ? 'active' : ''}`}
                  onClick={() => { setComplexity('high'); setShowResult(false); }}
                >
                  <span>Alta (Refacción)</span>
                </button>
              </div>
            </div>

            {/* Urgency */}
            <div className="form-group">
              <label className="form-label">
                <span>Nivel de Urgencia</span>
              </label>
              <div className="radio-buttons-row">
                <button
                  type="button"
                  className={`urgency-choice ${urgency === 'normal' ? 'active' : ''}`}
                  onClick={() => { setUrgency('normal'); setShowResult(false); }}
                >
                  <span>Normal (Planificado)</span>
                </button>
                <button
                  type="button"
                  className={`urgency-choice urgency-red ${urgency === 'urgent' ? 'active' : ''}`}
                  onClick={() => { setUrgency('urgent'); setShowResult(false); }}
                >
                  <span>Urgente (Urgencias 24h)</span>
                </button>
              </div>
            </div>

            {/* Materials */}
            <div className="form-group">
              <label className="form-label">
                <span>¿Incluye materiales básicos?</span>
              </label>
              <div className="radio-buttons-row">
                <button
                  type="button"
                  className={`materials-choice ${materials === 'no' ? 'active' : ''}`}
                  onClick={() => { setMaterials('no'); setShowResult(false); }}
                >
                  <span>No, solo mano de obra</span>
                </button>
                <button
                  type="button"
                  className={`materials-choice ${materials === 'yes' ? 'active' : ''}`}
                  onClick={() => { setMaterials('yes'); setShowResult(false); }}
                >
                  <span>Sí, materiales básicos</span>
                </button>
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-quote-calc">
            <span>Calcular Presupuesto Estimado</span>
          </button>
        </form>

        {/* Results display panel */}
        <div className="quote-result-panel">
          {!showResult ? (
            <div className="quote-prompt-state">
              <HelpCircle size={40} className="prompt-icon" />
              <h3>Calcula tu presupuesto</h3>
              <p>Completa las opciones del formulario y presiona el botón para generar el rango de tarifa estimado.</p>
            </div>
          ) : (
            <div className="quote-calculated-state animate-fade-in">
              <span className="calculated-label">Presupuesto Estimado Final</span>
              
              <div className="estimate-range-box">
                <span className="estimate-range-value">
                  ${estimation.min.toLocaleString()} - ${estimation.max.toLocaleString()}
                </span>
                <span className="estimate-range-currency">Pesos Argentinos (ARS)</span>
              </div>

              <div className="quote-breakdown-details">
                <div className="breakdown-row">
                  <span>Tarifa de mercado prom. / hr:</span>
                  <strong>${averageRate.toLocaleString()}</strong>
                </div>
                <div className="breakdown-row">
                  <span>Dificultad seleccionada:</span>
                  <strong>{complexity === 'low' ? 'Baja (Mínimo)' : complexity === 'medium' ? 'Media (Estándar)' : 'Alta (Estructuras)'}</strong>
                </div>
                <div className="breakdown-row">
                  <span>Urgencia del servicio:</span>
                  <strong>{urgency === 'urgent' ? '🚨 Emergencia (Recargo)' : '📅 Normal'}</strong>
                </div>
              </div>

              <div className="quote-matching-providers">
                <CheckCircle2 size={16} className="matching-icon" />
                <span>Especialistas disponibles para este presupuesto en tu zona.</span>
              </div>

              <button 
                onClick={handleFilterSubmit} 
                className="btn btn-secondary btn-apply-quote"
              >
                <span>Ver Profesionales Recomendados</span>
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
