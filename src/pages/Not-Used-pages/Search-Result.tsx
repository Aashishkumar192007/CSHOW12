// import React from 'react'
import { Banner } from '../../components/Banner/banner'

export const SearchResult = () => {
  return (
<>
   <Banner Name='Search Reults'/>
  <section className="event-articles pb-8 pt-12">
    <div className="container">
      <div className="recent-articles-inner">
        <div className="row">
          <div className="col-lg-4 mb-4">
            <div className="articles-item border-all bg-white overflow-hidden position-relative">
              <div className="articles-content-main">
                <div className="articles-content p-4 pb-2">
                  <h4>
                    <a href="detail-1.html">
                      How To Optimize Your Blog For High Ranking
                    </a>
                  </h4>
                  <p className="py-2">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore
                  </p>
                  <a href="#" className="theme small">
                    Continue Reading
                  </a>
                </div>
                <ul className="border-top d-block w-100 p-4 py-2">
                  <li>August 25, 2022</li> |<li> No Comments</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="articles-item border-all bg-white overflow-hidden position-relative">
              <div className="articles-content-main">
                <div className="articles-content p-4 pb-2">
                  <h4>
                    <a href="detail-1.html">
                      Runner with Autism Graces of Women
                    </a>
                  </h4>
                  <p className="py-2">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore
                  </p>
                  <a href="#" className="theme small">
                    Continue Reading
                  </a>
                </div>
                <ul className="border-top d-block w-100 p-4 py-2">
                  <li>August 25, 2022</li> |<li> No Comments</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="articles-item border-all bg-white overflow-hidden position-relative">
              <div className="articles-content-main">
                <div className="articles-content p-4 pb-2">
                  <h4>
                    <a href="detail-1.html">
                      Services To Grow Your Business Sell Affiliate
                    </a>
                  </h4>
                  <p className="py-2">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore
                  </p>
                  <a href="#" className="theme small">
                    Continue Reading
                  </a>
                </div>
                <ul className="border-top d-block w-100 p-4 py-2">
                  <li>August 25, 2022</li> |<li> No Comments</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-4 mb-4">
            <div className="articles-item border-all bg-white overflow-hidden position-relative">
              <div className="articles-content-main">
                <div className="articles-content p-4 pb-2">
                  <h4>
                    <a href="detail-1.html">
                      How To Apply Motivators To Increase Conversion
                    </a>
                  </h4>
                  <p className="py-2">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore
                  </p>
                  <a href="#" className="theme small">
                    Continue Reading
                  </a>
                </div>
                <ul className="border-top d-block w-100 p-4 py-2">
                  <li>August 25, 2022</li> |<li> No Comments</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="articles-item border-all bg-white overflow-hidden position-relative">
              <div className="articles-content-main">
                <div className="articles-content p-4 pb-2">
                  <h4>
                    <a href="detail-1.html">
                      Top Executive &amp; Start Up Here Event 2023
                    </a>
                  </h4>
                  <p className="py-2">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore
                  </p>
                  <a href="#" className="theme small">
                    Continue Reading
                  </a>
                </div>
                <ul className="border-top d-block w-100 p-4 py-2">
                  <li>August 25, 2022</li> |<li> No Comments</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="articles-item border-all bg-white overflow-hidden position-relative">
              <div className="articles-content-main">
                <div className="articles-content p-4 pb-2">
                  <h4>
                    <a href="detail-1.html">
                      How To Get The Most Out of Senior Travelar
                    </a>
                  </h4>
                  <p className="py-2">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore
                  </p>
                  <a href="#" className="theme small">
                    Continue Reading
                  </a>
                </div>
                <ul className="border-top d-block w-100 p-4 py-2">
                  <li>August 25, 2022</li> |<li> No Comments</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* recent-articles ends */}
  {/* event-calltoaction starts */}
  <section className="event-calltoaction bg-grey pt-12">
    <div className="container">
      <div className="section-title w-60 mx-auto text-center">
        <h4 className="mb-1">Didn't Find What You Are Looking For?</h4>
        <h2 className="theme">SEARCH AGAIN !!</h2>
        <form action="" className="bg-grey position-relative">
          <input type="text" className="pe-5 py-3" placeholder="Search.." />
          <button className="nir-btn position-absolute end-0 top-0">
            SUbmit
          </button>
        </form>
      </div>
    </div>
  </section>
</>
  )
}
