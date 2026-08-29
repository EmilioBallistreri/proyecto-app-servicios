import React from 'react';
import { X, Heart, Trash2, MessageSquare, Briefcase } from 'lucide-react';
import './FavoritesDrawer.css';

export default function FavoritesDrawer({ 
  isOpen, 
  onClose, 
  favoritesList, 
  onRemoveFavorite, 
  onContact 
}) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop overlay */}
      <div className="drawer-overlay" onClick={onClose}></div>
      
      {/* Drawer panel */}
      <div className="drawer-content glass animate-slide-in">
        <div className="drawer-header">
          <div className="drawer-title-row">
            <Heart size={20} className="heart-icon active" fill="#f43f5e" color="#f43f5e" />
            <h2 className="drawer-title">Mis Guardados</h2>
          </div>
          <button className="drawer-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {favoritesList.length === 0 ? (
            <div className="empty-favorites animate-fade-in">
              <div className="empty-icon-wrapper">
                <Heart size={36} className="empty-heart-icon" />
              </div>
              <h3>Tu lista está vacía</h3>
              <p>Explora el directorio y haz clic en el icono de corazón de los profesionales que te interesen para guardarlos aquí.</p>
              <button className="btn btn-primary" onClick={onClose}>
                Explorar Profesionales
              </button>
            </div>
          ) : (
            <div className="favorites-list">
              {favoritesList.map((prof) => (
                <div key={prof.id} className="fav-item glass animate-fade-in">
                  <div className="fav-item-info">
                    <img 
                      src={prof.avatar} 
                      alt={prof.name} 
                      className="fav-item-avatar"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200';
                      }}
                    />
                    <div className="fav-item-text">
                      <span className="fav-item-specialty">{prof.specialty}</span>
                      <h4 className="fav-item-name">{prof.name}</h4>
                      <span className="fav-item-price">${prof.price.toLocaleString()} / hr</span>
                    </div>
                  </div>
                  
                  <div className="fav-item-actions">
                    <button 
                      className="btn btn-secondary btn-fav-contact"
                      onClick={() => {
                        onContact(prof);
                        onClose(); // Auto close drawer when modal opens
                      }}
                      title="Contactar profesional"
                    >
                      <MessageSquare size={14} />
                      <span>Contactar</span>
                    </button>
                    
                    <button 
                      className="fav-remove-btn"
                      onClick={() => onRemoveFavorite(prof.id)}
                      title="Eliminar de guardados"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
