export default function StoreDetailPage({ params }: { params: { userId: string; storeId: string } }) {
  return (
    <div>
      <h1 className="text-2xl font-bold text-[#1A4D8C]">Détail du store</h1>
      <p>User ID : {params.userId}</p>
      <p>Store ID : {params.storeId}</p>
    </div>
  );
}