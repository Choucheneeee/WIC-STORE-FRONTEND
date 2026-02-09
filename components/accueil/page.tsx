export default function accueil() {
  return (
    <div>
      <h1>Bienvenue sur la page d'accueil de WIC Store !!!!!!!</h1>
      <a href="/login" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        login
      </a>
      <a href="/register" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        register
      </a>
    </div>
  );
}