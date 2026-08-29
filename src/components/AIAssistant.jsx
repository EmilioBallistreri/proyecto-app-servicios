import React, { useState, useEffect, useRef } from 'react';
import { Bot, X, Send, Sparkles, MessageSquare } from 'lucide-react';
import './AIAssistant.css';

// Keyword rules mapping for diagnostic
const RULES = [
  { keywords: ['caño', 'gotera', 'agua', 'humedad', 'filtracion', 'grifo', 'bomba', 'inodoro', 'plomero', 'bidet', 'pileta', 'perdida'], trade: 'Plomero', text: 'Plomería y Cañerías' },
  { keywords: ['luz', 'termica', 'cortocircuito', 'enchufe', 'cable', 'apagon', 'toma', 'disyuntor', 'electricista', 'llave', 'fase', 'tension'], trade: 'Electricista', text: 'Electricidad Matriculada' },
  { keywords: ['madera', 'mueble', 'mesa', 'estante', 'puerta', 'placard', 'silla', 'cajon', 'alacena', 'carpintero'], trade: 'Carpintero', text: 'Carpintería a Medida' },
  { keywords: ['gas', 'estufa', 'cocina', 'horno', 'calefon', 'termotanque', 'olor', 'matriculado', 'gasista'], trade: 'Gasista', text: 'Instalaciones de Gas' },
  { keywords: ['sifon', 'sifones', 'soda', 'reparto', 'sodero', 'cajon de soda'], trade: 'Sodero', text: 'Reparto de Soda' },
  { keywords: ['obra', 'diseño', 'plano', 'planos', 'remodelacion', 'casa', 'arquitecto', 'direccion', 'fachada', 'construccion'], trade: 'Arquitecto', text: 'Arquitectura y Obra' }
];

export default function AIAssistant({ onRecommendTrade }) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: '¡Hola! Soy ServiBot, tu asistente inteligente de ServiLink. 🛠️ Contame qué problema tenés en tu casa y te ayudo a encontrar al especialista indicado.'
    }
  ]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: inputText
    };

    setMessages(prev => [...prev, userMsg]);
    const query = inputText.toLowerCase();
    setInputText('');
    setIsTyping(true);

    // AI diagnosis simulation based on keywords
    setTimeout(() => {
      setIsTyping(false);
      
      let matchedTrade = null;
      
      for (const rule of RULES) {
        if (rule.keywords.some(keyword => query.includes(keyword))) {
          matchedTrade = rule;
          break;
        }
      }

      let botResponse = {};
      
      if (matchedTrade) {
        botResponse = {
          id: Date.now() + 1,
          sender: 'bot',
          text: `Entendido. Por lo que me comentas, el problema requiere un especialista en ${matchedTrade.text}. ¿Te gustaría que busquemos profesionales calificados en este rubro?`,
          action: {
            label: `Buscar ${matchedTrade.trade}s Cerca`,
            trade: matchedTrade.trade
          }
        };
      } else {
        botResponse = {
          id: Date.now() + 1,
          sender: 'bot',
          text: 'Entiendo tu consulta, pero no logré identificar con precisión el oficio requerido. ¿Podrías darme más detalles? (Ej: "pierde agua el calefón", "se me quemó un enchufe").'
        };
      }

      setMessages(prev => [...prev, botResponse]);
    }, 1500);
  };

  const handleActionClick = (trade) => {
    if (onRecommendTrade) {
      onRecommendTrade(trade, 999999); // sets categories and raises price maximum to show all matches
      setIsOpen(false);
    }
  };

  return (
    <div className="ai-assistant-wrapper">
      {/* Floating launcher Button */}
      {!isOpen && (
        <button 
          className="ai-launcher-btn animate-heartbeat" 
          onClick={() => setIsOpen(true)}
          title="Consultar a ServiBot"
        >
          <Bot size={24} />
          <span className="ai-launcher-glow"></span>
        </button>
      )}

      {/* Floating Chat Container */}
      {isOpen && (
        <div className="ai-chat-container glass animate-fade-in">
          {/* Header */}
          <div className="ai-chat-header">
            <div className="ai-bot-identity">
              <div className="ai-bot-avatar">
                <Bot size={18} />
                <span className="online-indicator"></span>
              </div>
              <div>
                <h4>ServiBot AI</h4>
                <span className="ai-tagline">Soporte Inteligente</span>
              </div>
            </div>
            <button className="ai-close-btn" onClick={() => setIsOpen(false)}>
              <X size={16} />
            </button>
          </div>

          {/* Messages */}
          <div className="ai-messages-area">
            {messages.map((msg) => (
              <div key={msg.id} className={`ai-bubble-row ${msg.sender === 'user' ? 'user' : 'bot'}`}>
                <div className="ai-bubble animate-fade-in">
                  <p>{msg.text}</p>
                  
                  {msg.action && (
                    <button 
                      className="btn btn-primary btn-ai-action"
                      onClick={() => handleActionClick(msg.action.trade)}
                    >
                      <Sparkles size={12} />
                      <span>{msg.action.label}</span>
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="ai-bubble-row bot">
                <div className="ai-bubble ai-typing-bubble">
                  <div className="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input form */}
          <form onSubmit={handleSendMessage} className="ai-chat-input-bar">
            <input 
              type="text"
              placeholder="Describe tu problema aquí..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="chat-input-field ai-input-field"
              disabled={isTyping}
            />
            <button 
              type="submit" 
              className="btn btn-primary ai-send-btn"
              disabled={!inputText.trim() || isTyping}
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
