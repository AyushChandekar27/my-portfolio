import { Briefcase, Calendar } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Experience</h2>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8 border-l-4 border-blue-600">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Associate Analyst</h3>
                <p className="text-lg text-gray-600">Deloitte</p>
              </div>
              <div className="flex items-center space-x-2 text-gray-500">
                <Calendar size={20} />
                <span className="font-medium">2023 – 2025 (1.9 years)</span>
              </div>
            </div>

            <p className="text-gray-600 mb-6">
              Worked across multiple internal and client-facing initiatives, supporting technical teams with problem-solving, system understanding, and operational excellence. Collaborated closely with developers, QA teams, and cross-functional groups to ensure smooth operations and timely issue resolution.
            </p>

            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900 mb-3">Key Contributions:</h4>
              <ul className="space-y-2">
                <li className="flex items-start space-x-3">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span className="text-gray-700">
                    <strong>Process Optimization:</strong> Identified and improved repetitive workflows, significantly reducing manual effort and accelerating operations
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span className="text-gray-700">
                    <strong>System Understanding:</strong> Collaborated with senior engineers to deeply understand application behavior, troubleshoot issues, and document user scenarios
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span className="text-gray-700">
                    <strong>User Request Management:</strong> Handled high-volume user requests with detailed documentation and strong prioritization
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span className="text-gray-700">
                    <strong>Team Mentoring:</strong> Guided new team members through operational tasks and best practices during live operations
                  </span>
                </li>
              </ul>
            </div>

            <p className="text-gray-600 mt-6 italic">
              This experience strengthened my understanding of production systems—how issues surface, how teams collaborate under pressure, and what it truly means to build reliable software. It directly shaped my approach to backend development and testing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
