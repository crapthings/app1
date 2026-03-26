'use client'

import { Card, CardContent, CardHeader } from '@heroui/react'
import { useQuery } from '@tanstack/react-query'
import { orpc } from '@/lib/orpc/query-utils'

export function ProjectContextClient ({ projectId }) {
  const contextQuery = useQuery(orpc.context.getApprovedContext.queryOptions({ input: { projectId } }))
  const projectQuery = useQuery(orpc.projects.getById.queryOptions({ input: { projectId } }))

  if (contextQuery.isLoading || projectQuery.isLoading) {
    return <div className='rounded-3xl border border-[var(--line)] bg-white/70 p-6'>Loading context…</div>
  }

  const context = contextQuery.data
  const project = projectQuery.data

  return (
    <section className='grid gap-6 lg:grid-cols-2'>
      <Card className='border border-[var(--line)] bg-white/85 shadow-none'>
        <CardHeader><h2 className='text-2xl font-semibold'>Approved Facts</h2></CardHeader>
        <CardContent>
          <pre className='overflow-x-auto rounded-2xl bg-[var(--ink)]/95 p-4 text-xs leading-6 text-[#f8f3ea]'>
            {JSON.stringify(context.facts, null, 2)}
          </pre>
        </CardContent>
      </Card>
      <Card className='border border-[var(--line)] bg-white/85 shadow-none'>
        <CardHeader><h2 className='text-2xl font-semibold'>Approved Decisions</h2></CardHeader>
        <CardContent className='gap-3'>
          {context.decisions.map(item => (
            <div key={item.id} className='rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-4'>
              <p className='font-medium'>{item.topic}</p>
              <p className='text-sm leading-7 text-[var(--muted)]'>{item.decision}</p>
            </div>
          ))}
        </CardContent>
      </Card>
      <Card className='border border-[var(--line)] bg-white/85 shadow-none'>
        <CardHeader><h2 className='text-2xl font-semibold'>Constraints</h2></CardHeader>
        <CardContent className='gap-3'>
          {project.constraints.map(item => (
            <div key={item} className='rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 py-3 text-sm'>{item}</div>
          ))}
        </CardContent>
      </Card>
      <Card className='border border-[var(--line)] bg-white/85 shadow-none'>
        <CardHeader><h2 className='text-2xl font-semibold'>Open Questions</h2></CardHeader>
        <CardContent className='gap-3'>
          {context.openQuestions.map(item => (
            <div key={item} className='rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 py-3 text-sm'>{item}</div>
          ))}
        </CardContent>
      </Card>
    </section>
  )
}
