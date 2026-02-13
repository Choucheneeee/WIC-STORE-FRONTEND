import AjouterStoreForm from "@/components/AjouterStore/AjouterStoreForm";
import Sidebar from "@/components/sidebar/page";

export default function AjouterStorePage() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
        <Sidebar />

        <main style={{ flex: 1, background: "#f9fafb" }}>
            <AjouterStoreForm />
        </main>
    </div>
  );
}
