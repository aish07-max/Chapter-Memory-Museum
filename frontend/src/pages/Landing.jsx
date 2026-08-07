import { motion } from "framer-motion";
import Navbar from "../components/common/Navbar";

function Landing() {
  return (
    <div className="relative overflow-hidden min-h-screen bg-gradient-to-br from-indigo-950 via-blue-900 to-slate-950 text-white">

      {/* Background Glow */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-500/20 blur-[140px] rounded-full"></div>

      <Navbar />

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-center"
      >
        <motion.h1
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3 }}
          className="text-6xl md:text-7xl font-extrabold leading-tight"
        >
          Every Semester
          <br />
          Tells a
          <span className="text-cyan-400"> Story.</span>
        </motion.h1>

        <p className="mt-8 text-xl text-gray-300 max-w-3xl mx-auto">
          Chapter helps students preserve every memory, achievement,
          project and milestone in one beautiful digital museum.
        </p>

        <div className="mt-12 flex flex-col md:flex-row justify-center gap-6">

          <button className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-semibold transition shadow-lg shadow-cyan-500/30">
            Get Started
          </button>

          <button className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-black transition">
            Explore Demo
          </button>

        </div>

      </motion.section>

      {/* Features */}

      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">

        <h2 className="text-4xl font-bold text-center mb-14">
          Everything You Need
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <FeatureCard
            emoji="📸"
            title="Memories"
            text="Store photos, moments and unforgettable experiences."
          />

          <FeatureCard
            emoji="🏆"
            title="Achievements"
            text="Certificates, competitions and milestones."
          />

          <FeatureCard
            emoji="💻"
            title="Projects"
            text="Showcase projects with GitHub, screenshots and tech stack."
          />

          <FeatureCard
            emoji="🕰"
            title="Journey Timeline"
            text="Experience your engineering journey semester by semester."
          />

          <FeatureCard
            emoji="🔒"
            title="Time Capsule"
            text="Write messages today and unlock them years later."
          />

          <FeatureCard
            emoji="📈"
            title="Growth Analytics"
            text="Track memories, projects and achievements visually."
          />

        </div>

      </section>

      {/* Why Chapter */}

      <section className="relative z-10 max-w-6xl mx-auto px-6 py-24">

        <h2 className="text-4xl font-bold text-center mb-16">
          Why Chapter?
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          <InfoCard
            emoji="🎓"
            title="College Journey"
            text="Turn every semester into a memorable chapter of your life."
          />

          <InfoCard
            emoji="💼"
            title="Professional Portfolio"
            text="Store projects, skills and achievements in one place."
          />

          <InfoCard
            emoji="❤️"
            title="Memories Forever"
            text="Never lose photos, friendships and unforgettable moments."
          />

        </div>

      </section>

      {/* Statistics */}

      <section className="relative z-10 py-24">

        <h2 className="text-4xl font-bold text-center mb-16">
          Chapter In Numbers
        </h2>

        <div className="grid md:grid-cols-4 gap-10 max-w-6xl mx-auto text-center">

          <StatCard number="500+" label="Students" />

          <StatCard number="3000+" label="Memories" />

          <StatCard number="800+" label="Projects" />

          <StatCard number="1200+" label="Achievements" />

        </div>

      </section>

      {/* Footer */}

      <footer className="border-t border-white/10 py-12 text-center">

        <h2 className="text-3xl font-bold mb-4">
          Chapter
        </h2>

        <p className="text-gray-400">
          Preserving every student's engineering journey.
        </p>

        <p className="text-gray-500 mt-5">
          © 2026 Chapter • Built with MERN Stack
        </p>

      </footer>

    </div>
  );
}

function FeatureCard({ emoji, title, text }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -8 }}
      transition={{ type: "spring", stiffness: 250 }}
      className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/10 shadow-xl hover:border-cyan-400"
    >
      <div className="text-5xl mb-5">{emoji}</div>

      <h3 className="text-2xl font-bold mb-4">
        {title}
      </h3>

      <p className="text-gray-300 leading-7">
        {text}
      </p>
    </motion.div>
  );
}

function InfoCard({ emoji, title, text }) {
  return (
    <div className="text-center">

      <div className="text-6xl mb-6">
        {emoji}
      </div>

      <h3 className="text-2xl font-bold mb-4">
        {title}
      </h3>

      <p className="text-gray-300">
        {text}
      </p>

    </div>
  );
}

function StatCard({ number, label }) {
  return (
    <div>

      <h1 className="text-6xl font-extrabold text-cyan-400">
        {number}
      </h1>

      <p className="mt-3 text-gray-300">
        {label}
      </p>

    </div>
  );
}

export default Landing;