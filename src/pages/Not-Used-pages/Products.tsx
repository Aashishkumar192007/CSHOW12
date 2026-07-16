// import React from 'react'
import { Banner } from '../../components/Banner/banner'

export const Products = () => {
  return (
    <>
       <Banner Name='Products'/>
<section className="product-lists pt-12">
  <div className="container">
    <div className="row">
      <div className="col-lg-8 pe-lg-4">
        <div className="listing-inner">
          <div className="row">
            <div className="col-lg-6 col-md-6 mb-4">
              <div className="articles-item box-shadow bg-white overflow-hidden position-relative p-3 text-center">
                <div className="articles-image">
                  <img
                    src="images/products/Picnic Basket.H03.2k.png"
                    alt="image"
                  />
                  <div className="articles-cats position-absolute top-0 end-0 bg-theme1 p-1 px-2 white mt-3 me-4">
                    Sale
                  </div>
                </div>
                <div className="articles-content-main">
                  <div className="articles-content pt-4">
                    <h4 className="mb-1">
                      <a href="product-detail.html">Bamboo Bucket</a>
                    </h4>
                    <h6 className="theme mb-3">$32.00</h6>
                    <a href="#" className="nir-btn">
                      Add To Cart
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 mb-4">
              <div className="articles-item box-shadow bg-white overflow-hidden position-relative p-3 text-center">
                <div className="articles-image">
                  <img
                    src="images/products/Summer Cloth.H03.2k.png"
                    alt="image"
                  />
                </div>
                <div className="articles-content-main">
                  <div className="articles-content pt-4">
                    <h4 className="mb-1">
                      <a href="product-detail.html">ladies Tops</a>
                    </h4>
                    <h6 className="theme mb-3">
                      <span className="text-decoration-line-through opacity-50 me-1">
                        $21.00
                      </span>
                      $18.00
                    </h6>
                    <a href="#" className="nir-btn">
                      Add To Cart
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 mb-4">
              <div className="articles-item box-shadow bg-white overflow-hidden position-relative p-3 text-center">
                <div className="articles-image">
                  <img src="images/products/T-Shirt.H03.2k.png" alt="image" />
                </div>
                <div className="articles-content-main">
                  <div className="articles-content pt-4">
                    <h4 className="mb-1">
                      <a href="product-detail.html">Lewis Tshirt</a>
                    </h4>
                    <h6 className="theme mb-3">$28.00</h6>
                    <a href="#" className="nir-btn">
                      Add To Cart
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 mb-4">
              <div className="articles-item box-shadow bg-white overflow-hidden position-relative p-3 text-center">
                <div className="articles-image">
                  <img
                    src="images/products/Travel Bag.H03.2k.png"
                    alt="image"
                  />
                </div>
                <div className="articles-content-main">
                  <div className="articles-content pt-4">
                    <h4 className="mb-1">
                      <a href="product-detail.html">Leather bag</a>
                    </h4>
                    <h6 className="theme mb-3">$45.00</h6>
                    <a href="#" className="nir-btn">
                      Add To Cart
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 mb-4">
              <div className="articles-item box-shadow bg-white overflow-hidden position-relative p-3 text-center">
                <div className="articles-image">
                  <img
                    src="images/products/Woman Short Sleeve Shirt.H03.2k.png"
                    alt="image"
                  />
                </div>
                <div className="articles-content-main">
                  <div className="articles-content pt-4">
                    <h4 className="mb-1">
                      <a href="product-detail.html">London Tshirt</a>
                    </h4>
                    <h6 className="theme mb-3">$15.00</h6>
                    <a href="#" className="nir-btn">
                      Add To Cart
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 mb-4">
              <div className="articles-item box-shadow bg-white overflow-hidden position-relative p-3 text-center">
                <div className="articles-image">
                  <img
                    src="images/products/Yellow Cloth Puff.H03.2k.png"
                    alt="image"
                  />
                </div>
                <div className="articles-content-main">
                  <div className="articles-content pt-4">
                    <h4 className="mb-1">
                      <a href="product-detail.html">Yellow Sofa Set</a>
                    </h4>
                    <h6 className="theme mb-3">$89.00</h6>
                    <a href="#" className="nir-btn">
                      Add To Cart
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="pagination-main text-center">
            <ul className="pagination">
              <li>
                <a href="#">
                  <i className="fa fa-angle-double-left" aria-hidden="true" />
                </a>
              </li>
              <li className="active">
                <a href="#">1</a>
              </li>
              <li>
                <a href="#">2</a>
              </li>
              <li>
                <a href="#">3</a>
              </li>
              <li>
                <a href="#">4</a>
              </li>
              <li>
                <a href="#">
                  <i className="fa fa-angle-double-right" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      {/* sidebar starts */}
      <div className="col-lg-4 ps-lg-4">
        <div className="sidebar-sticky">
          <div className="list-sidebar">
            <div className="subscribe-form overflow-hidden position-relative mb-4">
              <form>
                <input type="text" placeholder="Search your keyword here.." />
                <input
                  type="submit"
                  className="nir-btn bordernone position-absolute end-0"
                  defaultValue="Search"
                />
              </form>
            </div>
            <div className="sidebar-item mb-4 bg-grey p-4">
              <h5 className="bg-white p-3 mb-4">Product Gallery</h5>
              <div className="row gallery-main">
                <div className="col-lg-6 col-md-6 mansonry-item p-2">
                  <div className="gallery-item">
                    <div className="gallery-image">
                      <a
                        href="images/products/Picnic Basket.H03.2k.png"
                        data-lightbox="gallery"
                        data-title="Title"
                      >
                        <img
                          src="images/products/Picnic Basket.H03.2k.png"
                          alt="image"
                        />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6 mansonry-item p-2">
                  <div className="gallery-item">
                    <div className="gallery-image">
                      <a
                        href="images/products/Summer Cloth.H03.2k.png"
                        data-lightbox="gallery"
                        data-title="Title"
                      >
                        <img
                          src="images/products/Summer Cloth.H03.2k.png"
                          alt="image"
                        />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6 mansonry-item p-2">
                  <div className="gallery-item">
                    <div className="gallery-image">
                      <a
                        href="images/products/T-Shirt.H03.2k.png"
                        data-lightbox="gallery"
                        data-title="Title"
                      >
                        <img
                          src="images/products/T-Shirt.H03.2k.png"
                          alt="image"
                        />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6 mansonry-item p-2">
                  <div className="gallery-item">
                    <div className="gallery-image">
                      <a
                        href="images/products/Travel Bag.H03.2k.png"
                        data-lightbox="gallery"
                        data-title="Title"
                      >
                        <img
                          src="images/products/Travel Bag.H03.2k.png"
                          alt="image"
                        />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6 mansonry-item p-2">
                  <div className="gallery-item">
                    <div className="gallery-image">
                      <a
                        href="images/products/Woman Short Sleeve Shirt.H03.2k.png"
                        data-lightbox="gallery"
                        data-title="Title"
                      >
                        <img
                          src="images/products/Woman Short Sleeve Shirt.H03.2k.png"
                          alt="image"
                        />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6 mansonry-item p-2">
                  <div className="gallery-item">
                    <div className="gallery-image">
                      <a
                        href="images/products/Yellow Cloth Puff.H03.2k.png"
                        data-lightbox="gallery"
                        data-title="Title"
                      >
                        <img
                          src="images/products/Yellow Cloth Puff.H03.2k.png"
                          alt="image"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="sidebar-item mb-4 bg-grey p-4">
              <h5 className="bg-white p-3 mb-4">Recent products</h5>
              <article className="post mb-2">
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
              <article className="post mb-2">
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
              <article className="post mb-2">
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
              <article className="post">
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
            <div className="sidebar-item bg-grey p-4 pb-3">
              <h5 className="bg-white p-3">Social Media</h5>
              <div className="social-links mt-2">
                <ul className="row">
                  <li className="mb-1 col-6">
                    <a
                      href="#"
                      className="w-100 h-100 p-1 px-3 text-start bg-theme white"
                    >
                      <i className="fab fa-facebook" aria-hidden="true" />{" "}
                      Facebook
                    </a>
                  </li>
                  <li className="mb-1 col-6">
                    <a
                      href="#"
                      className="w-100 h-100 p-1 px-3 text-start bg-theme white"
                    >
                      <i className="fab fa-twitter" aria-hidden="true" />{" "}
                      Twitter
                    </a>
                  </li>
                  <li className="mb-1 col-6">
                    <a
                      href="#"
                      className="w-100 h-100 p-1 px-3 text-start bg-theme white"
                    >
                      <i className="fab fa-instagram" aria-hidden="true" />{" "}
                      Instagram
                    </a>
                  </li>
                  <li className="mb-1 col-6">
                    <a
                      href="#"
                      className="w-100 h-100 p-1 px-3 text-start bg-theme white"
                    >
                      <i className="fab fa-linkedin" aria-hidden="true" />{" "}
                      Linkedin
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
</>
  )
}
