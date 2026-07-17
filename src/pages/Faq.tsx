import { useState, useRef, useEffect } from 'react';
import { Banner } from '../components/Banner/banner';
import { useAnimatedHeadline } from '../components/Animate_HeadLine/AnimateHeadline';
import { toast, ToastContainer } from 'react-toastify';
import { API_HOST } from '../host';

const faqData = [
  { question: 'What is Creativeshowz?', answer: 'Creativeshowz is a luxury wedding intelligence and experience brand, offering bespoke destination wedding planning, curated media, elite industry networking, and pre-marital counseling for discerning clients seeking unforgettable celebrations.' },  
{ question: 'Which services does Creativeshowz offer?', answer: 'We provide a curated suite of services, including Destination Wedding Planning – tailored experiences for couples around the globe; Pre-Marital Counseling – personalized sessions and guided journals for meaningful relationship preparation; Luxury Gifting – Eshqrra: exclusive gifting solutions for weddings and celebrations; Media & Content – Wedding Crammers Magazine and The Creators Talkshow featuring premium industry insights; Event & Networking Experiences – Glamour & Connections conventions, MICE events, and bespoke gatherings.' },  
{ question: 'How is Creativeshowz different from other wedding planners?', answer: 'We combine creativity, strategy, and intelligence to deliver meticulously curated experiences. Our services go beyond planning—they’re about building enduring memories, exclusive networking, and high-touch personalization for HNI and UHNI clientele.' },  
{ question: 'How do I book a consultation?', answer: 'You can schedule a private consultation via our website or by contacting us directly at [contact info]. All consultations are tailored to understand your vision, lifestyle, and legacy goals.' },  
{ question: 'Do you only plan weddings in India?', answer: 'No. We specialize in luxury destination weddings worldwide, providing seamless planning, travel logistics, and local expertise, ensuring every detail reflects your style and cultural nuances.' },  
{ question: 'Can Creativeshowz assist with pre-marital counseling?', answer: 'Yes. Our Better Half Counseling initiative offers one-on-one sessions, workshops, and guided journals to help couples understand each other, strengthen their bond, and lay the foundation for a successful marriage.' },  
{ question: 'What is the scope of Eshqrra luxury gifting?', answer: 'Eshqrra provides curated gifting experiences, including personalized love letters, bespoke gift sets, wedding keepsakes, and anniversary surprises. Every piece is handcrafted to reflect sophistication, luxury, and sentiment.' },  
{ question: 'Do you offer services for corporate or MICE events?', answer: 'Yes. In addition to weddings, we curate high-end corporate events, MICE gatherings, and luxury experiential events globally. Each event is customized to deliver unparalleled engagement and brand elevation.' },  
{ question: 'How far in advance should I book Creativeshowz for a wedding?', answer: 'For an ultra-luxury, destination wedding experience, we recommend booking at least 12–18 months in advance to ensure access to the best venues, vendors, and experiences.' },  
{ question: 'Are your services customizable?', answer: 'Absolutely. Every service, event, and gifting solution is fully bespoke, designed around your vision, personality, and lifestyle. We prioritize personalization, privacy, and premium quality in every engagement.' },  
{ question: 'How can I stay updated on Creativeshowz events and insights?', answer: 'Follow us on Instagram [@creativeshowz], subscribe to Wedding Crammers Magazine, and join our Creators Community to receive exclusive insights, invites, and curated experiences.' },  
{ question: 'Can Creativeshowz assist international clients remotely?', answer: 'Yes. Our team is experienced in delivering fully remote, luxury wedding planning and consultation, ensuring seamless execution across time zones and continents.' }
];

export const Faq = () => {
  useAnimatedHeadline();
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  // Form data state
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    comments: ''
  });

  const toggleIndex = (index: number) => {
    setActiveIndex(prevIndex => (prevIndex === index ? null : index));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  // show loading toast
  const toastId = toast.loading('Sending...');

  try {
    const response = await fetch(`${API_HOST}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        first_name: formData.full_name,
        email: formData.email,
        phone: formData.phone,
        subject: 'FAQ Form',
        comments: formData.comments
      })
    });

    if (response.ok) {
      toast.update(toastId, {
        render: 'Your message has been sent successfully!',
        type: 'success',
        isLoading: false,
        autoClose: 3000,
        closeOnClick: true
      });
      setFormData({ full_name: '', email: '', phone: '', comments: '' });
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
      <Banner Name="F.A.Q" />
      <section className="faq-main py-12">
        <div className="container">
          <div className="row align-items-start">
            <div className="col-lg-7 mb-4 pe-lg-4">
              <div className="section-title text-center text-lg-start mb-10">
                <h3 className="h-title">F.A.Q</h3>
                <h4 className="theme">For CreativeShowz Clients</h4>
              </div>

              <div className="accrodion-grp">
                {faqData.map((item, index) => {
                  const isActive = activeIndex === index;
                  return (
                    <AccordionItem
                      key={index}
                      question={item.question}
                      answer={item.answer}
                      isActive={isActive}
                      onToggle={() => toggleIndex(index)}
                    />
                  );
                })}
              </div>
            </div>

            <div className="col-lg-5 mb-4 ps-lg-4">
              <div className="contact-form p-5 bg-grey border-all rounded">
                <h4 className="text-center">Still Have Questions?</h4>
                <p className="mb-4 text-center">Reach out to us and we’ll get back to you shortly.</p>
                <form onSubmit={handleSubmit}>
                  <div className="form-group mb-2">
                    <input
                      type="text"
                      name="full_name"
                      className="form-control"
                      placeholder="Full Name"
                      value={formData.full_name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group mb-2">
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group mb-2">
                    <input
                      type="text"
                      name="phone"
                      className="form-control"
                      placeholder="Phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group mb-2">
                    <textarea
                      name="comments"
                      className="form-control"
                      placeholder="Enter a message"
                      value={formData.comments}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                  <div className="comment-btn text-center">
                    <button type="submit" className="nir-btn">Submit</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ToastContainer/>
    </>
  );
};

const AccordionItem = ({
  question,
  answer,
  isActive,
  onToggle,
}: {
  question: string;
  answer: string;
  isActive: boolean;
  onToggle: () => void;
}) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [maxHeight, setMaxHeight] = useState<string>('0px');

  useEffect(() => {
    if (isActive && contentRef.current) {
      setMaxHeight(`${contentRef.current.scrollHeight}px`);
    } else {
      setMaxHeight('0px');
    }
  }, [isActive]);

  return (
    <div className="mb-3">
      <div
        className="accrodion-title bg-light py-3 px-4 border rounded d-flex justify-content-between align-items-center"
        onClick={onToggle}
        style={{ cursor: 'pointer' }}
      >
        <h6 className="mb-0">{question}</h6>
        <span className="icon fw-bold fs-4" style={{ transition: 'transform 0.3s ease', color: '#6c63ff' }}>
          {isActive ? '−' : '+'}
        </span>
      </div>

      <div
        ref={contentRef}
        className="accrodion-content px-4 overflow-hidden bg-white border-start border-end border-bottom rounded-bottom"
        style={{
          maxHeight,
          opacity: isActive ? 1 : 0,
          transition: 'max-height 0.4s ease, opacity 0.3s ease',
        }}
      >
        <div className="inner py-3">
          <p className="mb-0">{answer}</p>
        </div>
      </div>
    </div>
  );
};
