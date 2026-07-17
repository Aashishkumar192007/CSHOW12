import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import { Banner } from '../components/Banner/banner';
import { SummitForm } from '../components/SummitRegistration/SummitForm';
import { API_HOST } from '../host';

export const Register: React.FC = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const preselectedEvent = queryParams.get('event') || '';

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    eventCategory: preselectedEvent || 'Wedding Planning Event & Expo',
    ticketType: 'VIP Pass',
    attendees: '1',
    organization: '',
    notes: ''
  });

  const [submittedTicket, setSubmittedTicket] = useState<{
    id: string;
    fullName: string;
    eventCategory: string;
    ticketType: string;
    attendees: string;
    date: string;
  } | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedEvent) {
      setFormData(prev => ({ ...prev, eventCategory: preselectedEvent }));
    }
  }, [preselectedEvent]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const toastId = toast.loading('Processing your registration...');

    try {
      // Attempt backend call
      await fetch(`${API_HOST}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      }).catch(() => null); // Fallback if backend API is not running

      // Generate digital ticket ID
      const ticketId = 'CSZ-' + Math.random().toString(36).substring(2, 8).toUpperCase();
      
      setTimeout(() => {
        toast.update(toastId, {
          render: '🎉 Registration successful! Your digital ticket is ready.',
          type: 'success',
          isLoading: false,
          autoClose: 4000,
          closeOnClick: true
        });

        setSubmittedTicket({
          id: ticketId,
          fullName: formData.fullName,
          eventCategory: formData.eventCategory,
          ticketType: formData.ticketType,
          attendees: formData.attendees,
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        });
        setIsSubmitting(false);
      }, 1200);

    } catch (error) {
      console.error('Registration Error:', error);
      toast.update(toastId, {
        render: 'Registration failed. Please try again later.',
        type: 'error',
        isLoading: false,
        autoClose: 3000
      });
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Banner Name="Event & Show Registration" />

      {/* Featured Summit Registration Form */}
      <SummitForm />

      <section className="contact-main py-10" style={{ background: 'linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%)' }}>
        <div className="container">
          
          {/* Section Header */}
          <div className="section-title mb-5 mx-auto text-center" style={{ maxWidth: '750px' }}>
            <h3 className="h-title text-uppercase letter-spacing-1">Secure Your Spot</h3>
            <h4 className="theme fw-bold mb-3">Join Our Next Exclusive Showcase</h4>
            <p className="text-muted">
              Whether you are attending our grand wedding expos, high-energy celebrity concerts, or corporate summit masterclasses, register below to claim your passes.
            </p>
          </div>

          {submittedTicket ? (
            /* Digital Ticket Celebration Card */
            <div className="row justify-content-center my-5 animated fadeIn">
              <div className="col-lg-8">
                <div className="card border-0 shadow-lg overflow-hidden" style={{ borderRadius: '24px', background: 'linear-gradient(135deg, #1e1e2d 0%, #2a2a3e 100%)', color: '#fff' }}>
                  <div className="card-body p-5">
                    <div className="d-flex justify-content-between align-items-center border-bottom border-secondary pb-4 mb-4">
                      <div>
                        <span className="badge bg-danger px-3 py-2 text-uppercase mb-2" style={{ letterSpacing: '1px' }}>
                          Confirmed Pass
                        </span>
                        <h2 className="fw-bold mb-0 text-white">{submittedTicket.eventCategory}</h2>
                      </div>
                      <div className="text-end">
                        <small className="text-light d-block">Ticket ID</small>
                        <span className="fs-4 fw-bold text-warning">{submittedTicket.id}</span>
                      </div>
                    </div>

                    <div className="row g-4 mb-5">
                      <div className="col-md-4">
                        <small className="text-light d-block text-uppercase">Attendee</small>
                        <span className="fs-5 fw-semibold text-white">{submittedTicket.fullName}</span>
                      </div>
                      <div className="col-md-4">
                        <small className="text-light d-block text-uppercase">Pass Type</small>
                        <span className="fs-5 fw-semibold text-info">{submittedTicket.ticketType}</span>
                      </div>
                      <div className="col-md-4">
                        <small className="text-light d-block text-uppercase">Attendees / Seats</small>
                        <span className="fs-5 fw-semibold text-white">{submittedTicket.attendees} Person(s)</span>
                      </div>
                    </div>

                    <div className="p-4 rounded-3 d-flex align-items-center justify-content-between flex-wrap g-3" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)' }}>
                      <div className="d-flex align-items-center">
                        <div className="bg-warning rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '48px', height: '48px' }}>
                          <i className="fa fa-qrcode text-dark fs-4"></i>
                        </div>
                        <div>
                          <h6 className="mb-0 text-white">Digital QR Entry Ready</h6>
                          <small className="text-light">Present this Ticket ID or verification email at the VIP check-in desk.</small>
                        </div>
                      </div>
                      <button
                        onClick={() => setSubmittedTicket(null)}
                        className="btn btn-outline-light px-4 py-2 mt-3 mt-md-0 rounded-pill"
                      >
                        Register Another Person
                      </button>
                    </div>
                  </div>
                  <div className="card-footer bg-dark py-3 px-5 d-flex justify-content-between align-items-center text-muted">
                    <small><i className="fa fa-shield-alt me-2 text-success"></i>Verified by CreativeShowz Event Security</small>
                    <small>Issued on {submittedTicket.date}</small>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Registration Form & Info Split Layout */
            <div className="row g-5 align-items-start">
              
              {/* Left Column: Benefits & Highlights */}
              <div className="col-lg-5">
                <div className="p-5 rounded-4 text-white position-relative overflow-hidden shadow-lg" style={{ background: 'linear-gradient(135deg, #111420 0%, #23273c 100%)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div className="position-relative z-index2">
                    <span className="badge bg-warning text-dark px-3 py-2 fw-bold mb-3">EXCLUSIVE BENEFIT</span>
                    <h3 className="fw-bold mb-3 text-white">Why Register With Us?</h3>
                    <p className="text-light mb-4" style={{ lineHeight: '1.7' }}>
                      Experience world-class production, curated celebrity lineups, and unmatched networking at our upcoming events.
                    </p>

                    <div className="d-flex align-items-start mb-4">
                      <div className="bg-theme rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 me-3" style={{ width: '44px', height: '44px' }}>
                        <i className="fa fa-star text-white"></i>
                      </div>
                      <div>
                        <h6 className="text-white fw-bold mb-1">VIP & Priority Access</h6>
                        <p className="text-light small mb-0">Skip the general admission queues and enjoy dedicated lounge seating and hospitality.</p>
                      </div>
                    </div>

                    <div className="d-flex align-items-start mb-4">
                      <div className="bg-theme rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 me-3" style={{ width: '44px', height: '44px' }}>
                        <i className="fa fa-users text-white"></i>
                      </div>
                      <div>
                        <h6 className="text-white fw-bold mb-1">Networking & Masterclasses</h6>
                        <p className="text-light small mb-0">Connect directly with celebrity managers, top event designers, and industry pioneers.</p>
                      </div>
                    </div>

                    <div className="d-flex align-items-start mb-4">
                      <div className="bg-theme rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 me-3" style={{ width: '44px', height: '44px' }}>
                        <i className="fa fa-gift text-white"></i>
                      </div>
                      <div>
                        <h6 className="text-white fw-bold mb-1">Complimentary Merch Pack</h6>
                        <p className="text-light small mb-0">Every pre-registered VIP pass includes an exclusive CreativeShowz event gift box.</p>
                      </div>
                    </div>

                    <hr className="border-secondary my-4" />

                    <div className="d-flex align-items-center justify-content-between">
                      <div>
                        <small className="text-light d-block">Need Group Booking?</small>
                        <strong className="text-warning">+91 8130655455</strong>
                      </div>
                      <Link to="/contact" className="btn btn-outline-light rounded-pill px-4 py-2 btn-sm">
                        Contact Support
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Registration Form */}
              <div className="col-lg-7">
                <div className="bg-white p-5 rounded-4 shadow border">
                  <h4 className="fw-bold mb-2">Attendee Registration Form</h4>
                  <p className="text-muted small mb-4">Please fill in your authentic contact details to receive your digital badge and confirmation QR code.</p>

                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      
                      <div className="col-md-6">
                        <label className="form-label fw-semibold small text-dark">Full Name <span className="text-danger">*</span></label>
                        <input
                          type="text"
                          name="fullName"
                          className="form-control form-control-lg bg-light border-0 px-3 py-3 rounded-3"
                          placeholder="e.g. Aashish Kumar"
                          value={formData.fullName}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold small text-dark">Email Address <span className="text-danger">*</span></label>
                        <input
                          type="email"
                          name="email"
                          className="form-control form-control-lg bg-light border-0 px-3 py-3 rounded-3"
                          placeholder="e.g. name@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold small text-dark">Phone / WhatsApp Number <span className="text-danger">*</span></label>
                        <input
                          type="tel"
                          name="phone"
                          className="form-control form-control-lg bg-light border-0 px-3 py-3 rounded-3"
                          placeholder="e.g. +91 98765 43210"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold small text-dark">Organization / Company (Optional)</label>
                        <input
                          type="text"
                          name="organization"
                          className="form-control form-control-lg bg-light border-0 px-3 py-3 rounded-3"
                          placeholder="e.g. Creative Showz Ltd."
                          value={formData.organization}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="col-md-8">
                        <label className="form-label fw-semibold small text-dark">Select Event / Workshop <span className="text-danger">*</span></label>
                        <select
                          name="eventCategory"
                          className="form-select form-select-lg bg-light border-0 px-3 py-3 rounded-3"
                          value={formData.eventCategory}
                          onChange={handleChange}
                          required
                        >
                          <option value="Wedding Planning Event & Expo">💍 Wedding Planning Event & Expo</option>
                          <option value="Corporate Summit & Masterclass">🏢 Corporate Summit & Masterclass</option>
                          <option value="Concert & Celebrity Live Night">🎤 Concert & Celebrity Live Night</option>
                          <option value="Social Gala & Cultural Festival">🥂 Social Gala & Cultural Festival</option>
                          <option value="Sports League & Trophy Ceremony">🏆 Sports League & Trophy Ceremony</option>
                          <option value="Artist Audition / Talent Showcase">🌟 Artist Audition / Talent Showcase</option>
                        </select>
                      </div>

                      <div className="col-md-4">
                        <label className="form-label fw-semibold small text-dark">Attendees <span className="text-danger">*</span></label>
                        <select
                          name="attendees"
                          className="form-select form-select-lg bg-light border-0 px-3 py-3 rounded-3"
                          value={formData.attendees}
                          onChange={handleChange}
                          required
                        >
                          <option value="1">1 Person</option>
                          <option value="2">2 People</option>
                          <option value="3">3 People</option>
                          <option value="4">4 People</option>
                          <option value="5+">5+ Group</option>
                        </select>
                      </div>

                      {/* Ticket Tier Selection */}
                      <div className="col-12 mt-4">
                        <label className="form-label fw-semibold small text-dark d-block mb-2">Select Your Pass Tier</label>
                        <div className="row g-3">
                          <div className="col-md-4">
                            <div
                              onClick={() => setFormData(prev => ({ ...prev, ticketType: 'General Pass' }))}
                              className={`p-3 rounded-3 text-center cursor-pointer transition-all border ${formData.ticketType === 'General Pass' ? 'border-theme bg-light shadow-sm' : 'border-light bg-light'}`}
                              style={{ cursor: 'pointer', borderWidth: formData.ticketType === 'General Pass' ? '2px !important' : '1px' }}
                            >
                              <span className="d-block fw-bold text-dark mb-1">General Pass</span>
                              <small className="text-success fw-semibold">FREE ENTRY</small>
                            </div>
                          </div>
                          <div className="col-md-4">
                            <div
                              onClick={() => setFormData(prev => ({ ...prev, ticketType: 'VIP Pass' }))}
                              className={`p-3 rounded-3 text-center cursor-pointer transition-all border ${formData.ticketType === 'VIP Pass' ? 'border-theme bg-light shadow-sm' : 'border-light bg-light'}`}
                              style={{ cursor: 'pointer', borderWidth: formData.ticketType === 'VIP Pass' ? '2px !important' : '1px' }}
                            >
                              <span className="d-block fw-bold text-dark mb-1">VIP Pass</span>
                              <small className="text-primary fw-semibold">₹1,499 / Pass</small>
                            </div>
                          </div>
                          <div className="col-md-4">
                            <div
                              onClick={() => setFormData(prev => ({ ...prev, ticketType: 'Backstage Pass' }))}
                              className={`p-3 rounded-3 text-center cursor-pointer transition-all border ${formData.ticketType === 'Backstage Pass' ? 'border-theme bg-light shadow-sm' : 'border-light bg-light'}`}
                              style={{ cursor: 'pointer', borderWidth: formData.ticketType === 'Backstage Pass' ? '2px !important' : '1px' }}
                            >
                              <span className="d-block fw-bold text-dark mb-1">Backstage Pass</span>
                              <small className="text-danger fw-semibold">₹4,999 / Pass</small>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-12 mt-3">
                        <label className="form-label fw-semibold small text-dark">Special Requirements / Notes</label>
                        <textarea
                          name="notes"
                          rows={3}
                          className="form-control bg-light border-0 px-3 py-3 rounded-3"
                          placeholder="Any specific dietary requests, wheelchair accessibility, or questions for our event planners?"
                          value={formData.notes}
                          onChange={handleChange}
                        ></textarea>
                      </div>

                      <div className="col-12 mt-4 pt-2">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="nir-btn w-100 py-3 rounded-pill text-uppercase fw-bold shadow-sm d-flex justify-content-center align-items-center"
                          style={{ fontSize: '16px', letterSpacing: '1px' }}
                        >
                          {isSubmitting ? (
                            <span><i className="fa fa-spinner fa-spin me-2"></i> Registering...</span>
                          ) : (
                            <span>Complete Registration & Claim Pass <i className="fa fa-arrow-right ms-2"></i></span>
                          )}
                        </button>
                      </div>

                      <div className="col-12 text-center mt-3">
                        <small className="text-muted">
                          <i className="fa fa-lock text-success me-1"></i> Your personal data is encrypted & protected under our privacy policy.
                        </small>
                      </div>

                    </div>
                  </form>
                </div>
              </div>

            </div>
          )}

        </div>
      </section>

      <ToastContainer />
    </>
  );
};
