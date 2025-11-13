const skillCategories = [
  {
    category: 'Backend Development',
    skills: ['Java', 'Spring Boot', 'REST APIs', 'Microservices', 'Design Patterns'],
  },
  {
    category: 'Database & Storage',
    skills: ['SQL', 'MySQL', 'JDBC', 'JPA/Hibernate', 'Database Design'],
  },
  {
    category: 'DevOps & Cloud',
    skills: ['Docker', 'AWS', 'Linux', 'Deployment', 'System Design'],
  },
  {
    category: 'Frontend Basics',
    skills: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
  },
  {
    category: 'Tools & Practices',
    skills: ['Git', 'Postman', 'Maven', 'Testing', 'Clean Code'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Skills & Technologies</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">{category.category}</h3>
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-gray-700">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
