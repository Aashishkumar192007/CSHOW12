// import React from 'react'
import { Banner } from '../../components/Banner/banner'

export const Login = () => {
  return (
    <>
       <Banner Name='Login'/>
<section className="event-cart pt-12">
  <div className="container">
    <div className="event-login-main mx-auto w-75">
      <h6 className="mb-4">Login</h6>
      <div className="event-login p-5 border-all">
        <div className="input-user mb-2">
          <label className="">
            Username or email address{" "}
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
        <div className="input-password position-relative w-100">
          <label className="">
            Password{" "}
            <span className="required text-danger" title="required">
              *
            </span>
          </label>
          <input
            type="password"
            className="input-text bg-grey border-0"
            placeholder=""
          />
        </div>
        <div className="login-btn my-4 d-flex align-items-center">
          <a href="#" className="nir-btn me-4">
            Log in
          </a>
          <label className="mb-0">
            <input className="" name="" type="checkbox" id="" defaultValue="" />{" "}
            <span>Remember me</span>
          </label>
        </div>
        <a href="#" className="theme">
          Lost your password?
        </a>
      </div>
    </div>
  </div>
</section>
</>
  )
}
