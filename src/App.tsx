import { Mail, Linkedin, Phone, Youtube } from 'lucide-react'
import profileImage from './assets/profile.png'
import autobrainsIcon from './assets/companies/autobrains.png'
import betaIcon from './assets/companies/beta.png'
import corticaIcon from './assets/companies/cortica.png'
import { Card } from './components/Card'
import { Highlight } from './components/Highlight'
import { Section } from './components/Section'
import { WorkItem, LinkItem, AchievementItem, type Job } from './components/ListItem'

const work: Job[] = [
  {
    company: 'Autobrains',
    icon: autobrainsIcon,
    href: 'https://autobrains.ai/',
    title: 'VP Strategic Technology Partnerships',
    period: '2026 – Present',
    roles: [
      {
        title: 'VP Strategic Technology Partnerships',
        period: '2026 – Present',
        summary:
          'Primary contact for go-to-market and technology initiatives with automakers and Tier 1 suppliers. I negotiate engineering funding and per-vehicle software licenses.',
      },
    ],
  },
  {
    company: 'BETA',
    icon: betaIcon,
    href: 'https://beta.builders/',
    title: 'VP Product & Development',
    period: '2025 – 2026',
    roles: [
      {
        title: 'VP Product & Development',
        period: '2025 – 2026',
        summary:
          'Ran product and development at an AI-native venture backed by Paramount and built with Nickelodeon. Took StoryGarden and Shortiez from concept to launch in eight months, and shifted go-to-market from B2C to B2B.',
      },
    ],
  },
  {
    company: 'Autobrains',
    icon: autobrainsIcon,
    href: 'https://autobrains.ai/',
    title: 'VP Product',
    period: '2019 – 2025',
    roles: [
      {
        title: 'VP Product',
        period: '2023 – 2025',
        summary:
          'Owned global product strategy and the execution roadmap for L2/L2+ ADAS and robotaxi programs.',
      },
      {
        title: 'Senior Director, Technical Business Development & Partnerships',
        period: '2023 – 2025',
        summary:
          'Led 10+ evaluations, pilots and vehicle integrations with automakers and Tier 1 suppliers in Europe and Asia, alongside the VP Product role.',
      },
      {
        title: 'Head of ADAS L2/L2+ Product Line & AI Team Lead',
        period: '2020 – 2023',
        summary:
          'Led 60+ people across AI research, embedded software, product engineering and delivery, including the deep learning team behind real-time object detection.',
      },
      {
        title: 'Director of Product Engineering & Delivery',
        period: '2019 – 2021',
        summary:
          'Built the product engineering and delivery team and grew it to 15+ engineers across three product lines.',
      },
    ],
  },
  {
    company: 'Cortica',
    icon: corticaIcon,
    href: 'https://cortica.com/',
    title: 'Product Engineer, Deep Learning Group',
    period: '2015 – 2019',
    roles: [
      {
        title: 'Product Engineer, Deep Learning Group',
        period: '2015 – 2019',
        summary:
          'Built software to evaluate computer vision models, and led a team of three to five engineers adapting deep learning models for use in vehicles.',
      },
    ],
  },
]

const products = [
  {
    name: 'NickWatch',
    href: 'https://www.nickwatch.com/',
    description: "Nickelodeon's smartwatch for kids",
    meta: 'BETA',
  },
  {
    name: 'NickAcademy',
    href: 'https://nick.academy/index-en',
    description: 'game-based learning platform for schools',
    meta: 'BETA',
  },
  {
    name: 'NickChallenge',
    href: 'https://nick.academy/product-nickchallenge-en',
    description: "NickAcademy's school-wide learning week on any theme",
    meta: 'BETA',
    nested: true,
  },
  {
    name: 'Shortiez',
    href: 'https://www.shortiez.ai/',
    description: "turns a student's idea into a short narrated video",
    meta: 'BETA',
  },
  {
    name: 'IllustratedStory',
    href: 'https://illustrated-story.org/',
    description: 'StoryGarden, where children express feelings through illustrated stories',
    meta: 'BETA',
  },
  {
    name: 'LittleKey',
    href: 'https://www.littlekey.live/',
    description: 'browser game for learning Hebrew letters and emotions',
    meta: 'Independent',
  },
]

const articles = [
  {
    name: 'Autobrains at Open Innovation Summit 2026',
    href: 'https://www.linkedin.com/posts/autobrains-technologies_agenticai-autonomousdriving-automotiveai-activity-7515315600127078401-yJOI',
    description: 'my talk on Agentic AI for driving, LinkedIn',
    meta: '2026',
  },
  {
    name: 'VinFast teams up with Autobrains on low-cost self-driving',
    href: 'https://www.reuters.com/business/autos-transportation/vinfast-teams-up-with-autobrains-develop-low-cost-self-driving-tech-2026-01-26/',
    description: 'Reuters',
    meta: '2026',
  },
  {
    name: 'Autobrains brings its Series C to $120M',
    href: 'https://techcrunch.com/2022/03/10/autobrains-nabs-19m-bringing-its-series-c-to-120m-to-take-on-mobileye-in-autonomous-driving-tech/',
    description: 'TechCrunch',
    meta: '2022',
  },
  {
    name: 'AutoBrains partners with Continental',
    href: 'https://www.calcalistech.com/ctech/articles/0,7340,L-3911405,00.html',
    description: 'CTech',
    meta: '2021',
  },
  {
    name: 'Cortica spins out its autonomous car venture',
    href: 'https://www.timesofisrael.com/cortica-sets-up-autonomous-car-venture-with-investors-including-toyota-bmw/',
    description: 'The Times of Israel',
    meta: '2019',
  },
]

