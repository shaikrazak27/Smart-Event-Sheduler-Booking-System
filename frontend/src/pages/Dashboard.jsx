import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import BookingForm from '../components/BookingForm';
import api from '../services/api';
import { 
  Building, 
  Users, 
  CalendarRange, 
  Plus, 
  Clock, 
  Calendar, 
  Trash2, 
  UserCheck, 
  UserPlus, 
  Search, 
  BookmarkCheck,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [venues, setVenues] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Filter states
  const [selectedVenueFilter, setSelectedVenueFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');
      
      const [venuesRes, bookingsRes] = await Promise.all([
        api.get('/api/venues'),
        api.get('/api/bookings')
      ]);

      setVenues(venuesRes.data);
      setBookings(bookingsRes.data);
    } catch (err) {
      console.error("Error loading dashboard data:", err);
      setError('Could not retrieve schedules. Make sure the Spring Boot server is online.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await api.delete(`/api/bookings/${bookingId}`);
      fetchData(); // reload lists
    } catch (err) {
      alert(err.response?.data?.message || 'Could not cancel booking.');
    }
  };

  const handleJoinLeaveBooking = async (booking) => {
    const isAttending = booking.attendeeIds?.includes(user.id);
    const endpoint = `/api/bookings/${booking.id}/${isAttending ? 'leave' : 'join'}`;
    
    try {
      await api.post(endpoint);
      fetchData(); // reload
    } catch (err) {
      alert(err.response?.data?.message || 'Action failed.');
    }
  };

  // Helper to format dates cleanly
  const formatDateTime = (dateTimeStr) => {
    const dt = new Date(dateTimeStr);
    return dt.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  // Filter logic
  const filteredBookings = bookings.filter(b => {
    const venueMatches = selectedVenueFilter === 'ALL' || b.venueId === selectedVenueFilter;
    const titleMatches = b.title?.toLowerCase().includes(searchQuery.toLowerCase());
    return venueMatches && titleMatches;
  });

  return (
    <div className="min-h-screen bg-slate-950 pb-16 relative">
      {/* Background radial overlays */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-violet-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <Navbar />

      <div className="max-w-7xl mx-auto px-6 mt-8 space-y-8 z-10 relative animate-in fade-in duration-300">
        
        {/* Error Notification banner */}
        {error && (
          <div className="glass-card border-red-500/20 bg-red-500/5 rounded-xl p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* Dashboard Header Summary widgets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: User Context */}
          <div className="glass-card rounded-2xl p-6 flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Active Role</p>
              <h3 className="text-xl font-bold text-white mt-1.5 flex items-center gap-1.5">
                {user?.role === 'ORGANIZER' ? (
                  <>
                    <ShieldCheck className="h-5 w-5 text-violet-400" />
                    Organizer
                  </>
                ) : (
                  <>
                    <Users className="h-5 w-5 text-cyan-400" />
                    Attendee
                  </>
                )}
              </h3>
              <p className="text-[10px] text-slate-500 mt-1">{user?.email}</p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
              <ShieldCheck className="h-6 w-6" />
            </div>
          </div>

          {/* Card 2: Total Bookings */}
          <div className="glass-card rounded-2xl p-6 flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Scheduled Events</p>
              <h3 className="text-2xl font-black text-white mt-1">{bookings.length}</h3>
              <p className="text-[10px] text-slate-500 mt-1">Total active reservations</p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center text-fuchsia-400">
              <CalendarRange className="h-6 w-6" />
            </div>
          </div>

          {/* Card 3: Total Venues */}
          <div className="glass-card rounded-2xl p-6 flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Available Venues</p>
              <h3 className="text-2xl font-black text-white mt-1">{venues.length}</h3>
              <p className="text-[10px] text-slate-500 mt-1">Seeded campus facilities</p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <Building className="h-6 w-6" />
            </div>
          </div>
        </div>

        {/* Organizer Call to Action */}
        {user?.role === 'ORGANIZER' && (
          <div className="glass-card rounded-2xl p-6 bg-gradient-to-r from-violet-900/20 via-slate-900/40 to-slate-900/60 border-violet-500/15 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-white">Event Scheduling Hub</h3>
              <p className="text-slate-400 text-xs mt-1">Book lecture halls, labs, or seminar rooms. Overlapping checks apply instantly.</p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 py-2.5 px-5 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-sm font-semibold rounded-xl text-white shadow-lg shadow-violet-500/20 transition-all glow-btn"
            >
              <Plus className="h-4.5 w-4.5" />
              <span>Book Venue</span>
            </button>
          </div>
        )}

        {/* Venues Catalog */}
        <div>
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Building className="h-5 w-5 text-violet-400" />
            <span>Campus Venues Directory</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {venues.map((venue) => (
              <div key={venue.id} className="glass-card rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-white">{venue.name}</h3>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400">
                      Cap: {venue.capacity}
                    </span>
                  </div>
                  
                  {/* Amenities */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {venue.amenities?.map((amenity, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 bg-violet-500/5 border border-violet-500/10 rounded text-slate-300">
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-900 mt-6 pt-4 flex items-center justify-between text-xs text-slate-500">
                  <span>Room ID: {venue.id?.slice(-8)}</span>
                  <button 
                    onClick={() => {
                      setSelectedVenueFilter(venue.id);
                    }}
                    className="text-violet-400 hover:text-violet-300 font-semibold flex items-center gap-0.5 transition-colors"
                  >
                    <span>View bookings</span>
                    <ChevronRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Schedules / Bookings Segment */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Bookings Feed */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <CalendarRange className="h-5 w-5 text-violet-400" />
                <span>Live Event Schedules</span>
              </h2>

              {/* Filters */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Search */}
                <div className="relative">
                  <Search className="h-4 w-4 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search schedules..."
                    className="pl-9 pr-3 py-1.5 w-44 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
                  />
                </div>

                {/* Dropdown */}
                <select
                  value={selectedVenueFilter}
                  onChange={(e) => setSelectedVenueFilter(e.target.value)}
                  className="px-2 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-violet-500"
                >
                  <option value="ALL">All Venues</option>
                  {venues.map(v => (
                    <option key={v.id} value={v.id}>{v.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {loading ? (
              <div className="glass-card rounded-2xl p-12 text-center text-slate-400">
                <div className="h-8 w-8 rounded-full border-2 border-violet-500 border-t-transparent animate-spin mx-auto mb-4" />
                <span>Loading campus event schedules...</span>
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="glass-card rounded-2xl p-12 text-center text-slate-500">
                <Calendar className="h-12 w-12 text-slate-700 mx-auto mb-3" />
                <p className="text-sm font-semibold">No Bookings Found</p>
                <p className="text-xs mt-1 text-slate-600">Select another venue or check back later.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredBookings.map((booking) => {
                  const venue = venues.find(v => v.id === booking.venueId);
                  const isAttendee = booking.attendeeIds?.includes(user?.id);
                  const isOrganizerOwner = booking.organizerId === user?.id;

                  return (
                    <div key={booking.id} className="glass-card rounded-2xl p-5 border border-slate-800/80 hover:border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-bold text-white">{booking.title}</h3>
                          {isOrganizerOwner && (
                            <span className="inline-flex items-center gap-0.5 rounded bg-violet-500/10 px-1.5 py-0.5 text-[9px] font-semibold text-violet-400 border border-violet-500/20">
                              My Event
                            </span>
                          )}
                          {isAttendee && (
                            <span className="inline-flex items-center gap-0.5 rounded bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-400 border border-emerald-500/20">
                              <BookmarkCheck className="h-3 w-3 text-emerald-400" />
                              Attending
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-400">
                          <div className="flex items-center gap-1.5">
                            <Building className="h-4 w-4 text-slate-500" />
                            <span>{venue?.name || 'Unknown Venue'}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock className="h-4 w-4 text-slate-500" />
                            <span className="text-[11px]">
                              {formatDateTime(booking.startTime)} - {formatDateTime(booking.endTime).split(',').pop()}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 text-[11px] text-slate-500 pt-1">
                          <Users className="h-3.5 w-3.5" />
                          <span>{booking.attendeeIds?.length || 0} Registered Attendees</span>
                        </div>
                      </div>

                      {/* CTA Buttons */}
                      <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-end">
                        {user?.role === 'ATTENDEE' && (
                          <button
                            onClick={() => handleJoinLeaveBooking(booking)}
                            className={`flex items-center gap-1.5 py-1.5 px-4 text-xs font-semibold rounded-lg border transition-all ${
                              isAttendee
                                ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400 hover:bg-emerald-500/20'
                                : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                            }`}
                          >
                            {isAttendee ? (
                              <>
                                <UserCheck className="h-3.5 w-3.5" />
                                <span>Leave RSVP</span>
                              </>
                            ) : (
                              <>
                                <UserPlus className="h-3.5 w-3.5" />
                                <span>RSVP</span>
                              </>
                            )}
                          </button>
                        )}

                        {isOrganizerOwner && (
                          <button
                            onClick={() => handleCancelBooking(booking.id)}
                            className="flex items-center gap-1.5 py-1.5 px-3 text-xs font-semibold rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:text-white hover:bg-red-500/20 transition-all ml-auto"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Cancel</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick Schedule Tips sidebar panel */}
          <div className="glass-card rounded-2xl p-6 h-fit space-y-4">
            <h3 className="text-base font-bold text-white border-b border-slate-800 pb-2">Scheduling Policy</h3>
            <ul className="space-y-3.5 text-xs text-slate-400 leading-relaxed">
              <li className="flex gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400 mt-1.5 shrink-0" />
                <span><strong>Role Security:</strong> Only authorized <strong>Organizers</strong> can lock time-slots for campus facilities.</span>
              </li>
              <li className="flex gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400 mt-1.5 shrink-0" />
                <span><strong>Double-Booking:</strong> The server automatically rejects overlapping sessions matching the same venue.</span>
              </li>
              <li className="flex gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400 mt-1.5 shrink-0" />
                <span><strong>RSVP rules:</strong> Attendees can register for any active events. Total RSVPs are public.</span>
              </li>
            </ul>
          </div>
        </div>

      </div>

      {/* Booking Form Modal Overlay */}
      <BookingForm 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onBookingSuccess={fetchData}
        venues={venues}
      />
    </div>
  );
};

export default Dashboard;
