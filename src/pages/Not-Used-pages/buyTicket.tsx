import React, { useState } from 'react';
import { Banner } from '../../components/Banner/banner';

export const BuyTicket = () => {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    event: '',
    quantity: 1,
    payment: 'online',
    referral: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Ticket Data:', form);
    alert('Your ticket has been booked!');
  };

  return (
    <>
      <Banner Name="Buy Ticket" />
      <section className="buy-ticket min-vh-100 d-flex align-items-center bg-light py-6">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-15 col-lg-12">
              <div className="ticket-form p-5 bg-white rounded border border-light shadow-sm">
                <h3 className="mb-4 text-center">Book Your Event Ticket</h3>
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    {/* Left Column */}
                    <div className="col-md-6">
                      <div className="form-group mb-3">
                        <label className="form-label">Full Name</label>
                        <input
                          type="text"
                          name="fullName"
                          className="form-control"
                          value={form.fullName}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="form-group mb-3">
                        <label className="form-label">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          className="form-control"
                          value={form.email}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="form-group mb-3">
                        <label className="form-label">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          className="form-control"
                          value={form.phone}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="form-group mb-3">
                        <label className="form-label">Address</label>
                        <textarea
                          name="address"
                          className="form-control"
                          rows={2}
                          value={form.address}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="form-group mb-3">
                        <label className="form-label">How did you hear about us?</label>
                        <select
                          name="referral"
                          className="form-select"
                          value={form.referral}
                          onChange={handleChange}
                          required
                        >
                          <option value="" >-- Select an Option --</option>
                          <option value="social-media" style={{color: 'gold'}}>Social Media</option>
                          <option value="friend" style={{color: 'gold'}}>Friend / Family</option>
                          <option value="ads" style={{color: 'gold'}}>Online Ads</option>
                          <option value="google" style={{color: 'gold'}}>Google Search</option>
                          <option value="others" style={{color: 'gold'}}>Others</option>
                        </select>
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className="col-md-6">
                      <div className="form-group mb-3">
                        <label className="form-label">Select Event</label>
                        <select
                          name="event"
                          className="form-select"
                          value={form.event}
                          onChange={handleChange}
                          required
                        >
                          <option value="" >-- Select an Event --</option>
                          <option value="wedding-show" style={{color: 'gold'}}>Wedding Show 2025</option>
                          <option value="corporate-summit" style={{color: 'gold'}}>Corporate Summit</option>
                          <option value="music-night" style={{color: 'gold'}}>Live Music Night</option>
                          <option value="exhibition" style={{color: 'gold'}}>Mega Expo 2025</option>
                        </select>
                      </div>

                      <div className="form-group mb-3">
                        <label className="form-label">Ticket Quantity</label>
                        <input
                          type="number"
                          name="quantity"
                          className="form-control"
                          min={1}
                          value={form.quantity}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="form-group mb-4">
                        <label className="form-label">Payment Method</label>
                        <div className="d-flex gap-4 mt-2 flex-wrap">
                          <div className="form-check">
                            <input
                              type="radio"
                              id="payOnline"
                              name="payment"
                              value="online"
                              checked={form.payment === 'online'}
                              onChange={handleChange}
                              className="form-check-input"
                            />
                            <label htmlFor="payOnline" className="form-check-label">Online Payment</label>
                          </div>
                          <div className="form-check">
                            <input
                              type="radio"
                              id="payCod"
                              name="payment"
                              value="cod"
                              checked={form.payment === 'cod'}
                              onChange={handleChange}
                              className="form-check-input"
                            />
                            <label htmlFor="payCod" className="form-check-label">Cash at Venue</label>
                          </div>
                        </div>
                      </div>

                      <div className="text-center">
                        <button type="submit" className="btn btn-primary px-5 py-2 w-100">
                          Confirm Booking
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
