import { Routes, Route, useLocation } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';

import 'slick-carousel';
import 'nice-select2/dist/js/nice-select2';

declare global {
  interface JQuery {
    niceSelect(): JQuery;
  }
}

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import { Index } from './pages/index.tsx';
import ScrollToTop from "./components/ScrollToTop";

import { Detail } from './pages/Detail.tsx';
import { EventDetail } from './pages/EventDetail.tsx';
import { Faq } from './pages/Faq.tsx';
import { Gallery } from './pages/Gallery.tsx';
import { PostGrid } from './pages/Not-Used-pages/PostGrid.tsx';

import { AboutUs } from './pages/AboutUs.tsx';
import { ContactUs } from './pages/Contact.tsx';
import { EventsSchedule } from './pages/EventsSchedule.tsx';
import { MediaPage } from './pages/Media.tsx';
import { Events } from './pages/Events.tsx';
import { Services } from './pages/Services.tsx';
import { Register } from './pages/Register.tsx';
import { AdminDatabase } from './pages/AdminDatabase.tsx';

import { Navbar } from './components/Nav/navbar.tsx';
import { Footer } from './components/Footer/footer.tsx';

import { WeddingPlanning } from './pages/Sub-Pages/WeddingPlanning.tsx';
import { CorporateEvent } from './pages//Sub-Pages/CorporateEvent.tsx';
import { ConcertsorLiveEvents } from './pages/Sub-Pages/ConcerstorLiveEvents.tsx';
import { SocialEvents } from './pages/Sub-Pages/SocailEvents.tsx';
import { SportsEvents } from './pages/Sub-Pages/SportsEvent.tsx';
import { Consulting } from './pages/Sub-Pages/Consulting.tsx';

import { Podcast } from './pages/Podcast';
import { GAndC } from './pages/GandC.tsx';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import './assets/css/plugin.css';
import './assets/scss/style.scss';
import './assets/scss/nav.scss';

import { Page404 } from './pages/Error/404.tsx';

const App: React.FC = () => {

  const location = useLocation();

  const hideLayout = location.pathname === '/coming-soon';

  return (
    <>

      {/* SCROLL TO TOP */}
      <ScrollToTop />

      {!hideLayout && <Navbar />}

      <Routes>

        <Route path="/" element={<Index />} />
        <Route path="*" element={<Page404 />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/events-schedule" element={<EventsSchedule />} />
        <Route path="/detail" element={<Detail />} />
        <Route path="/event/:id" element={<EventDetail />} />
        <Route path="/media" element={<MediaPage />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/g&c" element={<GAndC />} />
        <Route path="/post-grid" element={<PostGrid />} />
        <Route path="/events" element={<Events />} />
        <Route path="/podcast" element={<Podcast />} />
        <Route path="/services" element={<Services />} />
        <Route path="/register" element={<Register />} />
        <Route path="/database" element={<AdminDatabase />} />
        <Route path="/admin" element={<AdminDatabase />} />

        <Route path='/wedding-planning' element={<WeddingPlanning />} />
        <Route path='/corporate-event' element={<CorporateEvent />} />
        <Route path='/concerts-and-celebrity-managment' element={<ConcertsorLiveEvents />} />
        <Route path='/social-events' element={<SocialEvents />} />
        <Route path='/sports-events' element={<SportsEvents />} />
        <Route path='/consulting' element={<Consulting />} />

      </Routes>

      {!hideLayout && <Footer />}

    </>
  );
};

export default App;