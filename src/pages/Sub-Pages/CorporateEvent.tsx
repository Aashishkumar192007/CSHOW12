// import React from 'react';
import { useAnimatedHeadline } from '../../components/Animate_HeadLine/AnimateHeadline';
import { Banner } from '../../components/Banner/banner';
import host from '../../host';

export const CorporateEvent= () => {
  useAnimatedHeadline();
const services = [
  {
    title: 'Venue Selection',
    description: 'We help you choose the perfect venue that aligns with your event goals, audience size, and brand identity. From conference halls to outdoor spaces, we handle bookings, layouts, and vendor coordination.',
    image: `${host}/Services_2/Corporate_Event/1.png`
  },
  {
    title: 'Logistics Management',
    description: 'Our team manages transportation, equipment load-ins, schedules, and contingency planning. Every logistical element is carefully coordinated for smooth execution and minimal disruptions.',
    image: `${host}/Services_2/Corporate_Event/2.png`
  },
  {
    title: 'Post-Event Evaluation and Reporting',
    description: 'We deliver in-depth post-event analysis covering attendance, engagement, ROI, and operational performance. These insights help you measure success and plan future improvements.',
    image: `${host}/Services_2/Corporate_Event/3.png`
  },
  {
    title: 'Event Marketing and Promotion',
    description: 'Our marketing strategies create buzz before, during, and after your event. From digital campaigns to press coverage and influencer partnerships, we help you maximize attendance and engagement.',
    image: `${host}/Services_2/Corporate_Event/4.png`
  },
  {
    title: 'Event Planning and Management',
    description: 'We handle every detail of your corporate event, from initial brainstorming to on-site execution. Our team ensures smooth coordination between vendors, schedules, and teams to bring your vision to life.',
    image: `${host}/Services_2/Corporate_Event/5.png`
  },
  {
    title: 'Catering and Hospitality',
    description: 'We curate premium catering and hospitality services, providing your guests with world-class food, drinks, and service. From networking breaks to gala dinners, every meal becomes a memorable experience.',
    image: `${host}/Services_2/Corporate_Event/6.png`
  },
  {
    title: 'Theme Development and Décor',
    description: 'We design creative themes and décor that reflect your brand and event objectives. Our team curates stage designs, table setups, and ambient lighting to craft an immersive environment.',
    image: `${host}/Services_2/Corporate_Event/7.png`
  },
  {
    title: 'Audio-Visual Production',
    description: 'Ensure professional-quality sound, lighting, and visuals with our AV production services. From keynote presentations to entertainment segments, we deliver impactful technical production.',
    image: `${host}/Services_2/Corporate_Event/8.png`
  },
  {
    title: 'Branding and Signage',
    description: 'Maximize brand presence with strategic signage, backdrops, and branded event materials. Every visual element is designed to reinforce your corporate identity and message.',
    image: `${host}/Services_2/Corporate_Event/9.png`
  },
  {
    title: 'Team Building Activities',
    description: 'Foster collaboration and morale with engaging team-building exercises. We design fun and meaningful activities that strengthen team dynamics and leave lasting impressions.',
    image: `${host}/Services_2/Corporate_Event/10.png`
  },
  {
    title: 'Speaker and Entertainment Booking',
    description: 'We book renowned speakers, industry experts, and top entertainers to engage and inspire your audience. From motivational talks to live performances, we ensure a memorable experience.',
    image: `${host}/Services_2/Corporate_Event/11.png`
  },
  {
    title: 'Event Technology Integration',
    description: 'We modernize your event with tech solutions like digital RSVPs, live polls, mobile apps, and virtual attendance options, creating a seamless and interactive experience for all participants.',
    image: `${host}/Services_2/Corporate_Event/12.png`
  }
]; // COPORATE EVENT

const commericalServices = [
  {
    title: 'Trade Fair, Exhibitions, etc.',
    description: 'Creativeshowz finds stunning venues that match your vision, from palaces to beach fronts. We handle contracts, layouts, and guest logistics, transforming each space into a perfect backdrop. Our team ensures seamless vendor access, styling, and flow, so your day feels effortless. Enjoy your celebration knowing every detail—from capacity to design—has been thoughtfully managed for you.',
    image: `${host}/Services_2/Commercial/1.png`
  },
  {
    title: 'Venue Selections, Stall Design',
    description: 'We bring your love story to life with bespoke decor. Our designers craft themes, color palettes, and custom installations that reflect your style and culture. From elegant floral designs to statement backdrops, every element is curated to create harmony and visual impact. Your wedding becomes an immersive experience guests will remember.',
    image: `${host}/Services_2/Commercial/2.png`
  },
  {
    title: 'Fabrication, Collateral Hoarding',
    description: 'We carefully curate trusted caterers, florists, and entertainers that match your style and budget. Creativeshowz handles negotiations, contracts, and timelines, acting as your single point of contact. On your wedding day, we coordinate every vendor seamlessly, so you enjoy every moment without stress.',
    image: `${host}/Services_2/Commercial/3.png`
  },
  {
    title: 'Outdoor Solutions, Advertising',
    description: 'Our team oversees complex logistics—transport, vendor load-ins, timelines, and guest flow—to keep everything on track. Detailed floor plans and contingency plans ensure every ceremony and reception runs smoothly. With Creativeshowz, you experience a perfectly orchestrated day from start to finish.',
    image: `${host}/Services_2/Commercial/4.png`
  }
];

  const publicServices = [
  {
    title: 'Press Conferences',
    description: 'Creativeshowz finds stunning venues that match your vision, from palaces to beach fronts. We handle contracts, layouts, and guest logistics, transforming each space into a perfect backdrop. Our team ensures seamless vendor access, styling, and flow, so your day feels effortless. Enjoy your celebration knowing every detail—from capacity to design—has been thoughtfully managed for you.',
    image: `${host}/Services_2/Public_Relations/1.png`
  },
  {
    title: 'Press Release',
    description: 'We bring your love story to life with bespoke decor. Our designers craft themes, color palettes, and custom installations that reflect your style and culture. From elegant floral designs to statement backdrops, every element is curated to create harmony and visual impact. Your wedding becomes an immersive experience guests will remember.',
    image: `${host}/Services_2/Public_Relations/2.png`
  },
  {
    title: 'Press Meet',
    description: 'We carefully curate trusted caterers, florists, and entertainers that match your style and budget. Creativeshowz handles negotiations, contracts, and timelines, acting as your single point of contact. On your wedding day, we coordinate every vendor seamlessly, so you enjoy every moment without stress.',
    image: `${host}/Services_2/Public_Relations/3.png`
  },
  {
    title: 'Product Launch',
    description: 'Our team oversees complex logistics—transport, vendor load-ins, timelines, and guest flow—to keep everything on track. Detailed floor plans and contingency plans ensure every ceremony and reception runs smoothly. With Creativeshowz, you experience a perfectly orchestrated day from start to finish.',
    image: `${host}/Services_2/Public_Relations/4.png`
  }
];
  return (
    <>
      <Banner Name="Corporate Event" />
      <section className="event-team py-12 bg-grey">
        <div className="container">
          <div className="section-title mb-5 w-75 mx-auto text-center">
            <h3 className="h-title">SERVICES</h3>
            <h4 className="theme">Creativeshowz</h4>
            <div className="selector4" style={{ display: 'flex', justifyContent: 'center' }}>
              <h2 className="ah-headline mb-0">
                <span>Corporate Gatherings Redefined </span>
                <span className="ah-words-wrapper white theme">
                  <b className="is-visible textcap">Elegantly</b>
                  <b>Elegantly</b>
                </span>
              </h2>
            </div>
          <p className="mt-3 mb-0 text-muted">
  At Creativeshowz, we bring star power and strategy to your corporate events. From product launches and brand activations to annual galas and employee celebrations, we manage everything — talent sourcing, contract negotiations, and on-site coordination — to create experiences that impress clients, motivate teams, and elevate your brand presence.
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

       

                              <div className="section-title text-center mb-5">
      <h3 className="h-title">CORPORATE</h3>
      <h4 className="mb-3" style={{fontSize:"2rem"}}> Commerical Services <span className="textcap">Creativeshowz</span></h4>
   
    </div>

          {/* Wedding Zones */}
          {commericalServices.map((zone, index) => (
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


                              <div className="section-title text-center mb-5">
      <h3 className="h-title">CORPORATE</h3>
      <h4 className="mb-3" style={{fontSize:"2rem"}}> Public Relation And Services <span className="textcap">Creativeshowz</span></h4>
   
    </div>

          {/* Wedding Zones */}
          {publicServices.map((zone, index) => (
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









