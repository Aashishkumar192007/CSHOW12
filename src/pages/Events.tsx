// import React from 'react';
import { Banner } from '../components/Banner/banner';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { ChooseUs_3 } from '../components/Choose/ChooseUs_3';
import { useAnimatedHeadline } from '../components/Animate_HeadLine/AnimateHeadline';
import host from '../host';

const events = [
  {
    title: 'Barbeque Nation | Corporate Events Glimpse',
    images: [
      { image: `${host}/events/Event1/bn1.png` },
      { image: `${host}/events/Event1/bn2.png` },
      { image: `${host}/events/Event1/bn3.png` },
      { image: `${host}/events/Event1/bn4.png` },
    ],
    description:
      'A luxurious wedding celebration designed with elegance, featuring star performances and royal aesthetics.',
    date: 'December 12, 2025',
    venue: 'The Grand Palace, Jaipur',
  },
  {
    title: 'RR Pool Academy | Event Highlights',
    images: [
      { image: `${host}/events/Event2/rp1.png` },
      { image: `${host}/events/Event2/rp2.png` },
      { image: `${host}/events/Event2/rp3.png` },
      { image: `${host}/events/Event2/rp4.png` },
      { image: `${host}/events/Event2/rp5.png` },
    ],
    description:
      'An innovative event showcasing a new product line with immersive experiences, LED walls, and engaging storytelling.',
    date: 'October 18, 2025',
    venue: 'Talanagri, Ramghat Road, Aligarh',
  },
  {
    title: 'Mercedes Benz | Corporate Event Highlights',
    images: [
      { image: `${host}/events/Event3/md1.png` },
      { image: `${host}/events/Event3/md2.png` },
      { image: `${host}/events/Event3/md3.png` },
      { image: `${host}/events/Event3/md4.png` },
    ],
    description:
      'An innovative event showcasing a new product line with immersive experiences, LED walls, and engaging storytelling.',
    date: 'October 18, 2025',
    venue: 'Talanagri, Ramghat Road, Aligarh',
  },
  // {
  //   title: 'Vodafone | Corporate Event Highlights',
  //   images: [
  //     { image: `${host}/events/Event4/1.png` },
  //     { image: `${host}/events/Event4/2.png` },
  //     { image: `${host}/events/Event4/3.png` },
  //   ],
  //   description:
  //     'An innovative event showcasing a new product line with immersive experiences, LED walls, and engaging storytelling.',
  //   date: 'October 18, 2025',
  //   venue: 'Talanagri, Ramghat Road, Aligarh',
  // },
  {
    title: 'Tata Motor | Corporate Event Highlights',
    images: [
      { image: `${host}/events/Event5/tn1.png` },
      { image: `${host}/events/Event5/tn2.png` },
      { image: `${host}/events/Event5/tn3.png` },
      { image: `${host}/events/Event5/tn4.png` },
      { image: `${host}/events/Event5/tn5.png` },
    ],
    description:
      'An innovative event showcasing a new product line with immersive experiences, LED walls, and engaging storytelling.',
    date: 'October 18, 2025',
    venue: 'Talanagri, Ramghat Road, Aligarh',
  },
];

export const Events = () => {
  useAnimatedHeadline();
  return (
    <>
      <Banner Name="Events" />
      <section className="event-team py-1 bg-grey">
        <div className="container">
          <div className="section-title mb-5 w-75 mx-auto text-center">
            <h3 className="h-title">Events</h3>
            <h4 className="theme">Our Events</h4>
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
              Explore the iconic events that define Creativeshowz — a blend of vision, execution, and unforgettable memories.
            </p>
          </div>

          {events.map((event, index) => (
            <div key={index} className="event-card bg-white mb-5 rounded p-4 mt-10 border border-theme ">
              <p className="text-center text-muted mb-2" style={{ fontStyle: 'italic', fontSize: '14px' }}>
                Swipe to view event highlights → (Click image to view fullscreen)
              </p>

              <div className="mx-auto" style={{ width: '95%', marginTop: '30pt' }}>
                <Swiper
                  modules={[Autoplay]}
                  autoplay={{ delay: 2000, disableOnInteraction: false }}
                  spaceBetween={10}
                  slidesPerView={2}
                  loop={true}
                  grabCursor={true}
                >
                  {event.images.map((img, idx) => (
                    <SwiperSlide key={idx}>
                      <a
                        href={img.image}
                        data-lightbox={`event-${index}`}
                        data-title={event.title}
                      >
                        <img
                          src={img.image}
                          alt={`${event.title} ${idx + 1}`}
                          style={{
                            width: '100%',
                            height: '50vh',
                            objectFit: "fill",
                            borderRadius: '8px',
                            cursor: 'pointer',
                          }}
                        />
                      </a>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              {/* Event Details */}
              <div className="d-flex flex-column flex-md-row justify-content-between gap-4 pt-5 pb-5 px-3">
                <div className="flex-grow-1">
                  <h4 className="theme mb-2">{event.title}</h4>
                  <p className="text-muted mb-0">{event.description}</p>
                </div>
                {/* Date and Venue removed as requested */}
              </div>
            </div>
          ))}
        </div>
      </section>
      <ChooseUs_3 />
    </>
  );
};
