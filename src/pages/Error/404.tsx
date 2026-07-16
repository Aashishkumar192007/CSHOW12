
export const Page404 = () => {
  return (
    <section className="error full-screen-404 overflow-hidden animated-banner">
      <div className="bread-overlay"></div>
      <div className="container mt-10">
        <div className="section-title text-center mx-auto mb-5">
          <h3 style={{ fontSize: "8rem", color: "#fff" }}>404</h3>
          <h4  style={{ color: "#fff" }}>
            The Page You Were Looking For Couldn't Be Found.
          </h4>
          <h3 style={{ color: "#fff" }}>Ooops.</h3>
          <a href="/about" className="nir-btn">
            Contact Us <i className="fa fa-angle-right " />
          </a>
        </div>
      </div>
    </section>
  )
}
