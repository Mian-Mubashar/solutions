  import React from "react";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      {/* Header */}
      <header className="w-full max-w-4xl flex justify-between items-center mb-12">
        <h1 className="text-2xl font-bold text-blue-600">My App</h1>
        <nav className="space-x-6">
          <a href="#home" className="text-gray-700 hover:text-blue-600">Home</a>
          <a href="#about" className="text-gray-700 hover:text-blue-600">About</a>
          <a href="#contact" className="text-gray-700 hover:text-blue-600">Contact</a>
        </nav>
      </header>

      <h2>hello nice sir g </h2>
      <h1>Good Job bhai Ali sab</h1>

      {/* Hero Section */}
      <section className="text-center max-w-2xl">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Welcome to My React App 🚀</h2>
        <p className="text-gray-600 mb-6">
          This is a simple front page design using React and Tailwind CSS.
          Clean, modern, and responsive for your project start.
        </p>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition">
          Get Started
        </button>
      </section>
      

      {/* Cards Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 w-full max-w-4xl">
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 className="text-lg font-semibold mb-2">Fast</h3>
          <p className="text-gray-600">Super quick setup with React and Tailwind.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 className="text-lg font-semibold mb-2">Responsive</h3>
          <p className="text-gray-600">Works on desktop and mobile devices easily.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 className="text-lg font-semibold mb-2">Modern</h3>
          <p className="text-gray-600">Clean, minimal design with modern UI trends.</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
