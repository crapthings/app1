import Link from 'next/link'
import { Chip } from '@heroui/react'

const tabs = [
  { label: 'Overview', suffix: '' },
  { label: 'Context', suffix: '/context' },
  { label: 'Deliverables', suffix: '/deliverables' },
  { label: 'Timeline', suffix: '/timeline' }
]

export function ProjectLayout ({ project, pathname, children }) {
  return (
    <main className='mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-6 py-8 lg:px-10'>
      <section className='flex flex-wrap items-start justify-between gap-4 rounded-[1.75rem] border border-[var(--line)] bg-[var(--paper)] p-6 shadow-[0_18px_60px_rgba(29,27,24,0.08)]'>
        <div className='space-y-3'>
          <Chip className='border border-[var(--line)] bg-white/70 text-[var(--muted)]'>{project.templateKey}</Chip>
          <div>
            <h1 className='text-3xl font-semibold tracking-[-0.03em]'>{project.name}</h1>
            <p className='max-w-3xl text-sm leading-7 text-[var(--muted)]'>{project.goal}</p>
          </div>
        </div>
        <div className='flex flex-wrap gap-2'>
          {tabs.map(tab => {
            const href = `/projects/${project.id}${tab.suffix}`
            const active = pathname === href
            return (
              <Link
                key={tab.label}
                href={href}
                className={`rounded-full border px-4 py-2 text-sm transition ${active ? 'border-[var(--accent)] bg-[var(--accent)] text-white' : 'border-[var(--line)] bg-white/70 text-[var(--ink)] hover:bg-white'}`}
              >
                {tab.label}
              </Link>
            )
          })}
        </div>
      </section>
      {children}
    </main>
  )
}
