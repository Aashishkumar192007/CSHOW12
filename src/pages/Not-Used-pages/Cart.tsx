// import React from 'react'
import { Banner } from '../../components/Banner/banner'

export const Cart = () => {
  return (
    <>
    <Banner Name='Cart'/>
    
<section className="event-cart pt-12 pb-8">
  <div className="container">
    <div className="row">
      <div className="col-lg-7 mb-4 pe-lg-4">
        <div className="product-table-main p-4 border-all mb-4 overflow-scroll">
          <table className="product-table table-responsive" cellSpacing={0}>
            <thead>
              <tr>
                <th className="product-remove" />
                <th className="product-thumbnail" />
                <th className="product-name h6">Product</th>
                <th className="product-price h6">Price</th>
                <th className="product-quantity h6">Quantity</th>
                <th className="product-subtotal h6">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-bottom">
                <td>
                  <a href="#" className="fw-bold fs-4">
                    ×
                  </a>
                </td>
                <td className="product-thumbnail">
                  <a href="#">
                    <img
                      width={80}
                      src="images/products/Summer Cloth.H03.2k.png"
                      alt=""
                    />
                  </a>
                </td>
                <td className="product-name">
                  <a href="#" className="theme">
                    Ladies Tops
                  </a>
                </td>
                <td className="product-price">
                  <span>$18.00</span>
                </td>
                <td className="product-quantity">
                  <input
                    type="number"
                    id="b1"
                    defaultValue={1}
                    size={4}
                    min={0}
                    max=""
                    step={1}
                    className="pro-num"
                  />
                </td>
                <td className="product-subtotal">
                  <span>$18.00</span>
                </td>
              </tr>
              <tr className="border-bottom">
                <td>
                  <a href="#" className="fw-bold fs-4">
                    ×
                  </a>
                </td>
                <td className="product-thumbnail">
                  <a href="#">
                    <img
                      width={80}
                      src="images/products/Travel Bag.H03.2k.png"
                      alt=""
                    />
                  </a>
                </td>
                <td className="product-name">
                  <a href="#" className="theme">
                    Leather Bag
                  </a>
                </td>
                <td className="product-price">
                  <span>$45.00</span>
                </td>
                <td className="product-quantity">
                  <input
                    type="number"
                    id="b1"
                    defaultValue={1}
                    size={4}
                    min={0}
                    max=""
                    step={1}
                    className="pro-num"
                  />
                </td>
                <td className="product-subtotal">
                  <span>$45.00</span>
                </td>
              </tr>
              <tr>
                <td colSpan={6} className="actions px-0 pb-0">
                  <button
                    type="submit"
                    className="button nir-btn opacity-50"
                    name="update_cart"
                  >
                    Update Cart
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="product-coupon p-4 border-all">
          <div className="form-row coupon-col row">
            <div className="coupon-col-start col-lg-8 col-sm-12">
              <input
                type="text"
                name="coupon_code"
                className="input-text"
                id="coupon_code"
                defaultValue=""
                placeholder="Coupon code"
              />
            </div>
            <div className="coupon-col-end col-lg-4 col-sm-12">
              <button
                className="nir-btn w-100"
                name="apply_coupon"
                type="submit"
                value="Apply coupon"
              >
                Apply coupon
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-5 mb-4">
        <div className="cart-collaterals p-4 border-all">
          <h6>Cart Totals</h6>
          <table cellSpacing={0} className="product-table">
            <tbody>
              <tr className="cart-subtotal border-bottom">
                <td>Subtotal</td>
                <td data-title="Subtotal" className="text-end">
                  <span>$50.00</span>
                </td>
              </tr>
              <tr className="order-total">
                <td>Total</td>
                <td data-title="Total" className="text-end">
                  <span>$50.00</span>
                </td>
              </tr>
            </tbody>
          </table>
          <a href="#" className="nir-btn d-block mt-2">
            Proceed to Checkout
          </a>
        </div>
      </div>
    </div>
  </div>
</section>
</>
  )
}
