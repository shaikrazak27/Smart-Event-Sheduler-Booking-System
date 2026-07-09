import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { X, AlertTriangle, CalendarRange, Clock, Building } from 'lucide-react';

const BookingForm = ({ isOpen, onClose, onBookingSuccess, venues }) => {
  const [title, setTitle] = useState('');
  const [venueId, setVenueId] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Set default times to today/tomorrow
  useEffect(() => {
    if (isOpen) {
      setError('');
      setTitle('');
      setVenueId(venues[0]?.id || '');
      
      const now = new Date();
      now.setMinutes(0, 0, 0); // round to hour
      
      const start = new Date(now.getTime() + 60 * 60 * 1000); // 1 hour from now
      const end = new Date(start.getTime() + 60 * 60 * 1000); // 2 hours from now

      // Convert to local datetime-local string (YYYY-MM-DDTHH:MM)
      const toLocalDateTimeString = (date) => {
        const offset = date.getTimezoneOffset();
        const adjustedDate = new Date(date.getTime() - offset * 60 * 1000);
        return adjustedDate.toISOString().slice(0, 16);
      };

      setStartTime(toLocalDateTimeString(start));
      setEndTime(toLocalDateTimeString(end));
    }
  }, [isOpen, venues]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Frontend sanity checks
    if (new Date(startTime) >= new Date(endTime)) {
      setError('Start time must be strictly before end time.');
      setLoading(false);
      return;
    }

    try {
      const payload = {
        title,
        venueId,
        // Backend expects standard LocalDateTime. Local ISO format 'YYYY-MM-DDTHH:mm:ss' is compatible.
        startTime: `${startTime}:00`,
        endTime: `${endTime}:00`,
        attendeeIds: []
      };

      await api.post('/api/bookings', payload);
      onBookingSuccess();
      onClose();
    } catch (err) {
      console.error("Booking error details:", err);
      // Catch double-booking (409) or bad request (400) errors and show them directly in the form
      if (err.response && err.response.data) {
        const backendMessage = err.response.data.message || err.response.data;
        setError(backendMessage);
      } else {
        setError('Failed to save booking. Please check database connectivity and try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="w-full max-w-lg glass-panel rounded-2xl shadow-2xl overflow-hidden z-10 border border-slate-800 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <div className="flex items-center gap-2">
            <CalendarRange className="h-5 w-5 text-violet-400" />
            <h3 className="text-lg font-bold text-white">Book a Campus Venue</h3>
          </div>
          <button 
            onClick={onClose} 
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-900 hover:text-slate-200 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && (
            <div className="flex items-start gap-2.5 rounded-xl bg-red-500/10 border border-red-500/25 p-4 text-sm text-red-400 shadow-md">
              <AlertTriangle className="h-5 w-5 shrink-0 text-red-400 mt-0.5 animate-bounce" />
              <div className="flex-1">
                <span className="font-semibold block mb-0.5">Booking Validation Error</span>
                <span className="text-xs opacity-90 leading-relaxed">{error}</span>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Event Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Spring Hackathon Planning"
                className="block w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all text-sm"
              />
            </div>

            {/* Venue Selector */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Select Venue
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Building className="h-4 w-4 text-slate-500" />
                </div>
                <select
                  value={venueId}
                  onChange={(e) => setVenueId(e.target.value)}
                  required
                  className="block w-full pl-10 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all text-sm appearance-none"
                >
                  {venues.map((venue) => (
                    <option key={venue.id} value={venue.id} className="bg-slate-950">
                      {venue.name} (Cap: {venue.capacity})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Timings */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Start Time
                </label>
                <div className="relative">
                  <input
                    type="datetime-local"
                    required
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="block w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  End Time
                </label>
                <div className="relative">
                  <input
                    type="datetime-local"
                    required
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="block w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="py-2.5 px-4 text-sm font-semibold rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="py-2.5 px-5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 shadow-lg shadow-violet-500/25 transition-all glow-btn disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Scheduling...' : 'Confirm Schedule'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
