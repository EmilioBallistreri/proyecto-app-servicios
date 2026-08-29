import React, { useState, useEffect, useRef } from 'react';
import { Send, MapPin, CheckCheck, Smile, Star, CreditCard } from 'lucide-react';
import './ChatWindow.css';

// Context-aware auto replies based on specialty
const AUTO_RESPONSES = {
  'Arquitecto': [
    "¡Hola! Gracias por contactarme. Estuve revisando tu solicitud. ¿Te vendría bien que agendemos una llamada rápida por Zoom mañana para definir el alcance del diseño?",
    "Perfecto, para las obras de remodelación me gusta armar primero un boceto 3D preliminar. ¿Tenés fotos o croquis del estado actual del espacio?",
    "¡Excelente! Creo que tenemos una base sólida para iniciar. Acabo de marcar esta cotización inicial como resuelta en la app. ¿Podrías dejarme una breve calificación del asesoramiento?"
  ],
  'Carpintero': [
    "¡Hola, cómo va! Recibí tu consulta para el trabajo a medida. ¿De casualidad tenés las medidas aproximadas del espacio o algún diseño/foto de Pinterest como referencia?",
    "Excelente. Trabajo mucho con melamina sobre MDF de 18mm y maderas macizas como petiribí o paraíso. Para darte un presupuesto exacto, ¿te parece si paso a medir esta semana?",
    "¡Buenísimo! Ya agendé la visita técnica para definir detalles. Te marqué la consulta como resuelta. ¿Me dejás una calificación por la atención?"
  ],
  'Plomero': [
    "¡Buenas! Recibí tu solicitud por la filtración. Para poder llevar los repuestos correctos, ¿podrías enviarme por acá una foto o video del sector donde pierde agua?",
    "Perfecto, se ve que es un problema en la junta o el codo de termofusión. Si es urgente, puedo pasar mañana temprano entre las 8 y las 10 am.",
    "¡Listo, coordinado! Dejé la orden agendada en la plataforma. ¿Serías tan amable de calificarme por la rapidez del contacto inicial?"
  ],
  'Gasista': [
    "Hola, ¿cómo estás? Por tratarse de una instalación de gas, es primordial la seguridad. ¿Sentís olor a gas o es solo para colocar/declarar un artefacto nuevo?",
    "Entendido. Al ser matriculado, puedo realizar la habilitación y las pruebas correspondientes de hermeticidad con columna de agua. Pasaría mañana mismo.",
    "¡Coordinado! Ya agendé la inspección. Para finalizar la solicitud inicial en ServiLink, ¿podrías dejarme una reseña rápida?"
  ],
  'Sodero': [
    "¡Hola! ¿Qué tal? Buenísimo tu pedido. En tu zona realizamos el reparto los días martes y jueves por la mañana. ¿Te vendría bien que pasemos este próximo día de reparto?",
    "Perfecto. El cajón de 6 sifones retornables de vidrio cuesta $5.500. Te dejamos los envases llenos y la próxima retiramos los vacíos.",
    "¡Perfecto! Ya estás agendado en la hoja de ruta. Marqué el pedido inicial como confirmado. ¿Te molestaría dejar una valoración rápida de la atención?"
  ],
  'Electricista': [
    "¡Hola! Qué tal. Recibí el detalle de tu instalación. Para ese trabajo, ¿el tablero principal cuenta con disyuntor y llaves térmicas individuales, o hay que adecuarlos?",
    "Perfecto. Es muy importante sectorizar las fases para evitar sobrecargas. Puedo pasarte un presupuesto por el cableado general si me confirmas la cantidad de bocas (tomas y luces).",
    "¡Genial! Presupuesto estimado agendado. Cerramos el ticket inicial en ServiLink. ¿Me dejarías una calificacion para puntuar la respuesta?"
  ],
  'default': [
    "¡Hola! Muchas gracias por ponerte en contacto conmigo. Recibí tu solicitud y me interesa mucho el trabajo.",
    "Entendido. Me gustaría pasar a ver el lugar para darte un presupuesto más preciso y sin cargo. ¿Qué día y horario te queda cómodo?",
    "¡Excelente! Coordinado. Cerramos la consulta en la aplicación. ¿Podrías dejarme una calificación por el contacto?"
  ]
};

