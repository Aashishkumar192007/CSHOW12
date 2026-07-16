import { useState } from 'react';
import { Banner } from '../components/Banner/banner';
import { ChooseUs_2 } from '../components/Choose/ChooseUs-2';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { useAnimatedHeadline } from '../components/Animate_HeadLine/AnimateHeadline';


export const Services = () => {
  useAnimatedHeadline();

  const services = [
    {
      title: "Wedding Planning",
      icon: "fa-crown",
      description: "We specialize in designing and executing weddings that are as unique as your love story. Our wedding planning services go far beyond just coordination we become your creative partners in turning visions into unforgettable experiences. We bring together top-tier designers, artists, chefs, and technicians to transform ordinary spaces into magical experiences. Every event under our care is customized, ensuring no two weddings look or feel the same. Our experience in handling multiple-day events, rituals, and fusion ceremonies makes us adept at managing cultural nuances and timelines seamlessly.At Creativeshowz, we don’t just plan weddings—we create timeless celebrations filled with joy, elegance, and meaningful moments that last a lifetime."
    },
    {
      title: "Consulting",
      icon: "fa-comments",
      description: "We understand that strong relationships are the foundation of meaningful lives. We offer a compassionate, non-judgmental space for individuals, couples, and families to explore their challenges, strengthen bonds, and build healthier connections. Our team of certified counselors and therapists is experienced in addressing a wide range of emotional, relational, and developmental concerns.We also work with individuals facing personal struggles, families dealing with communication gaps, and children or adolescents facing academic or emotional difficulties. Our sessions are rooted in empathy, confidentiality, and evidence-based methods. Whether you're preparing for marriage, working through marital stress, co-parenting in a blended family, or supporting a child with school-related challenges, our goal is to help you find clarity, healing, and resilience.Let us help you take the first step toward emotional wellness and lasting harmony."
    },
    {
      title: "Government events ",
      icon: "fa-users",
      description: "we organize culturally immersive government events that reflect India’s regional diversity and heritage. Each Event Zone showcases traditional attire, music, cuisine, and rituals, coordinated with local authorities to ensure authenticity. From cultural parades to regional exhibitions, we manage every detail, including performers, officials, and thematic staging, with precision and respect."
    },
    {
      title: "Logistics & Hospitality",
      icon: "fa-shuttle-van",
      description: "We understand that seamless logistics and heartfelt hospitality are the backbone of any successful event. Our Logistics & Hospitality services are designed to provide a smooth, stress-free experience for you and your guests, no matter the scale or complexity of your celebration. From the moment guests receive their invites to their final departure, every touchpoint is thoughtfully planned and flawlessly executed. We also manage crew movements, event vendor logistics, inventory control, and time-sensitive deliveries so that nothing is left to chance. For destination weddings or multi-day events, our hospitality services extend to welcome hampers, personalized itineraries, on-ground concierge services, and cultural experiences for out-of-town guests. Whether it’s a wedding, corporate event, or celebrity gathering, we treat every guest like a VIP.Our goal is to eliminate chaos and ensure that you and your loved ones can focus on enjoying the occasion while we handle the behind-the-scenes details with military precision and luxury hospitality."
    },
    {
      title: "Gifting and Hampers",
      icon: "fa-gift",
      description: " Our Gifting and Hampers division, powered by Eshqrra, is dedicated to crafting luxurious, thoughtful, and tailor-made gifts for every occasion. Whether you’re inviting guests to your wedding, welcoming them at check-in, or bidding them farewell with heartfelt return gifts, we ensure every item tells a story. Our wedding invitation boxes are elegantly designed with premium materials and may include artisanal treats, perfumes, and keepsakes. Welcome hampers are personalized based on location, culture, and season—featuring everything from snacks and drinks to local souvenirs and essentials. We also specialize in hamper placement and display, creating stunning layouts at wedding venues or hotel rooms. Every gift is wrapped with aesthetics in mind, using customized tags, ribbons, and packaging that align with your event theme. From bulk gifting solutions to one-of-a-kind curations for VIPs, we manage sourcing, customization, logistics, and delivery end-to-end. With Creativeshowz, gifting becomes an extension of your celebration—elegant, memorable, and uniquely yours."
    },
    {
      title: "Celebrity Management",
      icon: "fa-star",
      description: "our Celebrity Management services are designed to bring star power, credibility, and entertainment to your events and campaigns. Whether you're launching a brand, organizing a high-profile wedding, or curating a luxury experience, we provide end-to-end management of celebrities, influencers, and performing artists. From Bollywood icons and sports stars to popular stand-up comedians and music bands, we connect you with the right talent for maximum impact. Our services include brand promotions, endorsements, fashion show appearances, product launches, and influencer collaborations tailored to your goals. For weddings, we curate unforgettable entertainment experiences, such as live music, comedy acts, and red carpet entries by celebrities. For corporate clients, we facilitate strategic brand associations that amplify visibility and engagement.Creativeshowz is your trusted partner in creating iconic moments through seamless celebrity integration always handled with discretion, professionalism, and flair."
    },
    {
      title: "Commercial",
      icon: "fa-building",
      description: "Creativeshowz offers a comprehensive suite of Commercial Services tailored for brands, businesses, and organizations looking to make a powerful impact through physical and visual presence. Whether you’re planning a trade fair, industry exhibition, product showcase, or B2B summit, we handle every aspect with strategic precision and creative execution. Our team specializes in end-to-end planning, starting with venue selection and layout design to ensure optimal visitor flow and brand visibility. We offer innovative stall design and fabrication that reflects your brand identity—combining aesthetics with functionality to attract and engage your target audience. From custom-built booths to modular displays, we handle production, installation, and breakdown with efficiency and quality. Our advertising solutions include outdoor media such as hoardings, banners, digital screens, and creative collateral that reinforce your brand message across touchpoints. We also manage permits, logistics, branding materials, and on-ground staffing to provide a smooth and impactful experience. At Creativeshowz, we understand that visibility is everything in the commercial space, and our services are crafted to elevate your presence, generate leads, and leave a lasting impression. Whether it’s a high-stakes exhibition or a public campaign, we deliver smart, scalable, and stylish solutions that get results."
    },
    {
      title: "Public Relation Services",
      icon: "fa-bullhorn",
      description: "our Public Relation Services are designed to shape perception, build brand credibility, and generate meaningful buzz around your events, announcements, or product launches. We help you connect with media, influencers, and your target audience through strategic communication and impactful storytelling. From organizing high-profile press conferences and media meets to crafting compelling press releases that capture your brand’s voice, we ensure your message reaches the right people at the right time. Our team handles end-to-end press event execution—including venue selection, media invitations, stage setups, AV support, speaker coordination, and media kit distribution. Whether you’re introducing a new product, announcing a partnership, or unveiling a milestone achievement, our PR campaigns are designed to attract attention, spark conversations, and build long-term media relationships. We also offer support for on-ground coverage, post-event media tracking, and press clipping reports. With Creativeshowz, you don’t just make announcements—you create stories that stick and elevate your brand’s visibility across traditional and digital channels."
    },
    {
      title: "Food and Catering",
      icon: "fa-utensils",
      description: " we believe that food is not just part of the celebration—it is the heart of the experience. Our Food and Catering services are curated to offer a gastronomic journey that delights every guest and reflects your unique style. From lavish wedding spreads and themed buffets to elegant cocktail menus and regional delicacies, we collaborate with top chefs and premium catering partners to deliver a flawless culinary experience. We organize detailed food tasting sessions to help you finalize the perfect menu, ensuring that every bite meets your expectations. Our expertise spans multiple cuisines—North Indian, South Indian, Continental, Asian, Mediterranean, Jain-friendly, vegan, and fusion options—customized to match your cultural preferences or event themes. We also offer expert wine and beverage selection services, helping you pair the right drinks with each course. Whether you’re hosting a traditional wedding, corporate gala, or private party, we manage food counters, service staff, hygiene protocols, presentation, and guest comfort with utmost precision. From plated dinners to live counters and midnight snacks, our catering is as rich in flavor as it is in style. With Creativeshowz, every meal becomes a memory—elegant, delicious, and impeccably served."
    },
    {
      title: "Sports Event",
      icon: "fa-futbol",
      description: "Creativeshowz delivers end-to-end Sports Event management with precision, passion, and professionalism. From grassroots tournaments to high-stakes championships, we specialize in creating world-class sporting experiences that captivate audiences and satisfy stakeholders. Our services begin with detailed planning, including event conceptualization, scheduling, budgeting, and obtaining necessary permits. We coordinate seamlessly with sports federations, sponsors, local authorities, and venue partners to ensure regulatory and logistical alignment. Our team handles complete venue setup—installing infrastructure, equipment, signage, and branding elements that create an immersive experience for players and spectators alike. We manage ticketing, registration, accreditation, and crowd control to guarantee smooth operations. Fan engagement is a top priority, and we create dynamic spectator zones, live entertainment, contests, and digital interactions to keep energy levels high. Athletes receive VIP treatment with tailored hospitality, nutrition, transportation, and medical care. Our production team manages event broadcasting, LED screens, sound, lighting, and on-ground scripting for seamless execution. We also offer sponsorship activation strategies to maximize brand exposure and ROI for partners. After the event, we deliver post-event analysis, media coverage tracking, and performance reports. With Creativeshowz, your sports event becomes a benchmark in professionalism, excitement, and operational excellence."
    },
    {
      title: "Social Event",
      icon: "fa-users",
      description: " we craft exceptional Social Events that reflect your style, purpose, and personality. From intimate gatherings to grand celebrations, we handle every detail with creativity and care. Our team begins with comprehensive event planning—working closely with you to define your vision, set the tone, and develop a theme that brings your story to life. We manage all elements of coordination including venue selection, vendor management, timelines, and budgets. Our décor specialists design immersive environments, using floral setups, lighting, and personalized props that elevate the atmosphere. Entertainment is tailored to suit the occasion—live bands, DJs, performers, and artists that engage and delight. Our catering partners serve diverse, high-quality menus along with curated beverage services that suit your preferences. We also handle invitations, RSVP management, and themed stationery to enhance your event’s identity. Photography and videography are captured by seasoned professionals to preserve every beautiful moment. To ensure an unforgettable experience for your guests, we incorporate tech solutions such as digital check-ins, LED displays, and interactive installations. With on-site coordinators present throughout the event, we ensure smooth execution, real-time problem solving, and guest comfort. After the event, we follow up with feedback collection and gratitude communications to help you close on a thoughtful note. Whether it’s a birthday, anniversary, baby shower, or private celebration—Creativeshowz turns your social event into a cherished memory."
    },
    {
      title: "Concerts or Live Events",
      icon: "fa-music",
      description: ">Creativeshowz specializes in organizing large-scale Concerts and Live Events that deliver electrifying experiences for both artists and audiences. Whether you’re hosting a music festival, corporate concert, or a high-profile performance, we offer end-to-end event solutions designed to make your event a hit. Our journey begins with event conceptualization and theme development, creating a distinctive narrative that resonates with your target audience. We help select the ideal venue based on your event size, logistics, and atmosphere requirements, ensuring the perfect setting for your concert or performance. Our team designs and builds the stage, incorporating dynamic elements and technical requirements for maximum impact. We handle all audio-visual production, integrating state-of-the-art sound, lighting, and visual effects to enhance the overall experience. Talent booking is one of our core strengths, whether it’s securing headline artists, speakers, DJs, or performers that align with your event’s style and audience. We also facilitate attendee engagement by using interactive technology, live polls, and social media integrations that keep fans involved throughout the event. From marketing and promotion to sponsorship and brand activation, we ensure your event receives maximum exposure. Our team manages logistics, ticketing, security, and on-site coordination for flawless execution. After the event, we provide comprehensive post-event evaluation, media coverage tracking, and reporting to measure success and areas for improvement. With Creativeshowz, your concert or live event will be unforgettable—bold, exciting, and flawlessly executed."
    },
    {
      title: "Corporate Event",
      icon: "fa-briefcase",
      description: "Creativeshowz offers comprehensive Corporate Event management services that guarantee seamless execution and impactful results. Whether you're hosting a conference, seminar, product launch, or a corporate retreat, we provide strategic planning and creative solutions to ensure your event aligns with your organizational goals. From the outset, we assist with venue selection, considering location, ambiance, capacity, and accessibility to choose the ideal setting for your event. Our logistics management covers everything from transportation to equipment, ensuring smooth operations throughout. We handle the event planning and management, including scheduling, vendor coordination, and staff allocation, allowing you to focus on your message. Catering and hospitality services are customized to meet the specific needs of your guests, from elegant meals to coffee breaks and networking lunches. We also specialize in theme development and décor, designing immersive environments that support the event’s objectives. Our team manages high-quality audio-visual production, ensuring clear communication and engaging presentations with cutting-edge sound, lighting, and visual elements. Branding and signage are strategically placed to reinforce your corporate identity and message. We also provide team-building activities that foster collaboration and strengthen company culture. Whether it’s speaker bookings or entertainment services, we source top talent to ensure your event is memorable and engaging. Event technology integration allows for live streaming, digital registration, and interactive apps, creating a modern, tech-savvy environment. After the event, we deliver detailed post-event evaluation and reporting, analyzing attendee feedback and measuring the success of your event’s objectives. With Creativeshowz, your corporate event is handled with professionalism and creativity, ensuring it exceeds expectations."
    },
  ];

  const [expandedCards, setExpandedCards] = useState(Array(services.length).fill(false));

  const toggleCard = (index: number) => {
    const updated = [...expandedCards];
    updated[index] = !updated[index];
    setExpandedCards(updated);
  };

  return (
    <>
      <Banner Name="Services" />

      <section className="event-team py-12 bg-white">
        <div className="container">
          <div className="section-title mb-5 w-75 mx-auto text-center">
            <h3 className="h-title">Services</h3>
            <h4 className="theme">What We Offer</h4>
            <div className="selector4" style={{ display: 'flex', justifyContent: 'center' }}>
              <h2 className="ah-headline mb-0">
                <span>Transforming Vision Into </span>
                <span className="ah-words-wrapper white theme">
                  <b className="is-visible textcap">Reality</b>
                  <b>Reality</b>
                </span>
              </h2>
            </div>
            <p className="mt-3 mb-0 text-muted">
              At Creativeshowz, we offer a complete spectrum of event management services—from imaginative concept development to flawless execution. Whether it's an intimate gathering or a grand celebration, our team ensures every moment is unforgettable.
            </p>
          </div>

          {/* Service Boxes */}
          <div className="row mt-5 bg-grey px-2 py-2 rounded">
            {services.map((service, index) => {
              const expanded = expandedCards[index];
              const shouldTruncate = service.description.length > 220;
              const displayedText = expanded || !shouldTruncate
                ? service.description
                : service.description.slice(0, 220) + "...";

              return (
                <div className="col-md-4 mb-4" key={index}>
                  <div className={`p-4 shadow-sm rounded h-100 text-center ${index % 2 === 0 ? 'bg-white' : 'bg-theme-light'}`}>
                    <i className={`fa ${service.icon} fa-2x mb-3`} style={{ color: '#d4af37' }}></i>
                    <h5 className="mb-2" style={{ color: '#333', fontSize: "1.2rem" }}>{service.title}</h5>
                    <p className="text-muted" style={{ fontSize: "0.95rem" }}>{displayedText}</p>
                    {shouldTruncate && (
                      <button onClick={() => toggleCard(index)} className="btn btn-sm btn-outline-primary mt-2">
                        {expanded ? "Read Less" : "Read More"}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="section-title my-2 text-center">
        <h4 className="theme">Our Showcase</h4>
        <p className="text-muted">Some glimpses from our top weddings and corporate events</p>
      </div>

      <div className="swiper-container mb-5" style={{ width: '90%', margin: '0 auto' }}>
        <Swiper
          spaceBetween={10}
          slidesPerView={3}
          loop={true}
          grabCursor={true}
          navigation={true}
          modules={[Navigation]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
        >
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <SwiperSlide key={num}>
              <a
                href={`/images/Services_1/services-Event${num}.png`}
                data-lightbox={`services-Event-${num}`}
                data-title={`Event ${num}`}
              >
                <img
                  src={`/images/Services_1/services-Event${num}.png`}
                  alt={`Event ${num}`}
                  style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '8px' }}
                />
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <ChooseUs_2 />
    </>
  );
};
