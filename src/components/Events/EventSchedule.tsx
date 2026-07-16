// import { useEffect, useState } from 'react';
// import host from '../../host';
// type ScheduleItem = {
//     _id: string;
//     time: string;
//     title: string;
//     titleClass?: string;
//     description: string;
//     locations: string[];
//     speakers: {
//         name: string;
//         role: string;
//         image: string;
//     }[];
//     bgClass: string;
// };

// export const EventScheduleComp = () => {
//     const [scheduleData, setScheduleData] = useState<ScheduleItem[]>([]);

//     useEffect(() => {
//         const fetchEvents = async () => {
//             try {
//                 // const res = await fetch('http://localhost:5000/api/allevents');
                
//                 const data = await res.json();
//                 setScheduleData(data);
//             } catch (err) {
//                 console.error('Failed to load events:', err);
//             }
//         };
//         fetchEvents();
//     }, []);

//     return (
//         <section className="event-schedule"> 
//         {/* "pb-8 about-after" */}
//             <div className="container">
//                 {/* <div className="row">
//                     <div className="col-lg-8 col-lg-offset-4">
//                         <div className="section-title mb-5 text-center text-lg-start">
//                             <h3 className="h-title">Schedule</h3>
//                           <h4 className="theme">Event Conference Organisation</h4>
//                             <div className="selector4" style={{ display: "flex", justifyContent: "center" }}>
//                                 <h2 className="ah-headline mb-0">
//                                     <span>List Of Planned Events Th Are </span>
//                                     <span className="ah-words-wrapper white theme">
//                                         <b className="is-visible textcap">Expected</b>
//                                         <b>Expected</b>
//                                     </span>
//                                 </h2>
//                             </div>
//                         </div>
//                     </div>
//                 </div> */}
//                 <div className="schedule-item">
//                     {scheduleData.map((item, _idx) => (
//                         <div className="about-image-box bg-white mb-4" key={item._id}>
//                             <div className="row">
//                                 <div className="col-lg-3 d-flex">
//                                     <div className={`about-content text-center text-lg-start p-4 py-8 ${item.bgClass} w-100`}>
//                                         <small className="white mb-2">{item.time}</small>
//                                      <a href={`/event/${item._id}`}> <h4 className="white mb-0">{item.title}</h4> </a>
//                                     </div>
//                                 </div>
//                                 <div className="col-lg-6 d-flex">
//                                     <div className="schedule-content text-lg-start text-center py-4">
//                                      <a href={`/event/${item._id}`}> <h4 className="mb-1">{item.title}</h4> </a>
//                                         <p className="mb-3">{item.description}</p>
//                                         <ul className="schedule-items d-flex justify-content-lg-start justify-content-center">
//   {(item.locations || []).map((loc, i) => (
//                                                 <li className={`d-flex align-items-center${i === 0 ? " me-4" : ""}`} key={i}>
//                                                     <i className="icon-location-pin theme pe-1" />
//                                                     <span className="theme1">{loc}</span>
//                                                 </li>
//                                             ))}
//                                         </ul>
//                                     </div>
//                                 </div>
//                                 <div className="col-lg-3 d-flex">
//                                     <div className="schedule-speaker d-lg-flex p-4 align-items-center text-center text-lg-start w-100 border-start">
//                                         <img
//                                             src={`${host}/testi-logo.png`}
//                                             alt="testi-logo.png"
//                                             className="rounded-circle img-circle"
//                                             style={{ objectFit: "cover", padding: "2pt" }}
//                                         />
//                                         <div className="speaker-content ms-3">
//                                             <h6 className="mb-0 theme">{item.speakers[0].name}</h6>
//                                             <small>{item.speakers[0].role}</small>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };
// import mumbaiPoster from "../public/images/EventSchedule/event.png.jpeg";
// import hyderabadPoster from "../public/images/EventSchedule/event1.png.jpeg";
export const EventScheduleComp = () => {

  const whatsappNumber = "918130655455";

  const events = [
    {
      city: "Mumbai",
      date: "30 May 2026",
      day: "Saturday",
      time: "11:00 AM - 12:15 PM",
      venue: "Venue details on registration",
      image: "/images/EventSchedule/event.png.jpeg",
      color: "#0d2d62",
      message:
        "Hello, I want to register for the Mumbai Before The Vows event.",
    },

    {
      city: "Hyderabad",
      date: "10 June 2026",
      day: "Wednesday",
      time: "11:00 AM - 12:15 PM",
      venue: "Venue details on registration",
      image: "/images/EventSchedule/event1.png.jpeg",
      color: "#6b214d",
      message:
        "Hello, I want to register for the Hyderabad Before The Vows event.",
    },
  ];

  return (
    <section
      className="event-schedule py-5"
      style={{
        background: "#f8f6f3",
      }}
    >
      <div className="container">

       <div className="section-title mb-5 w-75 mx-auto text-center">

  <h3 className="h-title">
    EVENTS
  </h3>

  <h4 className="theme">
    Creativeshowz
  </h4>

  <div
    className="selector4"
    style={{
      display: "flex",
      justifyContent: "center",
    }}
  >
    <h2 className="ah-headline mb-0">

      <span>
        BEFORE THE VOWS
      </span>

      <span className="ah-words-wrapper white theme">

        <b className="is-visible textcap">
          Conversations That Matter
        </b>

        <b>
          Conversations That Matter
        </b>

      </span>

    </h2>
  </div>

  <p className="mt-3 mb-0 text-muted">
    At Creativeshowz, Before The Vows is designed to create meaningful
    conversations around relationships, communication, emotional
    understanding, and premarital counseling.
  </p>

</div>

        {/* EVENT CARDS */}
        <div className="row g-5 justify-content-center">

          {events.map((event, index) => (

            <div className="col-lg-5 col-md-6" key={index}>

              <div
                className="event-card h-100"
                style={{
                  background: "#fff",
                  borderRadius: "28px",
                  overflow: "hidden",
                  boxShadow: "0 15px 45px rgba(0,0,0,0.08)",
                  transition: "0.4s ease",
                }}
              >

                {/* IMAGE */}
                <div
                  style={{
                    overflow: "hidden",
                    position: "relative",
                  }}
                >

                  <img
                    src={event.image}
                    alt={event.city}
                    className="img-fluid"
                    style={{
                      width: "100%",
                      display: "block",
                    }}
                  />

                  <div
                    style={{
                      position: "absolute",
                      bottom: "20px",
                      left: "20px",
                      background: event.color,
                      color: "#fff",
                      padding: "12px 25px",
                      borderRadius: "40px",
                      fontWeight: "700",
                    }}
                  >
                    {event.city}
                  </div>

                </div>

                {/* CONTENT */}
                <div className="p-4">

                  <div className="d-flex justify-content-between align-items-center mb-4">

                    <div>

                      <h4
                        className="fw-bold mb-1"
                        style={{
                          color: event.color,
                        }}
                      >
                        {event.city}
                      </h4>

                      <p className="text-muted mb-0">
                        {event.date}
                      </p>

                    </div>

                    <span
                      style={{
                        background: `${event.color}15`,
                        color: event.color,
                        padding: "10px 16px",
                        borderRadius: "14px",
                        fontWeight: "700",
                      }}
                    >
                      {event.day}
                    </span>

                  </div>

                  {/* DETAILS */}
                  <div className="mb-4">

                    <div className="d-flex align-items-center mb-3">
                      <i className="fa fa-clock me-3 theme"></i>
                      <span>{event.time}</span>
                    </div>

                    <div className="d-flex align-items-center mb-3">
                      <i className="fa fa-map-marker-alt me-3 theme"></i>
                      <span>{event.venue}</span>
                    </div>

                    <div className="d-flex align-items-center">
                      <i className="fa fa-users me-3 theme"></i>
                      <span>Limited Interactive Seats</span>
                    </div>

                  </div>

                  {/* BUTTON */}
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                      event.message
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn w-100 py-3"
                    style={{
                      background: event.color,
                      color: "#fff",
                      borderRadius: "16px",
                      fontWeight: "700",
                      fontSize: "1rem",
                    }}
                  >
                    <i className="fab fa-whatsapp me-2"></i>
                    Register via WhatsApp
                  </a>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};