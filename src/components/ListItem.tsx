interface WorkItemProps {
  year: string
  company: string
  role: string
}

interface AchievementItemProps {
  text: string
}

interface SkillGroupProps {
  label: string
  value: string
}

export function WorkItem({ year, company, role }: WorkItemProps) {
  return (
    <div className="flex gap-6 sm:gap-10 py-2 text-body">
      <span className="text-accent shrink-0 w-20 sm:w-24">{year}</span>
      <span className="text-gray-300">
        {company} <span className="text-accent">//</span> {role}
      </span>
    </div>
  )
}

export function AchievementItem({ text }: AchievementItemProps) {
  return (
    <div className="flex gap-3 py-1.5 text-body">
      <span className="text-accent shrink-0">→</span>
      <span className="text-gray-300">{text}</span>
    </div>
  )
}

export function SkillGroup({ label, value }: SkillGroupProps) {
  return (
    <div className="flex gap-6 sm:gap-10 py-2 text-body">
      <span className="text-accent shrink-0 w-28 sm:w-36">{label}</span>
      <span className="text-gray-300">{value}</span>
    </div>
  )
}
