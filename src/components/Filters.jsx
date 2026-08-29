import React from 'react';
import { Search, Compass, Hammer, Droplet, Flame, Zap, GlassWater, MapPin, DollarSign, RotateCcw, ArrowUpDown } from 'lucide-react';
import './Filters.css';

const CATEGORIES = [
  { id: 'all', name: 'Todos', icon: null },
  { id: 'Arquitecto', name: 'Arquitectos', icon: Compass },
  { id: 'Carpintero', name: 'Carpinteros', icon: Hammer },
  { id: 'Plomero', name: 'Plomeros', icon: Droplet },
  { id: 'Gasista', name: 'Gasistas', icon: Flame },
  { id: 'Electricista', name: 'Electricistas', icon: Zap },
  { id: 'Sodero', name: 'Soderos', icon: GlassWater },
];

export default function Filters({ 
  searchQuery, setSearchQuery, 
  selectedCategory, setSelectedCategory, 
  selectedLocation, setSelectedLocation, 
  maxPrice, setMaxPrice, 
  sortBy, setSortBy,
  locations,
  priceRange,
  onReset
}) {
  return (
    <div className="filters-container glass animate-fade-in">
      {/* Search Input */}
      <div className="search-wrapper">
        <Search className="search-icon" size={20} />
        <input 
          type="text" 
          placeholder="Busca por nombre, especialidad o descripción..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Category Pills */}
      <div className="categories-section">
        <span className="section-label">Categorías:</span>
        <div className="categories-list">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`category-pill ${isSelected ? 'active' : ''}`}
              >
                {Icon && <Icon size={16} />}
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="filters-row">
        {/* Location Dropdown */}
        <div className="filter-group">
          <label className="filter-label">
            <MapPin size={16} />
            <span>Ubicación</span>
          </label>
          <select 
            value={selectedLocation} 
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="filter-select"
          >
            <option value="all">Todas las ubicaciones</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        {/* Sort By Dropdown */}
        <div className="filter-group">
          <label className="filter-label">
            <ArrowUpDown size={16} />
            <span>Ordenar por</span>
          </label>
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="recommended">Recomendados</option>
            <option value="price-asc">Precio: Menor a Mayor</option>
            <option value="price-desc">Precio: Mayor a Menor</option>
            <option value="rating-desc">Mejor Calificados</option>
          </select>
        </div>

        {/* Price Slider */}
        <div className="filter-group price-group">
          <div className="price-label-row">
            <label className="filter-label">
              <DollarSign size={16} />
              <span>Precio Máximo por hora</span>
            </label>
            <span className="price-value">${maxPrice.toLocaleString()} / hr</span>
          </div>
          <input 
            type="range" 
            min={priceRange.min} 
            max={priceRange.max} 
            step={500}
            value={maxPrice} 
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="price-slider"
          />
          <div className="price-limits">
            <span>${priceRange.min.toLocaleString()}</span>
            <span>${priceRange.max.toLocaleString()}</span>
          </div>
        </div>

        {/* Reset Button */}
        <button 
          onClick={onReset}
          className="btn btn-secondary btn-reset"
          title="Restablecer filtros"
        >
          <RotateCcw size={16} />
          <span>Restablecer</span>
        </button>
      </div>
    </div>
  );
}
