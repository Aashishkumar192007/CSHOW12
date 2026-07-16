// import React, { useState } from 'react';
import { Banner } from '../../components/Banner/banner'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Thumbs } from 'swiper/modules';
// import type { Swiper as SwiperType } from 'swiper';

export const ProductDetail = () => {

  const productImages = [
  'images/products/Yellow Cloth Puff.H03.2k.png',
  'images/products/Picnic Basket.H03.2k.png',
  'images/products/Summer Cloth.H03.2k.png',
  'images/products/T-Shirt.H03.2k.png',
  'images/products/Travel Bag.H03.2k.png',
];


const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
<>
   <Banner Name='Product Details'/>
  <section className="product-detail pt-12 pb-8">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-7 pe-lg-4 mb-4">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-2">
              <li className="breadcrumb-item">
                <a href="#">Home</a>
              </li>
              <li className="breadcrumb-item">
                <a href="#">Clothes</a>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Lewis Tshirt
              </li>
            </ol>
          </nav>
          <h2>Lewis Shirt</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
            <br />
            <br />
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
            <br />
            <br />
            “Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.”
          </p>
          <div className="posted_cats d-flex border-top border-bottom py-2 my-3">
            <span className="detail-label fw-bold pe-4">Category</span>
            <span className="detail-content">
              <a href="#" rel="tag">
                clothes
              </a>
            </span>
          </div>
          <h4>$29.00</h4>
          <div className="product-quantity d-flex">
            <input
              type="number"
              name="quantity"
              size={4}
              min={1}
              max=""
              step={1}
              className="me-2 pro-num bg-grey"
            />
            <button
              type="submit"
              name="add-to-cart"
              value=""
              className="nir-btn"
            >
              Add to cart
            </button>
          </div>
        </div>
        <div className="col-lg-5 ps-lg-4 mb-4">
         <div className="product-slider position-relative">
  <Swiper
    style={{ width: '100%', marginBottom: '20px' }}
    modules={[Thumbs]}
    spaceBetween={10}
    thumbs={{ swiper: thumbsSwiper }}
  >
    {productImages.map((img, idx) => (
      <SwiperSlide key={idx}>
        <div className="gallery-image position-relative">
          <img src={img} alt={`Product ${idx}`} className="img-fluid" />
          <a href={img} data-lightbox="gallery" className="gallery_trigger">
            <i className="fa fa-search" />
          </a>
        </div>
      </SwiperSlide>
    ))}
  </Swiper>

  <Swiper
    onSwiper={setThumbsSwiper}
    spaceBetween={5}
    slidesPerView={5}
    watchSlidesProgress
    className="slider-nav bg-white"
  >
    {productImages.map((img, idx) => (
      <SwiperSlide key={idx}>
        <img src={img} alt={`Thumbnail ${idx}`} className="img-thumbnail" />
      </SwiperSlide>
    ))}
  </Swiper>
</div>
        </div>
      </div>
    </div>
  </section>
  {/* blog Ends */}
  {/* product-detail starts */}
  <section className="product-detail pt-12 bg-grey pb-8">
    <div className="container">
      <div className="row">
        <div className="col-lg-8 pe-lg-4 mb-4">
          <div className="post-tabs bg-white">
            {/* tab navs */}
            <ul
              className="nav nav-tabs nav-pills nav-fill border-bottom"
              id="postsTab1"
              role="tablist"
            >
              <li className="nav-item d-inline-block" role="presentation">
                <button
                  aria-selected="false"
                  className="nav-link active"
                  data-bs-target="#description"
                  data-bs-toggle="tab"
                  id="description-tab"
                  role="tab"
                  type="button"
                >
                  Description
                </button>
              </li>
              <li className="nav-item d-inline-block" role="presentation">
                <button
                  aria-selected="true"
                  className="nav-link"
                  data-bs-target="#review"
                  data-bs-toggle="tab"
                  id="review-tab"
                  role="tab"
                  type="button"
                >
                  Review
                </button>
              </li>
            </ul>
            {/* tab contents */}
            <div className="tab-content p-4 pt-0" id="postsTabContent1">
              {/* popular posts */}
              <div
                aria-labelledby="description-tab"
                className="tab-pane fade active show"
                id="description"
                role="tabpanel"
              >
                <h6>Description</h6>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                  irure dolor in reprehenderit in voluptate velit esse cillum
                  dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                  cupidatat non proident, sunt in culpa qui officia deserunt
                  mollit anim id est laborum.
                  <br />
                  <br />
                  Duis aute irure dolor in reprehenderit in voluptate velit esse
                  cillum dolore eu fugiat nulla pariatur. Excepteur sint
                  occaecat cupidatat non proident, sunt in culpa qui officia
                  deserunt mollit anim id est laborum.
                  <br />
                  <br />
                  “Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna
                  aliqua.”
                </p>
              </div>
              {/* Recent posts */}
              <div
                aria-labelledby="review-tab"
                className="tab-pane fade"
                id="review"
                role="tabpanel"
              >
                <h6>Review</h6>
                <p>There are no reviews yet.</p>
                <br />
                <p>Be the first to review “Lewis Shirt”</p>
                <p>
                  Your email address will not be published. Required fields are
                  marked *
                </p>
                <div className="comment-rate mb-1">
                  <span className="comment-title">Your rating *</span>
                  <div className="rating">
                    <span className="fa fa-star checked" />
                    <span className="fa fa-star checked" />
                    <span className="fa fa-star checked" />
                    <span className="fa fa-star checked" />
                    <span className="fa fa-star checked" />
                  </div>
                </div>
                <form>
                  <div className="form-group">
                    <label>Comment*</label>
                    <textarea rows={5} defaultValue={""} />
                  </div>
                  <div className="form-group mb-2">
                    <label>Name*</label>
                    <input type="text" placeholder="" />
                  </div>
                  <div className="form-group mb-2">
                    <label>Email*</label>
                    <input type="email" placeholder="" />
                  </div>
                  <p className="mb-0">
                    <input name="" type="checkbox" defaultValue="yes" />
                    <label>
                      Save my name, email, and website in this browser for the
                      next time I comment.
                    </label>
                  </p>
                  <button type="submit" className="nir-btn">
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-4 ps-lg-4 mb-4">
          <div className="sidebar-item mb-4 bg-white p-4">
            <h5 className="bg-grey p-3 mb-4">Recent products</h5>
            <article className="post mb-2 bg-grey">
              <div className="s-content d-flex align-items-center justify-space-between">
                <div className="sidebar-image w-25 me-3 rounded">
                  <a href="product-detail.html">
                    <img
                      src="images/products/Yellow Cloth Puff.H03.2k.png"
                      alt=""
                    />
                  </a>
                </div>
                <div className="content-list w-75">
                  <h6 className="mb-1">
                    <a href="product-detail.html">Yellow Sofa Set</a>
                  </h6>
                  <div className="date small">10 Apr 2023</div>
                </div>
              </div>
            </article>
            <article className="post mb-2 bg-grey">
              <div className="s-content d-flex align-items-center justify-space-between">
                <div className="sidebar-image w-25 me-3 rounded">
                  <a href="product-detail.html">
                    <img src="images/products/Travel Bag.H03.2k.png" alt="" />
                  </a>
                </div>
                <div className="content-list w-75">
                  <h6 className="mb-1">
                    <a href="product-detail.html">leather Bag</a>
                  </h6>
                  <div className="date small">10 Apr 2023</div>
                </div>
              </div>
            </article>
            <article className="post mb-2 bg-grey">
              <div className="s-content d-flex align-items-center justify-space-between">
                <div className="sidebar-image w-25 me-3 rounded">
                  <a href="product-detail.html">
                    <img
                      src="images/products/Picnic Basket.H03.2k.png"
                      alt=""
                    />
                  </a>
                </div>
                <div className="content-list w-75">
                  <h6 className="mb-1">
                    <a href="product-detail.html">Bamboo Bucket</a>
                  </h6>
                  <div className="date small">10 Apr 2023</div>
                </div>
              </div>
            </article>
            <article className="post bg-grey">
              <div className="s-content d-flex align-items-center justify-space-between">
                <div className="sidebar-image w-25 me-3 rounded">
                  <a href="product-detail.html">
                    <img src="images/products/T-Shirt.H03.2k.png" alt="" />
                  </a>
                </div>
                <div className="content-list w-75">
                  <h6 className="mb-1">
                    <a href="product-detail.html">Lewis Shirt</a>
                  </h6>
                  <div className="date small">10 Apr 2023</div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* blog Ends */}
</>
  )
}

function useState(_arg0: null): [any, any] {
  throw new Error('Function not implemented.');
}

