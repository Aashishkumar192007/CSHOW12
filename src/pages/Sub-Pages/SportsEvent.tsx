// import React from 'react';
import { useAnimatedHeadline } from '../../components/Animate_HeadLine/AnimateHeadline';
import { Banner } from '../../components/Banner/banner';
import host from '../../host';

export const SportsEvents = () => {
  useAnimatedHeadline();
const services = [
  {
    title: 'Event Planning and Management',
    description: 'We handle end-to-end planning for your sports event, from initial concept to final execution. Our team ensures every detail—logistics, teams, schedules, and staffing—is flawlessly managed, creating an unforgettable sporting experience.',
    image: `${host}/Services_2/Sports_Events/1.png`
  },
  {
    title: 'Scheduling and Permits',
    description: 'We develop detailed event schedules, coordinating game times, ceremonies, and breaks. Our team secures all necessary permits and approvals from local authorities, ensuring your event runs smoothly and complies with regulations.',
    image: `${host}/Services_2/Sports_Events/2.png`
  },
  {
    title: 'Coordination with Stakeholders',
    description: 'We work closely with sports federations, sponsors, and local authorities to align goals, manage expectations, and ensure smooth communication. Every stakeholder is kept informed and engaged for a collaborative event success.',
    image: `${host}/Services_2/Sports_Events/3.png`
  },
  {
    title: 'Venue Setup and Infrastructure',
    description: 'From field layouts to grandstands and lighting, we oversee venue setup to meet professional standards. Our team ensures infrastructure like power, connectivity, and signage is in place for athletes, spectators, and media.',
    image: `${host}/Services_2/Sports_Events/4.png`
  },
  {
    title: 'Branding and Sponsorship Activation',
    description: 'We maximize brand visibility through strategic placements, sponsor booths, and branded merchandise. Activations and on-site promotions engage audiences and deliver measurable ROI for sponsors.',
    image: `${host}/Services_2/Sports_Events/5.png`
  },
  {
    title: 'Ticketing and Registration',
    description: 'We implement hassle-free ticketing and registration systems—both online and onsite. Our team ensures streamlined access for participants and spectators, with real-time updates and secure payment gateways.',
    image: `${host}/Services_2/Sports_Events/6.png`
  },
  {
    title: 'Spectator Engagement and Fan Experience',
    description: 'We craft unforgettable experiences with interactive zones, contests, fan zones, and meet-and-greets. Creative activities keep spectators engaged and connected to the excitement of the event.',
    image: `${host}/Services_2/Sports_Events/7.png`
  },
  {
    title: 'Event Production and Broadcast',
    description: 'We manage stage design, lighting, sound, and live broadcast production, ensuring every match and ceremony is captured beautifully. From live streaming to highlight reels, your event reaches global audiences seamlessly.',
    image: `${host}/Services_2/Sports_Events/8.png`
  },
  {
    title: 'Athlete Services and Hospitality',
    description: 'Our team provides athletes with world-class amenities—comfortable accommodation, nutritious meals, and dedicated rest areas—so they can focus on peak performance.',
    image: `${host}/Services_2/Sports_Events/9.png`
  },
  {
    title: 'Medical and Safety Planning',
    description: 'We prioritize safety with on-site medical teams, emergency response plans, and crowd management protocols. Your event is prepared for any situation, ensuring peace of mind for athletes and fans alike.',
    image: `${host}/Services_2/Sports_Events/10.png`
  },
  {
    title: 'Event Marketing and Promotion',
    description: 'We create buzz before and during the event through targeted campaigns, social media, press releases, and influencer partnerships. Our marketing strategies build excitement and drive ticket sales.',
    image: `${host}/Services_2/Sports_Events/11.png`
  },
  {
    title: 'Post-Event Analysis and Reporting',
    description: 'We provide comprehensive post-event reports covering attendance, revenue, engagement, and performance. These insights help you evaluate success and plan for even better future events.',
    image: `${host}/Services_2/Sports_Events/12.png`
  }
];
  return (
    <>
      <Banner Name="Sports Event" />
      <section className="event-team py-12 bg-grey">
        <div className="container">
          <div className="section-title mb-5 w-75 mx-auto text-center">
            <h3 className="h-title">SERVICES</h3>
            <h4 className="theme">Creativeshowz</h4>
            <div className="selector4" style={{ display: 'flex', justifyContent: 'center' }}>
              <h2 className="ah-headline mb-0">
                <span>Champions Celebrated With </span>
                <span className="ah-words-wrapper white theme">
                  <b className="is-visible textcap">Grandeur</b>
                  <b>Grandeur</b>
                </span>
              </h2>
            </div>
           <p className="mt-3 mb-0 text-muted">
  At Creativeshowz, we bring star power and flawless coordination to sports events of every scale. From organizing athlete appearances and brand tie-ins to managing fan experiences and on-ground logistics, we ensure every match, tournament, or sports celebration is engaging, seamless, and leaves a winning impression.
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
}; //Sports Events