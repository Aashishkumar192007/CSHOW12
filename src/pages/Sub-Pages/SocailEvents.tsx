// import React from 'react';
import { useAnimatedHeadline } from '../../components/Animate_HeadLine/AnimateHeadline';
import { Banner } from '../../components/Banner/banner';
import host from '../../host';

export const SocialEvents = () => {
  useAnimatedHeadline();
const services = [
  {
    title: 'Event Planning and Coordination',
    description: 'We handle every aspect of your social event, from initial planning to day-of coordination. Our team ensures timelines, vendors, and logistics come together seamlessly, so you can enjoy your celebration stress-free.',
    image: `${host}/Services_2/Social_Events/1.png`
  },
  {
    title: 'Theme Development and Décor',
    description: 'Bring your vision to life with creative themes and stunning décor. We craft personalized color palettes, floral designs, lighting, and table settings to create an unforgettable atmosphere that reflects your style.',
    image: `${host}/Services_2/Social_Events/2.png`
  },
  {
    title: 'Entertainment Booking',
    description: 'From live bands and DJs to dancers and performers, we book top entertainment to energize your event. We handle all contracts and logistics to deliver seamless, crowd-pleasing performances.',
    image: `${host}/Services_2/Social_Events/3.png`
  },
  {
    title: 'Catering and Beverage Services',
    description: 'Delight your guests with curated menus and premium beverage services. We partner with top caterers and mixologists to offer exceptional dining and drinks tailored to your event style and guest preferences.',
    image: `${host}/Services_2/Social_Events/4.png`
  },
  {
    title: 'Invitations and Stationery',
    description: 'Set the tone with beautifully designed invitations, menus, signage, and thank-you cards. Whether digital or printed, every piece is crafted to complement your event theme and create a lasting impression.',
    image: `${host}/Services_2/Social_Events/5.png`
  },
  {
    title: 'Photography and Videography',
    description: 'Capture candid moments and timeless portraits with our professional photographers and videographers. We provide full event coverage, highlight reels, and beautifully edited photo albums to preserve your memories.',
    image: `${host}/Services_2/Social_Events/6.png`
  },
  {
    title: 'Guest Experience Enhancements',
    description: 'Surprise your guests with thoughtful details like welcome gifts, interactive activities, and comfortable lounge areas. We focus on creating meaningful moments that make your event unforgettable.',
    image: `${host}/Services_2/Social_Events/7.png`
  },
  {
    title: 'Event Technology Integration',
    description: 'Modernize your event with digital RSVPs, live streaming, photo booths, and interactive apps. Our tech solutions add convenience and engagement to create a connected and memorable guest experience.',
    image: `${host}/Services_2/Social_Events/8.png`
  },
  {
    title: 'On-Site Management and Support',
    description: 'Our experienced team is on-site to coordinate vendors, manage schedules, and handle any last-minute changes. We ensure your event runs smoothly, allowing you to enjoy every moment with your guests.',
    image: `${host}/Services_2/Social_Events/9.png`
  },
  {
    title: 'Post-Event Follow-Up and Feedback',
    description: 'After the celebration, we help with guest thank-you notes, feedback collection, and event wrap-up reports. Our post-event services ensure your event leaves a lasting positive impression.',
    image: `${host}/Services_2/Social_Events/10.png`
  }
]; //SOCIAL EVENTS
  return (
    <>
      <Banner Name="Social Events" />
      <section className="event-team py-12 bg-grey">
        <div className="container">
          <div className="section-title mb-5 w-75 mx-auto text-center">
            <h3 className="h-title">SERVICES</h3>
            <h4 className="theme">Creativeshowz</h4>
            <div className="selector4" style={{ display: 'flex', justifyContent: 'center' }}>
              <h2 className="ah-headline mb-0">
                <span>Creating Meaningful Social </span>
                <span className="ah-words-wrapper white theme">
                  <b className="is-visible textcap">Experiences</b>
                  <b>Experiences</b>
                </span>
              </h2>
            </div>
         <p className="mt-3 mb-0 text-muted">
  At Creativeshowz, we transform social gatherings into unforgettable celebrations. From milestone birthdays and private parties to cultural evenings and community events, we handle every detail — from celebrity appearances to curated entertainment — ensuring your occasion feels special, seamless, and uniquely yours.
</p>

          </div>
          {services.map((service, index) => (
            <div key={index} className="row align-items-center mb-5">
              {index % 2 === 0 ? (
                <>
                  {/* Text left */}
                  <div className="col-lg-6">
                    <h5
                      className="theme mb-2"
                      style={{
                        fontSize: "1.5rem",
                        borderBottom: "1.8px solid rgb(229, 229, 229)",
                        paddingBottom: ".4rem",
                      }}
                    >
                      {service.title}
                    </h5>
                    <p className="text-muted" style={{fontSize:".9rem", color:"#949494",lineHeight:"2"}}>{service.description}</p>
                  </div>
                  {/* Image right */}
                  <div className="col-lg-6 text-center">
                    <img src={service.image} alt={service.title} className="img-fluid rounded " id='service-page-img'/>
                  </div>
                </>
              ) : (
                <>
                  {/* Image left */}
                  <div className="col-lg-6 text-center">
                    <img src={service.image} alt={service.title} className="img-fluid rounded " id='service-page-img'/>
                  </div>
                  {/* Text right */}
                  <div className="col-lg-6">
    <h5
                      className="theme mb-2"
                      style={{
                        fontSize: "1.5rem",
                        borderBottom: "1.8px solid rgb(229, 229, 229)",
                        paddingBottom: ".4rem",
                      }}
                    >
                      {service.title}
                    </h5>                    <p className="text-muted" style={{fontSize:".9rem", color:"#949494",lineHeight:"2"}}>{service.description}</p>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
};