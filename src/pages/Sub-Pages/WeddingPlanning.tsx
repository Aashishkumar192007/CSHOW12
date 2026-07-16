// import React from 'react';
import { useAnimatedHeadline } from '../../components/Animate_HeadLine/AnimateHeadline';
import { Banner } from '../../components/Banner/banner';
import host from '../../host';

export const WeddingPlanning = () => {
  useAnimatedHeadline();

  const planningServices = [
    {
      title: 'Venue Selection and Coordination',
      description: 'Creativeshowz finds stunning venues that match your vision, from palaces to beach fronts. We handle contracts, layouts, and guest logistics, transforming each space into a perfect backdrop. Our team ensures seamless vendor access, styling, and flow, so your day feels effortless. Enjoy your celebration knowing every detail—from capacity to design—has been thoughtfully managed for you.',
      image: `${host}/Services_2/Wedding_Planning/1.png`
    },
    {
      title: 'Theme and Decor Conceptualization',
      description: 'We bring your love story to life with bespoke decor. Our designers craft themes, color palettes, and custom installations that reflect your style and culture. From elegant floral designs to statement backdrops, every element is curated to create harmony and visual impact. Your wedding becomes an immersive experience guests will remember.',
      image: `${host}/Services_2/Wedding_Planning/2.png`
    },
    {
      title: 'Vendor Selection and Management',
      description: 'We carefully curate trusted caterers, florists, and entertainers that match your style and budget. Creativeshowz handles negotiations, contracts, and timelines, acting as your single point of contact. On your wedding day, we coordinate every vendor seamlessly, so you enjoy every moment without stress.',
      image: `${host}/Services_2/Wedding_Planning/3.png`
    },
    {
      title: 'Logistics Management',
      description: 'Our team oversees complex logistics—transport, vendor load-ins, timelines, and guest flow—to keep everything on track. Detailed floor plans and contingency plans ensure every ceremony and reception runs smoothly. With Creativeshowz, you experience a perfectly orchestrated day from start to finish.',
      image: `${host}/Services_2/Wedding_Planning/4.png`
    },
    {
      title: 'Legal and Cultural Considerations',
      description: 'We guide you through permits, paperwork, and cultural rituals with care and expertise. Consulting with families and officiants, we blend traditions authentically while meeting legal requirements. Creativeshowz ensures your celebration honors heritage and complies with local laws seamlessly.',
      image: `${host}/Services_2/Wedding_Planning/5.png`
    },
    {
      title: 'Guest Experience Enhancement',
      description: 'We create thoughtful touches for guests, from welcome gifts to curated itineraries. Hospitality desks, transport coordination, and interactive lounges keep them comfortable and engaged. Creativeshowz designs every element so guests feel special and deeply connected to your day.',
      image: `${host}/Services_2/Wedding_Planning/6.png`
    },
    {
      title: 'Wedding Day Coordination',
      description: 'Our coordinators oversee every moment—vendor arrivals, ceremony timing, and special entrances—so your day flows beautifully. We handle unexpected issues discreetly, letting you focus on joy, family, and celebration without worry.',
      image: `${host}/Services_2/Wedding_Planning/7.png`
    },
    {
      title: 'Multicultural Wedding Planning',
      description: 'Celebrate across cultures with Creativeshowz. We thoughtfully blend customs, ceremonies, and aesthetics to honor every heritage. From bilingual stationery to fusion cuisine, your wedding feels inclusive, authentic, and uniquely yours.',
      image: `${host}/Services_2/Wedding_Planning/8.png`
    },
    {
      title: 'Wedding Media Coverage',
      description: 'Capture every smile and tear with skilled photographers and videographers. We offer candid shots, cinematic edits, and drone footage to preserve your day beautifully. Relive each moment through timeless images and films.',
      image: `${host}/Services_2/Wedding_Planning/9.png`
    },
    {
      title: 'Post-Wedding Services',
      description: 'Beyond the wedding, we help design thank-you cards, albums, and highlight videos. We manage brunches, smaller receptions, and safely archive your memories so your celebration remains beautifully organized.',
      image: `${host}/Services_2/Wedding_Planning/10.png`
    },
    {
      title: 'Entertainment Booking',
      description: 'From live bands to celebrity DJs, Creativeshowz brings energy and elegance to your day. We handle contracts and logistics so performances captivate guests and make your celebration unforgettable.',
      image: `${host}/Services_2/Wedding_Planning/2.png`
    },
    {
      title: 'Invitations and Stationery',
      description: 'Design bespoke stationery—save-the-dates, menus, and thank-you cards—that reflect your theme. From digital invites to luxury printed sets, every piece adds elegance and personality to your celebration.',
      image: `${host}/Services_2/Wedding_Planning/3.png`
    },
    {
      title: 'Photography and Videography',
      description: 'Capture your story through artistic photos and cinematic films. We arrange candid shots, pre-wedding shoots, and drone footage, preserving moments you’ll treasure forever.',
      image: `${host}/Services_2/Wedding_Planning/4.png`
    },
    {
      title: 'Event Technology Integration',
      description: 'Add modern touches with digital RSVPs, live streaming, guest apps, and AR photo booths. Creativeshowz blends tradition with innovation, making your wedding contemporary, connected, and seamless.',
      image: `${host}/Services_2/Wedding_Planning/6.png`
    }
  ];

  const giftServices = [
  {
    title: 'Wedding Invitation',
    description: 'Creativeshowz finds stunning venues that match your vision, from palaces to beach fronts. We handle contracts, layouts, and guest logistics, transforming each space into a perfect backdrop. Our team ensures seamless vendor access, styling, and flow, so your day feels effortless. Enjoy your celebration knowing every detail—from capacity to design—has been thoughtfully managed for you.',
    image: `${host}/Services_2/Gift/1.png`
  },
  {
    title: 'Welcome Gift',
    description: 'We bring your love story to life with bespoke decor. Our designers craft themes, color palettes, and custom installations that reflect your style and culture. From elegant floral designs to statement backdrops, every element is curated to create harmony and visual impact. Your wedding becomes an immersive experience guests will remember.',
    image: `${host}/Services_2/Gift/2.png`
  },
  {
    title: 'Return Gift',
    description: 'We carefully curate trusted caterers, florists, and entertainers that match your style and budget. Creativeshowz handles negotiations, contracts, and timelines, acting as your single point of contact. On your wedding day, we coordinate every vendor seamlessly, so you enjoy every moment without stress.',
    image: `${host}/Services_2/Gift/3.png`
  },
  {
    title: 'Hamper Placement',
    description: 'Our team oversees complex logistics—transport, vendor load-ins, timelines, and guest flow—to keep everything on track. Detailed floor plans and contingency plans ensure every ceremony and reception runs smoothly. With Creativeshowz, you experience a perfectly orchestrated day from start to finish.',
    image: `${host}/Services_2/Gift/4.png`
  },
  {
    title: 'Personalized Gifting',
    description: 'We guide you through permits, paperwork, and cultural rituals with care and expertise. Consulting with families and officiants, we blend traditions authentically while meeting legal requirements. Creativeshowz ensures your celebration honors heritage and complies with local laws seamlessly.',
    image: `${host}/Services_2/Gift/5.png`
  }
];

const foodServices = [
  {
    title: 'Wine Selection',
    description: 'Creativeshowz finds stunning venues that match your vision, from palaces to beach fronts. We handle contracts, layouts, and guest logistics, transforming each space into a perfect backdrop. Our team ensures seamless vendor access, styling, and flow, so your day feels effortless. Enjoy your celebration knowing every detail—from capacity to design—has been thoughtfully managed for you.',
    image: `${host}/Services_2/Food_Catering/1.png`
  },
  {
    title: 'Food Tasting',
    description: 'We bring your love story to life with bespoke decor. Our designers craft themes, color palettes, and custom installations that reflect your style and culture. From elegant floral designs to statement backdrops, every element is curated to create harmony and visual impact. Your wedding becomes an immersive experience guests will remember.',
    image: `${host}/Services_2/Food_Catering/2.png`
  },
  {
    title: 'Different Cuisine',
    description: 'We carefully curate trusted caterers, florists, and entertainers that match your style and budget. Creativeshowz handles negotiations, contracts, and timelines, acting as your single point of contact. On your wedding day, we coordinate every vendor seamlessly, so you enjoy every moment without stress.',
    image: `${host}/Services_2/Food_Catering/3.png`
  }
];

const logiServices = [
  {
    title: 'Perfect Airport Hospitality',
    description: 'Creativeshowz finds stunning venues that match your vision, from palaces to beach fronts. We handle contracts, layouts, and guest logistics, transforming each space into a perfect backdrop. Our team ensures seamless vendor access, styling, and flow, so your day feels effortless. Enjoy your celebration knowing every detail—from capacity to design—has been thoughtfully managed for you.',
    image: `${host}/Services_2/Logistics/1.png`
  },
  {
    title: 'Logistics Management',
    description: 'We bring your love story to life with bespoke decor. Our designers craft themes, color palettes, and custom installations that reflect your style and culture. From elegant floral designs to statement backdrops, every element is curated to create harmony and visual impact. Your wedding becomes an immersive experience guests will remember.',
    image: `${host}/Services_2/Logistics/2.png`
  },
  {
    title: 'Concierge Services',
    description: 'We carefully curate trusted caterers, florists, and entertainers that match your style and budget. Creativeshowz handles negotiations, contracts, and timelines, acting as your single point of contact. On your wedding day, we coordinate every vendor seamlessly, so you enjoy every moment without stress.',
    image: `${host}/Services_2/Logistics/3.png`
  }
];

  const weddingZones = [
    {
      title: 'Marwari Wedding',
      description: 'Immerse in regal traditions with Creativeshowz. From vibrant haldi ceremonies to grand baraats, we weave Marwari customs into every detail. Expect ornate decor, traditional music, and royal hospitality that honors your roots and dazzles your guests.',
      image: `${host}/Services_2/Wedding_Planning/5.png`
    },
    {
      title: 'Punjabi Wedding',
      description: 'Bring the bhangra energy to your big day! Creativeshowz plans lively Punjabi weddings with dhols, giddha, and colorful rituals. We manage Anand Karaj ceremonies and rocking sangeets that blend heart and high spirits seamlessly.',
      image: `${host}/Services_2/Wedding_Planning/4.png`
    },
    {
      title: 'South Indian Wedding',
      description: 'Celebrate tradition and elegance with Creativeshowz’s South Indian wedding planning. From the muhurtham to temple decor and classical music, we honor every sacred ritual with detail and devotion.',
      image: `${host}/Services_2/Wedding_Planning/2.png`
    },
    {
      title: 'Gujarati Wedding',
      description: 'Creativeshowz brings Garba nights and sacred Mandap ceremonies to life with flair. We plan vibrant Gujarati weddings blending customs like mehndi, mandvo, and grah shanti into a joyful and spiritual celebration.',
      image: `${host}/Services_2/Wedding_Planning/8.png`
    }
  ];

  return (
    <>
      <Banner Name="Wedding Planning" />
      <section className="event-team py-12 bg-grey">
        <div className="container">
          <div className="section-title mb-5 w-75 mx-auto text-center">
            <h3 className="h-title">SERVICES</h3>
            <h4 className="theme">Creativeshowz</h4>
            <div className="selector4" style={{ display: 'flex', justifyContent: 'center' }}>
              <h2 className="ah-headline mb-0">
                <span>Elegant Moments Beautifully </span>
                <span className="ah-words-wrapper white theme">
                  <b className="is-visible textcap">Planned</b>
                  <b>Planned</b>
                </span>
              </h2>
            </div>
           <p className="mt-3 mb-0 text-muted">
  At Creativeshowz, we craft weddings that are as effortless as they are unforgettable. From stunning themed zones and breathtaking venues to detailed planning, décor, and on-the-day coordination, our team blends creativity with precision to bring your vision to life — ensuring every moment reflects your style, story, and dreams.
</p>

          </div>

          {/* Planning Services */}
          {planningServices.map((service, index) => (
            <div key={index} className="row align-items-center mb-5 mt-10">
              {index % 2 === 0 ? (
                <>
                  <div className="col-lg-6">
                    <h5 className="theme mb-2" style={{ fontSize: "1.5rem", borderBottom: "1.8px solid rgb(229, 229, 229)", paddingBottom: ".4rem" }}>
                      {service.title}
                    </h5>
                    <p className="text-muted" style={{ fontSize: ".9rem", color: "#949494", lineHeight: "2" }}>{service.description}</p>
                  </div>
                  <div className="col-lg-6 text-center">
                    <img src={service.image} alt={service.title} className="img-fluid rounded" id="service-page-img" />
                  </div>
                </>
              ) : (
                <>
                  <div className="col-lg-6 text-center">
                    <img src={service.image} alt={service.title} className="img-fluid rounded" id="service-page-img" />
                  </div>
                  <div className="col-lg-6">
                    <h5 className="theme mb-2" style={{ fontSize: "1.5rem", borderBottom: "1.8px solid rgb(229, 229, 229)", paddingBottom: ".4rem" }}>
                      {service.title}
                    </h5>
                    <p className="text-muted" style={{ fontSize: ".9rem", color: "#949494", lineHeight: "2" }}>{service.description}</p>
                  </div>
                </>
              )}
            </div>
          ))}
<br/>
<br/>
          {/* Partition title */}
        
            <div className="section-title text-center mb-5">
      <h3 className="h-title">WEDDING</h3>
      <h4 className="mb-3" style={{fontSize:"2rem"}}> Wedding Zones <span className="textcap">Creativeshowz</span></h4>
   
    </div>

          {/* Wedding Zones */}
          {weddingZones.map((zone, index) => (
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
      <h3 className="h-title">WEDDING</h3>
      <h4 className="mb-3" style={{fontSize:"2rem"}}> Gift and Hampers <span className="textcap">Creativeshowz</span></h4>
   
    </div>

          {/* Wedding Zones */}
          {giftServices.map((zone, index) => (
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
      <h3 className="h-title">WEDDING</h3>
      <h4 className="mb-3" style={{fontSize:"2rem"}}> Logistics & Hospitablity <span className="textcap">Creativeshowz</span></h4>
   
    </div>

          {/* Wedding Zones */}
          {logiServices.map((zone, index) => (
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
      <h3 className="h-title">WEDDING</h3>
      <h4 className="mb-3" style={{fontSize:"2rem"}}> Food Catering <span className="textcap">Creativeshowz</span></h4>
   
    </div>

          {/* Wedding Zones */}
          {foodServices.map((zone, index) => (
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
