
// import { Banner } from "../components/Banner/banner";
// import { useEffect, useState } from "react";
// export const Consulting = () => {
//   const words = [
//     "Clarity Experiences",
//    "Leadership Growth",
//     "Emotional Wellness",
//   ];

//   const [index, setIndex] = useState(0);

//   useEffect(() => {

//    const interval = setInterval(() => {

//       setIndex((prev) => (prev + 1) % words.length);

//     }, 2000);

//    return () => clearInterval(interval);

//   }, []);


//     return (
//     <>
//        <Banner Name="Consulting" />

//          {/* HERO SECTION */}
//        <section className="pt-5 pb-5 bg-light">
//           <div className="container text-center">

//             <h5 className="theme mb-3">
//               Welcome to Creativeshowz Clarity Experiences
//             </h5>

//             <h1 className="mb-4">
//               Prepare for Marriage.
//               <br />
//               Build with Clarity.
//               <br />
//               Lead with Emotional Intelligence.
//             </h1>

//             <p className="mb-4">
//               By Varnnika V Bhargava
//             </p>

//             <a href="/contact" className="nir-btn">
//               Contact Now
//             </a>

//           </div>
//         </section>

// {/* INTRO */}
// <section className="consulting-hero-section pt-5 pb-5">

//   <div className="container">

//     <div className="section-title mb-5 text-center">

//       <h5 className="theme mb-3">
//         Creativeshowz
//       </h5>

//       {/* DYNAMIC TITLE */}

// <div className="selector4">

//   <h2 className="mb-0">

//     <span className="light-text">
//       CONSULTING
//     </span>

//     <br />

//     <span
//       className="theme"
//       style={{
//         transition: "0.5s",
//         display: "inline-block",
//         minHeight: "50px",
//       }}
//     >
//       {words[index]}
//     </span>

//   </h2>

// </div>

//       <p className="mt-4 consulting-subtext">

//         Creativeshowz is a premium clarity-led ecosystem designed to support
//         people through two of life’s most important journeys:
//         preparing for marriage and building emotionally intelligent leadership.

//       </p>

//     </div>

//   </div>

// </section>

//       {/* SECTION 1 */}
//       <section className="consulting-service pt-5 pb-5">
//         <div className="container">
//           <div className="row align-items-center">

//             <div className="col-lg-7 mb-4">

//               <h2 className="theme mb-3">
//                 Couples Counseling
//               </h2>

//               <p className="mb-4">
//                 Supportive sessions to help couples navigate challenges,
//                 improve communication, and rebuild connection. Whether
//                 you're facing conflict, emotional distance, or simply want
//                 to strengthen your relationship, we provide practical tools
//                 and guided clarity to create healthier and more meaningful
//                 partnerships.
//               </p>

//               <div className="row">

//                 <div className="col-md-6">
//                   <ul className="list-unstyled consulting-list">
//                     <li>Communication clarity</li>
//                     <li>Conflict understanding</li>
//                     <li>Emotional connection building</li>
//                     <li>Trust rebuilding support</li>
//                     <li>Relationship goal alignment</li>
//                   </ul>
//                 </div>

//                 <div className="col-md-6">
//                   <ul className="list-unstyled consulting-list">
//                     <li>Healthy boundary guidance</li>
//                     <li>Emotional intelligence tools</li>
//                     <li>Lifestyle compatibility</li>
//                     <li>Long-term relationship planning</li>
//                     <li>Personalized relationship roadmap</li>
//                   </ul>
//                 </div>

//               </div>

//             </div>

//             <div className="col-lg-5 text-center">
//               <img
//                 src="/images/consulting/couple.jpg"
//                 alt="Couples Counseling"
//                 className="img-fluid rounded shadow"
//               />
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* SECTION 2 */}
//       <section className="consulting-service bg-light pt-5 pb-5">
//         <div className="container">
//           <div className="row align-items-center flex-lg-row-reverse">

//             <div className="col-lg-7 mb-4">

//               <h2 className="theme mb-3">
//                 Premarital Clarity
//               </h2>

//               <p className="mb-4">
//                 A structured clarity experience designed for individuals,
//                 couples, and families preparing for marriage. We help
//                 create emotional readiness, practical alignment, and
//                 thoughtful decision-making before the wedding journey begins.
//               </p>

//               <div className="row">

//                 <div className="col-md-6">
//                   <ul className="list-unstyled consulting-list">
//                     <li>Understanding expectations</li>
//                     <li>Financial clarity discussions</li>
//                     <li>Family alignment support</li>
//                     <li>Wedding decision guidance</li>
//                     <li>Guest management strategy</li>
//                   </ul>
//                 </div>

