import Navbar from "@/components/Navbar";
import Footer from "@/components/footer";
import Button from "@/components/button";
import Image from "next/image";
import LoginPage from "./auth/login/page";
import RegisterPage from "./auth/register/page";
import AccueilPage from "@/components/accueil/page";

export default function Home() {
  return (
    <div>
      <LoginPage />
     
    </div>
  );
}
