// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }
// import Hello from "./components/Hello";

// function App() {
//   return (
//     <div>
//       <h1>Belajar React + TypeScript 🚀</h1>
//       <Hello name="Hanum" />
//     </div>
//   );
// }

// export default App


import { useState } from "react";
import { motion } from "framer-motion";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "bg-gray-900 text-white min-h-screen" : "bg-gray-50 text-gray-900 min-h-screen"}>
      {/* Navbar */}
      <header className="flex justify-between items-center px-8 py-4 shadow-sm bg-white/70 backdrop-blur-md sticky top-0 z-50">
        <h1 className="text-2xl font-extrabold text-indigo-600 flex items-center gap-2">
          HanumApp <span className="text-3xl">🌸</span>
        </h1>
        <nav className="hidden md:flex items-center gap-8 font-medium">
          <a href="#" className="hover:text-indigo-600 transition-colors">Home</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">About</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Contact</a>
        </nav>
        <button
          onClick={() => setDark(!dark)}
          className="px-4 py-1.5 rounded-full bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition"
        >
          {dark ? "☀️ Light" : "🌙 Dark"}
        </button>
      </header>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center text-center px-6 py-24 md:py-32">
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight"
        >
          Selamat Datang, <span className="text-indigo-500">Hanum</span> 👋
        </motion.h2>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mb-10">
          Ini contoh tampilan modern React + TypeScript + Tailwind.  
          Clean, elegan, dan siap kamu kembangkan untuk portfolio atau dashboard 🌿
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="px-8 py-3 bg-indigo-600 text-white rounded-full font-semibold shadow-md hover:shadow-lg hover:bg-indigo-700 transition-all"
        >
          Get Started 🚀
        </motion.button>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500 text-sm border-t border-gray-200 dark:border-gray-700">
        © {new Date().getFullYear()} <span className="font-semibold">HanumApp</span>. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
