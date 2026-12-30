
import ContactForm from "./components/ContactForm";
import { createClient } from "@/lib/supabase/server";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-gray-200 bg-white/90 px-8 py-5 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <h2 className="text-2xl font-bold">Aniket.</h2>

        <div className="flex gap-8">
          <a href="#home" className="text-gray-600 transition hover:text-black">Home</a>
          <a href="#about" className="text-gray-600 transition hover:text-black">About</a>
          <a href="#skills" className="text-gray-600 transition hover:text-black">Skills</a>
          <a href="#projects" className="text-gray-600 transition hover:text-black">Projects</a>
          <a href="#contact" className="text-gray-600 transition hover:text-black">Contact</a>
          <a href="/admin" className="font-semibold text-blue-600 transition hover:text-blue-800">Admin</a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="flex min-h-screen items-center justify-center px-6 pt-24">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-gray-500">
          Hello, I'm
        </p>

        <h1 className="mb-6 text-5xl font-bold tracking-tight text-gray-900 sm:text-7xl">
          Aniket Kalaskar<span className="text-blue-600">.</span>
        </h1>

        <h2 className="mb-6 text-xl font-medium text-gray-600 sm:text-2xl">
          Computer Science Student & Developer
        </h2>

        <p className="mx-auto mb-10 max-w-2xl text-base leading-8 text-gray-500 sm:text-lg">
          I enjoy exploring technology, learning new skills, and building
          practical projects. I'm passionate about turning ideas into
          meaningful digital experiences.
        </p>

        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <a href="#projects" className="rounded-lg bg-gray-900 px-8 py-4 font-medium text-white transition hover:bg-blue-600">
            View My Projects
          </a>

          <a href="#contact" className="rounded-lg border border-gray-300 px-8 py-4 font-medium text-gray-800 transition hover:border-gray-900 hover:bg-gray-100">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-gray-50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            About Me
          </h2>
        </div>

        <div className="mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white p-8 shadow-sm sm:p-12">
          <p className="text-lg leading-9 text-gray-600">
            I'm Aniket, a Computer Science student interested in technology
            and software development. I enjoy learning new technologies,
            exploring practical ideas, and building projects that solve
            real-world problems.
          </p>

          <p className="mt-6 text-lg leading-9 text-gray-600">
            I'm continuously improving my skills and looking forward to
            creating useful digital experiences through technology.
          </p>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "SQL",
    "Git & GitHub",
  ];

  return (
    <section id="skills" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
            My technical abilities
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            Skills & Technologies
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-center font-semibold text-gray-700 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-lg"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

async function Projects() {
  const supabase = await createClient();

  const { data: projects, error } = await supabase
    .from("projects")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  return (
    <section id="projects" className="bg-gray-50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
            My work
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            Featured Projects
          </h2>
        </div>

        {error ? (
          <p className="text-center text-red-600">
            Projects are temporarily unavailable.
          </p>
        ) : !projects || projects.length === 0 ? (
          <p className="text-center text-gray-500">
            No projects published yet. Check back soon!
          </p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                {project.image_url && (
                  <img
                    src={project.image_url}
                    alt={project.title}
                    className="mb-5 h-48 w-full rounded-xl object-cover"
                  />
                )}

                <span className="mb-5 w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  Published
                </span>

                <h3 className="mb-4 text-xl font-bold text-gray-900">
                  {project.title}
                </h3>

                <p className="mb-6 flex-grow leading-7 text-gray-600">
                  {project.description}
                </p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {(project.technologies || []).map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md bg-gray-100 px-3 py-2 text-xs font-medium text-gray-700"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 text-sm font-semibold">
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-800 transition hover:text-blue-600"
                    >
                      GitHub →
                    </a>
                  )}

                  {project.live_url && (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 transition hover:text-blue-800"
                    >
                      Live Demo →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Get in touch
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            Contact Me
          </h2>

          <p className="mt-4 text-gray-500">
            Have a question or an opportunity? Feel free to contact me.
          </p>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div>
          <h2 className="text-xl font-bold text-gray-900">
            Aniket.
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Building, learning and growing through technology.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
          <a href="#home" className="transition hover:text-blue-600">Home</a>
          <a href="#about" className="transition hover:text-blue-600">About</a>
          <a href="#projects" className="transition hover:text-blue-600">Projects</a>
          <a href="#contact" className="transition hover:text-blue-600">Contact</a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-gray-200 pt-6 text-center text-sm text-gray-500">
        © 2026 Aniket Kalaskar. All rights reserved.
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
