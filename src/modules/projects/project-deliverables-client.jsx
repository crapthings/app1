'use client'

import { Button, Card, CardContent, CardHeader } from '@heroui/react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { orpc } from '@/lib/orpc/query-utils'

export function ProjectDeliverablesClient ({ projectId }) {
  const deliveryQuery = useQuery(orpc.deliverables.getDeliveryPackage.queryOptions({ input: { projectId } }))
  const markdownExport = useMutation(orpc.deliverables.exportMarkdown.mutationOptions())

  if (deliveryQuery.isLoading) {
    return <div className='rounded-3xl border border-[var(--line)] bg-white/70 p-6'>Loading deliverables…</div>
  }

  const delivery = deliveryQuery.data

  if (!delivery) {
    return (
      <Card className='border border-[var(--line)] bg-white/85 shadow-none'>
        <CardContent className='p-6 text-[var(--muted)]'>
          Run the workflow and approve QA to generate the delivery package.
        </CardContent>
      </Card>
    )
  }

  return (
    <section className='grid gap-6'>
      <Card className='border border-[var(--line)] bg-white/85 shadow-none'>
        <CardHeader className='flex items-center justify-between gap-3'>
          <div>
            <p className='text-xs uppercase tracking-[0.2em] text-[var(--muted)]'>Delivery package</p>
            <h2 className='text-2xl font-semibold'>{delivery.project_summary.name}</h2>
          </div>
          <Button variant='bordered' className='border-[var(--line)]' onPress={() => markdownExport.mutate({ projectId })}>
            Export Markdown
          </Button>
        </CardHeader>
        <CardContent className='gap-6'>
          <section className='rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5'>
            <h3 className='text-lg font-semibold'>Hero</h3>
            <p className='mt-3 text-3xl font-semibold tracking-[-0.03em]'>{delivery.landing_page.hero_headline}</p>
            <p className='mt-2 max-w-3xl text-sm leading-7 text-[var(--muted)]'>{delivery.landing_page.hero_subheadline}</p>
          </section>
          <section className='grid gap-6 lg:grid-cols-2'>
            <div className='rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5'>
              <h3 className='font-semibold'>CTA options</h3>
              <ul className='mt-3 grid gap-2 text-sm text-[var(--muted)]'>
                {delivery.landing_page.cta_options.map(item => <li key={item}>• {item}</li>)}
              </ul>
            </div>
            <div className='rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5'>
              <h3 className='font-semibold'>Benefit bullets</h3>
              <ul className='mt-3 grid gap-2 text-sm text-[var(--muted)]'>
                {delivery.landing_page.benefit_bullets.map(item => <li key={item}>• {item}</li>)}
              </ul>
            </div>
          </section>
          <pre className='overflow-x-auto rounded-2xl bg-[var(--ink)]/95 p-4 text-xs leading-6 text-[#f8f3ea]'>
            {markdownExport.data || JSON.stringify(delivery, null, 2)}
          </pre>
        </CardContent>
      </Card>
    </section>
  )
}
