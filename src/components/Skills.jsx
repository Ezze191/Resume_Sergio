import React from 'react'
import { Code2, Database, Wrench, Layout } from 'lucide-react'

const skillCategories = [
  {
    id: 1,
    title: 'Frontend',
    icon: Layout,
    skills: [
      { name: 'React', level: 90 },
      { name: 'JavaScript/TypeScript', level: 85 },
      { name: 'Angular', level: 90 },
      { name: 'Laravel', level: 90 },
      { name: 'AdonisJs', level: 80 },
    ]
  },
  {
    id: 2,
    title: 'Backend',
    icon: Code2,
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Express', level: 80 },
      { name: 'Python', level: 75 },
      { name: 'REST APIs', level: 90 },
    ]
  },
  {
    id: 3,
    title: 'Databases',
    icon: Database,
    skills: [
      { name: 'PostgreSQL', level: 85 },
      { name: 'MongoDB', level: 80 },
      { name: 'MySQL', level: 75 },
      { name: 'SQLServer', level: 70 }
    ]
  },
  {
    id: 4,
    title: 'Tools',
    icon: Wrench,
    skills: [
      { name: 'Git', level: 90 },
      { name: 'Docker', level: 75 },
      { name: 'Googel Cloud', level: 70 },
      { name: 'Notion', level: 75 },
    ]
  }
]

const Skills = () => {
  return (
    <section className="mb-16">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-lg">
          <Code2 className="text-primary-600 dark:text-primary-400" size={32} />
        </div>
        <h2 className="section-title">Technical Skills</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {skillCategories.map((category) => {
          const Icon = category.icon
          return (
            <div 
              key={category.id}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-primary-100 dark:bg-primary-900 p-2 rounded-lg">
                  <Icon className="text-primary-600 dark:text-primary-400" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">
                        {skill.name}
                      </span>
                      <span className="text-primary-600 dark:text-primary-400 font-semibold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all duration-1000 ease-out"
                        style={{ 
                          width: `${skill.level}%`,
                          animation: 'growWidth 1s ease-out'
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <style>{`
        @keyframes growWidth {
          from { width: 0; }
        }
      `}</style>
    </section>
  )
}

export default Skills

