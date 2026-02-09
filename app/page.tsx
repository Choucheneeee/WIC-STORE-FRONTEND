
import Image from "next/image";
import LoginPage from "./auth/login/page";
import RegisterPage from "./auth/register/page";
import AccueilPage from "@/components/accueil/page";
import Sidebar from "@/components/sidebar/page";
export default function Home() {
  return (
    <div>
      <Sidebar />
    </div>
  );
}