//                 <div className="col-md-6">
//                   <ul className="list-unstyled consulting-list">
//                     <li>Conflict awareness</li>
//                     <li>Emotional readiness sessions</li>
//                     <li>Relationship compatibility</li>
//                     <li>Wedding planning clarity</li>
//                     <li>Stress-free preparation roadmap</li>
//                   </ul>
//                 </div>

//               </div>

//             </div>

//             <div className="col-lg-5 text-center">
//               <img
//                 src="/images/consulting/premarital.jpg"
//                 alt="Premarital Clarity"
//                 className="img-fluid rounded shadow"
//               />
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* SECTION 3 */}
//       <section className="consulting-service pt-5 pb-5">
//         <div className="container">
//           <div className="row align-items-center">

//             <div className="col-lg-7 mb-4">

//               <h2 className="theme mb-3">
//                 Founder Emotional Clarity
//               </h2>

//               <p className="mb-4">
//                 Premium emotional clarity consulting for entrepreneurs,
//                 founders, and leaders navigating pressure, burnout,
//                 visibility, decision fatigue, and rapid growth.
//               </p>

//               <div className="row">

//                 <div className="col-md-6">
//                   <ul className="list-unstyled consulting-list">
//                     <li>Leadership communication</li>
//                     <li>Founder emotional audits</li>
//                     <li>Decision-making clarity</li>
//                     <li>Confidence & self-awareness</li>
//                     <li>Emotional resilience support</li>
//                   </ul>
//                 </div>

//                 <div className="col-md-6">
//                   <ul className="list-unstyled consulting-list">
//                     <li>Managing overwhelm</li>
//                     <li>Founder lifestyle balance</li>
//                     <li>Growth phase clarity</li>
//                     <li>Relationship alignment</li>
//                     <li>Vision & expansion strategy</li>
//                   </ul>
//                 </div>

//               </div>

//             </div>

//             <div className="col-lg-5 text-center">
//               <img
//                 src="/images/consulting/founder.jpg"
//                 alt="Founder Emotional Clarity"
//                 className="img-fluid rounded shadow"
//               />
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* SECTION 4 */}
//       <section className="consulting-service bg-light pt-5 pb-5">
//         <div className="container">
//           <div className="row align-items-center flex-lg-row-reverse">

//             <div className="col-lg-7 mb-4">

//               <h2 className="theme mb-3">
//                 Luxury Retreat Experiences
//               </h2>

//               <p className="mb-4">
//                 Curated luxury retreats focused on emotional wellness,
//                 intentional growth, meaningful relationships, and personal
//                 transformation in inspiring destinations.
//               </p>

//               <div className="row">

//                 <div className="col-md-6">
//                   <ul className="list-unstyled consulting-list">
//                     <li>Relationship readiness retreats</li>
//                     <li>Founder reset retreats</li>
//                     <li>Conscious marriage experiences</li>
//                     <li>Luxury networking retreats</li>
//                     <li>Women founder retreats</li>
//                   </ul>
//                 </div>

//                 <div className="col-md-6">
//                   <ul className="list-unstyled consulting-list">
//                     <li>Leadership wellness sessions</li>
//                     <li>Guided clarity conversations</li>
//                     <li>Emotional intelligence workshops</li>
//                     <li>Mindfulness experiences</li>
//                     <li>Transformation-focused journeys</li>
//                   </ul>
//                 </div>

//               </div>

//             </div>

//             <div className="col-lg-5 text-center">
//               <img
//                 src="/images/consulting/retreat.jpg"
//                 alt="Luxury Retreat Experiences"
//                 className="img-fluid rounded shadow"
//               />
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* PHILOSOPHY */}
//       <section className="pt-5 pb-5 bg-light">
//         <div className="container text-center">

//           <h2 className="theme mb-4">
//             The Creativeshowz Philosophy
//           </h2>

//           <p>
//             Clarity creates stronger relationships.
//           </p>

//           <p>
//             Emotional intelligence creates stronger leadership.
//           </p>

//           <p>
//             Intentional preparation creates smoother journeys.
//           </p>

//           <p>
//             Success feels different when emotionally aligned.
//           </p>

//         </div>
//       </section>

//       {/* CONTACT */}
//       <section className="pt-5 pb-5">
//         <div className="container text-center">

//           <h2 className="theme mb-4">
//             Connect With Us
//           </h2>

//           <p>📞 8130655455</p>

//           <p>📧 creativeshowz@gmail.com</p>

//           <p>🌐 www.creativeshowz.com</p>

//           <h4 className="mt-5">
//             Planning Weddings.
//             <br />
//             Preparing Marriages.
//             <br />
//             Building Emotionally Intelligent Leaders.
//           </h4>

//         </div>
//       </section>
//     </>
//   );
// };