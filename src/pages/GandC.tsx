import { Banner } from '../components/Banner/banner';
import { SummitForm } from '../components/SummitRegistration/SummitForm';
import { useState } from 'react';
import { useAnimatedHeadline } from '../components/Animate_HeadLine/AnimateHeadline';
import host from '../host';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Thumbs } from 'swiper/modules';
import type { Swiper as SwiperClass } from 'swiper';
import { ChooseUs_6 } from '../components/Choose/ChooseUs_6';

export const GAndC = () => {
    const [thumbsSwiper1, setThumbsSwiper1] = useState<SwiperClass | null>(null);
    const [thumbsSwiper2, setThumbsSwiper2] = useState<SwiperClass | null>(null);
    const [thumbsSwiper3, setThumbsSwiper3] = useState<SwiperClass | null>(null);
    const [thumbsSwiper4, setThumbsSwiper4] = useState<SwiperClass | null>(null);

  useAnimatedHeadline();
  return (
    <>
      <Banner Name="Glamour And Connections" />
      <SummitForm />
      <section className="about-us about-before pt-12">
        <div className="container">
          <div className="about-image-box">
            <div className="row d-flex align-items-center justify-content-between">
              <div className="col-lg-5 pe-4">
                <div className="about-content section-title text-lg-start text-center mb-4">
                  <h3 className="h-title">G &amp; C</h3>
                  <h4 className="theme">GLAMOUR MEETS EXCELLENCE</h4>
                  <div
                    className="selector4"
                    style={{ display: "flex", justifyContent: "center" }}
                  >
                    <h2 className="ah-headline">
                      <span>Glamour & Connections</span>
                      <span className="ah-words-wrapper white theme">
                        <b className="is-visible textcap">Event</b>
                        <b>Event</b>
                      </span>
                    </h2>
                  </div>
                  <p className="mb-4">
Glamour & Connections is an exclusive international wedding and luxury lifestyle convention curated by Creativeshowz. Designed as a confluence of visionaries, tastemakers, and high-net-worth brands, it brings together elite wedding professionals, luxury influencers, and global entrepreneurs for a day of meaningful networking, trendspotting, and collaboration. More than an event—it is a platform that celebrates prestige, fosters connections, and redefines the future of weddings and experiences worldwide.</p>
                  <a href="/contact" className="nir-btn">
                    Contact Now <i className="fa fa-angle-right " />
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
                      <img src={`${host}/gandc/gandc4.png`} alt="g&c4" />
                    </div>
                    <div className="col-lg-6">
                      <img
                        src={`${host}/gandc/gandc2.png`}
                        alt="g&c2"
                        className="mb-4"
                      />
                      <img src={`${host}/gandc/gandc1.png`} alt="g&c1" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
   <div className="container mt-10">
  <div className="row">
    <div className="col-lg-8 col-lg-offset-4">
      <div className="section-title text-lg-start text-center mb-5">
        <h3 className="h-title">PURPOSE</h3>
        <h4 className="theme">IMPACT DEFINES US</h4>
        <div
          className="selector4"
          style={{ display: "flex", justifyContent: "center" }}
        >
          <h2 className="ah-headline mb-0">
            <span>Glamour in Vision.</span>
            <span> Excellence in {""}</span>
            <span className="ah-words-wrapper white theme">
              <b className="is-visible textcap">Action</b>
              <b>Action</b>
            </span>
          </h2>
        </div>
      </div>
    </div>
  </div>

  <div className="row justify-content-center">
    <div className="col-lg-15">
      <h4 className="theme mb-2">OUR MISSION</h4>
      <p>
       To create an unparalleled platform that unites the world’s most discerning wedding and luxury lifestyle professionals, fostering meaningful connections, inspiring innovation, and setting new benchmarks for elegance, collaboration, and excellence in the industry
      </p>
    </div>
    <img src='/images/gandc/gandc-ban-1.png' alt="G&C Purpose" className="img-fluid mt-4" style={{width: "100%", height:"300px", objectFit: "cover"}}/>
  </div>
</div>
<div className="container mt-8">
  <div className="about-image-box">
    <div className="row d-flex align-items-center justify-content-between">
      
      {/* Left side: existing content */}
      <div className="col-lg-5 pe-4">
        <div className="about-content section-title text-lg-start text-center mb-4">
          <h3 className="h-title">G &amp; C</h3>
          <h4 className="theme">GLAMOUR MEETS EXCELLENCE</h4>
          <div
            className="selector4"
            style={{ display: "flex", justifyContent: "center" }}
          >
            <h2 className="ah-headline">
              <span>ELEVATE.</span>
              <br />
              <span>CONNECT.</span>
              <span className="ah-words-wrapper white theme">
                <b className="is-visible textcap">CELEBRATE.</b>
                <b>CELEBRATE.</b>
              </span>
            </h2>
          </div>
        </div>
        {/* <img src={`${host}/manbg.png`} id='elevate-img'/> */}
      </div>
       {/* <div className="col-lg-7 d-flex justify-content-center align-items-center">
  <div className="gc-circle-wrapper">
    <div
      className="gc-circle-image"
      style={{
        backgroundImage: `url(${host}/gandc/gandc-circle.png)`,
      }}
    />
  </div>
</div> */}<div className="col-lg-5 d-flex justify-content-center align-items-center">

  <div className="gc-image-wrapper">

    <img
      src={`${host}/gandc/gc-vision.png`}
      alt="Glamour and Connections"
      className="img-fluid gc-main-image"
    />

  </div>

</div>
      
      
    </div>
    <div className=" ps-lg-4 mt-4 mt-lg-0">
        <div className="section-title text-lg-start text-center">
          <h3 className="title">OUR VISION</h3>
          <p>
            To be the world’s foremost luxury wedding and lifestyle convention—where creativity meets influence,
            trends are born, and the most distinguished brands and professionals converge to shape the 
            future of extraordinary experiences.
          </p>
          <p className="mt-3">
            This one-of-a-kind gathering celebrates the four key zones that shape the wedding industry:
          </p>
          <ul className="list-unstyled theme-bullets mt-2 text-start" style={{flexDirection: "column",display: "flex", alignItems: "flex-start"}}>
            <li>✨ <strong>Inspiration</strong> – Discover trends & creative concepts</li>
            <li>🤝 <strong>Networking</strong> – Build lasting partnerships</li>
            <li>📈 <strong>Business</strong> – Strategies for growth & success</li>
            <li>🎓 <strong>Knowledge</strong> – Insights from industry leaders</li>
          </ul>
        </div>
      </div>
  </div>
</div>


<div className="container mt-8">
    <div
          className="selector4"
          style={{ display: "flex", justifyContent: "center",flexDirection: "column", alignItems: "center" }}
        >
                      <h3 className="title">VALUE <span className='theme'>PROPOSITION</span></h3>
                      <hr className="theme mb-5" style={{ width: "80%", height: "1px",border:"2pt solid" }} />

        </div>

  <div className="row text-center">
    {/* Card 1: FOR NOMINEES */}
    <div className="col-md-6 col-lg-3 mb-4">
      <div className="p-4 h-100 shadow rounded bg-white">
        <h5 className="theme mb-3">FOR NOMINEES</h5>
        <ul className="list-unstyled text-start" id='list-approach'>
          <li>✓ Recognition</li>
          <li>✓ Exposure</li>
          <li>✓ Learning</li>
          <li>✓ Networking</li>
        </ul>
      </div>
    </div>

    {/* Card 2: FOR SPONSORS */}
    <div className="col-md-6 col-lg-3 mb-4">
      <div className="p-4 h-100 shadow rounded bg-white">
        <h5 className="theme mb-3">FOR SPONSORS</h5>
        <ul className="list-unstyled text-start"  id='list-approach'>
          <li>✓ Brand Exposure</li>
          <li>✓ Association with Excellence</li>
          <li>✓ Learning</li>
          <li>✓ Direct Access</li>
        </ul>
      </div>
    </div>

    {/* Card 3: FOR ATTENDEES */}
    <div className="col-md-6 col-lg-3 mb-4">
      <div className="p-4 h-100 shadow rounded bg-white">
        <h5 className="theme mb-3">FOR ATTENDEES</h5>
        <ul className="list-unstyled text-start"  id='list-approach'>
          <li>✓ Exclusive Insights</li>
          <li>✓ Learning</li>
          <li>✓ Networking</li>
          <li>✓ Memorable Experience</li>
        </ul>
      </div>
    </div>

    {/* Card 4: FOR EXHIBITORS */}
    <div className="col-md-6 col-lg-3 mb-4">
      <div className="p-4 h-100 shadow rounded bg-white">
        <h5 className="theme mb-3">FOR EXHIBITORS</h5>
        <ul className="list-unstyled text-start"  id='list-approach'>
          <li>✓ Exclusive Presentation</li>
          <li>✓ Brand Exposure</li>
          <li>✓ Networking</li>
          <li>✓ Event Brochure</li>
        </ul>
      </div>
    </div>
  </div>
</div>

{/*
<div className="container mt-8">
     <div className="section-title mb-5 w-75 mx-auto text-center" style={{ marginTop: '3rem' }}>
        <h3 className="h-title">SPONSORS</h3>
        <h4 className="theme">Creativeshowz</h4>
        <div className="selector4" style={{ display: 'flex', justifyContent: 'center' }}>
          <h2 className="ah-headline mb-0">
            <span>OUR SPONSORSHIP </span>
            <span className="ah-words-wrapper white theme">
              <b className="is-visible textcap">TIRES</b>
              <b>TIRES</b>
            </span>
          </h2>
        </div>
        <p className="mt-3 mb-0 text-muted">
        Join us in making a difference through creativity and innovation.
        </p>
      </div>
  <div className="row justify-content-center">
    <div className="col-lg-4 col-md-6 mb-4">
      <div className="p-4 h-100 border rounded bg-white">
        <h5 className="theme mb-2">TITLE SPONSOR</h5>
        <p className="fw-bold mb-3">PRICE : ₹75 LACS +</p>
        <ul className="list-unstyled text-start custom-list">
          <li>Brand name in event title (Glamour & Connections Awards presented by [Your Brand])</li>
          <li>Prime logo placement on stage backdrop, screens, banners & all marketing collateral</li>
          <li>Speaking Opportunity (Opening or Closing Keynote)</li>
          <li>Exclusive Media Coverage: press releases, interviews & dedicated feature in Wedding Crammers Magazine</li>
          <li>VIP Lounge & Priority Networking Access</li>
          <li>Branded Experience Zone at the event</li>
        </ul>
      </div>
    </div>

    <div className="col-lg-4 col-md-6 mb-4">
      <div className="p-4 h-100 border rounded bg-primary text-white">
        <h5 className="mb-2" style={{ color: '#fff' }}>PLATINUM SPONSOR</h5>
        <p className="fw-bold mb-3">PRICE : ₹50 LACS +</p>
        <ul className="list-unstyled text-start custom-list text-white">
          <li  style={{ color: '#fff' }}>Exclusive branding on main stage & VIP area</li>
          <li  style={{ color: '#fff' }}>Panel Speaker Slot – Thought leadership session</li>
          <li  style={{ color: '#fff' }}>Social Media Campaigns before, during & after the event</li>
          <li  style={{ color: '#fff' }}>Prominent logo placement across event marketing materials</li>
          <li  style={{ color: '#fff' }}>1 Dedicated Email Marketing Campaign to our database</li>
        </ul>
      </div>
    </div>

    <div className="col-lg-4 col-md-6 mb-4">
      <div className="p-4 h-100 border rounded bg-white">
        <h5 className="theme mb-2">GOLD SPONSOR</h5>
        <p className="fw-bold mb-3">PRICE : ₹25 LACS +</p>
        <ul className="list-unstyled text-start custom-list">
          <li>Branding on event screens & delegate kits</li>
          <li>Exhibition Booth to showcase products/services</li>
          <li>Feature in event brochure & website</li>
          <li>2 Dedicated Social Media Posts</li>
        </ul>
      </div>
    </div>
  </div>

  <div className="row justify-content-center">
    <div className="col-lg-4 col-md-6 mb-4">
      <div className="p-4 h-100 border rounded bg-white">
        <h5 className="theme mb-2">CATEGORY SPONSOR</h5>
        <p className="fw-bold mb-3">PRICE : ₹15 LACS +</p>
        <ul className="list-unstyled text-start custom-list">
          <li>Exclusive sponsorship of one event segment (e.g., Best Wedding Planner, Best Hotel, Best Content Creator, etc.)</li>
          <li>Award Trophy Branding (Presented by Your Brand)</li>
          <li>Social Media Recognition</li>
        </ul>
      </div>
    </div>

    <div className="col-lg-4 col-md-6 mb-4">
      <div className="p-4 h-100 border rounded bg-white">
        <h5 className="theme mb-2">EXHIBITOR SPONSOR</h5>
        <p className="fw-bold mb-3">PRICE : ₹10 LACS +</p>
        <ul className="list-unstyled text-start custom-list">
          <li>Branded Booth at Exhibition Area</li>
          <li>Company Profile in Event Brochure</li>
          <li>Networking Access</li>
        </ul>
      </div>
    </div>
  </div>
</div>

*/}


   <div className="container mt-10">
          <div className="about-image-box">
            
            <div className="row d-flex align-items-center justify-content-between ">
               <div className="col-lg-7 ps-4">
                <div
                  className="about-features"
                  style={{ backgroundImage: "url(images/contentbg.png)" }}
                >
                  <div className="row align-items-center">
                    <div className="col-lg-6 mb-4">
                      <img src={`${host}/gandc/host3.jpg`} alt="g&c-1" id='gandc-img'/>
                    </div>
                    <div className="col-lg-6">
                      <img
                        src={`${host}/gandc/host2.jpg`}
                        alt="g&c-1"
                        className="mb-4" 
                        id='gandc-img'
                      />
                      <img src={`${host}/gandc/host1.jpg`} alt="g&c-2" style={{width:"300px",height:"300px",borderRadius:"50%",objectFit:"cover"}}/>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-5 pe-4">
                <div className="about-content section-title text-lg-start text-center mb-4">
                  <h3 className="h-title">G &amp; C</h3>
                  <h4 className="theme">GLAMOUR MEETS EXCELLENCE</h4>
                  <div
                    className="selector4"
                    style={{ display: "flex", justifyContent: "center" }}
                  >
                    <h2 className="ah-headline">
                      <span>PREVIOUS </span>
                      <span className="ah-words-wrapper white theme">
                        <b className="is-visible textcap">SPEAKERS 2024</b>
                        <b>SPEAKERS 2024</b>
                      </span>
                    </h2>
                  </div>
                  <p className="mb-4">
                    The last Glamour & Connection Awards 2024 was a night of inspiration, celebrating innovation, excellence, and meaningful connections. From powerful speeches to well- deserved recognitions, the event brought together visionaries and changemakers. Each award symbolized dedication and the spirit of progress, leaving a lasting impact. Beyond the glamour, it was a night of shared aspirations and new beginnings. As we move forward, we carry this momentum toward an even greater celebration of success.
                  </p>
                      <a href="/contact" className="nir-btn">
                    Contact Now <i className="fa fa-angle-right " />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

            <div className=" ps-lg-4 mt-4 mt-lg-3 roadmap-card" id='special-honour-centre'>
        <div className="section-title text-lg-start text-center">
          <h3 className="title">EVENT HIGHLIGHTS</h3>
          <ul className="list-unstyled theme-bullets mt-2 text-start" style={{flexDirection: "column",display: "flex", alignItems: "flex-start"}}>
          <li>INSIGHTFUL PANEL DISCUSSIONS</li>
           <li>ENTERTAINMENT</li>
  <li>PRESTIGIOUS AWARD CEREMONY</li>
  <li>EXHIBITION SHOWCASE</li>
  <li>EXCLUSIVE NETWORKING OPPORTUNITIES</li>
  <li>MAGAZINE LAUNCH</li>
  <li>INSPIRATIONAL KEYNOTES</li>
  <li>FASHION SHOW</li>
        </ul>
        </div>
        <img src={`${host}/gandc/sp.png`} id='sp-img'/>
      </div>
        
<div className="container-fluid px-5 mt-6">
      <div className="section-title mb-5 w-75 mx-auto text-center" style={{ marginTop: '3rem' }}>
        <h3 className="h-title">G & C </h3>
        <h4 className="theme">EVENT</h4>
        <div className="selector4" style={{ display: 'flex', justifyContent: 'center' }}>
          <h2 className="ah-headline mb-0">
            <span>HIGHLIGHTS OF </span>
            <span className="ah-words-wrapper white theme">
              <b className="is-visible textcap">2024</b>
              <b>2024</b>
            </span>
          </h2>
        </div>
      </div>
      <div className="mb-2 mt-4">
        <h5  id='gandctitle'>G & C Show</h5>

        {/* Main Swiper */}
        <Swiper
          spaceBetween={10}
  thumbs={{ swiper: thumbsSwiper1 && !thumbsSwiper1.destroyed ? thumbsSwiper1 : null }}
          modules={[Thumbs]}
          className="mb-3"
        >
          {[1, 2, 3, 4, 5].map((num) => (
      <SwiperSlide key={num}>
  <div className="swiper-image-wrapper">
    <a href={`${host}/gandc/highlights/1/${num}.png`} data-lightbox="award-show">
      <img
        src={`${host}/gandc/highlights/1/${num}.png`}
        alt={`Award Show ${num}`}
        className="main-slide-img"
      />
    </a>
  </div>
</SwiperSlide>
          ))}
        </Swiper>

        {/* Thumbs Swiper */}
        <Swiper
          onSwiper={setThumbsSwiper1}
          spaceBetween={10}
          slidesPerView={5}
          freeMode
          watchSlidesProgress
          modules={[Thumbs]}
        >
          {[1, 2, 3, 4, 5].map((num) => (
   <SwiperSlide key={`thumb-${num}`}>
  <div className="thumb-image-wrapper">
    <img
      src={`${host}/gandc/highlights/1/${num}.png`}
      alt={`Award Show Thumb ${num}`}
      className="thumb-slide-img"
    />
  </div>
</SwiperSlide>

          ))}
        </Swiper>
      </div>



        <div className="mb-2 mt-4">
        <h5  id='gandctitle'>Panel Discussion</h5>

        {/* Main Swiper */}
        <Swiper
          spaceBetween={10}
  thumbs={{ swiper: thumbsSwiper2 && !thumbsSwiper2.destroyed ? thumbsSwiper2 : null }}
          modules={[Thumbs]}
          className="mb-3"
        >
          {[1, 2, 3, 4, 5].map((num) => (
      <SwiperSlide key={num}>
  <div className="swiper-image-wrapper">
    <a href={`${host}/gandc/highlights/2/${num}.png`} data-lightbox="panel-discussion">
      <img
        src={`${host}/gandc/highlights/2/${num}.png`}
        alt={`Panel Discussion ${num}`}
        className="main-slide-img"
      />
    </a>
  </div>
</SwiperSlide>
          ))}
        </Swiper>

        {/* Thumbs Swiper */}
        <Swiper
          onSwiper={setThumbsSwiper2}
          spaceBetween={10}
          slidesPerView={5}
          freeMode
          watchSlidesProgress
          modules={[Thumbs]}
        >
          {[1, 2, 3, 4, 5].map((num) => (
   <SwiperSlide key={`thumb-${num}`}>
  <div className="thumb-image-wrapper">
    <img
      src={`${host}/gandc/highlights/2/${num}.png`}
      alt={`Panel Discussion Thumb ${num}`}
      className="thumb-slide-img"
    />
  </div>
</SwiperSlide>

          ))}
        </Swiper>
      </div>


          <div className="mb-2 mt-4">
        <h5  id='gandctitle'>Award Ceremony</h5>

        {/* Main Swiper */}
        <Swiper
          spaceBetween={10}
  thumbs={{ swiper: thumbsSwiper3 && !thumbsSwiper3.destroyed ? thumbsSwiper3 : null }}
          modules={[Thumbs]}
          className="mb-3"
        >
          {[1, 2, 3, 4, 5].map((num) => (
      <SwiperSlide key={num}>
  <div className="swiper-image-wrapper">
    <a href={`${host}/gandc/highlights/3/${num}.png`} data-lightbox="award-ceremony">
      <img
        src={`${host}/gandc/highlights/3/${num}.png`}
        alt={`Award Ceremony ${num}`}
        className="main-slide-img"
      />
    </a>
  </div>
</SwiperSlide>
          ))}
        </Swiper>

        <Swiper
          onSwiper={setThumbsSwiper3}
          spaceBetween={10}
          slidesPerView={5}
          freeMode
          watchSlidesProgress
          modules={[Thumbs]}
        >
          {[1, 2, 3, 4, 5].map((num) => (
   <SwiperSlide key={`thumb-${num}`}>
  <div className="thumb-image-wrapper">
    <img
      src={`${host}/gandc/highlights/3/${num}.png`}
      alt={`Award Ceremony Thumb ${num}`}
      className="thumb-slide-img"
    />
  </div>
</SwiperSlide>

          ))}
        </Swiper>
      </div>


              <div className="mb-2 mt-4">
        <h5  id='gandctitle'>Glimpse of the event</h5>

        {/* Main Swiper */}
        <Swiper
          spaceBetween={10}
  thumbs={{ swiper: thumbsSwiper4 && !thumbsSwiper4.destroyed ? thumbsSwiper4 : null }}
          modules={[Thumbs]}
          className="mb-3"
        >
          {[1, 2, 3, 4, 5].map((num) => (
      <SwiperSlide key={num}>
  <div className="swiper-image-wrapper">
    <a href={`${host}/gandc/highlights/4/${num}.png`} data-lightbox="glimpse-of-the-event">
      <img
        src={`${host}/gandc/highlights/4/${num}.png`}
        alt={`Glimpse of the event ${num}`}
        className="main-slide-img"
      />
    </a>
  </div>
</SwiperSlide>
          ))}
        </Swiper>

        <Swiper
          onSwiper={setThumbsSwiper4}
          spaceBetween={10}
          slidesPerView={5}
          freeMode
          watchSlidesProgress
          modules={[Thumbs]}
        >
          {[1, 2, 3, 4, 5].map((num) => (
   <SwiperSlide key={`thumb-${num}`}>
  <div className="thumb-image-wrapper">
    <img
      src={`${host}/gandc/highlights/4/${num}.png`}
      alt={`Glimpse of the event Thumb ${num}`}
      className="thumb-slide-img"
    />
  </div>
</SwiperSlide>

          ))}
        </Swiper>
      </div>



    </div>

    <ChooseUs_6 />



  </section>



    </>
  );
}
