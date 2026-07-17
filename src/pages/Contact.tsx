import { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import { Banner } from '../components/Banner/banner';
import { API_HOST } from '../host';


export const ContactUs = () => {
  const [formData, setFormData] = useState({
    first_name: '',
    email: '',
    phone: '',
    subject: '',
    comments: ''
  });

  const handleChange = (e: { target: { name: any; value: any; }; }) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

const handleSubmit = async (e: { preventDefault: () => void; }) => {
  e.preventDefault();
  const toastId = toast.loading('Sending...'); // show loading toast

  try {
    const response = await fetch(`${API_HOST}/api/contact`, {   
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    if (response.ok) {
      toast.update(toastId, {
        render: 'Your message has been sent successfully!',
        type: 'success',
        isLoading: false,
        autoClose: 3000,
        closeOnClick: true
      });
      setFormData({ first_name: '', email: '', phone: '', subject: '', comments: '' });
    } else {
      toast.update(toastId, {
        render: 'Something went wrong. Please try again later.',
        type: 'error',
        isLoading: false,
        autoClose: 3000,
        closeOnClick: true
      });
    }
  } catch (error) {
    console.error('Error submitting form:', error);
    toast.update(toastId, {
      render: 'Something went wrong. Please try again later.',
      type: 'error',
      isLoading: false,
      autoClose: 3000,
      closeOnClick: true
    });
  }
};


  return (
    <>
      <Banner Name='Contact Us' />
      <section className="contact-main pb-8" style={{ backgroundImage: "url(images/testimonial-1.png)" }}>
        <div className="container">
          <div className="contact-info-main mt-0">
            <div className="section-title mb-5 w-75 mx-auto text-center">
              <h3 className="h-title">Contact</h3>
              <h4 className="theme">Touch WIth Us</h4>
              <div className="selector4" style={{ display: "flex", justifyContent: "center" }}>
                <h2 className="ah-headline mb-0">
                  <span>How Can We </span>
                  <span className="ah-words-wrapper white theme">
                    <b className="is-visible textcap">help?</b>
                    <b>help?</b>
                  </span>
                </h2>
              </div>
            </div>
            <div className="contact-info">
              <div className="contact-info-content row mb-1">
                {/* contact cards remain unchanged */}
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="info-item bg-grey px-4 py-5 border-all text-center">
                    <div className="info-icon mb-2 bg-theme rounded-circle mx-auto">
                      <i className="fa fa-map-marker-alt white" />
                    </div>
                    <div className="info-content">
                      <h5>Office</h5>
                      <p className="mb-0">404,A4 Rizvi Residency Kalina Santacruz,East Mumbai (M.H.) 400092</p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="info-item bg-grey px-4 py-5 border-all text-center">
                    <div className="info-icon mb-2 bg-theme rounded-circle mx-auto">
                      <i className="fa fa-phone white" />
                    </div>
                    <div className="info-content">
                      <h5>Get in Touch</h5>
                      <p className="m-0">Phone No. : (+91) 8130655455</p>
                      <p className="m-0">Email:creativeshowz@gmail.com</p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-12 mb-4">
                  <div className="info-item bg-grey px-4 py-5 border-all text-center">
                    <div className="info-icon mb-2 bg-theme rounded-circle mx-auto">
                      <i className="fa fa-envelope white" />
                    </div>
                    <div className="info-content ps-4">
                      <h5>Office Timing</h5>
                      <p className="m-0">Mon-Fri 10-8pm and sat-sun 10-1pm</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="contact-form">
                <div className="row">
                  <div className="col-lg-8 pe-lg-4 mb-4">
                    <form onSubmit={handleSubmit}>
                      <div className="form-group mb-2">
                        <input type="text" name="first_name" className="form-control" placeholder="First Name" value={formData.first_name} onChange={handleChange} required />
                      </div>
                      <div className="form-group mb-2">
                        <input type="email" name="email" className="form-control" placeholder="Email" value={formData.email} onChange={handleChange} required />
                      </div>
                      <div className="form-group mb-2">
                        <input type="text" name="phone" className="form-control" placeholder="Phone" value={formData.phone} onChange={handleChange} required />
                      </div>
                      <div className="form-group mb-2">
                        <input type="text" name="subject" className="form-control" placeholder="Subject" value={formData.subject} onChange={handleChange} required />
                      </div>
                      <div className="textarea mb-2">
                        <textarea name="comments" className="form-control" placeholder="Enter a message" value={formData.comments} onChange={handleChange} required />
                      </div>
                      <div className="comment-btn text-center text-lg-start">
                        <button type="submit" className="nir-btn">Send Message</button>
                      </div>
                    </form>
                  </div>
                  <div className="col-lg-4 ps-lg-4 mb-4">
                    <div className="map">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4787.509484690952!2d77.2109834!3d28.638113099999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd7d142aaabb%3A0xc6c709a06dbbeb96!2sCreativeshowz!5e1!3m2!1sen!2sin!4v1751727919282!5m2!1sen!2sin"
                        width="100%" height={400} style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
            <ToastContainer />

    </>
  );
};
