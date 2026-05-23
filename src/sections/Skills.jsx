import FadeIn from '../components/FadeIn'

const skillGroups = [
  {
    category: 'Microsoft Power Platform',
    color: 'from-yellow-600/20 to-orange-600/20',
    border: 'border-yellow-600/30',
    badge: 'text-yellow-400',
    skills: [
      { name: 'Power BI', emoji: '📊' },
      { name: 'Power Automate', emoji: '⚡' },
      { name: 'Power Apps', emoji: '📱' },
      { name: 'SharePoint', emoji: '🗂️' },
      { name: 'Excel', emoji: '📗' },
    ]
  },
  {
    category: 'Cloud & Platforms',
    color: 'from-red-600/20 to-blue-600/20',
    border: 'border-red-600/30',
    badge: 'text-red-400',
    skills: [
      { name: 'Google Cloud', emoji: '☁️' },
      { name: 'Snowflake', emoji: '❄️' },
      { name: 'Docker', emoji: '🐳' },
    ]
  },
  {
    category: 'Languages & Databases',
    color: 'from-blue-600/20 to-purple-600/20',
    border: 'border-blue-600/30',
    badge: 'text-blue-400',
    skills: [
      { name: 'Python', emoji: '🐍' },
      { name: 'SQL', emoji: '🗃️' },
      { name: 'PostgreSQL', emoji: '🐘' },
      { name: 'MySQL', emoji: '🐬' },
    ]
  },
  {
    category: 'Python Ecosystem',
    color: 'from-green-600/20 to-teal-600/20',
    border: 'border-green-600/30',
    badge: 'text-green-400',
    skills: [
      { name: 'Pandas', emoji: '🐼' },
      { name: 'NumPy', emoji: '🔢' },
      { name: 'Jupyter', emoji: '📓' },
      { name: 'Matplotlib', emoji: '📈' },
    ]
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-white/5">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl font-bold text-white mb-4 text-center" style={{ fontFamily: 'Sora, sans-serif' }}>
            Skills & Tools
          </h2>
          <p className="text-gray-500 text-center mb-12 max-w-xl mx-auto">
            A mix of Microsoft ecosystem expertise and core data engineering fundamentals.
          </p>
        </FadeIn>
        <div className="flex flex-col gap-8">
          {skillGroups.map((group, gi) => (
            <FadeIn key={group.category} delay={gi * 0.1}>
              <div className={`p-6 rounded-2xl bg-gradient-to-br ${group.color} border ${group.border}`}>
                <p className={`text-sm font-semibold mb-5 tracking-wider uppercase ${group.badge}`}>
                  {group.category}
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                  {group.skills.map((skill, i) => (
                    <FadeIn key={skill.name} delay={gi * 0.1 + i * 0.06}>
                      <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-black/30 border border-white/10 hover:border-white/30 transition-all duration-300 group">
                        <span className="text-3xl transition-transform duration-300 group-hover:scale-110">
                          {skill.emoji}
                        </span>
                        <span className="text-xs text-gray-400 text-center font-medium">{skill.name}</span>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}