import Navbar from "@/components/Navbar";
import Footer from "@/components/footer";
import Button from "@/components/button";
import Image from "next/image";

export default function Home() {
  return (
    <div>
     
      <Navbar />
      <Button />
      <h1>My WIC Store PFE</h1>
      <p>Bienvenue sur mon projet React + Node.js</p>
      
      <Footer />
    </div>
  );
}
