import React, { useState, useMemo, useEffect } from 'react';
import { professionals } from './data/professionals';
import Header from './components/Header';
import Filters from './components/Filters';
import ProfessionalCard from './components/ProfessionalCard';
import ContactModal from './components/ContactModal';
import FavoritesDrawer from './components/FavoritesDrawer';
import ProfileDetailsModal from './components/ProfileDetailsModal';
import RegisterModal from './components/RegisterModal';
import QuoteBuilder from './components/QuoteBuilder';
import CoverageMap from './components/CoverageMap';
import UserDashboard from './components/UserDashboard';
import PaymentModal from './components/PaymentModal';
import AIAssistant from './components/AIAssistant';
import SOSModal from './components/SOSModal';
import SupportTicketModal from './components/SupportTicketModal';
import InvoiceListModal from './components/InvoiceListModal';
import SignatureModal from './components/SignatureModal';
import BudgetCalculatorModal from './components/BudgetCalculatorModal';
import { Users, CheckCircle, Clock, ShieldAlert, LayoutGrid, Map } from 'lucide-react';
import './App.css';

export default function App() {
  // Professionals List mutable state
  const [professionalsList, setProfessionalsList] = useState(professionals);

  // Theme State & Sync
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('servilink_theme') || 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light-theme');
    } else {
      root.classList.remove('light-theme');
    }
    localStorage.setItem('servilink_theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Filters and View Mode States
  const [viewMode, setViewMode] = useState('grid'); // 'grid' o 'map'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [sortBy, setSortBy] = useState('recommended');

  // Favorites States
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('servilink_favorites') || '[]');
    } catch {
      return [];
    }
  });
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);

  // Register Modal State
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  
  // Calculate dynamic boundaries for pricing
  const priceRange = useMemo(() => {
    const prices = professionalsList.map(p => p.price);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices)
    };
  }, [professionalsList]);

  const [maxPrice, setMaxPrice] = useState(priceRange.max);

  // Extract unique locations
  const locations = useMemo(() => {
    return [...new Set(professionalsList.map(p => p.location))].sort();
  }, [professionalsList]);

  // Favorites Sync & Helpers
  useEffect(() => {
    localStorage.setItem('servilink_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleToggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  const favoritedProfessionalsList = useMemo(() => {
    return professionalsList.filter(p => favorites.includes(p.id));
  }, [favorites, professionalsList]);

  // Add Professional Logic
  const handleRegisterProfessional = (newPro) => {
    const nextId = professionalsList.length > 0 ? Math.max(...professionalsList.map(p => p.id)) + 1 : 1;
    const freshPro = {
      ...newPro,
      id: nextId
    };
    setProfessionalsList(prev => [freshPro, ...prev]);
    setIsRegisterOpen(false);
  };

  // Add Review & Recalculate Rating Logic
  const handleConfirmReview = (professionalId, reviewData) => {
    setProfessionalsList(prevList => 
      prevList.map(prof => {
        if (prof.id === professionalId) {
          const newReviews = [
            {
              id: prof.reviews.length > 0 ? Math.max(...prof.reviews.map(r => r.id)) + 1 : 1,
              ...reviewData
            },
            ...prof.reviews
          ];
          
          const totalRating = newReviews.reduce((sum, r) => sum + r.rating, 0);
          const newRating = Number((totalRating / newReviews.length).toFixed(1));
          
          return {
            ...prof,
            reviews: newReviews,
            reviewsCount: newReviews.length,
            rating: newRating
          };
        }
        return prof;
      })
    );
    
    // Also update viewing profile modal state
    setViewingProfessional(prev => {
      if (prev && prev.id === professionalId) {
        const nextReviews = [
          {
            id: prev.reviews.length > 0 ? Math.max(...prev.reviews.map(r => r.id)) + 1 : 1,
            ...reviewData
          },
          ...prev.reviews
        ];
        const nextTotalRating = nextReviews.reduce((sum, r) => sum + r.rating, 0);
        const nextRating = Number((nextTotalRating / nextReviews.length).toFixed(1));
        return {
          ...prev,
          reviews: nextReviews,
          reviewsCount: nextReviews.length,
          rating: nextRating
        };
      }
      return prev;
    });
      
      // Also update the job status in userRequests list
      setUserRequests(prevReqs => 
        prevReqs.map(r => r.professionalId === professionalId ? { ...r, status: 'Pendiente de Pago' } : r)
      );
  };

  const handleApplyQuoteFilters = (specialty, maxPrice) => {
    setSelectedCategory(specialty);
    // Increase price slider range to accommodate average rates
    setMaxPrice(Math.max(maxPrice, priceRange.min));
    
    // Smooth scroll down to the explore results section
    const exploreSection = document.getElementById('explore');
    exploreSection?.scrollIntoView({ behavior: 'smooth' });
  };

  // Booking & Contact States
  const [activeBooking, setActiveBooking] = useState(null);
  const [activeInitialDetails, setActiveInitialDetails] = useState(null);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [userRequests, setUserRequests] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('servilink_user_requests') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('servilink_user_requests', JSON.stringify(userRequests));
  }, [userRequests]);

  const handleOpenContact = (prof, bookingData = null, initialDetails = null) => {
    setActiveBooking(bookingData);
    setActiveInitialDetails(initialDetails);
    setSelectedProfessional(prof);
    setViewingProfessional(null);

    // Add to userRequests list if not exists
    setUserRequests(prev => {
      if (prev.some(r => r.professionalId === prof.id)) {
        if (bookingData) {
          return prev.map(r => r.professionalId === prof.id 
            ? { ...r, status: 'Visita Agendada', bookingDate: `${bookingData.date} a las ${bookingData.time.split(' ')[0]}hs.` } 
            : r
          );
        }
        return prev;
      }
      const newRequest = {
        id: Date.now(),
        professionalId: prof.id,
        name: prof.name,
        avatar: prof.avatar,
        specialty: prof.specialty,
        location: prof.location,
        price: prof.price,
        status: bookingData ? 'Visita Agendada' : 'En Conversación',
        bookingDate: bookingData ? `${bookingData.date} a las ${bookingData.time.split(' ')[0]}hs.` : null,
        date: new Date().toLocaleDateString('es-AR')
      };
      return [newRequest, ...prev];
    });
  };

  const handleOpenChatFromDashboard = (req) => {
    const prof = professionalsList.find(p => p.id === req.professionalId);
    if (prof) {
      setIsDashboardOpen(false);
      const bookingData = req.bookingDate ? {
        date: req.bookingDate.split(' a las ')[0],
        time: req.bookingDate.split(' a las ')[1]
      } : null;
      handleOpenContact(prof, bookingData);
    }
  };

  const [paymentTarget, setPaymentTarget] = useState(null);

  const handleStartPayment = (profOrReq) => {
    const existingReq = userRequests.find(r => r.professionalId === profOrReq.id || r.professionalId === profOrReq.professionalId);
    if (existingReq) {
      setPaymentTarget(existingReq);
    } else {
      const tempReq = {
        id: Date.now(),
        professionalId: profOrReq.id,
        name: profOrReq.name,
        avatar: profOrReq.avatar,
        specialty: profOrReq.specialty,
        location: profOrReq.location,
        price: profOrReq.price,
        status: 'Pendiente de Pago'
      };
      setPaymentTarget(tempReq);
    }
  };

  const [walletBalance, setWalletBalance] = useState(1500);
  const [serviPoints, setServiPoints] = useState(120);

  const handlePaymentSuccess = (professionalId, amountPaid, usedWalletDiscount) => {
    setUserRequests(prev => 
      prev.map(r => r.professionalId === professionalId ? { ...r, status: 'Finalizado' } : r)
    );

    // Apply wallet deduction
    if (usedWalletDiscount && usedWalletDiscount > 0) {
      setWalletBalance(prev => Math.max(0, prev - usedWalletDiscount));
    }

    // Add 5% Cashback
    const cashback = Math.round(amountPaid * 0.05);
    setWalletBalance(prev => prev + cashback);

    // Add points
    const pointsGained = Math.round(amountPaid / 100);
    setServiPoints(prev => prev + pointsGained);
  };

  // Support Dispute Resolving States & Handlers
  const [supportTargetRequest, setSupportTargetRequest] = useState(null);
  const [isInvoiceListOpen, setIsInvoiceListOpen] = useState(false);

  const handleConfirmRefund = (professionalId) => {
    setUserRequests(prev => 
      prev.map(r => r.professionalId === professionalId ? { ...r, status: 'Reembolsado' } : r)
    );
  };

  // Signature Conformity states & handlers
  const [signatureTargetRequest, setSignatureTargetRequest] = useState(null);

  const handleStartSignature = (prof) => {
    const existingReq = userRequests.find(r => r.professionalId === prof.id);
    if (existingReq) {
      setSignatureTargetRequest(existingReq);
    }
  };

  const handleConfirmSignature = (signatureBase64) => {
    if (signatureTargetRequest) {
      setUserRequests(prev => 
        prev.map(r => r.id === signatureTargetRequest.id ? { ...r, status: 'Pendiente de Pago', signature: signatureBase64 } : r)
      );
      setSignatureTargetRequest(null);
    }
  };

  // Calculator States & Handlers
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);

  const handleCalculatorContact = (prof, calculatedMsg) => {
    setIsCalculatorOpen(false);
    handleOpenContact(prof, null, calculatedMsg);
  };

  // SOS Emergency States & Handlers
  const [isSOSOpen, setIsSOSOpen] = useState(false);

  const handleSOSMatchConfirm = (prof, matchedCategoryLabel) => {
    setIsSOSOpen(false);
    
    // Inicia el contacto con la advertencia de SOS
    const tempBooking = {
      date: 'HOY (Urgencia SOS)',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' hs'
    };
    
    handleOpenContact(prof, tempBooking);
    
    // Setea el mensaje predeterminado de urgencia
    setActiveBooking(null); // No queremos agendar a futuro, es un aviso inmediato
    setSelectedProfessional(prof);
    
    // Add request with emergency status
    setUserRequests(prev => {
      if (prev.some(r => r.professionalId === prof.id)) {
        return prev.map(r => r.professionalId === prof.id ? { ...r, status: 'Visita Agendada', bookingDate: '🚨 Urgencia SOS En Curso' } : r);
      }
      const newRequest = {
        id: Date.now(),
        professionalId: prof.id,
        name: prof.name,
        avatar: prof.avatar,
        specialty: prof.specialty,
        location: prof.location,
        price: prof.price,
        status: 'Visita Agendada',
        bookingDate: '🚨 Urgencia SOS En Curso',
        date: new Date().toLocaleDateString('es-AR')
      };
      return [newRequest, ...prev];
    });
  };

  // Modal State
  const [selectedProfessional, setSelectedProfessional] = useState(null);
  const [viewingProfessional, setViewingProfessional] = useState(null);

  // Filtering and Sorting Logic
  const filteredProfessionals = useMemo(() => {
    const filtered = professionalsList.filter(p => {
      // Category filter
      const matchesCategory = selectedCategory === 'all' || p.specialty === selectedCategory;
      
      // Location filter
      const matchesLocation = selectedLocation === 'all' || p.location === selectedLocation;
      
      // Price filter
      const matchesPrice = p.price <= maxPrice;
      
      // Text Search filter
      const cleanQuery = searchQuery.toLowerCase().trim();
      const matchesSearch = cleanQuery === '' || 
        p.name.toLowerCase().includes(cleanQuery) ||
        p.specialty.toLowerCase().includes(cleanQuery) ||
        p.bio.toLowerCase().includes(cleanQuery);

      return matchesCategory && matchesLocation && matchesPrice && matchesSearch;
    });

    // Apply sorting (create a shallow copy first to avoid mutating source array)
    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      return sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      return sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating-desc') {
      return sorted.sort((a, b) => b.rating - a.rating);
    }

    return sorted;
  }, [searchQuery, selectedCategory, selectedLocation, maxPrice, sortBy, professionalsList]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedLocation('all');
    setMaxPrice(priceRange.max);
    setSortBy('recommended');
  };

  return (
    <div className="app-layout">
      <Header 
        favoritesCount={favorites.length}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onOpenRegister={() => setIsRegisterOpen(true)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        requestsCount={userRequests.length}
        onOpenDashboard={() => setIsDashboardOpen(true)}
        onOpenSOS={() => setIsSOSOpen(true)}
        walletBalance={walletBalance}
        serviPoints={serviPoints}
        onOpenCalculator={() => setIsCalculatorOpen(true)}
      />

      {/* Hero Section */}
      <section className="hero-section container">
        <div className="hero-content animate-fade-in">
          <div className="badge-glow">
            <span>🚀 Nueva plataforma en Argentina</span>
          </div>
          <h1 className="hero-title">
            Encuentra y contrata <br />
            <span className="text-gradient">expertos de confianza</span>
          </h1>
          <p className="hero-description">
            La red más grande de profesionales independientes para el hogar, obras y servicios especiales. Calificados, validados y cerca tuyo.
          </p>

          {/* Stats Bar */}
          <div className="stats-container">
            <div className="stat-card glass">
              <Users className="stat-icon" size={24} />
              <div className="stat-details">
                <span className="stat-num">+1,500</span>
                <span className="stat-txt">Especialistas</span>
              </div>
            </div>
            <div className="stat-card glass">
              <CheckCircle className="stat-icon" size={24} />
              <div className="stat-details">
                <span className="stat-num">100%</span>
                <span className="stat-txt">Verificados</span>
              </div>
            </div>
            <div className="stat-card glass">
              <Clock className="stat-icon" size={24} />
              <div className="stat-details">
                <span className="stat-num">24 hrs</span>
                <span className="stat-txt">Respuesta prom.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Directory Area */}
      <main id="explore" className="container main-content">
        <QuoteBuilder 
          professionalsList={professionalsList}
          onApplyFilters={handleApplyQuoteFilters}
        />

        <Filters 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          sortBy={sortBy}
          setSortBy={setSortBy}
          locations={locations}
          priceRange={priceRange}
          onReset={handleResetFilters}
        />

        {/* Results Info and View Toggle */}
        <div className="results-header-row">
          <div className="results-header">
            <h2 className="results-title">
              {filteredProfessionals.length === 0 ? 'No se encontraron resultados' : (
                <>
                  Especialistas disponibles <span className="results-count">({filteredProfessionals.length})</span>
                </>
              )}
            </h2>
          </div>
          
          <div className="view-mode-toggle glass">
            <button 
              className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Vista de Grilla"
            >
              <LayoutGrid size={15} />
              <span>Grilla</span>
            </button>
            <button 
              className={`view-toggle-btn ${viewMode === 'map' ? 'active' : ''}`}
              onClick={() => setViewMode('map')}
              title="Vista de Mapa"
            >
              <Map size={15} />
              <span>Mapa</span>
            </button>
          </div>
        </div>

        {/* Results Container */}
        {filteredProfessionals.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="professionals-grid">
              {filteredProfessionals.map((prof) => (
                <ProfessionalCard 
                  key={prof.id} 
                  professional={prof} 
                  isFavorite={favorites.includes(prof.id)}
                  onToggleFavorite={handleToggleFavorite}
                  onContact={(p) => setSelectedProfessional(p)}
                  onViewProfile={(p) => setViewingProfessional(p)}
                />
              ))}
            </div>
          ) : (
            <CoverageMap 
              filteredProfessionals={filteredProfessionals}
              onContact={(p) => setSelectedProfessional(p)}
              onViewProfile={(p) => setViewingProfessional(p)}
            />
          )
        ) : (
          <div className="no-results-state glass animate-fade-in">
            <ShieldAlert size={48} className="no-results-icon" />
            <h3>No encontramos profesionales con estos filtros</h3>
            <p>Prueba ampliando el rango de precio, cambiando la ubicación o restableciendo los filtros de búsqueda.</p>
            <button className="btn btn-primary" onClick={handleResetFilters}>
              Restablecer todos los filtros
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-container">
          <p>&copy; {new Date().getFullYear()} ServiLink Inc. Diseñado con altos estándares de desarrollo y UX.</p>
          <div className="footer-links">
            <a href="#terms">Términos de Servicio</a>
            <a href="#privacy">Privacidad</a>
            <a href="#help">Ayuda y Soporte</a>
          </div>
        </div>
      </footer>

      {/* Contact Modal Portal */}
      {selectedProfessional && (
        <ContactModal 
          professional={selectedProfessional} 
          onClose={() => {
            setSelectedProfessional(null);
            setActiveBooking(null);
            setActiveInitialDetails(null);
          }}
          onAddReview={handleConfirmReview}
          initialBooking={activeBooking}
          onStartPayment={handleStartPayment}
          isPaid={userRequests.some(r => r.professionalId === selectedProfessional.id && r.status === 'Finalizado')}
          onStartSignature={handleStartSignature}
          requestSignature={userRequests.find(r => r.professionalId === selectedProfessional.id)?.signature}
          initialDetails={activeInitialDetails}
        />
      )}

      {/* Profile Details Modal Portal */}
      {viewingProfessional && (
        <ProfileDetailsModal 
          professional={viewingProfessional}
          onClose={() => setViewingProfessional(null)}
          onContact={handleOpenContact}
        />
      )}

      {/* Favorites Drawer Portal */}
      <FavoritesDrawer 
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favoritesList={favoritedProfessionalsList}
        onRemoveFavorite={handleToggleFavorite}
        onContact={(p) => setSelectedProfessional(p)}
      />

      {/* Register Modal Portal */}
      {isRegisterOpen && (
        <RegisterModal 
          onClose={() => setIsRegisterOpen(false)}
          onRegister={handleRegisterProfessional}
        />
      )}

      {/* User Dashboard Drawer Portal */}
      <UserDashboard 
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
        requests={userRequests}
        onOpenChat={handleOpenChatFromDashboard}
        onPayService={handleStartPayment}
        onOpenSupport={(req) => setSupportTargetRequest(req)}
        onOpenInvoices={() => setIsInvoiceListOpen(true)}
      />

      {/* Payment Modal Portal */}
      {paymentTarget && (
        <PaymentModal 
          request={paymentTarget}
          onClose={() => setPaymentTarget(null)}
          onPaymentSuccess={handlePaymentSuccess}
          walletBalance={walletBalance}
        />
      )}

      {/* SOS Emergency Radar Modal Portal */}
      {isSOSOpen && (
        <SOSModal 
          isOpen={isSOSOpen}
          onClose={() => setIsSOSOpen(false)}
          professionalsList={professionalsList}
          onMatch={handleSOSMatchConfirm}
        />
      )}

      {/* Floating AI Assistant Helper Widget */}
      <AIAssistant onRecommendTrade={handleApplyQuoteFilters} />

      {/* Support Conflict Ticket Modal Portal */}
      {supportTargetRequest && (
        <SupportTicketModal 
          request={supportTargetRequest}
          onClose={() => setSupportTargetRequest(null)}
          onRefundSuccess={handleConfirmRefund}
        />
      )}

      {/* Invoice Vault List Modal Portal */}
      <InvoiceListModal 
        isOpen={isInvoiceListOpen}
        onClose={() => setIsInvoiceListOpen(false)}
        requests={userRequests}
      />

      {/* Signature Consent Canvas Modal Portal */}
      {signatureTargetRequest && (
        <SignatureModal 
          isOpen={!!signatureTargetRequest}
          onClose={() => setSignatureTargetRequest(null)}
          onConfirm={handleConfirmSignature}
        />
      )}

      {/* Budget Calculator Estimator Modal Portal */}
      <BudgetCalculatorModal 
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
        professionalsList={professionalsList}
        onRecommend={handleCalculatorContact}
      />
    </div>
  );
}
