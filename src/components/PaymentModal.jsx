import React, { useState, useMemo } from 'react';
import { CreditCard, ShieldCheck, Printer, CheckCircle, X, Download } from 'lucide-react';
import './PaymentModal.css';

export default function PaymentModal({ request, onClose, onPaymentSuccess, walletBalance = 0 }) {
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [isFlipped, setIsFlipped] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [useWallet, setUseWallet] = useState(false);
  const [invoiceId] = useState(() => 'SL-' + Math.floor(100000 + Math.random() * 900000));

  // Card formatting helpers
  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    value = value.substring(0, 16);
    const matches = value.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setCardNumber(parts.join(' '));
    } else {
      setCardNumber(value);
    }
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 2) {
      setCardExpiry(value.substring(0, 2) + '/' + value.substring(2, 4));
    } else {
      setCardExpiry(value);
    }
  };

  const totalAmount = (request.price || 12000) * 4;

  const walletDiscount = useMemo(() => {
    return useWallet ? Math.min(walletBalance, totalAmount) : 0;
  }, [useWallet, walletBalance, totalAmount]);

  const finalAmount = useMemo(() => {
    return totalAmount - walletDiscount;
  }, [totalAmount, walletDiscount]);

  const handlePay = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate bank transaction gateway processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      if (onPaymentSuccess) {
        onPaymentSuccess(request.professionalId || request.id, finalAmount, walletDiscount);
      }
    }, 2500);
  };

  return (
    <div className="payment-modal-overlay animate-fade-in">
      <div className="payment-modal-card glass animate-scale-up">
        <button className="payment-close-btn" onClick={onClose} aria-label="Cerrar pasarela">
          <X size={18} />
        </button>

        {!isSuccess ? (
          <>
            <div className="payment-header">
              <div className="payment-title-row">
                <CreditCard className="text-gradient" size={22} />
                <h3>Pasarela de Pago Segura</h3>
              </div>
              <p>Completá los datos de tu tarjeta para abonar el servicio de <strong>{request.name}</strong>.</p>
            </div>

            {/* Interactive 3D Card Display */}
            <div className="card-3d-wrapper">
              <div className={`card-3d-inner ${isFlipped ? 'flipped' : ''}`}>
                
                {/* Front Side */}
                <div className="card-3d-front glass">
                  <div className="card-front-header">
                    <span className="card-chip"></span>
                    <span className="card-brand-name">ServiLink Pay</span>
                  </div>
                  <div className="card-number-display">
                    {cardNumber || '•••• •••• •••• ••••'}
                  </div>
                  <div className="card-front-footer">
                    <div className="card-holder-display">
                      <span className="card-label">TITULAR</span>
                      <span className="card-val">{cardName.toUpperCase() || 'NOMBRE APELLIDO'}</span>
                    </div>
                    <div className="card-expiry-display">
                      <span className="card-label">VENCE</span>
                      <span className="card-val">{cardExpiry || 'MM/AA'}</span>
                    </div>
                  </div>
                </div>

                {/* Back Side */}
                <div className="card-3d-back glass">
                  <div className="card-magnetic-strip"></div>
                  <div className="card-back-cvc-row">
                    <div className="card-signature-strip"></div>
                    <div className="card-cvc-display">{cardCvc || '•••'}</div>
                  </div>
                  <div className="card-back-footer">
                    <span>Transacción protegida por ServiLink Trust</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Checkout Form */}
            <form onSubmit={handlePay} className="payment-form">
              <div className="form-group">
                <label className="form-label">Nombre del Titular</label>
                <input 
                  type="text"
                  required
                  placeholder="Como figura en la tarjeta"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  className="filter-select"
                  onFocus={() => setIsFlipped(false)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Número de Tarjeta</label>
                <input 
                  type="text"
                  required
                  placeholder="0000 0000 0000 0000"
                  value={cardNumber}
                  onChange={handleCardNumberChange}
                  className="filter-select"
                  onFocus={() => setIsFlipped(false)}
                />
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Vencimiento</label>
                  <input 
                    type="text"
                    required
                    placeholder="MM/AA"
                    value={cardExpiry}
                    onChange={handleExpiryChange}
                    className="filter-select"
                    onFocus={() => setIsFlipped(false)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Código CVC</label>
                  <input 
                    type="password"
                    required
                    maxLength={3}
                    placeholder="123"
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, ''))}
                    className="filter-select"
                    onFocus={() => setIsFlipped(true)}
                    onBlur={() => setIsFlipped(false)}
                  />
                </div>
              </div>

              {/* Wallet and Cashback discount triggers */}
              {walletBalance > 0 && (
                <div className="wallet-checkbox-container" style={{ margin: '14px 0', display: 'flex', alignItems: 'center', gap: '8px', padding: '10px', borderRadius: '6px', background: 'rgba(251,191,36,0.06)', border: '1px solid rgba(251,191,36,0.2)', fontSize: '0.8rem', color: '#fbbf24', textAlign: 'left' }}>
                  <input 
                    type="checkbox" 
                    id="use-wallet-cb"
                    checked={useWallet}
                    onChange={(e) => setUseWallet(e.target.checked)}
                    style={{ cursor: 'pointer' }}
                  />
                  <label htmlFor="use-wallet-cb" style={{ cursor: 'pointer', fontWeight: '700' }}>
                    Aplicar saldo de Billetera: -${Math.min(walletBalance, totalAmount).toLocaleString()} ARS
                  </label>
                </div>
              )}

              <button type="submit" className="btn btn-primary btn-pay-submit" disabled={isProcessing}>
                {isProcessing ? (
                  <>
                    <ShieldCheck className="spinner" size={16} />
                    <span>Procesando pago seguro...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck size={16} />
                    <span>Confirmar Pago de ${finalAmount.toLocaleString()} ARS</span>
                  </>
                )}
              </button>
            </form>

            <span className="security-footer">
              🔒 Conexión encriptada SSL de 256 bits. ServiLink no almacena los datos de tu tarjeta.
            </span>
          </>
        ) : (
          <>
            {/* Commercial Invoice Comprobante layout */}
            <div className="invoice-header">
              <CheckCircle size={32} className="invoice-success-icon" />
              <h3>¡Pago Confirmado!</h3>
              <p>Tu comprobante de pago digital ha sido emitido con éxito y recibirás 5% de Cashback.</p>
            </div>

            <div className="digital-receipt">
              <div className="receipt-banner">COMPROBANTE DE PAGO</div>
              
              <div className="receipt-meta">
                <div className="receipt-meta-col">
                  <span>Factura Nro:</span>
                  <strong>{invoiceId}</strong>
                </div>
                <div className="receipt-meta-col">
                  <span>Fecha:</span>
                  <strong>{new Date().toLocaleDateString('es-AR')}</strong>
                </div>
              </div>

              <div className="receipt-billing-details">
                <div className="receipt-row">
                  <span>Proveedor de Servicio:</span>
                  <strong>{request.name}</strong>
                </div>
                <div className="receipt-row">
                  <span>Rubro Especializado:</span>
                  <strong>{request.specialty}</strong>
                </div>
                <div className="receipt-row">
                  <span>Ubicación de Trabajo:</span>
                  <strong>{request.location}</strong>
                </div>
                <div className="receipt-row">
                  <span>Medio de Pago:</span>
                  <strong>Tarjeta Visa Débito (•••• {cardNumber.slice(-4) || '4321'})</strong>
                </div>
              </div>

              <div className="receipt-pricing-breakdown">
                <div className="receipt-price-row">
                  <span>Mano de Obra (4hs):</span>
                  <span>${totalAmount.toLocaleString()} ARS</span>
                </div>
                
                {walletDiscount > 0 && (
                  <div className="receipt-price-row" style={{ color: '#fbbf24' }}>
                    <span>Descuento de Billetera:</span>
                    <span>-${walletDiscount.toLocaleString()} ARS</span>
                  </div>
                )}

                <div className="receipt-price-row">
                  <span>Tasas de Plataforma ServiLink:</span>
                  <span>$0 ARS (Bonificado)</span>
                </div>
                <div className="receipt-price-divider"></div>
                <div className="receipt-price-row total-row">
                  <span>TOTAL ABONADO:</span>
                  <span className="total-highlight">${finalAmount.toLocaleString()} ARS</span>
                </div>
              </div>

              {/* Digital signature conform stamp */}
              {request.signature && (
                <div className="receipt-signature-row" style={{ marginTop: '14px', display: 'flex', justifyContent: 'flex-end', borderTop: '1px dashed rgba(255,255,255,0.05)', paddingTop: '10px' }}>
                  <div style={{ textAlign: 'center', fontSize: '0.7rem', color: '#94a3b8' }}>
                    <span style={{ display: 'block', marginBottom: '2px', fontWeight: 'bold' }}>Conformidad del Cliente:</span>
                    <img src={request.signature} alt="Firma del cliente" style={{ height: '32px', objectFit: 'contain', filter: 'invert(1)' }} />
                  </div>
                </div>
              )}
            </div>

            <div className="invoice-actions">
              <button 
                onClick={() => {
                  window.print();
                }} 
                className="btn btn-secondary btn-invoice-print"
              >
                <Printer size={15} />
                <span>Imprimir / PDF</span>
              </button>
              
              <button 
                onClick={onClose} 
                className="btn btn-primary btn-invoice-close"
              >
                <span>Finalizar y Cerrar</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
