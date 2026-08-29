import React from 'react';
import { X, Calendar, ClipboardList, MessageSquare, CreditCard, CheckCircle2, ChevronRight, Receipt } from 'lucide-react';
import './UserDashboard.css';

export default function UserDashboard({ isOpen, onClose, requests, onOpenChat, onPayService, onOpenSupport, onOpenInvoices }) {
  if (!isOpen) return null;

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Visita Agendada': return 'status-badge-blue';
      case 'En Conversación': return 'status-badge-indigo';
      case 'Pendiente de Pago': return 'status-badge-amber';
      case 'Finalizado': return 'status-badge-green';
      case 'Reembolsado': return 'status-badge-red';
      default: return '';
    }
  };

  return (
    <div className="dashboard-drawer-overlay animate-fade-in" onClick={onClose}>
      <div className="dashboard-drawer-content glass animate-slide-left" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="dashboard-drawer-header">
          <div className="dashboard-drawer-title-row">
            <ClipboardList className="dashboard-title-icon text-gradient" size={22} />
            <h2>Mis Solicitudes</h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button 
              className="btn btn-secondary btn-dashboard-invoices"
              onClick={onOpenInvoices}
              title="Ver mis facturas y comprobantes"
              style={{ fontSize: '0.72rem', height: '32px', padding: '0 10px', display: 'flex', gap: '4px', alignItems: 'center' }}
            >
              <Receipt size={13} />
              <span>Facturas</span>
            </button>
            <button className="dashboard-close-btn" onClick={onClose} aria-label="Cerrar solicitudes">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* List */}
        <div className="dashboard-requests-list">
          {requests.length === 0 ? (
            <div className="dashboard-empty-state">
              <ClipboardList size={48} className="empty-state-icon" />
              <h3>No tienes solicitudes activas</h3>
              <p>Aquí verás el historial y estado de todos tus contactos, turnos agendados y cotizaciones.</p>
            </div>
          ) : (
            requests.map((req) => (
              <div key={req.id} className="request-dashboard-card glass">
                <div className="request-card-top">
                  <div className="request-pro-details">
                    <img src={req.avatar} alt={req.name} className="request-pro-avatar" />
                    <div>
                      <h4 className="request-pro-name">{req.name}</h4>
                      <span className="request-pro-specialty">{req.specialty}</span>
                    </div>
                  </div>
                  <span className={`status-badge ${getStatusBadgeClass(req.status)}`}>
                    {req.status}
                  </span>
                </div>

                {req.bookingDate && (
                  <div className="request-card-info-row">
                    <Calendar size={13} className="info-icon" />
                    <span>Visita: <strong>{req.bookingDate}</strong></span>
                  </div>
                )}

                <div className="request-card-footer">
                  <span className="request-card-price">Cotización: <strong>${req.price.toLocaleString()} / hr</strong></span>
                  
                  <div className="request-card-actions" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {/* Support Button (except if already refunded) */}
                    {req.status !== 'Reembolsado' && (
                      <button 
                        className="btn btn-secondary btn-request-support"
                        onClick={() => onOpenSupport(req)}
                        title="Soporte y Garantía"
                        style={{ height: '30px', padding: '0 8px', fontSize: '0.75rem', background: 'rgba(239, 68, 68, 0.05)', borderColor: 'rgba(239, 68, 68, 0.15)', color: '#f87171' }}
                      >
                        Soporte
                      </button>
                    )}

                    {/* Action buttons based on state */}
                    {req.status === 'Pendiente de Pago' ? (
                      <button 
                        className="btn btn-primary btn-request-pay"
                        onClick={() => onPayService(req)}
                      >
                        <CreditCard size={13} />
                        <span>Pagar</span>
                      </button>
                    ) : req.status === 'Finalizado' ? (
                      <div className="request-paid-success">
                        <CheckCircle2 size={13} />
                        <span>Pagado</span>
                      </div>
                    ) : req.status === 'Reembolsado' ? (
                      <div className="request-paid-success" style={{ color: '#ef4444' }}>
                        <CheckCircle2 size={13} />
                        <span>Reembolsado</span>
                      </div>
                    ) : (
                      <button 
                        className="btn btn-secondary btn-request-chat"
                        onClick={() => onOpenChat(req)}
                      >
                        <MessageSquare size={13} />
                        <span>Ver Chat</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
