import React from "react";
import { FaChartLine, FaUniversity, FaUserGraduate, FaDatabase, FaPalette, FaSearchDollar, FaQuoteLeft } from "react-icons/fa";
import { MdTrackChanges, MdInsights } from "react-icons/md";

function Home() {
  return (
    <div className="flex-1 min-h-screen p-6 md:p-10 bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="text-center mb-16 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            GRE Analytics Platform
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
          Advanced analytics for GRE test-takers. Gain competitive insights, track your applications,
          and optimize your university selection with data-driven intelligence.
        </p>
        
        <div className="mt-8 flex justify-center gap-4">
          <button className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg shadow-md hover:bg-indigo-700 transition-all transform hover:-translate-y-1">
            Get Started
          </button>
          <button className="px-6 py-3 border border-indigo-600 text-indigo-600 font-medium rounded-lg hover:bg-indigo-50 transition-all">
            Learn More
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <div className="text-3xl font-bold text-indigo-600">10K+</div>
          <div className="text-gray-500">Students Analyzed</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <div className="text-3xl font-bold text-indigo-600">500+</div>
          <div className="text-gray-500">Universities</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <div className="text-3xl font-bold text-indigo-600">5Y</div>
          <div className="text-gray-500">Historical Data</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <div className="text-3xl font-bold text-indigo-600">95%</div>
          <div className="text-gray-500">User Satisfaction</div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {[
          { icon: <FaChartLine />, title: "Score Analytics", description: "Compare your GRE scores with national averages and identify your competitive edge.", border: "border-indigo-500" },
          { icon: <MdTrackChanges />, title: "Application Tracker", description: "Manage all your university applications in one place with deadline reminders.", border: "border-blue-500" },
          { icon: <FaUniversity />, title: "University Matching", description: "Discover universities that match your profile with acceptance probability estimates.", border: "border-purple-500" },
          { icon: <MdInsights />, title: "Admission Insights", description: "Learn what scores and profiles get accepted at your dream universities.", border: "border-green-500" },
          { icon: <FaSearchDollar />, title: "Scholarship Finder", description: "Identify scholarship opportunities based on your scores and background.", border: "border-red-500" },
          { icon: <FaUserGraduate />, title: "Alumni Network", description: "Connect with alumni from your target schools for guidance and mentorship.", border: "border-yellow-500" }
        ].map((feature, index) => (
          <div key={index} className={`bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all transform hover:-translate-y-1 border-l-4 ${feature.border}`}>
            <div className="text-2xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>

      {/* Team Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Meet Our Expert Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Mithileshwarana", role: "Frontend", description: "Expert in tailwindcs", bg: "from-indigo-500 to-purple-600" },
            { name: "Malaravan", role: "Backend", description: "Node and exoress will afraid of him ", bg: "from-blue-500 to-teal-400" },
            { name: "Mukhil", role: "UI/UX", description: "Innovator", bg: "from-purple-500 to-pink-500" }
          ].map((member, index) => (
            <div key={index} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <div className={`h-48 bg-gradient-to-r ${member.bg}`}></div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-indigo-600 mb-3">{member.role}</p>
                <p className="text-gray-600">{member.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <div className="bg-indigo-600 text-white rounded-2xl p-8 md:p-12 mb-16">
        <div className="max-w-3xl mx-auto text-center">
          <FaQuoteLeft className="text-indigo-300 text-4xl mb-6 mx-auto" />
          <p className="text-xl md:text-2xl leading-relaxed mb-6">
            This platform helped me identify the perfect universities for my GRE score and even connected me with current students. I got into my top choice with a scholarship!
          </p>
          <div>
            <p className="font-bold">Priya Patel</p>
            <p className="text-indigo-200">MS in Computer Science, Carnegie Mellon University</p>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <section className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Ready to optimize your graduate school journey?
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Join thousands of students making data-driven decisions about their future.
        </p>
        
      </section>
    </div>
  );
}

export default Home;
