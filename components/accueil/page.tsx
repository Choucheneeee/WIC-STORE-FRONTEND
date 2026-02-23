export default function accueil() {
  return (
   <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-purple-600 to-indigo-500 text-white px-4">
      {/* Hero section */}
      <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-center drop-shadow-lg">
        Welcome to <span className="text-yellow-400">WIC Store</span>
      </h1>
      <p className="text-lg md:text-xl mb-10 text-center max-w-xl drop-shadow-md">
        Your one-stop shop for amazing products. Explore, shop, and enjoy our curated collection!
      </p>

      {/* Buttons */}
      <div className="flex flex-col md:flex-row gap-4">
        <a
          href="/login"
          className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-6 rounded-xl shadow-lg transform hover:scale-105 transition duration-300"
        >
          Login
        </a>
        <a
          href="/register"
          className="bg-transparent border-2 border-white hover:border-yellow-400 hover:text-yellow-400 text-white font-bold py-3 px-6 rounded-xl shadow-lg transform hover:scale-105 transition duration-300"
        >
          Register
        </a>
      </div>
    </div>
  );
} 