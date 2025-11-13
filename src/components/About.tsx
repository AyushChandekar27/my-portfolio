import { Code2, Database, Zap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">About Me</h2>

        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-lg text-gray-600 leading-relaxed">
            I'm a backend-focused developer passionate about understanding how real software systems work—from API design to database optimization to deployment. I believe in writing clean, maintainable code and shipping features that solve real problems.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Code2 className="text-blue-600" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Backend Architecture</h3>
            <p className="text-gray-600">
              Designing clean, layered architectures with Spring Boot. Focused on service-oriented patterns, REST API design, and production-ready code.
            </p>
          </div>

          <div className="p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Database className="text-green-600" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Data & Persistence</h3>
            <p className="text-gray-600">
              Building normalized SQL schemas. Comfortable with MySQL, JDBC, JPA, and understanding data consistency in real applications.
            </p>
          </div>

          <div className="p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <Zap className="text-orange-600" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Systems & Deployment</h3>
            <p className="text-gray-600">
              Learning Docker for containerization. Exploring AWS and understanding end-to-end system deployments, monitoring, and real production concerns.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
