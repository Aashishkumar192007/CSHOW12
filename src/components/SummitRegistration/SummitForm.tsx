import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { API_HOST } from '../../host';
import './summit-theme.css';

export const SummitForm: React.FC = () => {
  const [regType, setRegType] = useState<'summit' | 'award'>('summit');
  const [stayOption, setStayOption] = useState<'without_stay' | 'with_stay'>('without_stay');
  const [selectedTier, setSelectedTier] = useState<string>('Till 31st July - ₹15,000 / $158');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    designation: '',
    category: 'International Wedding Planners',
    transactionId: '',
    notes: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('');

  const categories = [
    'International Wedding Planners',
    'Indian Luxury Wedding Planners',
    'Hotel & Destination Venues',
    'Tourism Boards / Convention Bureaus',
    'Luxury Brands (Jewellery/ Couture/ Beauty/ Gifting/ Travel)',
    'Entertainment & Production',
    'Family Offices / Wealth Advisors / Concierge',
    'Media & Influencers'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const [savedRegistrations, setSavedRegistrations] = useState<any[]>([]);
  const [showSavedList, setShowSavedList] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('creativeshowz_summit_registrations');
    if (stored) {
      try { setSavedRegistrations(JSON.parse(stored)); } catch (e) { console.error(e); }
    }
  }, []);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard!`);
  };

  const handleFillDummyData = () => {
    setFormData({
      fullName: 'Vikram Aditya Singhania',
      email: 'vikram.singhania@royalweddings.in',
      phone: '+91 98200 11223',
      company: 'Royal Heritage Planners Pvt Ltd',
      designation: 'Managing Director',
      category: 'Indian Luxury Wedding Planners',
      transactionId: 'SBI-UPI-892345678912',
      notes: 'Requiring 2 VIP delegate passes for the Fairmont Gala dinner.'
    });
    if (regType === 'summit') {
      setStayOption('with_stay');
      setSelectedTier('Till 31st July - ₹40,000 / $417');
    }
    toast.info('Form auto-filled with test data.');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const randomTicket = `G&C2026-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    setTicketNumber(randomTicket);

    const newEntry = {
      id: randomTicket,
      type: regType,
      regType: regType,
      tier: selectedTier,
      selectedTier: selectedTier,
      stayOption: stayOption,
      ...formData,
      status: 'Pending Verification',
      submittedAt: new Date().toLocaleString()
    };

    const updatedRegistrations = [newEntry, ...savedRegistrations];
    setSavedRegistrations(updatedRegistrations);
    localStorage.setItem('creativeshowz_summit_registrations', JSON.stringify(updatedRegistrations));

    try {
      await fetch(`${API_HOST}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEntry),
      });
    } catch (err) {
      console.warn('Backend server unreachable. Record saved securely to browser local database.');
    }

    setIsSubmitted(true);
    toast.success('Registration confirmation recorded!');
  };

  const handleClearStored = () => {
    if (window.confirm('Are you sure you want to clear all stored test registrations?')) {
      localStorage.removeItem('creativeshowz_summit_registrations');
      setSavedRegistrations([]);
      toast.warn('Stored test registrations cleared.');
    }
  };

  return (
    <section className="gandc-luxury-container py-5 my-4">
      {/* Background Animated Floating Golden Sparkle Stars */}
      <div className="sparkle-container">
        <span className="sparkle-star">✦</span>
        <span className="sparkle-star">✦</span>
        <span className="sparkle-star">✦</span>
        <span className="sparkle-star">✦</span>
        <span className="sparkle-star">✦</span>
        <span className="sparkle-star">✦</span>
      </div>

      <div className="container py-4 position-relative" style={{ zIndex: 3 }}>
        
        {/* Top Header Banner & Floating Plaque */}
        <div className="text-center mb-5 mx-auto" style={{ maxWidth: '950px' }}>
          
          <div className="mb-4">
            <div className="registration-open-plaque">
              <span className="text-warning fs-5">✦</span>
              <div>
                <h5 className="plaque-title mb-0">REGISTRATION OPEN</h5>
                <small className="text-white" style={{ fontSize: '11px', letterSpacing: '1.5px' }}>
                  BE PART OF THE MOST PRESTIGIOUS GATHERING OF GLOBAL WEDDING LEADERS
                </small>
              </div>
              <span className="text-warning fs-5">✦</span>
            </div>
          </div>

          <h2 className="gold-heading-serif mb-2" style={{ fontSize: '3.2rem', textTransform: 'uppercase' }}>
            GLAMOUR &amp; CONNECTIONS 2.0
          </h2>
          <h4 className="gold-subheading mb-4" style={{ fontSize: '1.25rem' }}>
            INTERNATIONAL WEDDING SUMMIT FOR THE INDIAN LUXURY WEDDINGS ECOSYSTEM
          </h4>

          <div className="d-flex flex-wrap justify-content-center gap-4 py-3 px-4 rounded-4 mb-4 shadow-sm" style={{
            background: '#ffffff',
            border: '1px solid #e0e0e0',
            color: '#3f3f3f'
          }}>
            <div className="d-flex align-items-center">
              <i className="fa fa-calendar-check me-2 fs-4" style={{ color: '#dcac35' }}></i>
              <span className="fw-semibold">7 September 2026</span>
            </div>
            <div className="d-flex align-items-center">
              <i className="fa fa-map-marker-alt me-2 fs-4" style={{ color: '#dcac35' }}></i>
              <span className="fw-semibold">Fairmont, Mumbai</span>
            </div>
            <div className="d-flex align-items-center">
              <i className="fa fa-trophy me-2 fs-4" style={{ color: '#dcac35' }}></i>
              <span className="fw-semibold text-dark">Award Nominations End: 15th August</span>
            </div>
          </div>
        </div>

        {isSubmitted ? (
          /* Confirmation Celebration State */
          <div className="row justify-content-center my-4">
            <div className="col-lg-8">
              <div className="p-5 rounded-4 text-center shadow-lg" style={{
                background: '#ffffff',
                border: '2px solid #dcac35'
              }}>
                <div className="mb-4">
                  <span className="d-inline-block p-4 rounded-circle mb-3" style={{ background: 'rgba(220, 172, 53, 0.12)' }}>
                    <i className="fa fa-check-circle fs-1" style={{ color: '#dcac35' }}></i>
                  </span>
                  <h3 className="fw-bold mb-2" style={{ color: '#222222' }}>Registration Submitted &amp; Under Verification!</h3>
                  <p className="mb-4" style={{ color: '#3f3f3f' }}>
                    Thank you, <strong style={{ color: '#c5a059' }}>{formData.fullName}</strong>. Your application for <strong>{formData.category}</strong> has been logged.
                  </p>
                </div>

                <div className="p-4 rounded-3 mb-4 mx-auto" style={{ maxWidth: '550px', background: '#F7F7F7', border: '1.5px dashed #dcac35' }}>
                  <small className="text-uppercase d-block mb-1" style={{ color: '#707070', letterSpacing: '1px' }}>Summit Registration Tracking ID</small>
                  <span className="fs-3 fw-bold tracking-wider" style={{ color: '#c5a059', fontFamily: 'monospace' }}>{ticketNumber}</span>
                  <hr className="border-secondary my-3" />
                  <div className="d-flex justify-content-between text-start small">
                    <div>
                      <span className="d-block text-muted">Pass Type</span>
                      <strong style={{ color: '#3f3f3f' }}>{regType === 'summit' ? 'Summit Delegate Pass' : 'Award Nomination'}</strong>
                    </div>
                    <div>
                      <span className="d-block text-muted">Transaction Ref</span>
                      <strong style={{ color: '#3f3f3f' }}>{formData.transactionId || 'Pending Verification'}</strong>
                    </div>
                    <div>
                      <span className="d-block text-muted">Date</span>
                      <strong style={{ color: '#3f3f3f' }}>7 Sep 2026</strong>
                    </div>
                  </div>
                </div>

                <p className="small text-muted mb-4">
                  Our accounting team at Creativeshowz will verify your SBI Bank / UPI payment reference and send your official digital badge to <strong>{formData.email}</strong> within 24 hours.
                </p>

                <button
                  onClick={() => setIsSubmitted(false)}
                  className="btn px-5 py-3 rounded-pill gold-sheen-btn"
                >
                  Register Another Delegate / Nominee
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* 3-Column Split Luxury Layout */
          <div className="row g-4 align-items-stretch">
            
            {/* Column 1: Poster & Pricing Structure */}
            <div className="col-lg-4 d-flex flex-column">
              <div className="luxury-card-glass p-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <div className="text-center mb-4 position-relative overflow-hidden gold-shimmer-frame corner-flourish">
                    <img
                      src="/images/summit_poster.jpg"
                      alt="Glamour & Connections 2.0 Summit"
                      className="img-fluid w-100 rounded-3"
                      style={{ maxHeight: '350px', objectFit: 'cover' }}
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                    <div className="position-absolute bottom-0 start-0 w-100 p-2 text-center" style={{ background: 'linear-gradient(0deg, rgba(28,87,161,0.95) 0%, rgba(28,87,161,0.7) 100%)' }}>
                      <small className="fw-bold text-white letter-spacing-1">📍 FAIRMONT, MUMBAI • 7 SEP 2026</small>
                    </div>
                  </div>

                  <h5 className="gold-subheading mb-3 border-bottom pb-2" style={{ borderColor: '#e0e0e0' }}>
                    <i className="fa fa-tags me-2" style={{ color: '#1c57a1' }}></i> Official Fee &amp; Price Structure
                  </h5>

                  {/* Pricing Cards */}
                  <div className="mb-4">
                    <h6 className="fw-bold mb-2 small text-uppercase" style={{ color: '#222222', letterSpacing: '1px' }}>
                      🏆 Award Nomination Submission
                    </h6>
                    <div className="p-2 rounded-3 mb-2 small d-flex justify-content-between" style={{ background: 'rgba(220,172,53,0.1)', borderLeft: '3px solid #dcac35' }}>
                      <span>Individual Award Fee</span>
                      <strong style={{ color: '#222222' }}>₹4,000 / $42</strong>
                    </div>
                    <div className="p-2 rounded-3 mb-3 small d-flex justify-content-between" style={{ background: 'rgba(220,172,53,0.1)', borderLeft: '3px solid #dcac35' }}>
                      <span>Company Award Fee</span>
                      <strong style={{ color: '#222222' }}>₹7,000 / $73</strong>
                    </div>
                    <small className="text-danger d-block mb-3 fw-semibold">
                      * Last date for Award Nominations: 15th August 2026
                    </small>
                  </div>

                  <div className="mb-3">
                    <h6 className="fw-bold mb-2 small text-uppercase" style={{ color: '#222222', letterSpacing: '1px' }}>
                      🎟️ Summit Registration (Without Stay)
                    </h6>
                    <ul className="list-unstyled small mb-3">
                      <li className="d-flex justify-content-between py-1 border-bottom" style={{ borderColor: '#e8e8e8' }}>
                        <span>Till 31st July:</span> <strong>₹15,000 / $158</strong>
                      </li>
                      <li className="d-flex justify-content-between py-1 border-bottom" style={{ borderColor: '#e8e8e8' }}>
                        <span>1st Aug - 15th Aug:</span> <strong>₹16,600 / $174</strong>
                      </li>
                      <li className="d-flex justify-content-between py-1">
                        <span>15th Aug - 30th Aug:</span> <strong>₹19,000 / $200</strong>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h6 className="fw-bold mb-2 small text-uppercase" style={{ color: '#222222', letterSpacing: '1px' }}>
                      🏨 Summit Registration (With Stay at Fairmont on 7th Sep)
                    </h6>
                    <ul className="list-unstyled small mb-0">
                      <li className="d-flex justify-content-between py-1 border-bottom" style={{ borderColor: '#e8e8e8' }}>
                        <span>Till 31st July:</span> <strong style={{ color: '#d59b39' }}>₹40,000 / $417</strong>
                      </li>
                      <li className="d-flex justify-content-between py-1 border-bottom" style={{ borderColor: '#e8e8e8' }}>
                        <span>1st Aug - 15th Aug:</span> <strong style={{ color: '#d59b39' }}>₹41,600 / $435</strong>
                      </li>
                      <li className="d-flex justify-content-between py-1">
                        <span>15th Aug - 30th Aug:</span> <strong style={{ color: '#d59b39' }}>₹44,000 / $460</strong>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-top text-center" style={{ borderColor: '#e0e0e0' }}>
                  <small className="text-muted d-block">All inclusive passes cover gala dinner, masterclasses &amp; VIP networking lounge.</small>
                </div>
              </div>
            </div>

            {/* Column 2: The Registration & Nomination Form */}
            <div className="col-lg-5 d-flex flex-column">
              <div className="luxury-card-glass corner-flourish p-4 h-100">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <h4 className="fw-bold mb-0" style={{ color: '#222222' }}>Delegate &amp; Nominee Form</h4>
                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      onClick={handleFillDummyData}
                      className="btn btn-sm rounded-pill px-3 fw-bold"
                      title="Auto-fill with realistic test data"
                      style={{ fontSize: '11px', color: '#ffffff', background: '#1c57a1', border: 'none' }}
                    >
                      ⚡ Fill Dummy Data
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowSavedList(!showSavedList)}
                      className="btn btn-sm rounded-pill px-3 fw-bold text-white"
                      style={{ fontSize: '11px', background: '#143e73', border: '1px solid #dcac35' }}
                    >
                      📋 Stored ({savedRegistrations.length})
                    </button>
                  </div>
                </div>
                <p className="small mb-3 text-muted">Select your category and fill in your details to reserve your place.</p>

                {/* Stored Registrations Viewer Drawer */}
                {showSavedList && (
                  <div className="p-3 mb-4 rounded-3 shadow-sm" style={{ background: '#F7F7F7', border: '1px solid #1c57a1' }}>
                    <div className="d-flex justify-content-between align-items-center mb-2 border-bottom pb-2">
                      <h6 className="mb-0 small fw-bold" style={{ color: '#222222' }}>📁 Browser Database (`localStorage`) Stored Entries</h6>
                      {savedRegistrations.length > 0 && (
                        <button onClick={handleClearStored} type="button" className="btn btn-danger btn-sm py-0 px-2" style={{ fontSize: '10px' }}>
                          Clear All
                        </button>
                      )}
                    </div>
                    {savedRegistrations.length === 0 ? (
                      <p className="small text-muted mb-0">No registrations stored yet. Click "Fill Dummy Data" &amp; submit one!</p>
                    ) : (
                      <div className="table-responsive" style={{ maxHeight: '220px', overflowY: 'auto' }}>
                        <table className="table table-sm table-bordered mb-0" style={{ fontSize: '11px', background: '#ffffff' }}>
                          <thead style={{ background: '#1c57a1', color: '#ffffff' }}>
                            <tr>
                              <th>ID</th>
                              <th>Name</th>
                              <th>Category</th>
                              <th>Ref / UTR</th>
                              <th>Timestamp</th>
                            </tr>
                          </thead>
                          <tbody>
                            {savedRegistrations.map((reg, idx) => (
                              <tr key={idx}>
                                <td className="fw-bold" style={{ color: '#1c57a1' }}>{reg.id}</td>
                                <td>{reg.fullName}</td>
                                <td>{reg.category}</td>
                                <td><code style={{ color: '#222222' }}>{reg.transactionId}</code></td>
                                <td className="text-muted">{reg.submittedAt}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  
                  {/* Registration Type Switcher */}
                  <div className="d-flex gap-2 mb-4 p-1 rounded-pill" style={{ background: '#F7F7F7', border: '1px solid #c7c7c7' }}>
                    <button
                      type="button"
                      onClick={() => setRegType('summit')}
                      className={`btn flex-grow-1 rounded-pill small py-2 fw-semibold ${regType === 'summit' ? 'active luxury-pill-btn' : 'luxury-pill-btn text-muted'}`}
                    >
                      🎟️ Summit Delegate Pass
                    </button>
                    <button
                      type="button"
                      onClick={() => setRegType('award')}
                      className={`btn flex-grow-1 rounded-pill small py-2 fw-semibold ${regType === 'award' ? 'active luxury-pill-btn' : 'luxury-pill-btn text-muted'}`}
                    >
                      🏆 Award Nomination
                    </button>
                  </div>

                  {/* Attending Category */}
                  <div className="mb-3">
                    <label className="form-label small fw-bold text-uppercase" style={{ color: '#222222' }}>
                      Attending Category <span className="text-danger">*</span>
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="form-select luxury-input rounded-3"
                      style={{ fontSize: '14px', padding: '12px' }}
                      required
                    >
                      {categories.map((cat, i) => (
                        <option key={i} value={cat}>
                          ✦ {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Package Selector based on Reg Type */}
                  <div className="mb-3">
                    <label className="form-label small fw-bold text-uppercase" style={{ color: '#222222' }}>
                      Select Fee Structure / Package <span className="text-danger">*</span>
                    </label>
                    {regType === 'summit' ? (
                      <div>
                        <div className="d-flex gap-2 mb-2">
                          <button
                            type="button"
                            onClick={() => { setStayOption('without_stay'); setSelectedTier('Till 31st July - ₹15,000 / $158'); }}
                            className={`btn btn-sm flex-grow-1 rounded-2 py-2 fw-bold ${stayOption === 'without_stay' ? 'text-dark' : 'text-muted'}`}
                            style={stayOption === 'without_stay' ? { background: 'linear-gradient(to right, #3A3089, #C83F74)', borderColor: 'transparent', color: '#ffffff' } : { background: '#F7F7F7', border: '1px solid #c7c7c7', color: '#3f3f3f' }}
                          >
                            Without Stay
                          </button>
                          <button
                            type="button"
                            onClick={() => { setStayOption('with_stay'); setSelectedTier('Till 31st July - ₹40,000 / $417'); }}
                            className={`btn btn-sm flex-grow-1 rounded-2 py-2 fw-bold ${stayOption === 'with_stay' ? 'text-dark' : 'text-muted'}`}
                            style={stayOption === 'with_stay' ? { background: 'linear-gradient(to right, #3A3089, #C83F74)', borderColor: 'transparent', color: '#ffffff' } : { background: '#F7F7F7', border: '1px solid #c7c7c7', color: '#3f3f3f' }}
                          >
                            With Stay (Fairmont 7th Sep)
                          </button>
                        </div>
                        <select
                          value={selectedTier}
                          onChange={(e) => setSelectedTier(e.target.value)}
                          className="form-select luxury-input rounded-3"
                          style={{ fontSize: '14px', padding: '12px' }}
                        >
                          {stayOption === 'without_stay' ? (
                            <>
                              <option value="Till 31st July - ₹15,000 / $158">Till 31st July - ₹15,000 / $158</option>
                              <option value="1st Aug - 15th Aug - ₹16,600 / $174">1st Aug - 15th Aug - ₹16,600 / $174</option>
                              <option value="15th Aug - 30th Aug - ₹19,000 / $200">15th Aug - 30th Aug - ₹19,000 / $200</option>
                            </>
                          ) : (
                            <>
                              <option value="Till 31st July - ₹40,000 / $417">Till 31st July - ₹40,000 / $417 (Includes Fairmont Stay)</option>
                              <option value="1st Aug - 15th Aug - ₹41,600 / $435">1st Aug - 15th Aug - ₹41,600 / $435 (Includes Fairmont Stay)</option>
                              <option value="15th Aug - 30th Aug - ₹44,000 / $460">15th Aug - 30th Aug - ₹44,000 / $460 (Includes Fairmont Stay)</option>
                            </>
                          )}
                        </select>
                      </div>
                    ) : (
                      <select
                        value={selectedTier}
                        onChange={(e) => setSelectedTier(e.target.value)}
                        className="form-select luxury-input rounded-3"
                        style={{ fontSize: '14px', padding: '12px' }}
                      >
                        <option value="Individual Award Nomination - ₹4,000 / $42">Individual Nomination - ₹4,000 / $42 (Ends 15th Aug)</option>
                        <option value="Company Award Nomination - ₹7,000 / $73">Company Nomination - ₹7,000 / $73 (Ends 15th Aug)</option>
                      </select>
                    )}
                  </div>

                  {/* Personal & Company Details */}
                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-dark">Full Name <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="e.g. Rahul Sharma"
                        className="form-control luxury-input rounded-3"
                        style={{ padding: '10px' }}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-dark">Phone / WhatsApp <span className="text-danger">*</span></label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 98765 43210"
                        className="form-control luxury-input rounded-3"
                        style={{ padding: '10px' }}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-dark">Email Address <span className="text-danger">*</span></label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="rahul@luxuryweddings.com"
                        className="form-control luxury-input rounded-3"
                        style={{ padding: '10px' }}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-dark">Company / Organization</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="e.g. Royal Events Pvt Ltd"
                        className="form-control luxury-input rounded-3"
                        style={{ padding: '10px' }}
                      />
                    </div>
                  </div>

                  {/* Payment Verification Input */}
                  <div className="mb-4 p-3 rounded-3" style={{ background: 'rgba(220, 172, 53, 0.08)', border: '1.5px dashed #dcac35' }}>
                    <label className="form-label small fw-bold d-block mb-1" style={{ color: '#222222' }}>
                      💳 Payment Reference / UPI Transaction ID <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="transactionId"
                      value={formData.transactionId}
                      onChange={handleInputChange}
                      placeholder="Enter 12-digit UPI / NEFT UTR Number after payment"
                      className="form-control luxury-input rounded-3"
                      style={{ padding: '10px' }}
                      required
                    />
                    <small className="text-muted d-block mt-1" style={{ fontSize: '11px' }}>
                      * Please complete bank transfer or UPI QR payment (refer to the right column) before submitting.
                    </small>
                  </div>

                  <button
                    type="submit"
                    className="btn w-100 py-3 rounded-pill gold-sheen-btn text-uppercase"
                  >
                    Confirm Registration &amp; Submit <i className="fa fa-arrow-right ms-2"></i>
                  </button>

                </form>
              </div>
            </div>

            {/* Column 3: Payment Details & UPI QR Code */}
            <div className="col-lg-3 d-flex flex-column">
              <div className="luxury-card-glass p-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <h5 className="fw-bold mb-3 border-bottom pb-2" style={{ color: '#222222', borderColor: '#e0e0e0' }}>
                    <i className="fa fa-university me-2" style={{ color: '#1c57a1' }}></i> Official Payment Details
                  </h5>

                  {/* SBI Bank Card */}
                  <div className="p-3 rounded-3 mb-4" style={{ background: '#F7F7F7', border: '1px solid rgba(220, 172, 53, 0.4)' }}>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <small className="text-muted text-uppercase" style={{ fontSize: '11px' }}>Bank Transfer (NEFT/RTGS)</small>
                      <span className="badge text-dark fw-bold" style={{ background: '#dcac35', fontSize: '10px' }}>SBI BANK</span>
                    </div>

                    <div className="mb-2">
                      <small className="text-muted d-block" style={{ fontSize: '11px' }}>Account Name</small>
                      <strong style={{ color: '#3f3f3f' }}>Creativeshowz</strong>
                    </div>

                    <div className="mb-2 d-flex justify-content-between align-items-center">
                      <div>
                        <small className="text-muted d-block" style={{ fontSize: '11px' }}>Current A/C No.</small>
                        <strong className="tracking-wide" style={{ color: '#222222', fontSize: '15px' }}>42658689567</strong>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy('42658689567', 'A/C No.')}
                        className="btn btn-sm px-2 py-1 fw-bold"
                        title="Copy A/C Number"
                        style={{ background: '#1c57a1', color: '#ffffff', border: 'none' }}
                      >
                        <i className="fa fa-copy"></i>
                      </button>
                    </div>

                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <small className="text-muted d-block" style={{ fontSize: '11px' }}>IFSC Code</small>
                        <strong style={{ color: '#3f3f3f', fontSize: '14px' }}>SBIN0000604</strong>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy('SBIN0000604', 'IFSC Code')}
                        className="btn btn-sm px-2 py-1 fw-bold"
                        title="Copy IFSC Code"
                        style={{ background: '#1c57a1', color: '#ffffff', border: 'none' }}
                      >
                        <i className="fa fa-copy"></i>
                      </button>
                    </div>
                  </div>

                  {/* UPI QR Code Section */}
                  <div className="text-center p-3 rounded-3" style={{ background: '#ffffff', border: '2px solid #1c57a1' }}>
                    <small className="fw-bold text-dark d-block mb-2">
                      📲 Scan to Pay with any UPI App
                    </small>
                    <div className="p-2 mx-auto mb-2" style={{ maxWidth: '180px' }}>
                      <img
                        src="/images/upi_qr.jpg"
                        alt="Creativeshowz UPI QR"
                        className="img-fluid w-100 rounded-2 shadow-sm"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>
                    <div className="p-2 rounded-2 bg-light d-flex justify-content-between align-items-center border">
                      <span className="text-dark small fw-bold text-truncate me-1" style={{ fontSize: '12px' }}>
                        creativeshowz@oksbi
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy('creativeshowz@oksbi', 'UPI ID')}
                        className="btn btn-sm px-2 py-0 fw-bold"
                        style={{ background: '#1c57a1', color: '#ffffff', border: 'none', fontSize: '11px' }}
                      >
                        Copy
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-2 border-top text-center" style={{ borderColor: '#e0e0e0' }}>
                  <small className="text-muted d-block" style={{ fontSize: '11px' }}>
                    💬 Need Help? Call/WhatsApp: <strong style={{ color: '#222222' }}>+91 81306 55455</strong>
                  </small>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Standard Website Graphics & Visual Highlights Showcase */}
        <div className="row align-items-center mt-5 pt-5 border-top" style={{ borderColor: '#1c57a1' }}>
          <div className="col-lg-12 mb-4 text-center">
            <h4 className="gold-subheading mb-2">✦ GLAMOUR &amp; CONNECTIONS VISUAL HIGHLIGHTS ✦</h4>
            <p className="small text-muted mb-4">Experience the prestige, world-class production, and exclusive networking of Creativeshowz conventions</p>
          </div>
          <div className="col-md-4 mb-4">
            <div className="gold-shimmer-frame overflow-hidden rounded-3 shadow-sm bg-white">
              <img
                src="/images/gandc/gandc4.png"
                alt="Glamour & Connections Stage & VIP Networking"
                className="img-fluid w-100"
                style={{ height: '260px', objectFit: 'cover' }}
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <div className="p-3 text-center bg-white border-top">
                <h6 className="fw-bold mb-1 small text-dark">Elite Global Networking</h6>
                <small className="text-muted d-block" style={{ fontSize: '11px' }}>Connecting luxury planners &amp; hospitality leaders</small>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="gold-shimmer-frame overflow-hidden rounded-3 shadow-sm bg-white">
              <img
                src="/images/gandc/gandc2.png"
                alt="Excellence in Action & Masterclasses"
                className="img-fluid w-100"
                style={{ height: '260px', objectFit: 'cover' }}
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <div className="p-3 text-center bg-white border-top">
                <h6 className="fw-bold mb-1 small text-dark">Visionary Masterclasses</h6>
                <small className="text-muted d-block" style={{ fontSize: '11px' }}>Insights from award-winning tastemakers</small>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="gold-shimmer-frame overflow-hidden rounded-3 shadow-sm bg-white">
              <img
                src="/images/gandc/gandc1.png"
                alt="VIP Gala & Award Nominations"
                className="img-fluid w-100"
                style={{ height: '260px', objectFit: 'cover' }}
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <div className="p-3 text-center bg-white border-top">
                <h6 className="fw-bold mb-1 small text-dark">Excellence Awards Gala</h6>
                <small className="text-muted d-block" style={{ fontSize: '11px' }}>Celebrating extraordinary wedding achievements</small>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
