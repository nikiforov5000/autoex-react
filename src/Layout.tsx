import "./index.scss";
import Navbar from "./components/Navbar/Navbar";
import Banner from "./components/Banner/Banner";
import Stats from "./components/Stats/Stats";
import Services from "./components/Services/Services";
import Brands from "./components/Brands/Brands";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Demo from "./components/Demo/Demo";

const Layout = () => {
  return (
    <div className="main-wrap">
      <Navbar />
      <Banner />
      <Stats />
      <Services />
      <Brands />
      <Demo />
      <Contact />
      <Footer />
    </div>
  );
};

export default Layout;
