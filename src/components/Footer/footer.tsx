//import React from 'react';

import host from "../../host";

export const Footer = () => {
  return (
    <>
      {/* Footer starts */}
      <footer
        className="pt-10 pb-5"
        style={{ backgroundImage: "url(images/pexels-sascha.jpg)" }}
      >
        <div className="container mb-0">
          <div className="row">
            {/* About Section */}
            <div className="col-lg-4 col-md-6 mb-0 pe-lg-4">
              <div className="footer-about">
                <img src={`${host}/logo-1.png`} alt="Creativeshowz logo" style={{ width: '200px', height: 'auto' }} />
                <p className="mt-3 mb-3 white">
                  At Creativeshowz, we transform ideas into unforgettable events. From weddings to
                  corporate launches, our team crafts experiences that inspire.
                </p>
                <div className="social-links">
                  <ul>

                    <li>
  <a
    href="https://www.facebook.com/creativeshowzevents/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <i className="fab fa-facebook" />
  </a>
</li>


                    <li>
  <a
    href="https://x.com/creativeshowz"
    target="_blank"
    rel="noopener noreferrer"
  >
    <i className="fab fa-twitter" />
  </a>
</li>



                    <li>
  <a
    href="https://www.instagram.com/creativeshowz/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <i className="fab fa-instagram" />
  </a>
</li>

                    
                    <li>
  <a
    href="https://www.linkedin.com/company/creativeshowz/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <i className="fab fa-linkedin" />
  </a>
</li>

                  </ul>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-lg-2 col-md-6 mb-5">
              <div className="footer-links">
                <h4 className="white mb-4">Quick Links</h4>
                <ul className="list">
                  <li className="pb-2"><a href="/about">About Us</a></li>
                  <li className="pb-2"><a href="/services">Our Services</a></li>
                  <li className="pb-2"><a href="/media">Media</a></li>
                  <li className="pb-2"><a href="/testimonials">Testimonials</a></li>
                  <li><a href="/contact">Contact Us</a></li>
                </ul>
              </div>
            </div>

            {/* Contact Info */}
            <div className="col-lg-3 col-md-6 mb-5">
              <div className="footer-links">
                <h4 className="white mb-4">Get In Touch</h4>
                <p className="mb-3 white">
404,A4 Rizvi Residency Kalina Santacruz,East Mumbai (M.H.) 400092       </p>
                <div className="footer-contact d-flex align-items-center mb-3">
                  <i className="fa fa-phone white fs-4" />
                  <div className="footer-contact-content ps-3">
                    <h6 className="white mb-0">+91 81306 55455</h6>
                    <small className="white">Customer Support</small>
                  </div>
                </div>
                <div className="footer-contact d-flex align-items-center">
                  <i className="fa fa-envelope white fs-4" />
                  <div className="footer-contact-content ps-3">
                    <h6 className="white mb-0" style={{fontSize: '14px'}}>Creativeshowz@gmail.com</h6>
                    <small className="white">Email Us</small>
                  </div>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="col-lg-3 col-md-6 mb-5" >
              <div className="footer-links">
                <h4 className="white mb-4">Stay Connected</h4>
                <div className="newsletter-form">
                  <p className="mb-3 white">
                    Sign up to receive the latest updates and behind-the-scenes content.
                  </p>
                  <form action="#" method="get" className="border-0">
                    <input
                      type="email"
                      placeholder="Email Address"
                      className="w-100 mb-2"
                      required
                    />
                    <button className="nir-btn w-100">Subscribe</button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="theme-overlay opacity-90" />
      </footer>

      {/* Copyright */}
      <div className="footer-copyright bg-theme1">
        <div className="container">
          <p className="m-0 white text-center py-4">
            © {new Date().getFullYear()} Creativeshowz. All Rights Reserved.
          </p>
        </div>
      </div>
    </>
  );
};
