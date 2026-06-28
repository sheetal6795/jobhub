import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Companies from "../components/Companies";
import FeaturedJobs from "../components/FeaturedJobs";
import WhyChooseUs from "../components/WhyChooseUs";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Companies />
      <FeaturedJobs />
      <WhyChooseUs />
      <Footer />
    </>
  );
}

export default Home;