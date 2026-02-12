import AjouterStoreForm from "@/components/AjouterStore/AjouterStoreForm";
import Sidebar from "@/components/sidebar/page";

export default function AjouterStorePage() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ padding: 20 }}>
        <AjouterStoreForm />
      </div>
    </div>
  );
}
