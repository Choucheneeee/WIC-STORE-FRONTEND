import AjouterStoreForm from "@/components/AjouterStore/AjouterStoreForm";

export default function AjouterStorePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E3A5F] to-[#2563EB] p-6 md:p-10">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-white">
          Ajouter une Boutique
        </h1>

        <p className="text-blue-100 mt-2">
          Créez et configurez une nouvelle boutique facilement.
        </p>
      </div>

      {/* Card */}
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 md:p-10">
        <AjouterStoreForm />
      </div>
    </div>
  );
}