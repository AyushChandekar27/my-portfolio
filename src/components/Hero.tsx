import { Github, Linkedin, Mail, ArrowDown, ExternalLink } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8 animate-fade-in">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900">
            Ayush <span className="text-blue-600">Chandekar</span>
          </h1>

          <p className="text-xl sm:text-2xl text-gray-600 max-w-2xl mx-auto">
            Backend Developer | Spring Boot | REST APIs | Microservices
          </p>

          <p className="text-lg text-gray-500 max-w-3xl mx-auto leading-relaxed">
            Building scalable backend systems with Java and Spring Boot. Currently crafting clean APIs,
            exploring Docker, and mastering system design. 1.9 years at Deloitte, focused on production-ready code.
          </p>

          <div className="flex justify-center space-x-6">
            <a
              href="https://github.com/AyushChandekar27"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
              title="GitHub"
            >
              <Github size={24} className="text-gray-700" />
            </a>
            <a
              href="https://www.linkedin.com/in/ayush-chandekar-8a317a214/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
              title="LinkedIn"
            >
              <Linkedin size={24} className="text-gray-700" />
            </a>
            <a
              href="mailto:ayushchandekar2708@gmail.com"
              className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
              title="Email"
            >
              <Mail size={24} className="text-gray-700" />
            </a>
          </div>

          <div className="pt-8">
            <button
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <span>Explore my work</span>
              <ArrowDown size={20} className="animate-bounce" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
