import React, { useState } from 'react';
import { ShieldCheck, AlertCircle, RefreshCw, X, CheckCircle, ArrowLeft } from 'lucide-react';
import './SupportTicketModal.css';

export default function SupportTicketModal({ request, onClose, onRefundSuccess }) {
  const [reason, setReason] = useState('no_show'); // no_show, pricing, quality
  const [details, setDetails] = useState('');
  const [step, setStep] = useState(1); // 1: Form, 2: Loading Analysis, 3: Success Resolution
  const [progressMsg, setProgressMsg] = useState('Iniciando mediación...');

  const handleCreateTicket = (e) => {
    e.preventDefault();
    setStep(2);

    // Simulate AI moderator analysis
    const stages = [
      { msg: 'Analizando historial del chat...', delay: 1000 },
      { msg: 'Verificando logs de geolocalización de visita...', delay: 2000 },
      { msg: 'Aplicando Garantía ServiLink y procesando resolución...', delay: 3000 }
    ];

    stages.forEach((stage) => {
      setTimeout(() => {
        setProgressMsg(stage.msg);
        if (stage.delay === 3000) {
          setStep(3);
          if (onRefundSuccess) {
            onRefundSuccess(request.professionalId);
          }
        }
      }, stage.delay);
    });
  };

  const refundAmount = (request.price || 12000) * 4;

  return (
    <div className="support-modal-overlay animate-fade-in">
      <div className="support-modal-card glass animate-scale-up">
        
        {/* Step 1: Form */}
        {step === 1 && (
          <>
            <div className="support-modal-header">
              <div className="support-header-title">
                <AlertCircle size={22} color="#fbbf24" />
                <h3>Centro de Garantía y Reclamos</h3>
              </div>
              <button className="support-close-btn" onClick={onClose}>
                <X size={18} />
              </button>
            </div>

            <p className="support-modal-desc">
              ¿Tuviste algún problema con el servicio brindado por <strong>{request.name}</strong>? Nuestro equipo evaluará el chat de inmediato para mediar en la disputa.
            </p>

            <form onSubmit={handleCreateTicket} className="support-form">
              <div className="form-group">
                <label className="form-label">Motivo del Reclamo</label>
                <select 
                  value={reason} 
                  onChange={(e) => setReason(e.target.value)} 
                  className="filter-select"
                >
                  <option value="no_show">El profesional no asistió al turno</option>
                  <option value="pricing">Cobró recargos excesivos no acordados</option>
                  <option value="quality">Trabajo de mala calidad o inconcluso</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Detalles del inconveniente</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe qué ocurrió para acelerar la resolución..."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="feedback-textarea form-textarea"
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary btn-submit-ticket">
                <span>Enviar a Mediación de ServiLink</span>
              </button>
            </form>
          </>
        )}

        {/* Step 2: Analysis loading */}
        {step === 2 && (
          <div className="support-loading-container">
            <div className="spinner-radar-wrapper">
              <RefreshCw className="spinner-support" size={32} />
            </div>
            <h4>Garantía ServiLink Interviniendo</h4>
            <p className="loading-status-text">{progressMsg}</p>
          </div>
        )}

        {/* Step 3: Success Resolution */}
        {step === 3 && (
          <div className="support-success-container animate-fade-in">
            <div className="support-badge-wrapper">
              <ShieldCheck size={36} className="support-success-icon" />
              <h3>Reclamo Resuelto</h3>
              <p>La disputa ha sido analizada y fallada a tu favor.</p>
            </div>

            <div className="resolution-verdict-box">
              <h4>Veredicto de Soporte:</h4>
              {request.status === 'Finalizado' ? (
                <p>
                  Hemos verificado el incumplimiento. Se ha procesado el <strong>reembolso total de ${refundAmount.toLocaleString()} ARS</strong> a tu tarjeta de crédito y se ha aplicado una penalización en la reputación de {request.name}.
                </p>
              ) : (
                <p>
                  Hemos cancelado la solicitud de servicio con {request.name} de forma segura. El canal de comunicación se ha suspendido y no posees cargos pendientes de pago.
                </p>
              )}
            </div>

            <button onClick={onClose} className="btn btn-primary btn-close-support">
              <span>Aceptar y Cerrar Ticket</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
