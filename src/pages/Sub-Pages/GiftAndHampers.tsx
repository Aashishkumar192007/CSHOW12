



// import React from 'react';
import { useAnimatedHeadline } from '../../components/Animate_HeadLine/AnimateHeadline';
import { Banner } from '../../components/Banner/banner';
import host from '../../host';

export const GiftAndHampers = () => {
  useAnimatedHeadline();
const services = [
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


  return (
    <>
      <Banner Name="Gift And Hampers" />
      <section className="event-team py-12 bg-grey">
        <div className="container">
          <div className="section-title mb-5 w-75 mx-auto text-center">
            <h3 className="h-title">SERVICES</h3>
            <h4 className="theme">Creativeshowz</h4>
            <div className="selector4" style={{ display: 'flex', justifyContent: 'center' }}>
              <h2 className="ah-headline mb-0">
                <span>Where Creativity Meets </span>
                <span className="ah-words-wrapper white theme">
                  <b className="is-visible textcap">Experience</b>
                  <b>Experience</b>
                </span>
              </h2>
            </div>
          <p className="mt-3 mb-0 text-muted">
  At Creativeshowz, we believe that the perfect gift can leave a lasting impression. From custom-curated hampers and luxury keepsakes to branded corporate gifts and themed giveaways, we design and source memorable gifts that reflect your event’s spirit and add a personal touch your guests will truly appreciate.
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
};//Gift And Hampers