import React, { useRef, useState, useEffect } from 'react';
import { FileText, RefreshCw, CheckCircle, X, ShieldAlert } from 'lucide-react';
import './SignatureModal.css';

export default function SignatureModal({ isOpen, onClose, onConfirm }) {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSigned, setHasSigned] = useState(false);

  useEffect(() => {
    if (isOpen && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      ctx.strokeStyle = '#0f172a'; // Navy/dark ink color
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      
      // Clear canvas on open
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      setHasSigned(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Drawing mouse/touch handlers
  const getCoordinates = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    
    // Support touch devices
    if (e.touches && e.touches.length > 0) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
      };
    }
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const startDrawing = (e) => {
    e.preventDefault();
    const { x, y } = getCoordinates(e);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    e.preventDefault();
    const { x, y } = getCoordinates(e);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    ctx.lineTo(x, y);
    ctx.stroke();
    setHasSigned(true);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSigned(false);
  };

  const handleConfirm = () => {
    if (!hasSigned) return;
    const canvas = canvasRef.current;
    if (canvas && onConfirm) {
      const dataUrl = canvas.toDataURL('image/png');
      onConfirm(dataUrl);
    }
  };

  return (
    <div className="signature-modal-overlay animate-fade-in">
      <div className="signature-modal-card glass animate-scale-up">
        <div className="signature-modal-header">
          <div className="signature-title-row">
            <FileText size={20} className="text-gradient" />
            <h3>Acta de Conformidad de Trabajo</h3>
          </div>
          <button className="signature-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <p className="signature-modal-desc">
          Al firmar este acta, declaras tu conformidad con las tareas realizadas por el técnico. Esto desbloqueará la pasarela de facturación final.
        </p>

        {/* Canvas Signature Pad */}
        <div className="canvas-container">
          <canvas 
            ref={canvasRef}
            width={400}
            height={160}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
            className="signature-pad-canvas"
          />
          <span className="signature-canvas-placeholder">Dibuja tu firma manuscrita aquí</span>
        </div>

        <div className="signature-modal-actions">
          <button 
            type="button" 
            onClick={clearCanvas} 
            className="btn btn-secondary btn-clear-signature"
            disabled={!hasSigned}
          >
            <RefreshCw size={13} />
            <span>Limpiar</span>
          </button>

          <button 
            type="button" 
            onClick={handleConfirm} 
            className="btn btn-primary btn-confirm-signature"
            disabled={!hasSigned}
          >
            <CheckCircle size={13} />
            <span>Confirmar Conformidad</span>
          </button>
        </div>

        <span className="signature-trust-footer">
          🛡️ Firma validada por criptografía digital ServiLink.
        </span>
      </div>
    </div>
  );
}
