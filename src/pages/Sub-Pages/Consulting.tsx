import { useAnimatedHeadline } from '../../components/Animate_HeadLine/AnimateHeadline';
import { Banner } from '../../components/Banner/banner';
import host from '../../host';

export const Consulting = () => {

  useAnimatedHeadline();

  const sections = [

    {
      title: "Premarital Clarity™",

      subtitle:
        "Before You Plan Your Wedding, Prepare for Your Marriage.",

      description:
        "A first-of-its-kind clarity consulting experience helping individuals, couples, and families emotionally, practically, financially, and relationally prepare for marriage.",

      image: `${host}/consulting/premarital.jpg`,

      points: [
        "Communication clarity",
        "Understanding expectations",
        "Emotional intelligence",
        "Conflict awareness",
        "Lifestyle compatibility",
        "Wedding budget strategy",
        "Family expectation alignment",
        "Stress-free wedding blueprint",
      ],
    },

    {
      title: "1:1 Clarity Sessions",

      subtitle:
        "Private personalized sessions for individuals, couples & families.",

      description:
        "Structured clarity conversations designed to strengthen emotional readiness, relationship understanding, communication alignment, and intentional preparation before marriage.",

      image: `${host}/consulting/clarity-session.jpg`,

      points: [
        "Emotional readiness discussions",
        "Relationship clarity tools",
        "Wedding planning guidance",
        "Family communication alignment",
        "Guest strategy support",
        "Marriage preparation roadmap",
      ],
    },

    {
      title: "Curated Experiences",

      subtitle:
        "Luxury intimate experiences designed for meaningful connection.",

      description:
        "Experiences created to encourage guided conversations, emotional understanding, family alignment, and relationship clarity through premium curated environments.",

      image: `${host}/consulting/curated-experience.jpg`,

      points: [
        "Couple connection evenings",
        "Luxury dinner conversations",
        "Guided conversations",
        "Relationship workshops",
        "Interactive clarity circles",
      ],
    },

    {
      title: "Luxury Retreats",

      subtitle:
        "Exclusive destination retreats focused on emotional wellness.",

      description:
        "Transformational retreat experiences designed around relationship readiness, intentional beginnings, emotional intelligence, and conscious marriages.",

      image: `${host}/consulting/luxury-retreat.jpg`,

      points: [
        "Relationship readiness retreats",
        "Family harmony retreats",
        "Bride & Groom retreats",
        "Conscious marriage retreats",
        "Emotional intelligence for couples",
      ],
    },

  ];

  return (
    <>

      <Banner Name="Consulting" />

      <section className="event-team py-5 bg-grey">

        <div className="container">

          {/* TITLE SECTION */}

          <div className="section-title mb-5 text-center mx-auto">

            <h3 className="h-title">
              CONSULTING
            </h3>

            <h4 className="theme">
              Creativeshowz
            </h4>

            {/* ANIMATED HEADING */}

            <div
              className="selector4 d-flex justify-content-center align-items-center flex-wrap"
            >

              <h2 className="ah-headline mb-0 text-center">

                <span>
                  Where Clarity Meets{" "}
                </span>

                <span className="ah-words-wrapper white theme">

                  <b className="is-visible textcap">
                    Experience
                  </b>

                  <b>
                    Leadership
                  </b>

                </span>

              </h2>

            </div>

            <p
              className="mt-4 text-muted mx-auto"
              style={{
                maxWidth: "850px",
                lineHeight: "2",
                fontSize: ".98rem",
              }}
            >

              Creativeshowz is a premium clarity-led ecosystem designed
              to support people through two of life’s most important journeys:
              preparing for marriage and building emotionally intelligent leadership.

            </p>

          </div>

          {/* SERVICES */}

          {sections.map((section, index) => (

            <div
              key={index}
              className="row align-items-center gy-5 mb-5"
            >

              {/* TEXT COLUMN */}

              <div
                className={`col-lg-6 ${index % 2 !== 0 ? "order-lg-2" : ""
                  }`}
              >

                <div
                  style={{
                    padding: "0 10px",
                  }}
                >

                  <h5
                    className="theme mb-3"
                    style={{
                      fontSize: "2rem",
                      fontWeight: "700",
                      borderBottom: "1px solid #e5e5e5",
                      paddingBottom: ".8rem",
                    }}
                  >
                    {section.title}
                  </h5>

                  <h6
                    style={{
                      color: "#c9a14b",
                      fontWeight: "600",
                      marginBottom: "1.2rem",
                      fontSize: "1.05rem",
                      lineHeight: "1.7",
                    }}
                  >
                    {section.subtitle}
                  </h6>

                  <p
                    className="text-muted"
                    style={{
                      fontSize: ".97rem",
                      lineHeight: "2",
                      marginBottom: "1.5rem",
                    }}
                  >
                    {section.description}
                  </p>

                  <ul
                    className="custom-list"
                    style={{
                      paddingLeft: "1.2rem",
                      lineHeight: "2",
                    }}
                  >

                    {section.points.map((point, idx) => (
                      <li
                        key={idx}
                        style={{
                          marginBottom: ".4rem",
                        }}
                      >
                        {point}
                      </li>
                    ))}

                  </ul>

                </div>

              </div>

              {/* IMAGE COLUMN */}

              <div
                className={`col-lg-6 text-center ${index % 2 !== 0 ? "order-lg-1" : ""
                  }`}
              >

                <img
                  src={section.image}
                  alt={section.title}
                  className="img-fluid rounded shadow-sm"
                  id="service-page-img"
                  style={{
                    width: "100%",
                    maxWidth: "540px",
                    height: "420px",
                    objectFit: "cover",
                    borderRadius: "20px",
                  }}
                />

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* PHILOSOPHY */}

      <section
        className="consulting-philosophy py-5"
        style={{
          background: "#faf7ff",
        }}
      >

        <div className="container text-center">

          <h2
            className="theme mb-4"
            style={{
              fontWeight: "700",
            }}
          >
            The Creativeshowz Philosophy
          </h2>

          <div
            style={{
              maxWidth: "750px",
              margin: "0 auto",
            }}
          >

            <p className="mb-3">
              Clarity creates stronger relationships.
            </p>

            <p className="mb-3">
              Emotional intelligence creates stronger leadership.
            </p>

            <p className="mb-3">
              Intentional preparation creates smoother journeys.
            </p>

            <p className="mb-0">
              Success feels different when emotionally aligned.
            </p>

          </div>

        </div>

      </section>

      {/* FOUNDER */}

      <section className="event-team py-5 bg-grey">

        <div className="container">

          <div className="row align-items-center gy-5">

            <div className="col-lg-5 text-center">

              <img
                src={`${host}/consulting/founder-profile.jpg`}
                alt="Founder"
                className="img-fluid rounded consulting-founder-img shadow-sm"
                style={{
                  width: "100%",
                  maxWidth: "420px",
                  height: "500px",
                  objectFit: "cover",
                  borderRadius: "20px",
                }}
              />

            </div>

            <div className="col-lg-7">

              <div
                style={{
                  paddingLeft: "10px",
                }}
              >

                <h5
                  className="theme mb-4"
                  style={{
                    fontSize: "2.5rem",
                    fontWeight: "700",
                    lineHeight: "1.3",
                  }}
                >
                  Varnika Bhargava
                </h5>

                <p
                  className="text-muted"
                  style={{
                    fontSize: ".97rem",
                    lineHeight: "2.1",
                    marginBottom: "0",
                  }}
                >

                  Varnika Bhargava is a wedding industry expert,
                  clarity strategist, experience curator, and founder of Creativeshowz.

                  With years of experience in destination weddings,
                  luxury experiences, hospitality, and human-centered conversations,
                  she created a unique ecosystem blending emotional intelligence,
                  relationship readiness, leadership clarity,
                  and transformational experiences.

                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </>
  );
};