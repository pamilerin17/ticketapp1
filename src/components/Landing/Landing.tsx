import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-b from-blue-600 to-blue-800 text-white relative overflow-hidden">
      
      {/* Decorative Circle */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-blue-400 opacity-30 rounded-full blur-2xl"></div>

      {/* Wavy Background */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-0">
        <svg
          className="relative block w-[calc(200%+1.3px)] h-[150px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0V46.29c47.79,22.24,103.59,29,158,17.39C230.91,49,284.3,12,339,0c54.06-12,108,4.47,161,22.48C553.3,46.15,607.65,62.58,661,52c48.84-9.49,97.19-40.39,146-47.69,59.23-8.72,118.4,12.59,177,27.69s116.17,19.54,176,5V0Z"
            opacity=".25"
            fill="#ffffff"
          ></path>
          <path
            d="M0,0V15.81C47.79,33.26,103.59,45.47,158,42.14,230.91,37.61,284.3,17.19,339,7.82c54.06-9.25,108,3.45,161,18.74C553.3,43.74,607.65,59.07,661,53.07c48.84-5.61,97.19-27.44,146-32.41,59.23-6.28,118.4,8.08,177,19.47s116.17,12.57,176-3.2V0Z"
            opacity=".5"
            fill="#ffffff"
          ></path>
          <path
            d="M0,0V5.63C47.79,20.31,103.59,33.35,158,32.48,230.91,31.26,284.3,15.58,339,9.3c54.06-6.05,108,2.26,161,11.98C553.3,32.84,607.65,42.68,661,39.25c48.84-3.18,97.19-19.36,146-22.88,59.23-4.2,118.4,5.42,177,12.93s116.17,10.86,176,4.5V0Z"
            fill="#ffffff"
          ></path>
        </svg>
      </div>

      {/* Main Content */}
      <div className="z-10 text-center px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-lg">
          Ticket Management App
        </h1>
        <p className="text-lg md:text-xl mb-10 text-gray-100 max-w-lg mx-auto">
          Manage your support tickets easily — track, update, and resolve all in one place.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/auth/login"
            className="bg-white text-blue-700 font-semibold px-8 py-3 rounded-lg shadow hover:bg-gray-100 transition"
          >
            Login
          </Link>
          <Link
            to="/auth/signup"
            className="bg-blue-500 text-white font-semibold px-8 py-3 rounded-lg shadow hover:bg-blue-600 transition"
          >
            Get Started
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-4 text-sm text-gray-200">
        © {new Date().getFullYear()} Ticket Management App. All rights reserved.
      </footer>
    </div>
  );
}
