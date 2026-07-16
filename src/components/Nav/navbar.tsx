import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import host from '../../host';

export const Navbar: React.FC = () => {
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const toggleDropdown = (menuName: string) => {
    setOpenDropdown((prev) => (prev === menuName ? null : menuName));
  };

  useEffect(() => {
    // =========================
    // Sticky Navbar Scroll
    // =========================
    const handleScroll = () => {
      const scrollTop = window.scrollY;

      if (scrollTop > 70) {
        $('.header_menu').addClass('fixed-top animated slideInDown');
      } else {
        $('.header_menu').removeClass('fixed-top animated slideInDown');
      }

      if (scrollTop > 10) {
        $('.navbar').addClass('navbar-sticky-in');
      } else {
        $('.navbar').removeClass('navbar-sticky-in');
      }
    };

    $(window).on('scroll', handleScroll);

    // =========================
    // Desktop Dropdown Hover
    // =========================
    const $navItems = $('.navbar-nav li');

    $navItems.hover(
      function () {
        if (window.innerWidth > 992) {
          $(this)
            .children('.dropdown-menu')
            .stop(true, true)
            .slideDown(250);
        }
      },
      function () {
        if (window.innerWidth > 992) {
          $(this)
            .children('.dropdown-menu')
            .stop(true, true)
            .slideUp(200);
        }
      }
    );

    // =========================
    // Hide Header on Scroll Down
    // =========================
    let prevScroll = window.scrollY;
    let prevDirection = 0;
    let curDirection = 0;

    const threshold = 200;

    const header = document.getElementById('header_menu');

    const toggleHeader = () => {
      if (!header) return;

      if (curDirection === 2 && window.scrollY > threshold) {
        header.classList.add('hide');
        $('.sticky1').addClass('tab-sticky');
      } else if (curDirection === 1) {
        header.classList.remove('hide');
        $('.sticky1').removeClass('tab-sticky');
      }
    };

    const checkScroll = () => {
      const curScroll = window.scrollY;

      curDirection = curScroll > prevScroll ? 2 : 1;

      if (curDirection !== prevDirection) {
        toggleHeader();
        prevDirection = curDirection;
      }

      prevScroll = curScroll;
    };

    window.addEventListener('scroll', checkScroll);

    return () => {
      $(window).off('scroll', handleScroll);
      $navItems.off('mouseenter mouseleave');
      window.removeEventListener('scroll', checkScroll);
    };
  }, []);

  const isActive = (path: string): string =>
    location.pathname === path ? 'active' : '';

  return (
    <header className="main_header_area">
      <div className="header_menu" id="header_menu">
        <nav className="navbar navbar-default">
          <div className="container">
            <div className="navbar-flex d-flex align-items-center justify-content-between w-100 pb-100 pt-1">

{/* Logo */}
<div className="navbar-header">
  <Link className="navbar-brand d-flex align-items-center" to="/">
    
    <img
      src={`${host}/logo-1.png`}
      alt="Creativeshowz Logo"
      style={{
        width: '190px',
        height: 'auto',
        objectFit: 'contain'
      }}
    />

    <img
      src={`${host}/logo-1.png`}
      alt="Creativeshowz Logo"
      style={{
        width: '190px',
        height: 'auto',
        objectFit: 'contain'
      }}
    />

  </Link>
</div>

              {/* ========================= */}
              {/* Desktop Menu */}
              {/* ========================= */}

              <ul className="nav navbar-nav d-none d-lg-flex" id="desktop-menu">

                <li className={`dropdown submenu ${isActive('/')}`}>
                  <Link to="/">Home</Link>
                </li>

                <li className={isActive('/about')}>
                  <Link to="/about">About Us</Link>
                </li>

                <li className={isActive('/events')}>
                  <Link to="/events">Events</Link>
                </li>

                <li className={isActive('/register')}>
                  <Link to="/register">Register</Link>
                </li>

                <li className={isActive('/g&c')}>
                  <Link to="/g&c">G &amp; C</Link>
                </li>

                {/* SERVICES */}
                <li className="submenu dropdown position-relative">

                 <li className="submenu dropdown position-relative">
  <Link to="/services">
    Services <i className="fas fa-caret-down ms-1"></i>
  </Link> </li>

                  <ul className="dropdown-menu">

                    <li>
                      <Link to="/wedding-planning">
                        Wedding Planning
                      </Link>
                    </li>

                    <li>
                      <Link to="/corporate-event">
                        Corporate Event
                      </Link>
                    </li>

                    <li>
                      <Link to="/concerts-and-celebrity-managment">
                        Concerts And Celebrity Management
                      </Link>
                    </li>

                    <li>
                      <Link to="/social-events">
                        Social Events
                      </Link>
                    </li>

                    <li>
                      <Link to="/sports-events">
                        Sports Events
                      </Link>
                    </li>

                    <li>
                      <Link to="/consulting">
                        Consulting
                      </Link>
                    </li>
                    <li>
  <a href="/podcast">
    Podcast
  </a>
</li>

                  </ul>
                </li>

                {/* MORE */}
                <li className="submenu dropdown position-relative">

                  <a href="#!">
                    More <i className="fas fa-caret-down ms-1"></i>
                  </a>

                  <ul className="dropdown-menu">

                    <li>
                      <Link to="/events-schedule">
                        Event Schedule
                      </Link>
                    </li>

                    <li>
                      <Link to="/media">
                        Media
                      </Link>
                    </li>

                    <li>
                      <Link to="/gallery">
                        Gallery
                      </Link>
                    </li>

                    {/* <li>
                      <Link to="/testimonials">
                        Testimonials
                      </Link>
                    </li> */}

                    <li>
                      <Link to="/faq">
                        F.A.Q
                      </Link>
                    </li>

                  </ul>
                </li>

                {/* Discreet 3-Dot Tab for Private Admin & Staff Portal */}
                <li className="submenu dropdown position-relative ms-1">
                  <a href="#" className="d-flex align-items-center px-2 py-1 text-secondary" title="Staff Portal & Internal Systems" style={{ fontSize: '20px', fontWeight: 'bold', textDecoration: 'none' }}>
                    ⋮
                  </a>
                  <ul className="dropdown-menu shadow-lg rounded-4 border border-secondary p-2" style={{ background: '#120f1f', minWidth: '210px' }}>
                    <li>
                      <Link to="/database" className="dropdown-item py-2 rounded-2 text-white small d-flex align-items-center" style={{ transition: '0.2s' }}>
                        <i className="fa fa-user-shield me-2 text-warning"></i> Staff / Admin Login
                      </Link>
                    </li>
                    <li>
                      <Link to="/register" className="dropdown-item py-2 rounded-2 text-light small d-flex align-items-center" style={{ transition: '0.2s' }}>
                        <i className="fa fa-clipboard-list me-2 text-info"></i> Delegate Desk
                      </Link>
                    </li>
                  </ul>
                </li>
              </ul>

              {/* ========================= */}
              {/* Mobile Toggle */}
              {/* ========================= */}

              <button
                className="navbar-toggler d-lg-none"
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation"
              >
                <span>☰</span>
              </button>

              {/* Contact Button */}

              <div className="register-login d-none d-lg-flex align-items-center gap-2">
                <Link to="/register" className="nir-btn bg-theme white me-1" style={{ padding: '10px 22px', fontSize: '14px' }}>
                  Register <i className="fa fa-ticket-alt ms-1"></i>
                </Link>
                <Link to="/contact" className="nir-btn white" style={{ padding: '10px 22px', fontSize: '14px' }}>
                  Contact Us <i className="fa fa-angle-right"></i>
                </Link>
              </div>

            </div>
          </div>
        </nav>

        {/* ========================= */}
        {/* Mobile Menu */}
        {/* ========================= */}

        {mobileMenuOpen && (
          <div className="mobile-menu d-lg-none mt-3">

            <ul className="nav flex-column">

              <li className={isActive('/')}>
                <Link to="/">Home</Link>
              </li>

              <li className={isActive('/about')}>
                <Link to="/about">About Us</Link>
              </li>

              <li className={isActive('/events')}>
                <Link to="/events">Events</Link>
              </li>

              <li className={isActive('/register')}>
                <Link to="/register">Register</Link>
              </li>

              <li>
                <Link to="/g&c">G &amp; C</Link>
              </li>

              <li className="border-top border-dark pt-2 mt-2">
                <Link to="/database" className="text-muted small">⋮ Internal Staff Portal</Link>
              </li>

              {/* SERVICES MOBILE */}

              <li>

                <div
                  onClick={() => toggleDropdown('services')}
                  className="d-flex justify-content-between align-items-center"
                  style={{ cursor: 'pointer' }}
                >
                  <span>Services</span>

                  <i
                    className={`fas fa-caret-${
                      openDropdown === 'services' ? 'up' : 'down'
                    } ms-1`}
                  ></i>
                </div>

                {openDropdown === 'services' && (
                  <ul
  className={`dropdown-menu mt-2 ${
    openDropdown === 'services' ? 'show' : ''
  }`}
>

                    <li>
                      <Link to="/wedding-planning">
                        Wedding Planning
                      </Link>
                    </li>

                    <li>
                      <Link to="/corporate-event">
                        Corporate Event
                      </Link>
                    </li>

                    <li>
                      <Link to="/concerts-and-celebrity-managment">
                        Concerts And Celebrity Management
                      </Link>
                    </li>

                    <li>
                      <Link to="/social-events">
                        Social Events
                      </Link>
                    </li>

                    <li>
                      <Link to="/sports-events">
                        Sports Events
                      </Link>
                    </li>

                    <li>
                      <Link to="/consulting">
                        Consulting
                      </Link>
                    </li>

                  </ul>
                )}
              </li>

              {/* MORE MOBILE */}

              <li>

                <div
                  onClick={() => toggleDropdown('more')}
                  className="d-flex justify-content-between align-items-center"
                  style={{ cursor: 'pointer' }}
                >
                  <span>More</span>

                  <i
                    className={`fas fa-caret-${
                      openDropdown === 'more' ? 'up' : 'down'
                    } ms-1`}
                  ></i>
                </div>

                {openDropdown === 'more' && (
                  <ul
  className={`dropdown-menu mt-2 ${
    openDropdown === 'more' ? 'show' : ''
  }`}
>

                    <li>
                      <Link to="/events-schedule">
                        Event Schedule
                      </Link>
                    </li>

                    <li>
                      <Link to="/media">
                        Media
                      </Link>
                    </li>

                    <li>
                      <Link to="/gallery">
                        Gallery
                      </Link>
                    </li>

                    <li>
                      <Link to="/testimonials">
                        Testimonials
                      </Link>
                    </li>

                    <li>
                      <Link to="/faq">
                        F.A.Q
                      </Link>
                    </li>

                    <li>
                      <Link to="/approach">
                        Our Approach
                      </Link>
                    </li>

                  </ul>
                )}
              </li>

              <li>
                <Link to="/contact">
                  Contact Us
                </Link>
              </li>

            </ul>
          </div>
        )}
      </div>
    </header>
  );
};