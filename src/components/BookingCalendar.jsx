import React, { useState, useMemo } from 'react';
import { Calendar, Clock, ChevronRight } from 'lucide-react';
import './BookingCalendar.css';

export default function BookingCalendar({ onConfirm }) {
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  // Generate the next 7 days starting from today
  const availableDays = useMemo(() => {
    const days = [];
    const today = new Date();
    
    for (let i = 1; i <= 7; i++) {
      const futureDate = new Date(today);
      futureDate.setDate(today.getDate() + i);
      
      // Skip Sundays for standard trade appointments
      if (futureDate.getDay() === 0) continue;

      days.push({
        dateString: futureDate.toLocaleDateString('es-AR', { weekday: 'short', day: 'numeric', month: 'short' }),
        fullDate: futureDate.toLocaleDateString('es-AR', { day: 'numeric', month: 'long' }),
        id: i
      });
    }
    return days;
  }, []);

  const timeSlots = [
    "09:00 hs (Mañana)",
    "11:30 hs (Mañana)",
    "14:00 hs (Tarde)",
    "16:30 hs (Tarde)"
  ];

  const handleConfirm = () => {
    if (selectedDay && selectedTime && onConfirm) {
      onConfirm({
        date: selectedDay.fullDate,
        time: selectedTime
      });
    }
  };

  return (
    <div className="calendar-widget animate-fade-in">
      <h4 className="calendar-widget-title">Seleccionar Fecha de Visita</h4>
      
      {/* Horizontal Scroll Days List */}
      <div className="days-scroll-list">
        {availableDays.map((day) => (
          <button
            key={day.id}
            type="button"
            className={`day-select-card ${selectedDay?.id === day.id ? 'active' : ''}`}
            onClick={() => setSelectedDay(day)}
          >
            <span className="day-name">{day.dateString.split(' ')[0]}</span>
            <span className="day-num">{day.dateString.split(' ')[1]}</span>
          </button>
        ))}
      </div>

      {/* Time Slots List */}
      {selectedDay && (
        <div className="time-slots-section animate-fade-in">
          <span className="section-label">Horarios Disponibles:</span>
          <div className="time-slots-grid">
            {timeSlots.map((slot) => (
              <button
                key={slot}
                type="button"
                className={`time-slot-btn ${selectedTime === slot ? 'active' : ''}`}
                onClick={() => setSelectedTime(slot)}
              >
                <Clock size={12} />
                <span>{slot.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Confirm Button */}
      <button
        type="button"
        className="btn btn-primary btn-confirm-booking"
        disabled={!selectedDay || !selectedTime}
        onClick={handleConfirm}
      >
        <span>Confirmar Agendamiento</span>
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
