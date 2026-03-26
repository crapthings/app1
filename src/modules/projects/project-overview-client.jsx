'use client'

import { Button, Card, CardContent, CardHeader, Chip } from '@heroui/react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { orpc } from '@/lib/orpc/query-utils'

export function ProjectOverviewClient ({ projectId }) {
  const queryClient = useQueryClient()
  const projectQuery = useQuery(orpc.projects.getById.queryOptions({ input: { projectId } }))

  const runWorkflow = useMutation(
    orpc.workflow.runProjectWorkflow.mutationOptions({
      onSuccess: () => invalidateProject(queryClient, projectId)
    })
  )

  const approve = useMutation(
    orpc.workflow.approveStep.mutationOptions({
      onSuccess: () => invalidateProject(queryClient, projectId)
    })
  )

  const reject = useMutation(
    orpc.workflow.rejectStep.mutationOptions({
      onSuccess: () => invalidateProject(queryClient, projectId)
    })
  )

  if (projectQuery.isLoading) {
    return <div className='rounded-3xl border border-[var(--line)] bg-white/70 p-6'>Loading project…</div>
  }

  if (projectQuery.error) {
    return (
      <div className='rounded-3xl border border-[var(--line)] bg-white/70 p-6 text-[var(--warn)]'>
        Failed to load project data.
      </div>
    )
  }

  const project = projectQuery.data

  if (!project) {
    return (
      <div className='rounded-3xl border border-[var(--line)] bg-white/70 p-6 text-[var(--muted)]'>
        Project data is not available yet.
      </div>
    )
  }

  const qaStep = project?.steps.find(step => step.stepKey === 'qa')
  const canApprove = qaStep?.status === 'waiting_approval'
  const latestArtifact = project?.artifacts.at(-1)

  return (
    <section className='grid gap-6 lg:grid-cols-[1.15fr_0.85fr]'>
      <div className='grid gap-6'>
        <Card className='border border-[var(--line)] bg-white/85 shadow-none'>
          <CardHeader className='flex items-center justify-between'>
            <div>
              <p className='text-xs uppercase tracking-[0.2em] text-[var(--muted)]'>Project status</p>
              <h2 className='text-2xl font-semibold'>{project.status}</h2>
            </div>
            <Chip className='bg-[var(--accent-soft)] text-[var(--accent)]'>{project.workflowRun.status}</Chip>
          </CardHeader>
          <CardContent className='gap-4'>
            <p className='text-sm leading-7 text-[var(--muted)]'>{project.source.oneLiner}</p>
            <div className='flex flex-wrap gap-3'>
              <Button className='bg-[var(--accent)] text-white' onPress={() => runWorkflow.mutate({ projectId })} isLoading={runWorkflow.isPending}>
                Run Workflow
              </Button>
              <Button variant='bordered' className='border-[var(--line)]' isDisabled={!canApprove} onPress={() => approve.mutate({ projectId, stepId: qaStep?.id || 'step-qa' })} isLoading={approve.isPending}>
                Approve QA
              </Button>
              <Button variant='bordered' className='border-[var(--line)] text-[var(--warn)]' isDisabled={!canApprove} onPress={() => reject.mutate({ projectId, stepId: qaStep?.id || 'step-qa', note: 'Tighten the hero and remove any hard conversion implication.' })} isLoading={reject.isPending}>
                Reject QA
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className='border border-[var(--line)] bg-white/85 shadow-none'>
          <CardHeader>
            <div>
              <p className='text-xs uppercase tracking-[0.2em] text-[var(--muted)]'>Latest artifact</p>
              <h2 className='text-2xl font-semibold'>{latestArtifact?.type || 'No artifacts yet'}</h2>
            </div>
          </CardHeader>
          <CardContent>
            <pre className='overflow-x-auto rounded-2xl bg-[var(--ink)]/95 p-4 text-xs leading-6 text-[#f8f3ea]'>
              {JSON.stringify(latestArtifact?.payload || {}, null, 2)}
            </pre>
          </CardContent>
        </Card>
      </div>

      <Card className='border border-[var(--line)] bg-white/85 shadow-none'>
        <CardHeader>
          <div>
            <p className='text-xs uppercase tracking-[0.2em] text-[var(--muted)]'>Workflow steps</p>
            <h2 className='text-2xl font-semibold'>Stage overview</h2>
          </div>
        </CardHeader>
        <CardContent className='gap-4'>
          {project.steps.map(step => (
            <div key={step.id} className='rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-4'>
              <div className='flex items-center justify-between gap-3'>
                <div>
                  <h3 className='font-medium'>{formatStep(step.stepKey)}</h3>
                  <p className='text-xs text-[var(--muted)]'>Attempts: {step.attempts}</p>
                </div>
                <Chip className='bg-white'>{step.status}</Chip>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  )
}

function formatStep (value) {
  return value.replace(/_/g, ' ')
}

function invalidateProject (queryClient, projectId) {
  queryClient.invalidateQueries({ queryKey: orpc.projects.getById.queryKey({ input: { projectId } }) })
  queryClient.invalidateQueries({ queryKey: orpc.projects.getTimeline.queryKey({ input: { projectId } }) })
  queryClient.invalidateQueries({ queryKey: orpc.context.getApprovedContext.queryKey({ input: { projectId } }) })
  queryClient.invalidateQueries({ queryKey: orpc.deliverables.getDeliveryPackage.queryKey({ input: { projectId } }) })
  queryClient.invalidateQueries({ queryKey: orpc.projects.list.queryKey() })
}
