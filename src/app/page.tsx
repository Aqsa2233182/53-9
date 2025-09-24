export default function Home() {
  return (
    <section>
      {/* Hero Section */}
      <div className="relative">
        <img
          src="malik4.jpg"
          alt="Future Tech"
          className="w-150 h-72 object-cover brightness-90"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6">
          <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
            Future Tech Lab
          </h1>
          <p className="text-xl mb-6 drop-shadow-md">
            Explore the latest innovations in AI, Robotics, and IoT shaping tomorrow.
          </p>
          <button className="bg-yellow-400 text-purple-900 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-yellow-300 transition duration-300">
            Learn More
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-bold text-purple-900 mb-10">Our Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl border hover:border-yellow-400 transition duration-300">
            <h3 className="text-2xl font-semibold mb-2">Artificial Intelligence</h3>
            <p className="text-gray-700">Advanced AI models transforming industries and research.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl border hover:border-yellow-400 transition duration-300">
            <h3 className="text-2xl font-semibold mb-2">Robotics</h3>
            <p className="text-gray-700">Intelligent robots automating tasks in factories and homes.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl border hover:border-yellow-400 transition duration-300">
            <h3 className="text-2xl font-semibold mb-2">IoT Devices</h3>
            <p className="text-gray-700">Smart connected devices making life easier and efficient.</p>
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <div id="projects" className="bg-gradient-to-r from-purple-50 to-pink-50 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-purple-900 mb-10">Recent Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-4 bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
              <img src="https://source.unsplash.com/300x200/?robot,ai" alt="Project 1" className="rounded mb-2 w-full"/>
              <h4 className="font-semibold text-lg">AI Assistant</h4>
              <p className="text-sm text-gray-700">Smart AI assistant helping in daily tasks.</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
              <img src="https://source.unsplash.com/300x200/?iot,device" alt="Project 2" className="rounded mb-2 w-full"/>
              <h4 className="font-semibold text-lg">Smart IoT Home</h4>
              <p className="text-sm text-gray-700">Automated smart home system controlled via AI.</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
              <img src="https://source.unsplash.com/300x200/?automation,robotics" alt="Project 3" className="rounded mb-2 w-full"/>
              <h4 className="font-semibold text-lg">Factory Robotics</h4>
              <p className="text-sm text-gray-700">Robotics systems for efficient manufacturing processes.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-bold text-purple-900 mb-6">Contact Us</h2>
        <p className="text-gray-700 mb-6">
          Reach out for collaboration or inquiries. Let's shape the future together!
        </p>
        <button className="bg-yellow-400 text-purple-900 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-yellow-300 transition duration-300">
          Get in Touch
        </button>
      </div>
    </section>
  );
}
