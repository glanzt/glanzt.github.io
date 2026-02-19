import { Mail, Linkedin, Phone } from 'lucide-react'
import profileImage from './assets/profile.png'
import { Card } from './components/Card'
import { Section } from './components/Section'
import { WorkItem, AchievementItem, SkillGroup } from './components/ListItem'

interface WorkExperience {
  year: string
  company: string
  role: string
}

function App() {
  const workExperience: WorkExperience[] = [
    { year: '2025-now', company: 'BETA', role: 'CPO & Business Development' },
    { year: '2024-25', company: 'Autobrains', role: 'VP Product' },
    { year: '2023-24', company: 'Autobrains', role: 'Sr. Director, Technical BizDev' },
    { year: '2020-23', company: 'Autobrains', role: 'Head of ADAS Product Line & Object Detection Neural Networks Team' },
    { year: '2019-21', company: 'Autobrains', role: 'Director, Product Engineering & Delivery' },
    { year: '2015-19', company: 'Cortica', role: 'Product Engineer, Deep Learning Group' },
  ]

  const achievements = [
    'Raised $120M in Series C funding by showcasing deep tech and product-market fit',
    'Scaled Autobrains\' largest org (60+ engineers, researchers, and product leaders)',
    'Delivered production-ready L2+ ADAS platform on low-cost SoC for leading OEMs',
    'Led technical integration across 10+ OEM PoCs, accelerating deal flow',
  ]

  return (
    <div className="min-h-screen bg-portfolio-bg text-white font-mono p-4 sm:p-8 max-w-4xl mx-auto">

      {/* Header */}
      <header className="mb-6 section-padding">
        <p className="text-accent text-sm">tal glantz's personal website</p>
      </header>

      {/* Hero Card */}
      <Card className="mb-16">
        <div className="flex flex-col sm:flex-row justify-between gap-6">
          <div className="max-w-xl">
            <h1 className="text-2xl sm:text-3xl font-normal mb-4">Hello</h1>
            <p className="text-gray-300 text-body leading-relaxed mb-4">
              My name is <span className="text-white font-medium">Tal Glantz</span>, a product and
              business executive with over 10 years of experience scaling{' '}
              <span className="text-white">ADAS / AI technologies</span> from seed-stage to global
              deployment.
            </p>
            <p className="text-gray-300 text-body leading-relaxed mb-4">
              Progressed from founding team engineer to VP at Autobrains, helping grow the company
              from early-stage startup to a globally recognized deep-tech player. Currently
              serving as CPO & Business Development at{' '}
              <a
                href="#"
                className="text-blue-400 hover:text-blue-300 underline underline-offset-2"
              >
                BETA
              </a>{' '}
              <span className="text-accent">(a Paramount-backed incubator)</span>, driving
              product strategy and go-to-market for new EdTech ventures.
            </p>
            <p className="text-gray-300 text-body leading-relaxed">
              At heart, I'm a builder — still love writing code, hacking on side projects,
              and staying hands-on with the technology that powers the products I lead.
            </p>
          </div>

          <div className="shrink-0 self-start">
            <img
              src={profileImage}
              alt="Tal Glantz"
              className="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover border-2 border-portfolio-border shadow-lg"
            />
          </div>
        </div>

        {/* Contact row */}
        <div className="flex flex-wrap gap-4 sm:gap-6 mt-6 pt-4 border-t border-portfolio-border">
          <a
            href="mailto:glanzt@gmail.com"
            className="flex items-center gap-2 text-accent hover:text-white transition-colors text-xs sm:text-sm"
          >
            <Mail size={14} />
            glanzt@gmail.com
          </a>
          <a
            href="tel:+972528280950"
            className="flex items-center gap-2 text-accent hover:text-white transition-colors text-xs sm:text-sm"
          >
            <Phone size={14} />
            052-8280950
          </a>
          <a
            href="https://linkedin.com/in/talgl"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-accent hover:text-white transition-colors text-xs sm:text-sm"
          >
            <Linkedin size={14} />
            linkedin.com/in/talgl
          </a>
        </div>
      </Card>

      {/* Work Experience */}
      <Section title="work">
        {workExperience.map((item, i) => (
          <WorkItem key={i} year={item.year} company={item.company} role={item.role} />
        ))}
      </Section>

      {/* Selected Achievements */}
      <Section title="selected achievements">
        {achievements.map((text, i) => (
          <AchievementItem key={i} text={text} />
        ))}
        <div className="flex gap-3 py-1.5 text-body">
          <span className="text-accent shrink-0">→</span>
          <span className="text-gray-300">
            Own product development of 3 EdTech products:{' '}
            <a href="https://www.nickwatch.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">NickWatch</a>,{' '}
            <a href="https://www.nickacademy.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">NickAcademy</a>,{' '}
            <a href="https://illustrated-story.org/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">IllustratedStory</a>
          </span>
        </div>
      </Section>

      {/* Education */}
      <Section title="education">
        <div className="flex gap-6 sm:gap-10 py-2 text-body">
          <span className="text-accent shrink-0 w-20 sm:w-24">2011-15</span>
          <span className="text-gray-300">
            B.Sc. Data & Decision Sciences <span className="text-accent">//</span> Technion, Israel Institute of Technology
          </span>
        </div>
      </Section>

      {/* Skills & Other */}
      <Section title="credentials">
        <SkillGroup label="patent" value="US2024/0233398A1 — Motorcycle roll angle robust object detection" />
      </Section>
    </div>
  )
}

export default App
