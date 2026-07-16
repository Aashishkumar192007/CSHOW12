// import React from 'react'
import { Banner } from '../../components/Banner/banner'

export const CheckOut = () => {
  return (
    <>
       <Banner Name='Check Out'/>
<section className="event-cart pt-12 pb-8">
  <div className="container">
    <div className="row">
      <div className="col-lg-7 mb-4 pe-lg-4">
        <div className="product-table-main p-4 border-all mb-4">
          <h6>Billing Details</h6>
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
                <label className="">Company Name (optional)</label>
                <input
                  type="text"
                  className="input-text bg-grey border-0"
                  placeholder="Company Name"
                />
              </div>
              <div className="col-lg-12 mb-2">
                <label className="">
                  Country / Region{" "}
                  <span className="required text-danger" title="required">
                    *
                  </span>
                </label>
                <select className="bg-grey border-0">
                  <option>Argentina</option>
                  <option>Bangladesh</option>
                  <option>Canada</option>
                </select>
              </div>
              <div className="col-lg-12 mb-2">
                <label className="">
                  Street address{" "}
                  <span className="required text-danger" title="required">
                    *
                  </span>
                </label>
                <input
                  type="text"
                  className="input-text bg-grey border-0 mb-2"
                  placeholder="House number and street name"
                />
                <input
                  type="text"
                  className="input-text bg-grey border-0"
                  placeholder="Apartment, suite, unit, etc. (optional)"
                />
              </div>
              <div className="col-lg-12 mb-2">
                <label className="">
                  Town / City{" "}
                  <span className="required text-danger" title="required">
                    *
                  </span>
                </label>
                <input
                  type="text"
                  className="input-text bg-grey border-0"
                  placeholder=""
                />
              </div>
              <div className="col-lg-12 mb-2">
                <label className="">
                  State{" "}
                  <span className="required text-danger" title="required">
                    *
                  </span>
                </label>
                <select className="bg-grey border-0">
                  <option>Aroke</option>
                  <option>Bangkok</option>
                  <option>California</option>
                </select>
              </div>
              <div className="col-lg-12 mb-2">
                <label className="">
                  ZIP Code{" "}
                  <span className="required text-danger" title="required">
                    *
                  </span>
                </label>
                <input
                  type="text"
                  className="input-text bg-grey border-0"
                  placeholder=""
                />
              </div>
              <div className="col-lg-12 mb-2">
                <label className="">
                  Phone{" "}
                  <span className="required text-danger" title="required">
                    *
                  </span>
                </label>
                <input
                  type="number"
                  className="input-text bg-grey border-0"
                  placeholder="Phone"
                />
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
            </div>
          </form>
        </div>
        <div className="product-coupon p-4 border-all">
          <h6>Additional Information</h6>
          <div className="form-order_comments">
            <label className="">Order Notes (optional)</label>
            <textarea
              name="order_comments"
              className="input-text border-0 bg-grey"
              id=""
              placeholder="Notes about your order, e.g. special notes for delivery."
              rows={2}
              cols={2}
              defaultValue={""}
            />
          </div>
        </div>
      </div>
      <div className="col-lg-5 mb-4">
        <div className="cart-collaterals p-4 border-all mb-4">
          <h6 className="mb-4">Your Order</h6>
          <table cellSpacing={0} className="product-table">
            <thead>
              <tr>
                <th className="w-60 fw-normal">Product</th>
                <th className=" fw-normal">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              <tr className="cart-subtotal border-bottom">
                <td className="w-60">Ladies Tops × 1</td>
                <td data-title="Subtotal">
                  <span>$18.00</span>
                </td>
              </tr>
              <tr className="cart-subtotal border-bottom">
                <td className="w-60">Bamboo Bucket × 1</td>
                <td data-title="Subtotal">
                  <span>$21.00</span>
                </td>
              </tr>
              <tr className="order-total">
                <td className="w-60">Subtotal</td>
                <td data-title="Total">
                  <span>$32.00</span>
                </td>
              </tr>
              <tr className="order-total">
                <td className="w-60">Total</td>
                <td data-title="Total">
                  <span className="fw-bold">$50.00</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="checkout-entercoupon border-all p-4 mb-4">
          <p className="mb-0">
            Have a coupon?{" "}
            <a href="#" className="theme">
              here to enter your coupon code
            </a>
          </p>
        </div>
        <div className="checkout-order border-all p-4">
          <p className="mb-4">
            Sorry, it seems that there are no available payment methods for your
            state. Please contact us if you require assistance or wish to make
            alternate arrangements.
          </p>
          <a href="#" className="nir-btn d-block mt-2">
            Place Order
          </a>
        </div>
      </div>
    </div>
  </div>
</section>
</>
  )
}
