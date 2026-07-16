// import React from 'react'
import { Banner } from '../components/Banner/banner'

export const EventGallery = () => {
  return (
<>
   <Banner Name='Events Gallery'/>
  <section
    className="event-gallery"
    style={{ backgroundImage: "url(images/speaker_bg.png)" }}
  >
    <div className="container">
      <div className="section-title mb-5 w-75 mx-auto text-center">
        <h3 className="h-title">Gallery</h3>
        <h4 className="theme">Event Gallery</h4>
        <div
          className="selector4"
          style={{ display: "flex", justifyContent: "center" }}
        >
          <h2 className="ah-headline mb-0">
            <span>Beautiful Snapshot Of Recent </span>
            <span className="ah-words-wrapper white theme">
              <b className="is-visible textcap">Events</b>
              <b>Events</b>
            </span>
          </h2>
        </div>
      </div>
      <div className="event-gallerystart">
        <div className="row gallery-main">
          <div className="col-lg-4 col-md-6 mansonry-item p-2">
            <div className="gallery-item">
              <div className="gallery-image">
                <a
                  href="images/blog/blog1.jpg"
                  data-lightbox="gallery"
                  data-title="Title"
                >
                  <img src="images/blog/blog1.jpg" alt="image1" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mansonry-item p-2">
            <div className="gallery-item">
              <div className="gallery-image">
                <a
                  href="images/blog/blog2.jpg"
                  data-lightbox="gallery"
                  data-title="Title"
                >
                  <img src="images/blog/blog2.jpg" alt="image2" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mansonry-item p-2">
            <div className="gallery-item">
              <div className="gallery-image">
                <a
                  href="images/blog/blog3.jpg"
                  data-lightbox="gallery"
                  data-title="Title"
                >
                  <img src="images/blog/blog3.jpg" alt="image3" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mansonry-item p-2">
            <div className="gallery-item">
              <div className="gallery-image">
                <a
                  href="images/blog/blog4.jpg"
                  data-lightbox="gallery"
                  data-title="Title"
                >
                  <img src="images/blog/blog4.jpg" alt="image3" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mansonry-item p-2">
            <div className="gallery-item">
              <div className="gallery-image">
                <a
                  href="images/blog/blog3.jpg"
                  data-lightbox="gallery"
                  data-title="Title"
                >
                  <img src="images/blog/blog3.jpg" alt="image4" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mansonry-item p-2">
            <div className="gallery-item">
              <div className="gallery-image">
                <a
                  href="images/blog/blog4.jpg"
                  data-lightbox="gallery"
                  data-title="Title"
                >
                  <img src="images/blog/blog4.jpg" alt="image5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* event-pricing ends */}
  {/* event-calltoaction starts */}
  <section className="event-calltoaction bg-grey">
    <div className="container">
      <div className="section-title w-60 mx-auto text-center">
        <h3 className="h-title theme-stroke">Expo</h3>
        <h4 className="theme">Join Expo 2023</h4>
        <div
          className="selector4"
          style={{ display: "flex", justifyContent: "center" }}
        >
          <h2 className="ah-headline mb-0">
            <span>Join Us At 20th Hero Nada Expo </span>
            <span className="ah-words-wrapper white theme">
              <b className="is-visible textcap">2023</b>
              <b>2023</b>
            </span>
          </h2>
        </div>
        <p className="my-3">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
          tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
        </p>
        <a href="/buy-ticket" className="nir-btn">
          Buy Ticket Now <i className="fa fa-angle-right " />
        </a>
      </div>
    </div>
  </section>
  </>
    )
}
