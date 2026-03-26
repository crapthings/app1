import { ProjectForm } from '@/modules/projects/project-form'

export default function NewProjectPage () {
  return (
    <main className='mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-6 py-8 lg:px-10'>
      <section className='space-y-3'>
        <p className='text-sm uppercase tracking-[0.2em] text-[var(--muted)]'>New Project</p>
        <h1 className='text-4xl font-semibold tracking-[-0.03em]'>Create a workflow-ready copy project</h1>
        <p className='max-w-3xl text-sm leading-7 text-[var(--muted)]'>This MVP stores projects in a demo repository, but the interaction shape already matches the future Postgres + Drizzle model.</p>
      </section>
      <ProjectForm />
    </main>
  )
}
