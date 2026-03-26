'use client'

import { Button, Card, CardContent, CardHeader } from '@heroui/react'
import { useQuery } from '@tanstack/react-query'
import { orpc } from '@/lib/orpc/query-utils'
import { useProjectUiStore } from '@/lib/stores/project-ui-store'

const filters = [
  { key: 'all', label: 'All' },
  { key: 'completed', label: 'Completed' },
  { key: 'waiting_approval', label: 'Waiting approval' },
  { key: 'rejected', label: 'Rejected' }
]

export function ProjectTimelineClient ({ projectId }) {
  const timelineQuery = useQuery(orpc.projects.getTimeline.queryOptions({ input: { projectId } }))
  const timelineFilter = useProjectUiStore(state => state.timelineFilter)
  const setTimelineFilter = useProjectUiStore(state => state.setTimelineFilter)

  if (timelineQuery.isLoading) {
    return <div className='rounded-3xl border border-[var(--line)] bg-white/70 p-6'>Loading timeline…</div>
  }

  const items = timelineQuery.data.filter(item => timelineFilter === 'all' || item.status === timelineFilter)

  return (
    <section className='grid gap-6'>
      <Card className='border border-[var(--line)] bg-white/85 shadow-none'>
        <CardHeader className='flex flex-wrap items-center justify-between gap-4'>
          <div>
            <p className='text-xs uppercase tracking-[0.2em] text-[var(--muted)]'>Workflow timeline</p>
            <h2 className='text-2xl font-semibold'>Step history</h2>
          </div>
          <div className='flex flex-wrap gap-2'>
            {filters.map(item => {
              const active = timelineFilter === item.key

              return (
                <Button
                  key={item.key}
                  size='sm'
                  variant={active ? 'solid' : 'bordered'}
                  className={active ? 'bg-[var(--accent)] text-white' : 'border-[var(--line)] bg-white'}
                  onPress={() => setTimelineFilter(item.key)}
                >
                  {item.label}
                </Button>
              )
            })}
          </div>
        </CardHeader>
        <CardContent className='gap-4'>
          {items.map(item => (
            <div key={item.id} className='rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5'>
              <div className='flex flex-wrap items-start justify-between gap-3'>
                <div>
                  <h3 className='text-lg font-semibold'>{item.stepKey.replace(/_/g, ' ')}</h3>
                  <p className='text-sm text-[var(--muted)]'>Attempts: {item.attempts}</p>
                </div>
                <span className='rounded-full border border-[var(--line)] bg-white px-3 py-1 text-xs'>{item.status}</span>
              </div>
              {item.reviewNotes.length > 0 && (
                <div className='mt-3 rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-sm text-[var(--warn)]'>
                  {item.reviewNotes.join(' ')}
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  )
}
