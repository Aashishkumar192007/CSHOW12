// import React from 'react';
import { useAnimatedHeadline } from '../../components/Animate_HeadLine/AnimateHeadline';
import { Banner } from '../../components/Banner/banner';
import host from '../../host';

export const ConcertsorLiveEvents= () => {
  useAnimatedHeadline();
const services = [
  {
    title: 'Event Conceptualization and Theme Development',
    description: 'We shape your live event from concept to reality, creating a unique theme and experience. From music festivals to corporate concerts, we craft an unforgettable atmosphere tailored to your audience and brand.',
    image: `${host}/Services_2/Concerts_Live_Events/1.png`
  },
  {
    title: 'Venue Selection and Management',
    description: 'We find and secure the perfect venue, whether it’s an open-air arena or an intimate club. Our team manages venue logistics, permits, layouts, and capacity planning for smooth event flow and audience comfort.',
    image: `${host}/Services_2/Concerts_Live_Events/2.png`
  },
  {
    title: 'Stage Design and Production',
    description: 'We design iconic stages with dynamic lighting, special effects, and immersive environments. From artist entrances to backdrop visuals, every production element is tailored to captivate your audience.',
    image: `${host}/Services_2/Concerts_Live_Events/3.png`
  },
  {
    title: 'Audio-Visual Production and Technology Integration',
    description: 'Deliver crystal-clear sound and stunning visuals with our cutting-edge AV solutions. We integrate lighting, LED walls, live streams, and tech innovations that enhance performances and audience engagement.',
    image: `${host}/Services_2/Concerts_Live_Events/4.png`
  },
  {
    title: 'Speaker and Talent Booking',
    description: 'We secure headliners, bands, DJs, keynote speakers, and hosts that align with your event vision. Our team handles negotiations, contracts, and logistics to ensure your lineup delivers an unforgettable show.',
    image: `${host}/Services_2/Concerts_Live_Events/5.png`
  },
  {
    title: 'Attendee Engagement and Interaction',
    description: 'Keep your audience engaged with interactive activities, contests, meet-and-greets, and immersive brand experiences. We create moments that foster connection and amplify energy throughout the event.',
    image: `${host}/Services_2/Concerts_Live_Events/6.png`
  },
  {
    title: 'Event Marketing and Promotion',
    description: 'We build hype through social media campaigns, influencer partnerships, press releases, and teaser videos. Our marketing strategies maximize reach, drive ticket sales, and ensure your event stays top of mind.',
    image: `${host}/Services_2/Concerts_Live_Events/7.png`
  },
  {
    title: 'Sponsorship and Brand Activation',
    description: 'We connect brands with your audience through creative sponsorship activations, product placements, and branded experiences. Deliver measurable ROI for partners and add value to your event environment.',
    image: `${host}/Services_2/Concerts_Live_Events/8.png`
  },
  {
    title: 'Event Logistics and On-Site Management',
    description: 'From artist transport to crowd control, our team oversees all logistical elements to keep your event running smoothly. We handle schedules, vendor coordination, and on-site troubleshooting for a seamless experience.',
    image: `${host}/Services_2/Concerts_Live_Events/9.png`
  },
  {
    title: 'Post-Event Evaluation and Reporting',
    description: 'Analyze your event’s success with detailed reports covering attendance, engagement, financials, and media coverage. We provide actionable insights to help you plan even bigger and better future events.',
    image: `${host}/Services_2/Concerts_Live_Events/10.png`
  }
]; //Concerts or Live Events


const celebrityServices = [
  {
    title: 'Brand Promotion',
    description: 'Creativeshowz finds stunning venues that match your vision, from palaces to beach fronts. We handle contracts, layouts, and guest logistics, transforming each space into a perfect backdrop. Our team ensures seamless vendor access, styling, and flow, so your day feels effortless. Enjoy your celebration knowing every detail—from capacity to design—has been thoughtfully managed for you.',
    image: `${host}/Services_2/Celebrity_Managment/1.png`
  },
  {
    title: 'Brand Collaboration/Endorsement',
    description: 'We bring your love story to life with bespoke decor. Our designers craft themes, color palettes, and custom installations that reflect your style and culture. From elegant floral designs to statement backdrops, every element is curated to create harmony and visual impact. Your wedding becomes an immersive experience guests will remember.',
    image: `${host}/Services_2/Celebrity_Managment/2.png`
  },
  {
    title: 'Fashion Show',
    description: 'We carefully curate trusted caterers, florists, and entertainers that match your style and budget. Creativeshowz handles negotiations, contracts, and timelines, acting as your single point of contact. On your wedding day, we coordinate every vendor seamlessly, so you enjoy every moment without stress.',
    image: `${host}/Services_2/Celebrity_Managment/3.png`
  },
  {
    title: 'Music Bands',
    description: 'Our team oversees complex logistics—transport, vendor load-ins, timelines, and guest flow—to keep everything on track. Detailed floor plans and contingency plans ensure every ceremony and reception runs smoothly. With Creativeshowz, you experience a perfectly orchestrated day from start to finish.',
    image: `${host}/Services_2/Celebrity_Managment/4.png`
  },
  {
    title: 'Stand-up Comedians',
    description: 'We guide you through permits, paperwork, and cultural rituals with care and expertise. Consulting with families and officiants, we blend traditions authentically while meeting legal requirements. Creativeshowz ensures your celebration honors heritage and complies with local laws seamlessly.',
    image: `${host}/Services_2/Celebrity_Managment/5.png`
  }
];



  return (
    <>
      <Banner Name="Concerts And Celebrity Managment" />
      <section className="event-team py-12 bg-grey">
        <div className="container">
          <div className="section-title mb-5 w-75 mx-auto text-center">
            <h3 className="h-title">SERVICES</h3>
            <h4 className="theme">Creativeshowz</h4>
            <div className="selector4" style={{ display: 'flex', justifyContent: 'center' }}>
              <h2 className="ah-headline mb-0">
                <span>Entertainment Beyond Every </span>
                <span className="ah-words-wrapper white theme">
                  <b className="is-visible textcap">Expectation</b>
                  <b>Expectation</b>
                </span>
              </h2>
            </div>
           <p className="mt-3 mb-0 text-muted">
  At Creativeshowz, we bring energy to the stage and excitement to your audience. From live concerts and celebrity performances to large-scale festivals and intimate showcases, we handle every detail — from artist bookings and technical production to audience engagement — to deliver unforgettable live event experiences.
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
                    <img src={service.image} alt={service.title} className="img-fluid rounded "  id='service-page-img'/>
                  </div>
                </>
              ) : (
                <>
                  {/* Image left */}
                  <div className="col-lg-6 text-center">
                    <img src={service.image} alt={service.title} className="img-fluid rounded "  id='service-page-img' />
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
     

     
                              <div className="section-title text-center mb-5">
      <h3 className="h-title">CONCERT </h3>
      <h4 className="mb-3" style={{fontSize:"2rem"}}> Celebrity Managment <span className="textcap">Creativeshowz</span></h4>
   
    </div>

          {/* Wedding Zones */}
          {celebrityServices.map((zone, index) => (
            <div key={index} className="row align-items-center mb-5 mt-10">
              {index % 2 === 0 ? (
                <>
                  <div className="col-lg-6">
                    <h5 className="theme mb-2" style={{ fontSize: "1.5rem", borderBottom: "1.8px solid rgb(229, 229, 229)", paddingBottom: ".4rem" }}>
                      {zone.title}
                    </h5>
                    <p className="text-muted" style={{ fontSize: ".9rem", color: "#949494", lineHeight: "2" }}>{zone.description}</p>
                  </div>
                  <div className="col-lg-6 text-center">
                    <img src={zone.image} alt={zone.title} className="img-fluid rounded" id="service-page-img" />
                  </div>
                </>
              ) : (
                <>
                  <div className="col-lg-6 text-center">
                    <img src={zone.image} alt={zone.title} className="img-fluid rounded" id="service-page-img" />
                  </div>
                  <div className="col-lg-6">
                    <h5 className="theme mb-2" style={{ fontSize: "1.5rem", borderBottom: "1.8px solid rgb(229, 229, 229)", paddingBottom: ".4rem" }}>
                      {zone.title}
                    </h5>
                    <p className="text-muted" style={{ fontSize: ".9rem", color: "#949494", lineHeight: "2" }}>{zone.description}</p>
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