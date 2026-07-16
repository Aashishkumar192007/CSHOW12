// import React from 'react'
import { Banner } from '../../components/Banner/banner'
export const Sponsers = () => {
  return (
<>
   <Banner Name='Sponsers'/>

  <section
    className="event-partners pb-8"
    style={{ backgroundImage: "url(images/contentbg.png)" }}
  >
    <div className="container">
      <div className="section-title mb-5 w-60 mx-auto text-center">
        <h3 className="h-title">Partners</h3>
        <h4 className="theme">Our Sponsors</h4>
        <div
          className="selector4"
          style={{ display: "flex", justifyContent: "center" }}
        >
          <h2 className="ah-headline mb-0">
            <span>Our Gold </span>
            <span className="ah-words-wrapper white theme">
              <b className="is-visible textcap">Sponsors</b>
              <b>Sponsors</b>
            </span>
          </h2>
        </div>
      </div>
      <div className="partners_inner">
        <div className="row align-items-center">
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="partner-list border-all">
              <img src="images/cl-5.png" alt="" />
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="partner-list border-all mb-4">
              <img src="images/cl-5.png" alt="" />
            </div>
            <div className="partner-list border-all">
              <img src="images/cl-3.png" alt="" />
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="partner-list border-all mb-4">
              <img src="images/cl-1.png" alt="" />
            </div>
            <div className="partner-list border-all">
              <img src="images/cl-4.png" alt="" />
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="partner-list border-all">
              <img src="images/cl-2.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="white-overlay opacity-75" />
  </section>
  {/* partner ends */}
  {/* partner starts */}
  <section className="event-partners pb-8 pt-0">
    <div className="container">
      <div className="section-title mb-5 w-60 mx-auto text-center">
        <h3 className="h-title">Partners</h3>
        <h4 className="theme">Our Sponsors</h4>
        <div
          className="selector4"
          style={{ display: "flex", justifyContent: "center" }}
        >
          <h2 className="ah-headline mb-0">
            <span>Our Premium </span>
            <span className="ah-words-wrapper white theme">
              <b className="is-visible textcap">Sponsors</b>
              <b>Sponsors</b>
            </span>
          </h2>
        </div>
      </div>
      <div className="partners_inner">
        <div className="row align-items-center">
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="partner-list border-all">
              <img src="images/cl-5.png" alt="" />
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="partner-list border-all mb-4">
              <img src="images/cl-5.png" alt="" />
            </div>
            <div className="partner-list border-all">
              <img src="images/cl-3.png" alt="" />
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="partner-list border-all mb-4">
              <img src="images/cl-1.png" alt="" />
            </div>
            <div className="partner-list border-all">
              <img src="images/cl-4.png" alt="" />
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="partner-list border-all">
              <img src="images/cl-2.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="white-overlay opacity-75" />
  </section>
  {/* partner ends */}
  {/* event-contact ends */}
  <section className="event-contact bg-grey pb-8">
    <div className="container">
      <div className="event-contact-main">
        <div className="row align-items-center">
          <div className="col-lg-6 pe-lg-4 mb-4">
            <div className="section-title mb-5 text-center text-lg-start">
              <h3 className="h-title">Support</h3>
              <h4 className="theme">Support Us?</h4>
              <div
                className="selector4"
                style={{ display: "flex", justifyContent: "center" }}
              >
                <h2 className="ah-headline mb-0">
                  <span>Interested To Support Our </span>
                  <span className="ah-words-wrapper white theme">
                    <b className="is-visible textcap">Event</b>
                    <b>Event</b>
                  </span>
                </h2>
              </div>
              <p className="mt-3">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>
          </div>
          <div className="col-lg-6 ps-lg-4 mb-4">
            <div className="contact-form p-5 bg-white">
              <h5>Free Field To Become Our Sponsor</h5>
              <div id="contactform-error-msg" />
              <form
                method="post"
                action="#"
                name="contactform2"
                id="contactform2"
              >
                <div className="form-group mb-2">
                  <input
                    type="text"
                    name="first_name"
                    className="form-control"
                    id="fullname"
                    placeholder="First Name"
                  />
                </div>
                <div className="form-group mb-2">
                  <input
                    type="text"
                    name="last_name"
                    className="form-control"
                    id="llastname"
                    placeholder="Last Name"
                  />
                </div>
                <div className="form-group mb-2">
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    id="email"
                    placeholder="Email"
                  />
                </div>
                <div className="form-group mb-2">
                  <input
                    type="text"
                    name="phone"
                    className="form-control"
                    id="phnumber"
                    placeholder="Phone"
                  />
                </div>
                <div className="textarea mb-2">
                  <textarea
                    name="comments"
                    placeholder="Enter a message"
                    defaultValue={""}
                  />
                </div>
                <div className="comment-btn text-center">
                  <input
                    type="submit"
                    className="nir-btn"
                    id="submit2"
                    defaultValue="Send Message"
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</>
  )
}