export default function ChatWindow({ professional, initialMessage, userName, onAddReview, booking, onStartPayment, isPaid, onStartSignature, requestSignature }) {
  const [messages, setMessages] = useState(() => {
    const initial = [];
    if (booking) {
      initial.push({
        id: 'booking-card',
        sender: 'system',
        text: `📅 Turno Agendado: Visita técnica confirmada en ${professional.location} para el día ${booking.date} a las ${booking.time.split(' ')[0]}hs.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }
    initial.push({
      id: 1,
      sender: 'professional',
      text: booking 
        ? `¡Hola ${userName}! Ya dejé agendada nuestra visita en tu domicilio el día ${booking.date} a las ${booking.time.split(' ')[0]}hs. ¿Querés comentarme más detalles del trabajo?`
        : `¡Hola ${userName}! Recibí tu solicitud sobre "${initialMessage}". ¿Cómo estás?`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    return initial;
  });
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [replyIndex, setReplyIndex] = useState(0);
  
  // Feedback flow states
  const [showFeedbackBtn, setShowFeedbackBtn] = useState(false);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);
  const [formRating, setFormRating] = useState(5);
  const [formComment, setFormComment] = useState('');
  const [isFeedbackDone, setIsFeedbackDone] = useState(false);

  const chatEndRef = useRef(null);

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, showFeedbackBtn, showFeedbackForm, isFeedbackDone]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    // 1. Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // 2. Trigger simulated response
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      
      const responses = AUTO_RESPONSES[professional.specialty] || AUTO_RESPONSES['default'];
      const responseText = responses[replyIndex % responses.length];
      
      const proMsg = {
        id: Date.now() + 1,
        sender: 'professional',
        text: responseText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, proMsg]);
      
      // If the professional has sent their 3rd response, trigger the feedback button
      if (replyIndex === 2) {
        setTimeout(() => {
          setShowFeedbackBtn(true);
        }, 1000);
      }

      setReplyIndex(prev => prev + 1);
    }, 2000);
  };

  const handleSubmitFeedback = (e) => {
    e.preventDefault();
    if (onAddReview) {
      onAddReview(professional.id, {
        rating: formRating,
        comment: formComment || "Excelente servicio, muy recomendado.",
        author: userName || "Usuario Anónimo",
        date: new Date().toLocaleDateString('es-AR', { day: 'numeric', month: 'short', year: 'numeric' })
      });
    }

    setIsFeedbackDone(true);
    setShowFeedbackForm(false);

    // Add confirmation system message to the chat
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 5,
        sender: 'system',
        text: "Calificación enviada con éxito. ¡Gracias por ayudarnos a mantener la calidad en ServiLink!",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 500);

    // Add budget invoice message to the chat
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 10,
        sender: 'system',
        text: `💸 Presupuesto final de obra emitido por un total de $${(professional.price * 4).toLocaleString()} ARS correspondientes a 4 horas de servicio técnico. Ya puedes realizar el pago seguro en línea.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1800);
  };

  return (
    <div className="chat-window-container animate-fade-in">
      {/* Mini Profile Header */}
      <div className="chat-profile-header">
        <div className="chat-profile-info">
          <div className="chat-avatar-wrapper">
            <img 
              src={professional.avatar} 
              alt={professional.name} 
              className="chat-header-avatar"
            />
            <span className="chat-status-dot online"></span>
          </div>
          <div className="chat-header-details">
            <h4 className="chat-header-name">{professional.name}</h4>
            <span className="chat-header-specialty">{professional.specialty}</span>
          </div>
        </div>
        <div className="chat-header-location">
          <MapPin size={12} />
          <span>{professional.location}</span>
        </div>
      </div>

      {/* Messages area */}
      <div className="chat-messages-area">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`chat-bubble-row ${msg.sender === 'user' ? 'user-row' : msg.sender === 'system' ? 'system-row' : 'pro-row'}`}
          >
            <div className="chat-bubble animate-fade-in">
              <p className="bubble-text">{msg.text}</p>
              <div className="bubble-meta">
                <span className="bubble-time">{msg.time}</span>
                {msg.sender === 'user' && <CheckCheck size={12} className="check-icon" />}
              </div>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="chat-bubble-row pro-row">
            <div className="chat-bubble typing-bubble">
              <span className="typing-label">{professional.name.split(' ')[1] || professional.name} está escribiendo</span>
              <div className="typing-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}

        {/* Feedback Button Bubble */}
        {showFeedbackBtn && !showFeedbackForm && !isFeedbackDone && (
          <div className="chat-bubble-row system-row">
            <div className="chat-bubble system-bubble feedback-trigger-bubble animate-fade-in">
              <Star size={24} className="star-trigger-icon" />
              <h4>¿Trabajo Terminado?</h4>
              <p>Califica el servicio brindado por {professional.name} para finalizar.</p>
              <button 
                className="btn btn-primary btn-feedback-start"
                onClick={() => {
                  setShowFeedbackForm(true);
                  setShowFeedbackBtn(false);
                }}
              >
                Calificar Servicio
              </button>
            </div>
          </div>
        )}

        {/* Feedback Form Card */}
        {showFeedbackForm && (
          <div className="chat-bubble-row system-row">
            <form onSubmit={handleSubmitFeedback} className="chat-bubble system-bubble feedback-form-bubble animate-fade-in">
              <h4>Califica a {professional.name}</h4>
              
              {/* Star selector */}
              <div className="star-rating-selector">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`star-select-btn ${(hoverRating || formRating) >= star ? 'active' : ''}`}
                    onClick={() => setFormRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    <Star size={24} fill={(hoverRating || formRating) >= star ? '#fbbf24' : 'none'} />
                  </button>
                ))}
              </div>

              <textarea
                required
                rows={3}
                placeholder="Escribe una breve opinión sobre el servicio..."
                value={formComment}
                onChange={(e) => setFormComment(e.target.value)}
                className="feedback-textarea form-textarea"
              ></textarea>

              <button type="submit" className="btn btn-primary btn-submit-feedback">
                Enviar Calificación
              </button>
            </form>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input bar */}
      {!isFeedbackDone ? (
        <form onSubmit={handleSendMessage} className="chat-input-bar">
          <button type="button" className="chat-emoji-btn" title="Insertar emoji">
            <Smile size={20} />
          </button>
          <input 
            type="text" 
            placeholder="Escribe un mensaje aquí..." 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="chat-input-field"
            disabled={isTyping || showFeedbackForm}
          />
          <button 
            type="submit" 
            className="btn btn-primary chat-send-btn"
            disabled={!inputText.trim() || isTyping || showFeedbackForm}
          >
            <Send size={16} />
          </button>
        </form>
      ) : !isPaid ? (
        <div className="chat-closed-bar payment-bar animate-fade-in" style={{ background: 'rgba(99, 102, 241, 0.08)', borderTop: '1px solid rgba(99, 102, 241, 0.2)', display: 'flex', gap: '16px', padding: '0 20px', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: 'var(--text-primary)', fontSize: '0.85rem' }}>Total: <strong>${(professional.price * 4).toLocaleString()}</strong></span>
          {!requestSignature ? (
            <button 
              onClick={() => onStartSignature(professional)}
              className="btn btn-secondary animate-heartbeat"
              style={{ height: '34px', fontSize: '0.8rem', padding: '0 14px', background: 'rgba(167, 139, 250, 0.1)', borderColor: 'rgba(167, 139, 250, 0.3)', color: '#c084fc', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <span>✍️ Firmar Conformidad</span>
            </button>
          ) : (
            <button 
              onClick={() => onStartPayment(professional)}
              className="btn btn-primary animate-heartbeat"
              style={{ height: '34px', fontSize: '0.8rem', padding: '0 14px', background: 'var(--gradient-brand)', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <CreditCard size={13} />
              <span>Pagar Servicio</span>
            </button>
          )}
        </div>
      ) : (
        <div className="chat-closed-bar animate-fade-in" style={{ background: 'rgba(16, 185, 129, 0.08)', borderTop: '1px solid rgba(16, 185, 129, 0.2)' }}>
          <span>✅ Comprobante de pago confirmado. ¡Trabajo Finalizado!</span>
        </div>
      )}
    </div>
  );
}
