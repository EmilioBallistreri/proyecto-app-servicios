import React, { useState } from 'react';
import { X, Printer, Receipt, Calendar, User, ShieldCheck, Download, AlertTriangle } from 'lucide-react';
import './InvoiceListModal.css';

export default function InvoiceListModal({ isOpen, onClose, requests }) {
  const [activeInvoice, setActiveInvoice] = useState(null);

  if (!isOpen) return null;

  const paidRequests = requests.filter(r => r.status === 'Finalizado' || r.status === 'Reembolsado');

  const handlePrint = () => {
    window.print();
  };

  const getTaxBreakdown = (price) => {
    const total = price * 4;
    const net = Math.round(total / 1.21);
    const vat = total - net;
    return { net, vat, total };
  };

  return (
    <div className="invoice-modal-overlay animate-fade-in">
      <div className={`invoice-modal-card glass animate-scale-up ${activeInvoice ? 'split-view' : ''}`}>
        
        {/* Left Side: Invoice List */}
        <div className="invoice-list-side">
          <div className="invoice-modal-header">
            <div className="invoice-header-title">
              <Receipt size={20} className="text-gradient" />
              <h3>Historial de Facturas</h3>
            </div>
            {!activeInvoice && (
              <button className="invoice-close-btn" onClick={onClose}>
                <X size={18} />
              </button>
            )}
          </div>

          <div className="invoice-list-scroll">
            {paidRequests.length === 0 ? (
              <div className="invoice-empty-state">
                <Receipt size={32} />
                <p>No tienes facturas disponibles.</p>
                <span>Los comprobantes aparecerán aquí una vez que completes el pago de tus servicios.</span>
              </div>
            ) : (
              paidRequests.map((req) => {
                const isRefunded = req.status === 'Reembolsado';
                return (
                  <button 
                    key={req.id} 
                    className={`invoice-list-item glass ${activeInvoice?.id === req.id ? 'active' : ''}`}
                    onClick={() => setActiveInvoice(req)}
                  >
                    <div className="invoice-item-header">
                      <span className="invoice-number-tag">FAC-00{req.id.toString().slice(-4)}</span>
                      <span className={`invoice-status-tag ${isRefunded ? 'refunded' : 'paid'}`}>
                        {isRefunded ? 'Reembolsada' : 'Abonada'}
                      </span>
                    </div>
                    <div className="invoice-item-body">
                      <h4>{req.name}</h4>
                      <span>{req.specialty} • {req.date}</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Side: Invoice Detail Preview */}
        {activeInvoice && (
          <div className="invoice-preview-side animate-fade-in">
            <div className="preview-header-bar">
              <button 
                className="btn btn-secondary btn-print-invoice"
                onClick={handlePrint}
              >
                <Printer size={14} />
                <span>Imprimir / PDF</span>
              </button>
              <button className="invoice-close-btn" onClick={() => setActiveInvoice(null)}>
                <X size={18} />
              </button>
            </div>

            {/* Printable Invoice Page */}
            <div className="printable-invoice-wrapper" id="printable-invoice">
              <div className="invoice-brand-row">
                <div>
                  <h2 className="invoice-logo">Servi<span>Link</span></h2>
                  <span className="invoice-company-details">ServiLink S.A. • CUIT: 30-71829304-9</span>
                </div>
                <div className="invoice-meta-right">
                  <h3 className="invoice-title-label">FACTURA B</h3>
                  <span>Nº 0001-0000{activeInvoice.id.toString().slice(-4)}</span>
                  <span>Fecha: {activeInvoice.date}</span>
                </div>
              </div>

              <div className="invoice-divider"></div>

              {/* Client and Provider rows */}
              <div className="invoice-parties-grid">
                <div>
                  <span className="party-title">EMISOR:</span>
                  <h4>{activeInvoice.name}</h4>
                  <span>Rubro: {activeInvoice.specialty}</span>
                  <span>Servicio verificado por ServiLink</span>
                </div>
                <div>
                  <span className="party-title">RECEPTOR:</span>
                  <h4>Usuario Final</h4>
                  <span>Consumidor Final</span>
                  <span>Ubicación: Córdoba, Argentina</span>
                </div>
              </div>

              <div className="invoice-divider"></div>

              {/* Items Table */}
              <table className="invoice-items-table">
                <thead>
                  <tr>
                    <th>Descripción de Tareas</th>
                    <th className="txt-right">Cant.</th>
                    <th className="txt-right">Unitario</th>
                    <th className="txt-right">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      Servicio Técnico Profesional - Visita de diagnóstico y mano de obra ({activeInvoice.specialty})
                      {activeInvoice.bookingDate && <div className="item-sub-desc">Agendado: {activeInvoice.bookingDate}</div>}
                    </td>
                    <td className="txt-right">4 hs</td>
                    <td className="txt-right">${activeInvoice.price.toLocaleString()}</td>
                    <td className="txt-right">${(activeInvoice.price * 4).toLocaleString()}</td>
                  </tr>
                </tbody>
              </table>

              <div className="invoice-divider" style={{ marginTop: '24px' }}></div>

              {/* Totals */}
              <div className="invoice-totals-section">
                <div className="invoice-totals-card">
                  <div className="total-row">
                    <span>Subtotal Neto:</span>
                    <span>${getTaxBreakdown(activeInvoice.price).net.toLocaleString()}</span>
                  </div>
                  <div className="total-row">
                    <span>IVA (21%):</span>
                    <span>${getTaxBreakdown(activeInvoice.price).vat.toLocaleString()}</span>
                  </div>
                  <div className="total-row grand-total">
                    <span>Total A Pagar:</span>
                    <span>${getTaxBreakdown(activeInvoice.price).total.toLocaleString()} ARS</span>
                  </div>
                </div>
              </div>

              {/* Signature Stamps */}
              {activeInvoice.signature && (
                <div className="invoice-signature-stamp-row">
                  <div className="signature-stamp">
                    <span className="stamp-label">Conformidad de Trabajo Digital:</span>
                    <img src={activeInvoice.signature} alt="Firma del Cliente" className="stamp-img" />
                    <span className="stamp-details">Firma validada el {activeInvoice.date}</span>
                  </div>
                </div>
              )}

              {/* Refund stamp */}
              {activeInvoice.status === 'Reembolsado' && (
                <div className="invoice-refund-stamp animate-pulse-glow">
                  <AlertTriangle size={18} />
                  <span>FACTURA ANULADA - REEMBOLSADA POR DISPUTA DE GARANTÍA</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