const highlights = [
  "Negotiated over $1M in engineering contracts with OEMs and Tier 1 suppliers as Autobrains' partnerships lead",
  'Built a team of 15+ product engineers and later led 60+ people, including five engineering managers',
  'Generated about $200K in B2B revenue in six months at BETA; NickWatch revenue rose 15% and U.S. returns fell 10%',
  "Presented product demos and performance data to investors during Autobrains' $120M Series C",
]

const contactLink =
  'flex items-center gap-2 text-accent hover:text-portfolio-text transition-colors text-xs sm:text-sm'

function App() {
  return (
    <main className="min-h-screen font-mono px-4 py-8 sm:p-12 max-w-4xl mx-auto">

      {/* Intro */}
      <Card className="mb-16">
        <div className="flex flex-col-reverse sm:flex-row justify-between gap-6">
          <div className="max-w-xl">
            <h1 className="text-2xl sm:text-3xl font-normal mb-4">Tal Glantz</h1>
            <div className="space-y-4 text-portfolio-body text-body leading-relaxed">
              <p>
                I'm a builder at heart. I've spent more than 10 years taking{' '}
                <span className="whitespace-nowrap">
                  <Highlight delay={0.8}>AI products from concept to market</Highlight>,
                </span>{' '}
                and I still love writing code (vibe coding today) and hacking on side projects.
              </p>
              <p>
                I joined Autobrains as one of its first engineers when it spun out of Cortica, built
                the product engineering team from scratch and grew into the VP Product role. I then
                ran product and development at BETA, a Paramount-backed incubator, building learning
                products and wearables for kids.
              </p>
              <p>
                <Highlight delay={10} keepCursor>
                  Today I'm back at Autobrains, <br className="min-[850px]:hidden" />
                  leading strategic technology
                </Highlight>
                <br />
                partnerships with automakers, Tier 1 suppliers and chipmakers across Europe and Asia. I
                still write code there, too.
              </p>
            </div>
          </div>

          <img
            src={profileImage}
            alt="Tal Glantz"
            className="shrink-0 self-start w-24 h-24 sm:w-36 sm:h-36 rounded-full object-cover border border-portfolio-border"
          />
        </div>

        {/* Contact row */}
        <div className="flex flex-wrap gap-4 sm:gap-6 mt-6 pt-4 border-t border-portfolio-border">
          <a href="mailto:glanzt@gmail.com" className={contactLink}>
            <Mail size={14} aria-hidden />
            glanzt@gmail.com
          </a>
          <a href="tel:+972528280950" className={contactLink}>
            <Phone size={14} aria-hidden />
            052-8280950
          </a>
          <a
            href="https://www.linkedin.com/in/talgl/"
            target="_blank"
            rel="noopener noreferrer"
            className={contactLink}
          >
            <Linkedin size={14} aria-hidden />
            linkedin.com/in/talgl
          </a>
        </div>
      </Card>

      <Section title="work">
        <ul>
          {work.map((job) => (
            <WorkItem key={`${job.company}-${job.period}`} {...job} />
          ))}
        </ul>
      </Section>

      <Section title="products">
        <ul>
          {products.map((item) => (
            <LinkItem key={item.name} {...item} />
          ))}
        </ul>
      </Section>

      <Section title="talk">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:gap-6 py-2 text-body">
          <span className="text-portfolio-body">
            <span className="text-portfolio-text">Open Innovation Summit 2026</span>, presenting
            Autobrains to Toyota teams
          </span>
          <a
            href="https://youtu.be/QFPv8LUHYQ8"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Watch the talk on YouTube"
            className="link shrink-0 self-start"
          >
            <Youtube size={14} aria-hidden className="inline-block mr-1.5 -mt-0.5" />
            YouTube
          </a>
        </div>
      </Section>

      <Section title="articles">
        <ul>
          {articles.map((item) => (
            <LinkItem key={item.name} {...item} />
          ))}
        </ul>
      </Section>

      <Section title="highlights">
        <ul>
          {highlights.map((text) => (
            <AchievementItem key={text} text={text} />
          ))}
        </ul>
      </Section>

      <Section title="education">
        <ul>
          <LinkItem
            name="Technion, Israel Institute of Technology"
            href="https://www.technion.ac.il/en/"
            description="B.Sc. in Data and Decision Sciences"
            meta="2011 – 2015"
          />
        </ul>
      </Section>

      <Section title="community">
        <ul>
          <LinkItem
            name={
              <>
                New Spirit in Motzkin (
                <bdi lang="he" className="font-sans whitespace-nowrap">
                  רוח חדשה במוצקין
                </bdi>
                )
              </>
            }
            href="https://www.linkedin.com/company/new-wind-motzkin"
            description="co-founder and volunteer in a local civic movement"
            meta="Kiryat Motzkin"
          />
        </ul>
      </Section>

      <Section title="patent">
        <ul>
          <LinkItem
            name="Motorcycle roll angle robust object detection"
            href="https://patents.google.com/patent/US12633131B2/en"
            description="U.S. Patent 12,633,131, co-inventor"
            meta="2026"
          />
        </ul>
      </Section>
    </main>
  )
}

export default App
