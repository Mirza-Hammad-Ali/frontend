import React from "react";
import Header from "./Components/Header/Header.jsx";
import Features from "./Components/Features/Features.jsx";
import VideoSection from "./Components/VideoSection/VideoSection.jsx";
import Categories from "./Components/Categories/Categories.jsx";
import Testimonials from "./Components/Testimonials/Testimonials.jsx";
import SubmitProperty from "./Components/SubmitProperty/SubmitProperty.jsx";
import Agents from "./Components/Agents/Agents.jsx";
import CTABanner from "./Components/CTABanner/CTABanner.jsx";
import Partners from "./Components/Partners/Partners.jsx";
import NewsFeeds from "./Components/NewsFeeds/NewsFeeds.jsx";
import Footer from "./Components/Footer/Footer.jsx";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Header/>
      <Features />
      <VideoSection />
      <Categories />
      <Testimonials />
      <SubmitProperty />
      <Agents />
      <CTABanner />
      <Partners />
      <NewsFeeds />
      <Footer />
    </div>
  );
}

export default App;