// import React from 'react'
import { Banner } from '../../components/Banner/banner'

export const MyAccount = () => {
  return (
    <>
       <Banner Name='My Account'/>
    
<section className="event-account pt-12 pb-8">
  <div className="container">
    <div className="event-account-in">
      <div className="d-lg-flex align-items-start row">
        <div
          className="nav flex-column nav-pills col-lg-3 pe-lg-4 mb-4"
          id="v-pills-tab"
          role="tablist"
          aria-orientation="vertical"
        >
          <button
            className="nav-link active"
            id="v-pills-dashboard-tab"
            data-bs-toggle="pill"
            data-bs-target="#v-pills-dashboard"
            type="button"
            role="tab"
            aria-controls="v-pills-dashboard"
            aria-selected="true"
          >
            Dashboard
          </button>
          <button
            className="nav-link"
            id="v-pills-orders-tab"
            data-bs-toggle="pill"
            data-bs-target="#v-pills-orders"
            type="button"
            role="tab"
            aria-controls="v-pills-orders"
            aria-selected="false"
          >
            Orders
          </button>
          <button
            className="nav-link"
            id="v-pills-download-tab"
            data-bs-toggle="pill"
            data-bs-target="#v-pills-download"
            type="button"
            role="tab"
            aria-controls="v-pills-download"
            aria-selected="false"
          >
            Download
          </button>
          <button
            className="nav-link"
            id="v-pills-addresses-tab"
            data-bs-toggle="pill"
            data-bs-target="#v-pills-addresses"
            type="button"
            role="tab"
            aria-controls="v-pills-addresses"
            aria-selected="false"
          >
            Addresses
          </button>
          <button
            className="nav-link"
            id="v-pills-account-tab"
            data-bs-toggle="pill"
            data-bs-target="#v-pills-account"
            type="button"
            role="tab"
            aria-controls="v-pills-account"
            aria-selected="false"
          >
            Account Details
          </button>
          <button
            className="nav-link"
            type="button"
          >
            Log out
          </button>
        </div>
        <div
          className="tab-content  col-lg-9 ps-lg-4 mn-4"
          id="v-pills-tabContent"
        >
          <div
            className="tab-pane fade show active"
            id="v-pills-dashboard"
            role="tabpanel"
            aria-labelledby="v-pills-dashboard-tab"
          >
            <div className="event-account-list p-4 border-all">
              <p>
                Hello <strong>Elementor Kit</strong> (not{" "}
                <strong>Elementor Kit</strong>?{" "}
                <a href="login.html" className="theme">
                  {" "}
                  Log out
                </a>
                ){" "}
              </p>
              <p>
                From your account dashboard you can view your{" "}
                <a href="#" className="theme">
                  recent orders
                </a>
                , manage your{" "}
                <a href="#" className="theme">
                  shipping and billing addresses
                </a>
                , and{" "}
                <a href="#" className="theme">
                  edit your password and account details
                </a>
                .
              </p>
            </div>
          </div>
          <div
            className="tab-pane fade"
            id="v-pills-orders"
            role="tabpanel"
            aria-labelledby="v-pills-orders-tab"
          >
            <div className="orders-info d-md-flex align-items-center justify-content-between text-center text-md-start">
              <span>
                <i className="fa fa-calendar me-2 text-primary" /> order has
                been made yet.
              </span>{" "}
              <a
                className="nir-btn float-md-end float-none"
                href="https://htmldesigntemplates.com/html/eventiz/products.html"
              >
                Browse products
              </a>
            </div>
          </div>
          <div
            className="tab-pane fade"
            id="v-pills-download"
            role="tabpanel"
            aria-labelledby="v-pills-download-tab"
          >
            <div className="orders-info d-md-flex align-items-center justify-content-between text-center text-md-start">
              <span>
                <i className="fa fa-calendar me-2 text-primary" /> No downloads
                available yet..
              </span>{" "}
              <a
                className="nir-btn float-md-end float-none"
                href="https://htmldesigntemplates.com/html/eventiz/products.html"
              >
                Browse products
              </a>
            </div>
          </div>
          <div
            className="tab-pane fade"
            id="v-pills-addresses"
            role="tabpanel"
            aria-labelledby="v-pills-addresses-tab"
          >
            <div className="event-address">
              <p className="mb-3">
                The following addresses will be used on the checkout page by
                default.
              </p>
              <div className="row">
                <div className="col-lg-6 mb-4">
                  <h6 className="mb-4">Billing Address</h6>
                  <div className="event-address-list p-4 px-5 border-all">
                    <a href="#" className="theme d-block">
                      Add
                    </a>
                    <span>You have not set up this type of address yet.</span>
                  </div>
                </div>
                <div className="col-lg-6 mb-4">
                  <h6 className="mb-4">Shipping Address</h6>
                  <div className="event-address-list p-4 px-5 border-all">
                    <a href="#" className="theme d-block">
                      Add
                    </a>
                    <span>You have not set up this type of address yet.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="tab-pane fade"
            id="v-pills-account"
            role="tabpanel"
            aria-labelledby="v-pills-account-tab"
          >
            <div className="product-table-main p-4 border-all mb-4">
              <form>
                <div className="row">
                  <div className="col-lg-6 mb-2">
                    <label className="">
                      First Name{" "}
                      <span className="required text-danger" title="required">
                        *
                      </span>
                    </label>
                    <input
                      type="text"
                      className="input-text bg-grey border-0"
                      placeholder="First Name"
                    />
                  </div>
                  <div className="col-lg-6 mb-2">
                    <label className="">
                      Last Name{" "}
                      <span className="required text-danger" title="required">
                        *
                      </span>
                    </label>
                    <input
                      type="text"
                      className="input-text bg-grey border-0"
                      placeholder="Last Name"
                    />
                  </div>
                  <div className="col-lg-12 mb-2">
                    <label className="">
                      Display name{" "}
                      <span className="required text-danger" title="required">
                        *
                      </span>
                    </label>
                    <input
                      type="text"
                      className="input-text bg-grey border-0"
                      placeholder="Company Name"
                    />
                    <small>
                      This will be how your name will be displayed in the
                      account section and in reviews
                    </small>
                  </div>
                  <div className="col-lg-12 mb-2">
                    <label className="">
                      Email Address{" "}
                      <span className="required text-danger" title="required">
                        *
                      </span>
                    </label>
                    <input
                      type="email"
                      className="input-text bg-grey border-0"
                      placeholder="Email Address"
                    />
                  </div>
                  <div className="col-lg-12 mb-2">
                    <h6>Password Change</h6>
                    <div className="input-password mb-2 position-relative">
                      <label className="">
                        Current password (leave blank to leave unchanged)
                      </label>
                      <input
                        type="password"
                        className="input-text bg-grey border-0"
                        placeholder=""
                      />
                      <span className="show-password-input position-absolute end-0 top-50 me-2 mt-1 opacity-75 cursor-pointer">
                        <i className="fa fa-eye" />
                      </span>
                    </div>
                    <div className="input-password mb-2 position-relative">
                      <label className="">
                        New password (leave blank to leave unchanged)
                      </label>
                      <input
                        type="password"
                        className="input-text bg-grey border-0"
                        placeholder=""
                      />
                      <span className="show-password-input position-absolute end-0 top-50 me-2 mt-1 opacity-75 cursor-pointer">
                        <i className="fa fa-eye" />
                      </span>
                    </div>
                    <div className="input-password position-relative">
                      <label className="">Confirm new password</label>
                      <input
                        type="password"
                        className="input-text bg-grey border-0"
                        placeholder=""
                      />
                      <span className="show-password-input position-absolute end-0 top-50 me-2 mt-1 opacity-75 cursor-pointer">
                        <i className="fa fa-eye" />
                      </span>
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <button type="submit" className="nir-btn">
                      Save Changes
                    </button>
                  </div>
                </div>
              </form>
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
