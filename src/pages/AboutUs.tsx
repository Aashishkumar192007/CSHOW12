import { Banner } from '../components/Banner/banner';
// import { TestimonialSlider } from '../components/swipper/swipper'
import { useAnimatedHeadline } from '../components/Animate_HeadLine/AnimateHeadline';
import { ChooseUs_2 } from '../components/Choose/ChooseUs-2';
import { ChooseUs_5 } from '../components/Choose/ChooseUs_5';
import host from '../host';

export const AboutUs = () => {

  useAnimatedHeadline();

  return (
    <>
      <Banner Name='About Us' />

      {/* ABOUT SECTION */}
      <section className="about-us py-5">

        <div className="container">

          <div className="row align-items-center gy-5">

            {/* LEFT CONTENT */}
            <div className="col-lg-5">

              <div className="section-title text-lg-start text-center mb-0">

                <h3 className="h-title">
                  About
                </h3>

                <h4 className="theme mb-3">
                  Creativeshowz
                </h4>

                <div className="selector4 d-flex justify-content-lg-start justify-content-center mb-3">

                  <h2 className="ah-headline mb-0">

                    <span>
                      Events &amp;
                    </span>

                    <span className="ah-words-wrapper white theme">

                      <b className="is-visible textcap">
                        Experiences
                      </b>

                      <b>
                        Experiences
                      </b>

                    </span>

                  </h2>

                </div>

                <p
                  className="mb-4 text-muted"
                  style={{
                    lineHeight: "2",
                    fontSize: ".97rem",
                  }}
                >
                  Creativeshowz is a premier event planning company that crafts unforgettable memories with passion and precision. From grand weddings and high-end corporate events to bespoke experiences, we bring creativity, detail, and love to everything we do.
                </p>

                <a href="/contact" className="nir-btn">
                  Contact Now <i className="fa fa-angle-right" />
                </a>

              </div>

            </div>

            {/* RIGHT IMAGES */}
            <div className="col-lg-7">

              <div
                className="about-features"
                style={{
                  backgroundImage: "url(images/contentbg.png)",
                }}
              >

                <div className="row g-3 align-items-center">

                  <div className="col-md-6">

                    <img
                      src={`${host}/About/about1.png`}
                      alt="About 1"
                      className="img-fluid rounded about-page-img"
                    />

                  </div>

                  <div className="col-md-6">

                    <img
                      src={`${host}/About/about2.png`}
                      alt="About 2"
                      className="img-fluid rounded mb-3 about-page-img-small"
                    />

                    <img
                      src={`${host}/About/about3.png`}
                      alt="About 3"
                      className="img-fluid rounded about-page-img-small"
                    />

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FOUNDER SECTION */}
      <section
        className="about-founders py-1"
        style={{
          backgroundImage: `url(${host}/testimonial-1.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >

                  

         {/* FOUNDER SECTION */}
<section
  className="about-founders py-1"
  style={{
    backgroundImage: `url(${host}/testimonial-1.png)`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="container">

    {/* TITLE */}
    <div className="section-title text-center mb-5">

      <h3 className="h-title">
        FOUNDER
      </h3>

      <h4 className="theme mb-3">
        Creativeshowz
      </h4>

      <div className="selector4 d-flex justify-content-center mb-3">

        <h2 className="ah-headline mb-0">

          <span>
            ABOUT OUR&nbsp;
          </span>

          <span className="ah-words-wrapper white theme">

            <b className="is-visible textcap">
              FOUNDER
            </b>

            <b>
              FOUNDER
            </b>

          </span>

        </h2>

      </div>

      <p className="text-muted mb-0">
        Meet the real minds behind Creativeshowz
      </p>

    </div>

    {/* FOUNDERS ROW */}
    <div className="row justify-content-center gy-4 founder-row">

      {/* FOUNDER 1 */}
      <div className="col-lg-4 col-md-6">

        <div className="team-list position-relative overflow-hidden">

          <div className="team-image border-all p-2 bg-white">

            <img
              src={`${host}/Founders/varnika.jpg`}
              alt="Varnika Bhargava"
              className="img-fluid founder-image"
            />

          </div>

          <div className="team-content text-center p-4">

            <h4 className="mb-0 theme">
              Varnika Bhargava
            </h4>

            <p className="mb-3 white">
              Founder
            </p>

            <div className="social-links">

              <ul className="d-flex justify-content-center gap-3 list-unstyled">

                <li>
                  <a
                    href="https://www.facebook.com/groups/1520302101578715/user/1390201330/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fab fa-facebook" />
                  </a>
                </li>

                <li>
                  <a
                    href="https://in.linkedin.com/in/varnikabhargava"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fab fa-linkedin" />
                  </a>
                </li>

                <li>
                  <a
                    href="https://www.instagram.com/varnika.a.bhargava"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fab fa-instagram" />
                  </a>
                </li>

              </ul>

            </div>

          </div>

          <div className="overlay" />

        </div>

      </div>

      {/* FOUNDER 2 */}
      <div className="col-lg-4 col-md-6">

        <div className="team-list position-relative overflow-hidden">

          <div className="team-image border-all p-2 bg-white">

            <img
              src={`${host}/Founders/pranay.jpg`}
              alt="Pranay Gupta"
              className="img-fluid founder-image"
            />

          </div>

          <div className="team-content text-center p-4">

            <h4 className="mb-0 theme">
              Pranay Gupta
            </h4>

            <p className="mb-3 white">
              Founder
            </p>

            <div className="social-links">

              <ul className="d-flex justify-content-center gap-3 list-unstyled">

                <li>
                  <a
                    href="https://www.facebook.com/pranaygupta20/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fab fa-facebook" />
                  </a>
                </li>

                <li>
                  <a
                    href="https://www.linkedin.com/in/pranaygupta20"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fab fa-linkedin" />
                  </a>
                </li>

                <li>
                  <a
                    href="https://www.instagram.com/pranaygupta20/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fab fa-instagram" />
                  </a>
                </li>

              </ul>

            </div>

          </div>

          <div className="overlay" />

        </div>

      </div>

    </div>

  </div>
</section>
     </section>

      {/* CULTURE SECTION */}
      <section
        className="about-us py-5"
        style={{
          backgroundImage: `url(${host}/testimonial-1.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >

        <div className="container">

          <div className="row align-items-center gy-5">

            {/* LEFT BOXES */}
            <div className="col-lg-6">

              <div className="features-infobox border-all d-flex align-items-center p-4 box-shadow bg-white mb-4 rounded-4">

                <div className="infobox-icon me-4">
                  <i className="fas fa-lightbulb fs-1 theme" />
                </div>

                <div className="box-body">

                  <h4 className="infobox-title mb-2">
                    Our Vision
                  </h4>

                  <p className="mb-0 text-muted">
                    To redefine the future of weddings, experiences, and connections by curating legacy celebrations, transformative journeys, and meaningful relationships for the world’s most discerning individuals.
                  </p>

                </div>

              </div>

              <div className="features-infobox border-all d-flex align-items-center p-4 box-shadow bg-white mb-4 rounded-4">

                <div className="infobox-icon me-4">
                  <i className="fas fa-users fs-1 theme" />
                </div>

                <div className="box-body">

                  <h4 className="infobox-title mb-2">
                    Community Sharing
                  </h4>

                  <p className="mb-0 text-muted">
                    We believe in collaborating with the community and supporting causes through every celebration we create.
                  </p>

                </div>

              </div>

              <div className="features-infobox border-all d-flex align-items-center p-4 box-shadow bg-white rounded-4">

                <div className="infobox-icon me-4">
                  <i className="fas fa-gear fs-1 theme" />
                </div>

                <div className="box-body">

                  <h4 className="infobox-title mb-2">
                    Innovative Execution
                  </h4>

                  <p className="mb-0 text-muted">
                    Merging creativity with flawless execution to deliver events that are both beautiful and seamless.
                  </p>

                </div>

              </div>

            </div>

            {/* RIGHT CONTENT */}
            <div className="col-lg-6">

              <div className="text-lg-start text-center">

                <h3 className="h-title">
                  Culture
                </h3>

                <h4 className="theme mb-3">
                  Our Culture
                </h4>

                <div className="selector4 d-flex justify-content-lg-start justify-content-center mb-3">

                  <h2 className="ah-headline mb-0">

                    <span>
                      Rooted in Creativity, Driven by
                    </span>

                    <span className="ah-words-wrapper white theme">

                      <b className="is-visible textcap">
                        Passion
                      </b>

                      <b>
                        Passion
                      </b>

                    </span>

                  </h2>

                </div>

                <p
                  className="mb-0 text-muted"
                  style={{
                    lineHeight: "2",
                    fontSize: ".97rem",
                  }}
                >
                  We embody artistry, discretion, and excellence.
                  Every experience is crafted with integrity, innovation, and global perspective.
                  At Creativeshowz, we believe in purposeful connections, timeless elegance, and creating legacies that last forever.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* WHY US */}
      <section className="why-us-section py-5 bg-light">

        <div className="container">

          <div className="section-title text-center mb-5">

            <h3 className="h-title">
              WHY US?
            </h3>

            <h4
              className="mb-3"
              style={{
                fontSize: "2rem",
              }}
            >
              Why You Should Choose <span className="textcap">Creativeshowz</span>
            </h4>

            <p className="mb-2 text-muted">
              At Creativeshowz, we don’t just design weddings and events — we create legacy experiences.
            </p>

            <p className="mb-2 text-muted">
              Led by varnika  Bhargava, a visionary wedding educator and industry leader.
            </p>

            <p className="mb-0 text-muted">
              Choosing Creativeshowz means choosing timeless elegance, seamless execution, and unforgettable memories.
            </p>

          </div>

          <div className="row gy-4">

            <div className="col-md-4">

              <div className="card h-100 text-center p-4 border-0 shadow-sm rounded-4">

                <div className="card-body">

                  <i className="fas fa-paint-brush fa-3x theme mb-4"></i>

                  <h5 className="card-title mb-3">
                    Bespoke Luxury
                  </h5>

                  <p className="mb-0 text-muted">
                    Tailor-made celebrations in the world’s most sought-after destinations.
                  </p>

                </div>

              </div>

            </div>

            <div className="col-md-4">

              <div className="card h-100 text-center p-4 border-0 shadow-sm rounded-4">

                <div className="card-body">

                  <i className="fas fa-handshake fa-3x theme mb-4"></i>

                  <h5 className="card-title mb-3">
                    Global Network
                  </h5>

                  <p className="mb-0 text-muted">
                    Access to elite venues, designers, chefs, and hospitality brands worldwide.
                  </p>

                </div>

              </div>

            </div>

            <div className="col-md-4">

              <div className="card h-100 text-center p-4 border-0 shadow-sm rounded-4">

                <div className="card-body">

                  <i className="fas fa-users fa-3x theme mb-4"></i>

                  <h5 className="card-title mb-3">
                    Complete Ecosystem
                  </h5>

                  <p className="mb-0 text-muted">
                    From pre-marital counseling to luxury gifting, lifestyle experiences.
                  </p>

                </div>

              </div>

            </div>

          </div>

          <div className="text-center mt-5">

            <a href="/services" className="nir-btn">
              Check Our Services <i className="fa fa-angle-right"></i>
            </a>

          </div>

        </div>

      </section>

      <ChooseUs_5 />
      <ChooseUs_2 />

    </>
  );
};