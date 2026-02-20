import Header from "../components/Header";
import HeroCarousel from "../components/HeroCarousel";
import Categories from "../components/Categories";  // This is where the category selection happens
import WhyChoose from "../components/WhyChoose";
import Steps from "../components/Steps";
import HowItWorks from "../components/HowItWorks";
import Payments from "../components/Payments";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import ProductCart from "../components/ProductCart";

export default function Home() {
  return (
    <div>
      <Header />
      <HeroCarousel />
      {/* Categories Component */}
      <Categories />
      {/* After clicking a category, this will show the selected products */}
      {/* <ProductsCart /> is now rendered inside Categories component */}
      <WhyChoose />
      <Steps />
      <HowItWorks />
      <Payments />
      <Testimonials />
      <Footer />
      <ProductCart />
    </div>
  );
}
