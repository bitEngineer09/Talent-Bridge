import Background from "../components/Background";
import Hero from "../components/Hero";
import LandingHero from "../components/LandingHero";
import { Explore } from "../components/Explore";
import { Footer } from "../components/Footer";
import { useEffect, useState } from "react";
import MostBooked from "../components/homeServices/MostBooked";
import NewServices from "../components/homeServices/NewServices";
import Rating from '../components/Rating';
import HomeProvideServices from "../components/homeServices/HomeProvideServices";

const Home = () => {
  const [heroCount, setHeroCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroCount((prev) => (prev + 1) % 4);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-[#0D1117] min-h-screen">

      <section className="bg-[#0D1117]">
        <LandingHero />
        {/* <Rating /> */}
      </section>

      <section className="relative h-screen overflow-hidden">
        <Background heroCount={heroCount} />
        <Hero heroCount={heroCount} setHeroCount={setHeroCount} />
      </section>

      <section className="relative bg-[#0D1117]">
        <MostBooked />
      </section>

      <div className="mx-12 h-px bg-white/5" />

      <section className="relative bg-[#0D1117]">
        <NewServices />
      </section>

      <div className="mx-12 h-px bg-white/5" />

      <div className="bg-[#0D1117]">
        <HomeProvideServices />
      </div>

      <div className="mx-12 h-px bg-white/5" />

      <div className="bg-[#0D1117]">
        <Explore />
      </div>

      <Footer />
    </div>
  );
};

export default Home;