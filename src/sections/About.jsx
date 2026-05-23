import FadeIn from '../components/FadeIn'

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <FadeIn>
        <h2 className="text-3xl font-bold text-white mb-12 text-center" style={{ fontFamily: 'Sora, sans-serif' }}>
          About Me
        </h2>
      </FadeIn>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <FadeIn direction="right">
          <div className="w-64 h-64 mx-auto rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white text-7xl font-bold" style={{ fontFamily: 'Sora' }}>
            Neeraja Palla
          </div>
        </FadeIn>
        <FadeIn direction="left" delay={0.1}>
          <div className="space-y-4 text-gray-400 leading-relaxed">
            <p>
              I'm <span className="text-white font-medium">Neeraja Palla</span>, an engineering student
              with a strong interest in <span className="text-purple-400">Data Analytics</span> and{' '}
              <span className="text-purple-400">Data Engineering</span>.
            </p>
            <p>
              I work with the full Microsoft Power Platform — Power BI, Power Automate, Power Apps,
              and SharePoint — to build dashboards, automate workflows, and create business solutions
              without unnecessary complexity.
            </p>
            <p>
              On the technical side, I write Python and SQL to clean, transform, and analyze data —
              turning messy datasets into clear, actionable insights.
            </p>
            <p>
              I'm currently exploring data pipeline architecture and cloud platforms like
              Google Cloud and Snowflake — building towards a strong foundation in
              modern data engineering.
            </p>
            <a href="https://drive.google.com/file/d/1bnHJmHMX6BTzQf1fo9ZsN8TvnUGKynmk/view?usp=sharing" download
              className="inline-block mt-4 px-6 py-2.5 border border-purple-500 text-purple-400 hover:bg-purple-600 hover:text-white rounded-full font-medium transition-all duration-200">
              Download Resume
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}