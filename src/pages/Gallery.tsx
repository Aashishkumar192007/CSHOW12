// import React from 'react';
import { Banner } from '../components/Banner/banner';
import { ChooseUs_4 } from '../components/Choose/ChooseUs_4';
import { useAnimatedHeadline } from '../components/Animate_HeadLine/AnimateHeadline';
import host from '../host';

const galleryItems = [
  {
    src: `${host}/Gallery/1.jpg`,    
    title: 'G & C Event 2024',

  },
  {
    src: `${host}/Gallery/2.jpg`,    
    title: 'G & C Event 2024',
  },
  {
    src: `${host}/Gallery/3.jpg`,    
    title: 'G & C Event 2024',

  },
  {
    src: `${host}/Gallery/4.jpg`,    
    title: 'G & C Event 2024',

  },
  {
    src: `${host}/Gallery/5.jpg`,    
    title: 'G & C Event 2024',

  },
  {
    src: `${host}/Gallery/6.jpg`,    
    title: 'G & C Event 2024',
  },
    {
    src: `${host}/Gallery/7.jpg`,    
    title: 'G & C Event 2024',
  },
    {
    src: `${host}/Gallery/8.jpg`,    
    title: 'G & C Event 2024',
  },
    {
    src: `${host}/Gallery/9.jpg`,    
    title: 'G & C Event 2024',
  },
    {
    src: `${host}/Gallery/10.jpg`,    
    title: 'G & C Event 2024',
  },
    {
    src: `${host}/Gallery/11.jpg`,    
    title: 'G & C Event 2024',
  },
    {
    src: `${host}/Gallery/12.jpg`,    
    title: 'G & C Event 2024',
  },
    {
    src: `${host}/Gallery/13.jpg`,    
    title: 'G & C Event 2024',
  },
    {
    src: `${host}/Gallery/14.jpg`,    
    title: 'G & C Event 2024',
  },
    {
    src: `${host}/Gallery/15.jpg`,    
    title: 'G & C Event 2024',
  },
    {
    src: `${host}/Gallery/16.jpg`,    
    title: 'G & C Event 2024',
  },
    {
    src: `${host}/Gallery/17.jpg`,    
    title: 'G & C Event 2024',
  },
    {
    src: `${host}/Gallery/18.jpg`,    
    title: 'G & C Event 2024',
  },
    {
    src: `${host}/Gallery/19.jpg`,    
    title: 'G & C Event 2024',
  },
    {
    src: `${host}/Gallery/20.jpg`,    
    title: 'G & C Event 2024',
  },
    {
    src: `${host}/Gallery/21.jpg`,    
    title: 'G & C Event 2024',
  },
    {
    src: `${host}/Gallery/22.jpg`,    
    title: 'G & C Event 2024',
  },
    {
    src: `${host}/Gallery/23.jpg`,    
    title: 'G & C Event 2024',
  },
    {
    src: `${host}/Gallery/24.jpg`,    
    title: 'G & C Event 2024',
  },
];

export const Gallery = () => {
  useAnimatedHeadline();
  return (
    <>
      <Banner Name="Gallery" />
      <section
        className="event-gallery py-12"
      
      >
        <div className="container">
          <div className="section-title mb-5 w-75 mx-auto text-center">
            <h3 className="h-title">Gallery</h3>
            <h4 className="theme">Event Gallery</h4>
            <div
              className="selector4"
              style={{ display: "flex", justifyContent: "center" }}
            >
              <h2 className="ah-headline mb-0">
                <span>Beautiful Snapshot Of Recent </span>
                <span className="ah-words-wrapper white theme">
                  <b className="is-visible textcap">Events</b>
                  <b>Events</b>
                </span>
              </h2>
            </div>
          </div>

          <div className="row gallery-main">
            {galleryItems.map((item, index) => (
              <div key={index} className="col-lg-4 col-md-6 p-3">
                <div className="gallery-item bg-white rounded shadow-sm overflow-hidden">
                  <div className="gallery-image">
                    <a
                      href={item.src}
                      data-lightbox="gallery"
                      data-title={item.title}
                    >
                      <img
                        src={item.src}
                        alt={item.title}
                        className="img-fluid w-100"
                        style={{ height: '250px', objectFit: 'cover' }}
                      />
                    </a>
                  </div>
                  <div className="p-3 text-center">
                    <h5 className="mb-1">{item.title}</h5>
              
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

   <ChooseUs_4 />
    </>
  );
};
