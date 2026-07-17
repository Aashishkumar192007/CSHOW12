import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Banner } from '../components/Banner/banner';
import host, { API_HOST } from '../host';

interface Speaker {
  name: string;
  role: string;
  image: string;
}

interface Event {
  _id: string;
  title: string;
  coverImage: string;
  description: string;
  keyFactors: string[];
  date: string;
  time: string;
  venue: string;
  speakers: Speaker[];
}

export const EventDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await fetch(`${API_HOST}/api/showevents/${id}`);
        if (!res.ok) throw new Error('Failed to fetch event');
        const data = await res.json();
        setEvent(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  if (loading) return <div className="text-center py-10">Loading...</div>;
  if (!event) return <div className="text-center py-10">Event not found</div>;

  return (
    <>
      <Banner Name="Events Schedule Detail" />

      <section className="coming-countermain p-0 mt-0 bg-theme1">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7 pe-lg-5">
              <h4 className='title-event'>{event.title}</h4>
            </div>
            <div className="col-lg-5 ps-lg-5 text-center countdown-para p-lg-0 p-4">
              <h3 className="mb-1 white">Book Your Ticket Now!</h3>
              <span className="white d-block mb-3">Time Is Running Out</span>
              <Link
                to={`/register?event=${encodeURIComponent(event.title)}`}
                className="nir-btn white px-4 py-2 rounded-pill shadow-sm"
              >
                Register & Claim Pass <i className="fa fa-ticket-alt ms-2"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="event-detail pt-12">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 pe-lg-4">
              <div className="event-detail-inner text-center text-md-start">
                <img src={event.coverImage.startsWith('http') ? event.coverImage : `${host}/${event.coverImage}`} alt={event.title} className="mb-3 w-100" />
                <h4>Description</h4>
                <p className="mb-4">{event.description}</p>

      

                <h4>Key Factors Of This Event</h4>
                <div className="row mb-4">
                  {[0, 1].map((col) => (
                    <div className="col-lg-6 mb-2" key={col}>
                      <ul className="list">
                        {event.keyFactors.filter((_, i) => i % 2 === col).map((factor, idx) => (
                          <li className="pb-2" key={idx}>
                            <i className="fa fa-angle-right me-2" /> {factor}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4 ps-lg-4">
              <div className="sidebar-sticky">
                <div className="list-sidebar">
                  <div className="sidebar-item mb-4 bg-grey p-4">
                    <h5 className="bg-white p-3 text-lg-start text-center">About Speaker</h5>
                    {event.speakers.map((speaker, idx) => (
                      <div key={idx} className={`schedule-speaker d-lg-flex p-4 px-0 align-items-center text-center text-lg-start w-100 ${idx !== event.speakers.length - 1 ? 'border-b' : ''}`}>
                        <img src={speaker.image.startsWith('http') ? speaker.image : `${host}/${speaker.image}`} alt={speaker.name} className="rounded-circle img-circle" />
                        <div className="speaker-content ms-3">
                          <h6 className="mb-0 theme">{speaker.name}</h6>
                          <small>{speaker.role}</small>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="sidebar-item bg-grey p-4 pb-3 mb-4">
                    <h5 className="bg-white p-3 text-lg-start text-center">Event Info</h5>
                    <div className="footer-contact d-flex align-items-center py-3 border-b">
                      <i className="fa fa-calendar theme fs-4" />
                      <div className="footer-contact-content ps-3">
                        <h6 className="mb-1">Date</h6>
                        <span>{event.date}</span>
                      </div>
                    </div>
                    <div className="footer-contact d-flex align-items-center py-3 border-b">
                      <i className="fa fa-clock theme fs-4" />
                      <div className="footer-contact-content ps-3">
                        <h6 className="mb-1">Time</h6>
                        <span>{event.time}</span>
                      </div>
                    </div>
                    <div className="footer-contact d-flex align-items-center pt-3 pb-0">
                      <i className="fa fa-map-marker-alt theme fs-4" />
                      <div className="footer-contact-content ps-3">
                        <h6 className="mb-1">Venue</h6>
                        <span>{event.venue}</span>
                      </div>
                    </div>
                  </div>

                  <div
                    className="sidebar-item p-5 text-center position-relative"
                    style={{ backgroundImage: "url(images/pexels-wendy-wei-1190297.jpg)", backgroundSize: "cover" }}
                  >
                    <div className="sidebar-item-content position-relative z-index2">
                      <h3 className="mb-3 theme">Need Help?</h3>
                      <p className="mb-3 white">Have questions or need assistance? We're here to help!</p>
                      <a href="/contact" className="nir-btn">
                        Contact Us <i className="fa fa-angle-right" />
                      </a>
                    </div>
                    <div className="theme-overlay" />
                  </div>
                </div>
              </div>
            </div>
            {/* Sidebar end */}
          </div>
        </div>
      </section>
    </>
  );
};