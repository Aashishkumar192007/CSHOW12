import { Banner } from '../components/Banner/banner';
import { useAnimatedHeadline } from '../components/Animate_HeadLine/AnimateHeadline';
import host from '../host';

export const Podcast = () => {

  useAnimatedHeadline();

  // const podcasts = [

  //   {
  //     title: "The Clarity Conversations",
  //     category: "Relationship Podcast",
  //     description:
  //       "Deep conversations around modern relationships, emotional intelligence, communication, conscious marriages, and building meaningful partnerships.",
  //     image: `${host}/Podcast/discuss.PNG`,
  //     duration: "42 Min",
  //     episode: "Episode 01",
  //     videoUrl: "https://www.youtube.com/embed/RtdZs19EKWA",
  //   },

  //   {
  //     title: "Luxury Wedding Stories",
  //     category: "Wedding Experiences",
  //     description:
  //       "Behind-the-scenes conversations from luxury weddings, destination celebrations, emotional journeys, and timeless experiences curated by Creativeshowz.",
  //     image: `${host}/Podcast/wedding.PNG`,
  //     duration: "38 Min",
  //     episode: "Episode 02",
  //   },

  //   {
  //     title: "Mindset & Leadership",
  //     category: "Leadership Podcast",
  //     description:
  //       "Powerful discussions around leadership clarity, emotional strength, confidence, business mindset, and creating intentional success.",
  //     image: `${host}/Podcast/leadership.PNG`,
  //     duration: "50 Min",
  //     episode: "Episode 03",
  //   },

  const podcasts = [
  {
    title: "Episode 01",
    category: "Relationship Podcast",
    description: "Episode description here",
    videoUrl: "https://www.youtube.com/embed/RtdZs19EKWA",
    duration: "42 Min",
  },
  {
    title: "Episode 02",
    category: "Wedding Podcast",
    description: "Episode description here",
    videoUrl: "https://www.youtube.com/embed/3y4nQR9AypQ",
    duration: "38 Min",
  },
  {
    title: "Episode 03",
    category: "Leadership Podcast",
    description: "Episode description here",
    videoUrl:  "https://www.youtube.com/embed/D86peREBc3k",
    duration: "45 Min",
  },
  {
    title: "Episode 04",
    category: "Luxury Stories",
    description: "Episode description here",
    videoUrl: "https://www.youtube.com/embed/LjxooBhIgJE",
    duration: "35 Min",
  },
  {
    title: "Episode 05",
    category: "Creative Talk",
    description: "Episode description here",
    videoUrl: "https://www.youtube.com/embed/l4WB38Fe8MM",
    duration: "50 Min",
  },
  {
    title: "Episode 06",
    category: "Guest Special",
    description: "Episode description here",
    videoUrl:  "https://www.youtube.com/embed/kIjFNzrGLgc",
    duration: "41 Min",
  },
];

  return (
  <>
       
      <Banner Name="Podcast" />
      {/* PODCAST INTRO SECTION */}

<section className="event-team py-12 bg-grey">

  <div className="container">

    <div className="section-title mb-5 w-75 mx-auto text-center">

      <h3 className="h-title">
        PODCAST
      </h3>

      <h4 className="theme">
        Creativeshowz
      </h4>

      <div
        className="selector4"
        style={{
          display: 'flex',
          justifyContent: 'center'
        }}
      >

        <h2 className="ah-headline mb-0">

          <span>
            Conversations That Inspire
          </span>

          <span className="ah-words-wrapper white theme">

            <b className="is-visible textcap">
              Clarity
            </b>

            <b>
              Connection
            </b>

          </span>

        </h2>

      </div>

      <p className="mt-3 mb-0 text-muted">

        The Creativeshowz Podcast is a space for meaningful conversations around
        relationships, emotional intelligence, weddings, leadership, personal growth,
        and intentional living. Through inspiring stories, expert insights, and real-life
        experiences, we aim to create clarity, deeper human connection, and conversations
        that truly matter.

      </p>

    </div>

  </div>

</section>

      {/* HERO SECTION */}
      

      <section className="podcast-hero">

        <div className="container">

          <div className="row align-items-center gy-5">

            <div className="col-lg-6">

              <div className="podcast-hero-content">

                <span className="podcast-tag">
                  Creativeshowz Podcast
                </span>

                <h1 className="podcast-main-title">

                  Conversations That Create
                  <span> Clarity & Connection</span>

                </h1>

                <p>
                  Welcome to the official Creativeshowz Podcast —
                  where relationships, weddings, leadership,
                  emotional intelligence, and meaningful conversations come together.
                </p>

                <div className="podcast-buttons">

                  <a href="/contact" className="nir-btn">
                    Join The Conversation
                  </a>

                  <a href="#episodes" className="podcast-outline-btn">
                    Explore Episodes
                  </a>

                </div>

              </div>

            </div>

            <div className="col-lg-6">

              <div className="podcast-hero-image">

                <img
                  src={`${host}/Podcast/Podcast-main.png`}
                  alt="Podcast"
                  className="img-fluid"
                />

                <div className="podcast-floating-card">

                  <h5>New Episode Live</h5>

                  <p>
                    Emotional Intelligence in Modern Relationships
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FEATURED SECTION */}

      <section className="podcast-featured">

        <div className="container">

          <div className="section-title text-center mb-5">

            <h3 className="h-title">
              PODCAST SERIES
            </h3>

            <h4 className="theme">
              Creativeshowz
            </h4>

            <div className="selector4 d-flex justify-content-center">

              <h2 className="ah-headline mb-0">

                <span>
                  Stories That Inspire{" "}
                </span>

                <span className="ah-words-wrapper white theme">

                  <b className="is-visible textcap">
                    Growth
                  </b>

                  <b>
                    Connection
                  </b>

                </span>

              </h2>

            </div>

          </div>

          <div className="row gy-5" id="episodes">

            {podcasts.map((item, index) => (

              <div className="col-lg-4 col-md-6" key={index}>

                <div className="podcast-card">

                  {/* <div className="podcast-card-img">

                    <img
                      src={item.image}
                      alt={item.title}
                      className="img-fluid"
                    />

                    <div className="podcast-play-btn">

                      <i className="fa fa-play"></i>

                    </div>

                  </div> */}
<div className="podcast-card-img">
  <iframe
    width="100%"
    height="250"
    src={item.videoUrl}
    title={item.title}
    frameBorder="0"
    allowFullScreen
  />
</div>
                  <div className="podcast-card-content">

                    <span className="podcast-category">
                      {item.category}
                    </span>

                    <h4>
                      {item.title}
                    </h4>

                    <p>
                      {item.description}
                    </p>

                    <div className="podcast-meta">

                      <span>
                        {item.title}
                      </span>

                      <span>
                        {item.duration}
                      </span>

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ABOUT PODCAST */}

      <section className="podcast-about">

        <div className="container">

          <div className="row align-items-center gy-5">

            <div className="col-lg-6">

              <img
                src={`${host}/Podcast/about.PNG`}
                alt="Podcast About"
                className="img-fluid podcast-about-img"
              />

            </div>

            <div className="col-lg-6">

              <div className="podcast-about-content">

                <span className="podcast-tag">
                  About The Podcast
                </span>

                <h2>
                  More Than Conversations.
                  <span> A Movement.</span>
                </h2>

                <p>
                  The Creativeshowz Podcast is built around real conversations
                  that help people navigate relationships,
                  weddings, emotional wellness, communication,
                  leadership, and intentional living.
                </p>

                <p>
                  Every episode is designed to create clarity,
                  emotional growth, confidence, and deeper understanding.
                </p>

                <a href="/contact" className="nir-btn">
                  Collaborate With Us
                </a>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="c">

        <div className="container text-center">

          <h2>
            Ready To Share Your Story?
          </h2>

          <p>
            Become a guest, collaborate with us,
            or feature your brand on the Creativeshowz Podcast.
          </p>

          <a href="/contact" className="nir-btn">
            Get In Touch
          </a>

        </div>

      </section>

    </>
  );
};