import React from 'react';
import { Briefcase, Sparkles, LogIn, Heart, Sun, Moon, ClipboardList, Coins } from 'lucide-react';
import './Header.css';

export default function Header({ 
  favoritesCount, 
  onOpenFavorites, 
  onOpenRegister, 
  theme, 
  onToggleTheme, 
  requestsCount, 
  onOpenDashboard, 
  onOpenSOS, 
  walletBalance = 0, 
  serviPoints = 0, 
  onOpenCalculator 
}) {
  return (
    <header className="header glass">
      <div className="container header-container">
        
        {/* Logo Branding */}
        <div className="logo-section">
          <div className="logo-icon-wrapper">
            <Briefcase className="logo-icon text-gradient" size={20} />
            <Sparkles className="logo-sparkle" size={10} />
          </div>
          <span className="logo-text">Servi<span className="text-gradient">Link</span></span>
        </div>

        {/* Central Nav Links */}
        <nav className="nav-links">
          <a href="#explore" className="nav-link active">Explorar</a>
          <a href="#how-it-works" className="nav-link">¿Cómo funciona?</a>
          <button onClick={onOpenCalculator} className="nav-link nav-link-btn">
            Calculador
          </button>
          <a href="#about" className="nav-link">Nosotros</a>
        </nav>

        {/* Actions Segment */}
        <div className="header-actions">
          
          {/* Wallet Balance Badge */}
          <div className="header-wallet-badge" title="Monedero ServiClub - Saldo y Puntos acumulados">
            <Coins size={14} className="wallet-gold-icon" />
            <span className="wallet-amount">${walletBalance.toLocaleString()}</span>
            <span className="points-divider">|</span>
            <span className="wallet-pts-tag">{serviPoints} pts</span>
          </div>

          {/* Unified Tool Icons Group */}
          <div className="control-icons-group">
            {/* SOS Emergency button */}
            <button 
              className="btn-sos-trigger animate-heartbeat" 
              onClick={onOpenSOS}
              aria-label="Pedir urgencia SOS"
              title="Urgencias SOS - Match Inmediato"
            >
              <span>🚨 SOS</span>
            </button>

            {/* Theme switcher */}
            <button 
              className="btn-theme-toggle" 
              onClick={onToggleTheme}
              aria-label="Cambiar tema"
              title={theme === 'dark' ? "Cambiar a Modo Claro" : "Cambiar a Modo Oscuro"}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* User Dashboard */}
            <button 
              className="btn-dashboard-trigger" 
              onClick={onOpenDashboard}
              aria-label="Ver solicitudes activas"
              title="Mis solicitudes y trabajos en curso"
            >
              <ClipboardList size={18} />
              {requestsCount > 0 && <span className="dashboard-badge">{requestsCount}</span>}
            </button>

            {/* Favorites */}
            <button 
              className="btn-fav-trigger" 
              onClick={onOpenFavorites}
              aria-label="Ver favoritos"
              title="Mis favoritos guardados"
            >
              <Heart size={18} fill={favoritesCount > 0 ? "#f43f5e" : "none"} color={favoritesCount > 0 ? "#f43f5e" : "currentColor"} />
              {favoritesCount > 0 && <span className="fav-badge">{favoritesCount}</span>}
            </button>
          </div>

          {/* Auth CTA Buttons Group */}
          <div className="auth-buttons-group">
            <button className="btn btn-secondary btn-provider" onClick={onOpenRegister}>
              <span>Ofrecer un Servicio</span>
            </button>
            <button className="btn btn-primary btn-login">
              <LogIn size={14} />
              <span>Ingresar</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
