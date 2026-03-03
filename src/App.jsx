import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const skills = [
  { name: "Laravel", level: 90 },
  { name: "React", level: 80 },
  { name: "JavaScript", level: 85 },
  { name: "PHP", level: 90 },
  { name: "MySQL", level: 85 },
  { name: "MongoDB", level: 70 },
];

const projects = [
  {
    title: "Turf Soccer Booking System",
    desc: "Full-stack booking system using Laravel MVC, MySQL, Flutter frontend and REST APIs.",
  },
  {
    title: "Online Veterinary Management",
    desc: "Role-based Laravel system for appointments, records, and secure authentication.",
  },
  {
    title: "Food Ordering App",
    desc: "Swiggy-like React frontend with REST API integration and dynamic UI.",
  },
];

export default function App() {
  return (
    <div className="bg-gray-900 text-white font-sans">

      {/* Navbar */}
      <nav className="fixed w-full bg-gray-900 shadow-md z-50">
        <div className="max-w-6xl mx-auto flex justify-between p-4">
          <h1 className="text-xl font-bold text-cyan-400">Gopika P K</h1>
          <div className="space-x-6 hidden md:block">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
             {/* Social Icons */}
<div className="flex justify-center gap-8 text-3xl mt-8">

  <a
    href="https://github.com/gopikapk123?tab=repositories"
    target="_blank"
    rel="noopener noreferrer"
    className="text-purple-400 hover:text-white transition transform hover:scale-110"
  >
    <FaGithub />
  </a>

  <a
    href="https://www.linkedin.com/in/gopika-p-k/"
    target="_blank"
    rel="noopener noreferrer"
    className="text-blue-400 hover:text-white transition transform hover:scale-110"
  >
    <FaLinkedin />
  </a>

</div>
          </div>
        </div>
      </nav>

      {/* Hero */}
<section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-950 via-purple-900 to-black px-6">
  <div className="text-center max-w-3xl">

    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
      Hi, I'm{" "}
      <span className="text-purple-400">
        Gopika P K
      </span>
    </h1>

    <p className="text-xl md:text-2xl text-gray-300 mb-4">
      Full Stack Developer
    </p>

    <p className="text-gray-400 text-lg mb-8">
      I build secure, scalable and high-performance web applications 
      using Laravel and React.
    </p>

    <div className="flex flex-col sm:flex-row justify-center gap-4">

      <a
        href="#projects"
        className="px-8 py-3 bg-purple-600 rounded-lg font-semibold hover:bg-purple-700 transition shadow-lg"
      >
        View Projects
      </a>

      <a
        href="https://github.com/gopikapk123?tab=repositories"
        target="_blank"
        rel="noopener noreferrer"
        className="px-8 py-3 border border-purple-400 rounded-lg font-semibold hover:bg-purple-400 hover:text-black transition"
      >
        GitHub Profile
      </a>

    </div>

  </div>
</section>

      {/* About */}
      <section id="about" className="max-w-5xl mx-auto py-20 px-6">
        <h2 className="text-3xl font-bold mb-6 text-cyan-400">About Me</h2>
        <p className="text-gray-300 leading-7">
          PHP Laravel Developer with 2+ years experience working at 
          FPLE Technology SDN BHD in Bangalore. Experienced in REST APIs,
          database design, Agile development, and building scalable web apps.
          MCA graduate passionate about solving real-world problems using code.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="bg-gray-800 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-10 text-cyan-400">Skills</h2>

          {skills.map((skill, i) => (
            <div key={i} className="mb-6">
              <p>{skill.name}</p>
              <div className="bg-gray-700 rounded-full h-3">
                <motion.div
                  className="bg-cyan-400 h-3 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-6xl mx-auto py-20 px-6">
        <h2 className="text-3xl font-bold mb-10 text-cyan-400">Projects</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-800 p-6 rounded-2xl shadow-lg"
            >
              <h3 className="text-xl font-bold mb-2">{p.title}</h3>
              <p className="text-gray-400">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="bg-gray-800 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-10 text-cyan-400">Experience</h2>

          <div className="mb-6">
            <h3 className="text-xl font-bold">
              PHP Developer – FPLE Technology SDN BHD
            </h3>
            <p className="text-gray-400">June 2024 – Present</p>
            <p className="text-gray-300 mt-2">
              Developing Laravel web apps, REST APIs, payment integrations,
              optimizing MySQL queries, Agile sprint development.
            </p>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-bold">Developer Intern – Ecaret Solutions</h3>
            <p className="text-gray-400">Jan 2024 – May 2024</p>
          </div>

          <div>
            <h3 className="text-xl font-bold">Developer Intern – V4C Solution Pvt Ltd</h3>
            <p className="text-gray-400">Sept 2023 – Dec 2023</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-4xl mx-auto py-20 px-6">
        <h2 className="text-3xl font-bold mb-6 text-cyan-400">Contact Me</h2>

        <form className="grid gap-4">
          <input className="p-3 rounded bg-gray-800" placeholder="Your Name" />
          <input className="p-3 rounded bg-gray-800" placeholder="Email" />
          <textarea className="p-3 rounded bg-gray-800" placeholder="Message" />
          <button className="bg-cyan-500 p-3 rounded hover:bg-cyan-600">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-black text-center p-6 text-gray-400">
        © 2026 Gopika P K | IT Developer | Bangalore
      </footer>

    </div>
  );
}