//import React from 'react';

export const ChooseUs = () => {
  return (
    <section className="event-calltoaction bg-grey">
      <div className="container">
        <div className="section-title w-60 mx-auto text-center">
          <h3 className="h-title theme-stroke">Why Choose Us</h3>
          <h4 className="theme">The Creativeshowz Edge</h4>
          <div
            className="selector4"
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <h2 className="ah-headline mb-0">
              <span>We Bring Your Ideas to </span>
              <span className="ah-words-wrapper white theme">
                <b className="is-visible textcap">Life</b>
                <b>Life</b>
              </span>
            </h2>
          </div>
          <p className="my-3">
          A legacy-driven ecosystem blending artistry and intelligence.
We curate luxury weddings and experiences with discretion, precision, and global excellence—creating moments that transcend celebrations into timeless connections.
          </p>
          <a href="/contact" className="nir-btn">
            Let’s Collaborate <i className="fa fa-angle-right" />
          </a>
        </div>
      </div>
    </section>
  );
};
