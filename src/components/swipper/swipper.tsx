import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

export const TestimonialSlider = () => {
  return (
<div className="col-lg-10 mx-auto">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3000 }}
        loop={true}
        slidesPerView={1}
        breakpoints={{
          991: {
            slidesPerView: 1,
          },
        }}
        className="review-slider"
      >
        <SwiperSlide>
          <div className="testimonial-item bg-white p-5">
            <div className="testi-details mb-4">
              <i className="fa fa-quote-left fs-1" />
              <p className="m-0">
                Who said girls can't run the business and not loyal with work... She fulfill the dreams, she achieve everything I mean to say that this company will give you a memory, love n care. They treat you as a family member rather then client. We appreciate Creativeshowz, and all the employees...n thanks for the memory.
              </p>
            </div>
            <div className="author-info d-flex align-items-center">
                    {/* <img src={`${host}/testi-logo.png`} alt="Reviewer 1" id='testi-pp'/> */}
              <div className="author-title ms-3">
                <h5 className="m-0 theme">Hari Om Pandey</h5>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="testimonial-item bg-white p-5">
            <div className="testi-details mb-4">
              <i className="fa fa-quote-left fs-1" />
              <p className="m-0">
varnika is an angel gifted to all stressed out bride. 
Her talent really shined on my engagement day when my guests couldn't stop praising the beauty of the decorations & perfect little personal touches she made around the venue. she was a star from the beginning: so easy to deal with, super responsive to any communication & passionate about making my day perfect. I turned up to the ceremony & she had everything set up, allowing all my guests, family to just enjoy the day              </p>
            </div>
            <div className="author-info d-flex align-items-center">
                    {/* <img src={`${host}/testi-logo.png`} alt="Reviewer 1" id='testi-pp'/> */}
              <div className="author-title ms-3">
                <h5 className="m-0 theme">Hardik Das</h5>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="testimonial-item bg-white p-5">
            <div className="testi-details mb-4">
              <i className="fa fa-quote-left fs-1" />
              <p className="m-0">
                Creativeshowz is a hands-on event company that takes care of all the details from A to Z.  They are very good at working with your specific needs and budget in mind.  The staff is fantastic, everything is great and they always have a variety of creative options to keep your guests entertained. Working with  Creativeshowz makes my job so much easier!
              </p>
            </div>
            <div className="author-info d-flex align-items-center">
                    {/* <img src={`${host}/testi-logo.png`} alt="Reviewer 1" id='testi-pp'/> */}
              <div className="author-title ms-3">
                <h5 className="m-0 theme"> Gireesh Aggarwal</h5>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};
