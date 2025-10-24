import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Mid1 from "@/components/Mid1";
import Mid2 from "@/components/Mid2";
import Mid3 from "@/components/Mid3";
import Mid4 from "@/components/Mid4";
import Stories from "@/components/Sotries";
import Footer from "@/components/Footer";


export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Mid1 />
      <Mid2 />
      <Mid3/>
      <Mid4/>
      <Stories/>
      <Footer/>
    </main>
  );
}