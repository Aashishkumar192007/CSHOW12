import React, { useEffect, useState } from 'react';
import { TestimonialSlider } from '../components/swipper/swipper';
// import  { EventCounters } from '../components/Counter/EventTimer'; 
import { useAnimatedHeadline } from '../components/Animate_HeadLine/AnimateHeadline';
import { VideoBanner } from '../components/Video/Videobanner';
import { SummitForm } from '../components/SummitRegistration/SummitForm';
import host from '../host';

export const Index: React.FC = () => {
  useAnimatedHeadline();

  const services = [
    {
      title: "Wedding Planning",
      icon: "fa-crown",
      description: "Crafting luxurious, tailor-made weddings with exquisite décor and seamless coordination.",
      image: `${host}/Services/wedding.png`
    },
    {
      title: "Consulting",
      icon: "fa-comments",
      description: "Expert advice to conceptualize, budget, and streamline your entire event journey.",
      image: `${host}/Services/consulting.png`
    },
    {
      title: "Wedding Zones",
      icon: "fa-heart",
      description: "Themed zones & installations that add immersive charm to your wedding venue.",
      image: `${host}/Services/wedding_zones.png`
    },
    {
      title: "Logistics & Hospitality",
      icon: "fa-shuttle-van",
      description: "Guest management, travel, accommodation & on-ground logistics handled gracefully.",
      image: `${host}/Services/logistics_hospitality.png`
    },
    {
      title: "Gifting and Hampers",
      icon: "fa-gift",
      description: "Elegant, curated hampers and bespoke gifting solutions that delight your guests.",
      image: `${host}/Services/gifting_hampers.png`
    },
    {
      title: "Celebrity Management",
      icon: "fa-star",
      description: "From Bollywood stars to artists & influencers, adding star power to your events.",
      image: `${host}/Services/celebrity_management.png`
    },
    {
      title: "Commercial",
      icon: "fa-building",
      description: "Product launches, exhibitions, brand activations & other corporate showcases.",
      image: `${host}/Services/commercial.png`
    },
    {
      title: "Public Relation Services",
      icon: "fa-bullhorn",
      description: "Crafting the perfect buzz around your event with media outreach & press coverage.",
      image: `${host}/Services/public_relation.png`
    },
    {
      title: "Food and Catering",
      icon: "fa-utensils",
      description: "Curated menus, global cuisines & exquisite presentation that impress every palate.",
      image: `${host}/Services/food_catering.png`
    },
    {
      title: "Sports Event",
      icon: "fa-futbol",
      description: "Complete management of tournaments, fan zones & sports-related activations.",
      image: `${host}/Services/sports_event.png`
    },
    {
      title: "Social Event",
      icon: "fa-users",
      description: "Anniversaries, birthdays & private gatherings crafted with style & warmth.",
      image: `${host}/Services/social_event.png`  
    },
    {
      title: "Concerts or Live Events",
      icon: "fa-music",
      description: "Large-scale shows, concerts, and entertainment spectacles brought to life flawlessly.",
      image : `${host}/Services/events.png`
    },
    {
      title: "Corporate Event",
      icon: "fa-briefcase",
      description: "Seamless planning & execution of conferences, meetings & awards nights.",
      image : `${host}/Services/corporateEvents.png`
    },
  ];

  // split into rows of 3
  const rows = [];
  for (let i = 0; i < services.length; i += 3) {
    rows.push(services.slice(i, i + 3));
  }

  const targets = [850, 300, 98, 25]; // Target numbers

  // Initialize counters
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);

  useEffect(() => {
    const intervals: ReturnType<typeof setInterval>[] = [];

    targets.forEach((target, index) => {
      const increment = Math.ceil(target / 100); // Adjust speed by changing divisor
      intervals[index] = setInterval(() => {
        setCounts(prevCounts => {
          const newCounts = [...prevCounts];
          if (newCounts[index] < target) {
            newCounts[index] = Math.min(newCounts[index] + increment, target);
          }
          return newCounts;
        });
      }, 20); // Adjust speed by changing interval time
    });

    return () => intervals.forEach(clearInterval);
  }, []);

  return (
<>
<section
  className="banner overflow-hidden position-relative d-flex justify-content-center align-items-center"
  style={{ minHeight: "99%",maxHeight:"100%" }}
>
  <video
    autoPlay
    muted
    loop
    playsInline
    className="video-background"
  >
    <source src={`/images/Vdo/cs.mp4`} type="video/mp4" />
    Your browser does not support the video tag.
  </video>
    <div className="black-overlay"></div>


</section>

{/* Glamour & Connections 2.0 Summit Registration Section */}
<SummitForm />
 
<section className="coming-countermain p-4">
  <div className="container">
    <div className="row">
      <div className="col-lg-7">
        <h2 className="mb-2" style={{ fontSize: "2.5rem", fontWeight: "700", color: "white" }}>
          Welcome To Creativeshowz
        </h2>
        <p style={{ fontSize: "1.0rem", color: "white" }}>
          “Where ideas take shape, stories come alive, and every moment becomes a masterpiece.”
        </p>
      </div>
    </div>
  </div>
</section>


  {/* coming counter Ends */}
  {/* about-us starts */}
<section
  className="about-us about-features pt-12 pb-8"
  style={{ backgroundImage: "url(images/testimonial-1.png)" }}
>
  <div className="container">
    <div className="about-image-box">
      <div className="row d-flex align-items-center justify-content-between">
        <div className="col-lg-7 pe-lg-4">
          <div
            className="about-features"
            style={{ backgroundImage: "url(images/contentbg.png)" }}
          >
            <div className="row align-items-center">
              <div className="col-lg-6">
                <div className="features-infobox border-all p-5 box-shadow bg-white text-center mb-4">
                  <div className="infobox-icon mb-2">
                    <i className="fa fa-star fs-1 theme" />
                  </div>
                  <div className="box-body">
                    <h4 className="infobox-title">Bespoke Luxury</h4>
                    <p className="mb-2">
                     Tailor-made celebrations in the world’s most sought-after destinations.
                    </p>
                    <a href="/about" className="theme">
                      Learn More <i className="fa fa-angle-right " />
                    </a>
                  </div>
                </div>
                <div className="features-infobox border-all p-5 box-shadow bg-white text-center mb-4">
                  <div className="infobox-icon mb-2">
                    <i className="fa fa-handshake fs-1 theme" />
                  </div>
                  <div className="box-body">
                    <h4 className="infobox-title">Global Network</h4>
                    <p className="mb-2">
                      Access to elite venues, designers, chefs, and hospitality brands worldwide.
                    </p>
                    <a href="/about" className="theme">
                      Learn More <i className="fa fa-angle-right " />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="features-infobox border-all p-5 box-shadow bg-white text-center mb-4">
                  <div className="infobox-icon mb-2">
                    <i className="fa fa-users fs-1 theme" />
                  </div>
                  <div className="box-body">
                    <h4 className="infobox-title">Complete Ecosystem</h4>
                    <p className="mb-2">
                     From pre-marital counseling to luxury gifting, lifestyle experiences, networking and curated media, every element is under one roof.
                    </p>
                    <a href="/about" className="theme">
                      Learn More <i className="fa fa-angle-right " />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-5 ps-lg-4">
          <div className="about-content text-center text-lg-start mb-4">
            <h4 className="h-title">WHY US?</h4>
            <div
              className="selector4"
              style={{ display: "flex", justifyContent: "center" }}
            >
              <h2 className="ah-headline">
                <span>Why You Should Choose</span>
                <span className="ah-words-wrapper white theme">
                  <b className="is-visible textcap">Creativeshowz</b>
                  <b>Creativeshowz</b>
                </span>
              </h2>
            </div>
            <p className="mb-4">
              At Creativeshowz, we don’t just design weddings and events — we create legacy experiences. Each moment is crafted with precision, discretion, and artistry, ensuring your celebration is as rare and remarkable as your story.
            </p>
            <p>Led by varnika Bhargava, a visionary wedding educator and industry leader, Creativeshowz is where luxury, intelligence, and experience unite.</p>
<p>Choosing Creativeshowz means choosing timeless elegance, seamless execution, and unforgettable memories.</p>
            <a href="/about" className="nir-btn">
              Know More <i className="fa fa-angle-right " />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


  {/* about-us ends */}
  {/* about-us starts */}
<section className="about-us about-before pt-12">
  <div className="container">
    <div className="about-image-box">
      <div className="row d-flex align-items-center justify-content-between">
        <div className="col-lg-5 pe-4">
          <div className="about-content section-title text-lg-start text-center mb-4">
            <h3 className="h-title">About</h3>
            <h4 className="theme"> Creativeshowz Events</h4>
            <div
              className="selector4"
              style={{ display: "flex", justifyContent: "center" }}
            >
              <h2 className="ah-headline">
                <span>Crafting Unforgettable</span>
                <span className="ah-words-wrapper white theme">
                  <b className="is-visible textcap">Moments</b>
                  <b>Moments</b>
                </span>
              </h2>
            </div>
            <p className="mb-4">
              At <strong>Creativeshowz</strong>, we specialize in crafting unforgettable moments across a spectrum of exclusive events, tailored to meet your dreams with precision and flair. Whether it's the grandeur of a destination wedding, the excitement of a corporate gathering, or the energy of a sports event, our expertise ensures excellence at every step.
            </p>
            <a href="/about" className="nir-btn">
              Discover Now <i className="fa fa-angle-right " />
            </a>
          </div>
        </div>
        <div className="col-lg-7 ps-4">
          <div
            className="about-features"
            style={{ backgroundImage: "url(images/contentbg.png)" }}
          >
            <div className="row align-items-center">
              <div className="col-lg-6 mb-4">
                <img src={`${host}/index/index1.png`} alt="Event Planning" />
              </div>
              <div className="col-lg-6">
                <img src={`${host}/index/index2.png`} alt="Wedding Decor" className="mb-4" />
                <img src={`${host}/index/index3.png`} alt="Corporate Setup" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

  {/* about-us ends */}
  {/* Counter Starts*/}
<section className="counter-section bg-white pb-3">
  <div className="container">
    {/* <div className="counter"> */}
      <div className="row">
        <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
          <div className="counter-item">
            <div className="counter-content text-center">
              <h2 className="value">{counts[0]}+</h2>
              <span className="m-0">Happy Clients</span>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
          <div className="counter-item">
            <div className="counter-content text-center">
              <h2 className="value">{counts[1]}+</h2>
              <span className="m-0">Successful Events</span>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
          <div className="counter-item">
            <div className="counter-content text-center">
              <h2 className="value mb-0">{counts[2]}%</h2>
              <span className="m-0">Positive Feedback</span>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
          <div className="counter-item">
            <div className="counter-content text-center">
              <h2 className="value mb-0">{counts[3]}+</h2>
              <span className="m-0">Corporate Partners</span>
            </div>
          </div>
        </div>
      {/* </div> */}
    </div>
  </div>
</section>

  {/* Counter ends*/}
  {/* event-schedule starts */}
{/* <EventScheduleComp /> */}
  {/* event-schedule ends */}
  {/* our teams starts */}
<section
  className="event-team py-3"
  style={{ backgroundImage: "url(images/manbg.png)", backgroundSize: "cover" }}
>
  <div className="container">
    <div className="section-title mb-5 w-75 mx-auto text-center">
      <h3 className="h-title">Meet Our Team</h3>
      <h4 className="theme">The Minds Behind Creativeshowz</h4>
      <div
        className="selector4"
        style={{ display: "flex", justifyContent: "center" }}
      >
        <h2 className="ah-headline mb-0">
          <span>Our Passionate & Creative </span>
          <span className="ah-words-wrapper white theme">
            <b className="is-visible textcap">FOUNDER</b>
            <b>FOUNDER</b>
          </span>
        </h2>
      </div>
    </div>

    <div className="row justify-content-center">
      {/* Member 1 */}
      <div className="col-lg-4 col-md-6 col-sm-12 mb-4">
        <div className="team-list position-relative">
          <div className="team-image border-all p-2 bg-white">
            <img src={`${host}/Founders/varnika.jpg`} alt="team" className="img-fluid" />
          </div>
          <div className="team-content text-center p-4">
            <h4 className="mb-0 theme">varnika Bhargava</h4>
            <p className="mb-3 white">Founder</p>
            <div className="social-links">
              <ul className="d-flex justify-content-center gap-3 list-unstyled">
                <li><a href="https://www.facebook.com/groups/1520302101578715/user/1390201330/" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook" /></a></li>
                <li><a href="https://in.linkedin.com/in/varnikabhargava" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin"></i></a></li>
                <li><a href="https://www.instagram.com/varnika.a.bhargava" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram" /></a></li>
              </ul>
            </div>
          </div>
          <div className="overlay" />
        </div>
      </div>

      {/* Member 2 */}
      <div className="col-lg-4 col-md-6 col-sm-12 mb-4">
        <div className="team-list position-relative">
          <div className="team-image border-all p-2 bg-white">
            <img src={`${host}/Founders/pranay.jpg`} alt="team" className="img-fluid" />
          </div>
          <div className="team-content text-center p-4">
            <h4 className="mb-0 theme">Pranay Gupta</h4>
            <p className="mb-3 white">Founders</p>
            <div className="social-links">
              <ul className="d-flex justify-content-center gap-3 list-unstyled">
                <li><a href="https://www.facebook.com/pranaygupta20/" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook" /></a></li>
                <li><a href="https://www.linkedin.com/in/pranaygupta20" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin" /></a></li>
                <li><a href="https://www.instagram.com/pranaygupta20/" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram" /></a></li>
              </ul>
            </div>
          </div>
          <div className="overlay" />
        </div>
     </div>

     
    </div>

    <div className="speaker-btn text-center mt-4">
      <a href="/about" className="nir-btn">
        Know More <i className="fa fa-angle-right" />
      </a>
    </div>
  </div>
  <div className="white-overlay" />
</section>

  {/* our teams Ends */}
  {/* event-pricing starts */}
<section className="event-services  pb-6">
  <div className="container">
    <div className="row">
      <div className="col-lg-8 col-lg-offset-4">
        <div className="section-title text-lg-start text-center mb-5">
          <h3 className="h-title">Our Services</h3>
          <h4 className="theme">What We Offer</h4>
          <div
            className="selector4"
            style={{ display: "flex", justifyContent: "center" }}
          >
            <h2 className="ah-headline mb-0">
              <span>Discover Creativeshowz's</span>
              <span className="ah-words-wrapper white theme">
                <b className="is-visible textcap">Craftsmanship</b>
                <b>Craftsmanship</b>
              </span>
            </h2>
          </div>
        </div>
      </div>
    </div>

 <div className="service-main container">
      {rows.map((row, rowIndex) => {
        const isSingleItemRow = row.length === 1;

        if (isSingleItemRow) {
          // last row with single item → center it
          const service = row[0];
          return (
            <div className="row mb-4" key={rowIndex}>
              <div className="col-lg-4 mb-4"></div>
              <div className="col-lg-4 mb-4">
                <div className={`service-item text-center p-4 position-relative box-shadow h-100 bg-theme1 text-white`}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="img-fluid mb-3 rounded"
                  />
                  <div className={`service-icon mb-3 text-white`}>
                    <i className={`fa ${service.icon} fs-2`} />
                  </div>
                  <h4 className="mb-2" style={{ color: 'white' }}>
                    {service.title}
                  </h4>
                  <p className="mb-0" style={{ fontSize: '0.95rem' }}>
                    {service.description}
                  </p>
                </div>
              </div>
              <div className="col-lg-4 mb-4"></div>
            </div>
          );
        }

        return (
          <div className="row mb-4" key={rowIndex}>
            {row.map((service, colIndex) => {
              // decide which column to highlight
              let isBlue = false;
              if (rowIndex % 2 === 0) {
                // odd row index → blue center
                isBlue = colIndex === 1;
              } else {
                // even row index → blue sides
                isBlue = colIndex !== 1;
              }

              return (
                <div className="col-lg-4 mb-4" key={colIndex}>
                  <div
                    className={`service-item text-center p-4 position-relative box-shadow h-100 ${
                      isBlue ? 'bg-theme1 text-white' : 'bg-white'
                    }`}
                  >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="img-fluid mb-3 rounded"
                  />
                    <div className={`service-icon mb-3 ${isBlue ? 'text-white' : 'theme'}`}>
                      <i className={`fa ${service.icon} fs-2`} />
                    </div>
                    <h4 className="mb-2" style={isBlue ? { color: 'white' } : { color: '#333' }}>
                      {service.title}
                    </h4>
                    <p className="mb-0" style={{ fontSize: '0.95rem' }}>
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  </div>
</section>



  {/* event-pricing ends */}
  {/* event-calltoaction starts */}
  
  <section
    className="event-calltoaction pb-0"
    style={{ backgroundImage: "url(images/pexels-sascha.jpg)" }}
  >
    <div className="container">
      <div className="section-title mb-5 w-60 mx-auto text-center">
        <h3 className="h-title theme-stroke">Wedding</h3>
        <h4 className="theme">Join Us for a Grand Celebration</h4>
        <div
          className="selector4"
          style={{ display: "flex", justifyContent: "center" }}
        >
          <h2 className="ah-headline mb-0">
            <span className="white">Join us for a celebration of {""}</span>
            <span className="ah-words-wrapper white theme">
              <b className="is-visible textcap">Love & Togetherness</b>
              <b>Love & Togetherness</b>
            </span>
          </h2>
        </div>
      </div>
      {/* <div className="event-expo w-60 mx-auto mb-7">
        <div
          className="event-expo-item mb-4"
          style={{ backgroundColor: "#FFFFFF1F" }}
        >
          <div className="row align-items-center">
            <div className="col-lg-3 col-md-3">
              <div className="expo-icon p-4 py-5 bg-theme text-center">
                <i className="fa fa-calendar white fs-1" />
              </div>
            </div>
            <div className="col-lg-9 col-md-9">
              <p className="mb-0 white">
              Date: 10th December 2025 · Time: 6:00 PM onwards
              </p>
            </div>
          </div>
        </div>
        <div
          className="event-expo-item"
          style={{ backgroundColor: "#FFFFFF1F" }}
        >
          <div className="row align-items-center">
            <div className="col-lg-3 col-md-3">
              <div className="expo-icon p-4 py-5 bg-white text-center">
              <i className="fa fa-map-marker-alt  theme fs-1" />
              </div>
            </div>
            <div className="col-lg-9 col-md-9">
              <p className="mb-0 white">
              Venue: The Grand Imperial Palace, Udaipur
              </p>
            </div>
          </div>
        </div>
      </div> */}
     <VideoBanner />
    </div>
    <div className="theme-overlay" />
  </section>
  {/* event-calltoaction ends */}

  {/* testomonial start */}
  <section className="event-testimonial pb-7 bg-grey">
    <div className="container">
      <div className="row">
        <div className="col-lg-8 col-lg-offset-4">
          <div className="section-title text-center text-lg-start">
            <h3 className="h-title">Testimonials</h3>
            <h4 className="theme">Our Testimonials</h4>
            <div
              className="selector4"
              style={{ display: "flex", justifyContent: "center" }}
            >
              <h2 className="ah-headline mb-0">
                <span>What Peoples's Says About</span>
                <span className="ah-words-wrapper white theme">
                  <b className="is-visible textcap">Creativeshowz</b>
                  <b>Creativeshowz</b>
                </span>
              </h2>
            </div>
          </div>
        </div>
      </div>
      <div className="row align-items-center">
        <div className="col-lg-7 pe-lg-5">
          <div className="row review-slider">
      <TestimonialSlider />
          </div>
        </div>
        <div className="col-lg-5 ps-lg-5">
          <div className="testimonial-image">
            <img src={`${host}/testi.png`} alt="testimonial Img" />
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* testimonial ends */}
  {/* partner starts */}
  <section
    className="event-partners pb-8"
    style={{ backgroundImage: "url(images/contentbg.png)" }}
  >
    <div className="container">
      <div className="section-title mb-5 w-75 mx-auto text-center">
        <h3 className="h-title">Clients</h3>
        <h4 className="theme">Our Prestigious Clients</h4>
        <div
          className="selector4"
          style={{ display: "flex", justifyContent: "center" }}
        >
          <h2 className="ah-headline mb-0">
            <span>Trusted by Leading Brands &nbsp; </span>
            <span className="ah-words-wrapper white theme">
              <b className="is-visible textcap">Across Industries</b>
              <b>Across Industries</b>
            </span>
          </h2>
        </div>
      </div>
      <div className="partners_inner">
        <div className="row">
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="partner-list border-all mb-4">
              <img src={`${host}/clients/tata.png`} alt="" />
            </div>
            <div className="partner-list border-all">
              <img src={`${host}/clients/merch.png`} alt="" />
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="partner-list border-all mb-4">
              <img src={`${host}/clients/bn.png`} alt="" />
            </div>
             <div className="partner-list border-all mb-4">
              <img src={`${host}/clients/tz.png`} alt="" />
            </div>
       
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="partner-list border-all mb-4">
              <img src={`${host}/clients/pnb.png`} alt="" />
            </div>
            <div className="partner-list border-all">
              <img src={`${host}/clients/vd.png`} alt="" />
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="partner-list border-all mb-4">
              <img src={`${host}/clients/sk.png`} alt="" />
            </div>
            <div className="partner-list border-all">
              <img src={`${host}/clients/par.png`} alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="white-overlay opacity-75" />
  </section>
  {/* partner ends */}
  <div className="event-seperator">
    <div className="container">
      <div className="event-seperator-divider d-flex border-b pt-2">
        <div className="event-seperator-icon position-absolute start-50 top-0 bg-white p-1">
          <i className="fas fa-star theme fs-5" />
        </div>
      </div>
    </div>
  </div>
  {/* recent-articles starts */}
  <section className="event-articles pb-0">
    <div className="container">
      <div className="section-title mb-5 w-75 mx-auto text-center">
        <h3 className="h-title">News</h3>
        <h4 className="theme">Our News &amp; Articles</h4>
        <div
          className="selector4"
          style={{ display: "flex", justifyContent: "center" }}
        >
          <h2 className="ah-headline mb-0">
            <span>Our News &amp; </span>
            <span className="ah-words-wrapper white theme">
              <b className="is-visible textcap">Articles</b>
              <b>Articles</b>
            </span>
          </h2>
        </div>
      </div>
      <div className="recent-articles-inner">
        <div className="row">
          <div className="col-lg-4 mb-4">
            <div className="articles-item border-all bg-white overflow-hidden position-relative">
              <div className="articles-image">
                <a href="https://thetalkstreet.com/Creativeshowz-Events-Media-Consulting-DestinationWeddingPlannner/" target='_blank'>
                <img src={`${host}/News/news1.jpg`} alt="image" />
                </a>
                <div className="articles-cats position-absolute top-0 end-0 bg-theme p-1 px-2 white mt-2 me-3">
                  <b>By</b> Talk Street
                </div>
              </div>
              <div className="articles-content-main">
                <div className="articles-content p-4 pb-2">
                  <h4 className='articles-content-qwitch-text'>
                    <a href="https://thetalkstreet.com/Creativeshowz-Events-Media-Consulting-DestinationWeddingPlannner/" target='_blank'>
Creativeshowz | Events | Media | Consulting | Destination Wedding Plannner | Interview With TheTalkStreet
                    </a>
                  </h4>
                </div>
                <ul className="border-top d-block w-100 p-4 py-1">
                  <li>Tuesday, 03 Dec, 2024</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="articles-item border-all bg-white overflow-hidden position-relative">
              <div className="articles-image">
                <a href="https://www.startocure.com/varnika-bhargava/" target='_blank'>
                <img src={`${host}/News/news2.png`} alt="image" />
                </a>
                <div className="articles-cats position-absolute top-0 end-0 bg-theme p-1 px-2 white mt-2 me-3">
                  <b>By</b> StartoCure
                </div>
              </div>
              <div className="articles-content-main">
                <div className="articles-content p-4 pb-2">
                  <h4 className='articles-content-qwitch-text'>
                    <a href="https://www.startocure.com/varnika-bhargava/" target='_blank'>
                    Interview With varnika Bhargava | Founder & CEO Of Creativeshowz                    
                    </a>
                  </h4>
             
                </div>
                <ul className="border-top d-block w-100 p-4 py-1">
                  <li>November 3, 2020</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="articles-item border-all bg-white overflow-hidden position-relative">
              <div className="articles-image">
                    <a href="https://www.hellowomeniya.com/varnika-bhargava-founder-of-creativeshowz-organises-glamour-and-connection-award-list-of-10-awardees-here/"  target='_blank'>
                <img src={`${host}/News/news3.jpg`} alt="image" />
                </a>                
                <div className="articles-cats position-absolute top-0 end-0 bg-theme p-1 px-2 white mt-2 me-3">
                <b>By</b> Hello Womeniya!
                </div>
              </div>
              <div className="articles-content-main">
                <div className="articles-content p-4 pb-2">
                  <h4 className='articles-content-qwitch-text'>
                    <a href="https://www.hellowomeniya.com/varnika-bhargava-founder-of-creativeshowz-organises-glamour-and-connection-award-list-of-10-awardees-here/"  target='_blank'>
                    varnika Bhargava founder of Creativeshowz Orgainses Glamour and Connection Award, List of 10 Awardees here
                    </a>
                  </h4>
                </div>
                <ul className="border-top d-block w-100 p-4 py-1">
                  <li>Thursday, September 5, 2024</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* recent-articles ends */}
  {/* event-contact ends */}
<section className="event-contact bg-grey pt-0 pb-0">
  <div className="container">
    <div className="event-contact-main">
      <div className="row align-items-end">
        <div className="col-lg-6 pe-lg-4 mb-4">
          <div className="section-title mb-5 text-center text-lg-start">
            <h3 className="h-title">Venue</h3>
            <h4 className="theme">Reach Us</h4>
            <div className="selector4" style={{ display: "flex", justifyContent: "center" }}>
              <h2 className="ah-headline mb-0">
                <span>Get Direction To The Event </span>
                <span className="ah-words-wrapper white theme">
                  <b className="is-visible textcap">Location</b>
                  <b>Location</b>
                </span>
              </h2>
            </div>
          </div>

          {/* Aligarh Registered Office */}
          <div className="event-expo-item mb-4">
            <div className="row align-items-center border-all m-0">
              <div className="col-lg-3 d-flex bg-theme p-4 py-5">
                <div className="expo-icon text-center w-100">
                  <i className="fa fa-map-marker-alt white fs-1" />
                </div>
              </div>
              <div className="col-lg-9 p-4 text-center text-lg-start">
                <h5 className="mb-1">Aligarh (Registered) Office</h5>
                <p className="mb-0">
                  Ground Floor, LBM Tower, Laxmi Bai Marg, Marris Road, Aligarh (U.P.) 202001
                </p>
              </div>
            </div>
          </div>

          {/* Mumbai Office */}
          <div className="event-expo-item mb-4">
            <div className="row align-items-center border-all m-0">
              <div className="col-lg-3 d-flex bg-theme p-4 py-5">
                <div className="expo-icon text-center w-100">
                  <i className="fa fa-map-marker-alt white fs-1" />
                </div>
              </div>
              <div className="col-lg-9 p-4 text-center text-lg-start">
                <h5 className="mb-1">Mumbai Office</h5>
                <p className="mb-0">
                  404,A4 Rizvi Residency Kalina Santacruz,East Mumbai (M.H.) 400092
                </p>
              </div>
            </div>
          </div>

          {/* Indore Office */}
          <div className="event-expo-item mb-4">
            <div className="row align-items-center border-all m-0">
              <div className="col-lg-3 d-flex bg-theme p-4 py-5">
                <div className="expo-icon text-center w-100">
                  <i className="fa fa-map-marker-alt white fs-1" />
                </div>
              </div>
              <div className="col-lg-9 p-4 text-center text-lg-start">
                <h5 className="mb-1">Indore Office</h5>
                <p className="mb-0">
                  Apollo Premier , Office No. 613, Vijay Nagar Square, Indore (M.P.) 452010
                </p>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="event-expo-item">
            <div className="row align-items-center border-all m-0">
              <div className="col-lg-3 d-flex bg-theme p-4 py-5">
                <div className="expo-icon text-center w-100">
                  <i className="fa fa-phone white fs-1" />
                </div>
              </div>
              <div className="col-lg-9 p-4 text-center text-lg-start">
                <h5 className="mb-1">Contact Number</h5>
                <p className="mb-0">+91-8130655455</p>
              </div>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="col-lg-6 ps-lg-4 mb-4">
          <div className="map">
            <div style={{ width: "100%" }}>
             <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4787.509484690952!2d77.2109834!3d28.638113099999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd7d142aaabb%3A0xc6c709a06dbbeb96!2sCreativeshowz!5e1!3m2!1sen!2sin!4v1751727919282!5m2!1sen!2sin" 
                  width="100%"
                  height={800}
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

  {/* event-contact ends */}

</>
  )
}

