import React, { useState } from 'react';
import { Banner } from '../components/Banner/banner';
import '../assets/css/MediaPage.css';
import { FlipBookViewer } from '../components/FliperBook/FlipBookViewer';
import { mockBookData } from '../assets/mock/imagesMock.ts';
import { useAnimatedHeadline } from '../components/Animate_HeadLine/AnimateHeadline';
import { ChooseUs_7 } from '../components/Choose/ChooseUs_7.tsx';


export const MediaPage: React.FC = () => {
  useAnimatedHeadline();
  const [currentBook, setCurrentBook] = useState<'book1' | 'book2' | 'book3' | 'book4' | null>(null);

const bookDetails = {
  book1: {
    title: "Innovation & Creativity",
    desc: "Dive into an inspiring collection of articles that highlight the power of innovation in event execution and storytelling. Discover how Creativeshowz blends artistic creativity with strategic planning to deliver exceptional brand experiences. From immersive stage design to interactive audience engagement tools, this edition showcases the driving force of imagination behind every successful event.",
  },
  book2: {
    title: "Behind the Scenes",
    desc: "Take an exclusive look at what goes on behind the curtains of some of our most iconic events. This edition walks you through the meticulous planning, team coordination, technology integration, and unexpected challenges that shape every Creativeshowz production. It’s a story of collaboration, resilience, and unmatched attention to detail that transforms concepts into unforgettable realities.",
  },
  book3: {
    title: "Client Diaries",
    desc: "Discover heartfelt testimonials, candid interviews, and success stories from clients across various industries. 'Client Diaries' is a celebration of trust, partnership, and the transformative impact of well-executed events. Learn how Creativeshowz tailors experiences to client visions and delivers measurable value—earning us a reputation for consistency, quality, and creativity.",
  },
  book4: {
    title: "Trends & Technology",
    desc: "Stay ahead of the curve with a deep dive into the latest trends reshaping the event and entertainment industry. From hybrid event formats to cutting-edge AR/VR experiences and sustainability in production, this edition explores how Creativeshowz integrates new tools and strategies to keep every show future-ready, immersive, and innovative.",
  },
};


  return (
    <>
      <Banner Name="Media" />
      <section className="event-team py-12 bg-grey">
        <div className="container">
          <div className="section-title mb-5 w-75 mx-auto text-center">
            <h3 className="h-title">Media</h3>
            <h4 className="theme">Featured Magazine</h4>
            <div className="selector4" style={{ display: 'flex', justifyContent: 'center' }}>
              <h2 className="ah-headline mb-0">
                <span>Experience Magazine With </span>
                <span className="ah-words-wrapper white theme">
                  <b className="is-visible textcap">Inspiration</b>
                  <b>Inspiration</b>
                </span>
              </h2>
            </div>
            <p className="mt-3 mb-0 text-muted">
              A curated collection of our most insightful publications, packed with stories, innovations, and our creative journey.
            </p>
          </div>

          <div className="row gy-5">
            {(['book1', 'book2', 'book3', 'book4'] as const).map((book) => (
                <div
                key={book}
                className="col-12 d-flex flex-wrap align-items-center p-4 rounded"
                style={{ border: '2px solid rgb(247, 242, 210)' }}
                >
                <div className="col-md-4 mb-3 mb-md-0 text-center">
                  <img
                    src={`/${book}/page1.jpg`}
                    alt={bookDetails[book].title}
                    className="img-fluid rounded"
                    style={{ maxHeight: '350px', cursor: 'pointer' }}
                    onClick={() => setCurrentBook(book)}
                  />
                </div>
                <div className="col-md-8 ps-md-4 text-center text-md-start">
                  <h4 className="theme" style={{fontSize: "2rem"}}>{bookDetails[book].title}</h4>
                    <p className="text-muted" style={{ color: "#e0e0e0" }}>{bookDetails[book].desc}</p>
                  <button
                    className="nir-btn mt-2"
                    onClick={() => setCurrentBook(book)}
                  >
                    View Magazine
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <ChooseUs_7/>
      </section>

      {currentBook && (
        <FlipBookViewer
          pages={mockBookData[currentBook]}
          onClose={() => setCurrentBook(null)}
        />
      )}
    </>
  );
};
