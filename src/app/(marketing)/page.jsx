import Link from 'next/link'
import { Button, Card, CardContent, Chip } from '@heroui/react'
import { getProjects } from '@/lib/infrastructure/repositories/project-repository'

export default async function HomePage () {
  const projects = await getProjects()
  const demoProject = projects[0]

  return (
    <main className='mx-auto flex min-h-screen max-w-7xl flex-col gap-10 px-6 py-10 lg:px-10'>
      <section className='grid gap-6 rounded-[2rem] border border-[var(--line)] bg-[var(--paper)] p-8 shadow-[0_20px_80px_rgba(29,27,24,0.08)] lg:grid-cols-[1.3fr_0.7fr]'>
        <div className='space-y-6'>
          <Chip className='border border-[var(--line)] bg-white/70 text-[var(--muted)]'>MVP 01 • AI Growth Copy Studio</Chip>
          <div className='space-y-4'>
            <h1 className='max-w-3xl text-5xl font-semibold tracking-[-0.04em] text-[var(--ink)]'>
              Run an AI company, not just a single prompt.
            </h1>
            <p className='max-w-2xl text-lg leading-8 text-[var(--muted)]'>
              Create projects, move work through Intake, Research, Copy Strategy and QA, then ship a structured delivery package with approved context and handoff history.
            </p>
          </div>
          <div className='flex flex-wrap gap-3'>
            <Link href='/projects/new'>
              <Button color='primary' className='bg-[var(--accent)] px-6 text-white'>
                Start a Project
              </Button>
            </Link>
            {demoProject && (
              <Link href={`/projects/${demoProject.id}`}>
                <Button variant='bordered' className='border-[var(--line)] bg-white/70 px-6 text-[var(--ink)]'>
                  Open Demo Project
                </Button>
              </Link>
            )}
          </div>
        </div>
        <Card className='border border-[var(--line)] bg-white/80 shadow-none'>
          <CardContent className='gap-4 p-6'>
            <p className='text-sm uppercase tracking-[0.2em] text-[var(--muted)]'>What this MVP proves</p>
            <div className='space-y-4'>
              <div>
                <h2 className='text-xl font-semibold'>Shared approved context</h2>
                <p className='text-sm leading-7 text-[var(--muted)]'>The team does not freewheel. Decisions become project state, not chat scrollback.</p>
              </div>
              <div>
                <h2 className='text-xl font-semibold'>Versioned handoffs</h2>
                <p className='text-sm leading-7 text-[var(--muted)]'>Every stage creates a tangible artifact that can be reviewed, rejected, or accepted.</p>
              </div>
              <div>
                <h2 className='text-xl font-semibold'>Workflow visibility</h2>
                <p className='text-sm leading-7 text-[var(--muted)]'>Timeline, deliverables, and context all stay separate so the system is auditable.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  )
}
