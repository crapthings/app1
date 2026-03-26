'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Card, CardContent, Input, TextArea } from '@heroui/react'
import { useMutation } from '@tanstack/react-query'
import { orpc } from '@/lib/orpc/query-utils'

export function ProjectForm () {
  const router = useRouter()
  const [values, setValues] = useState({
    name: '',
    customerName: '',
    goal: '',
    productName: '',
    websiteUrl: '',
    oneLiner: '',
    targetAudience: '',
    competitors: '',
    constraints: ''
  })

  const createProject = useMutation(
    orpc.projects.create.mutationOptions({
      onSuccess: (project) => {
        router.push(`/projects/${project.id}`)
      }
    })
  )

  function updateField (field) {
    return (event) => {
      setValues(current => ({ ...current, [field]: event.target.value }))
    }
  }

  function handleSubmit (event) {
    event.preventDefault()

    createProject.mutate({
      ...values,
      competitors: splitList(values.competitors),
      constraints: splitList(values.constraints),
      requestedDeliverables: ['landing_page', 'emails', 'social_posts']
    })
  }

  return (
    <Card className='border border-[var(--line)] bg-white/85 shadow-none'>
      <CardContent className='p-6'>
        <form className='grid gap-5' onSubmit={handleSubmit}>
          <div className='grid gap-5 md:grid-cols-2'>
            <FieldLabel label='Project Name'>
              <Input value={values.name} onChange={updateField('name')} required />
            </FieldLabel>
            <FieldLabel label='Customer Name'>
              <Input value={values.customerName} onChange={updateField('customerName')} />
            </FieldLabel>
            <FieldLabel label='Product Name'>
              <Input value={values.productName} onChange={updateField('productName')} required />
            </FieldLabel>
            <FieldLabel label='Website URL'>
              <Input value={values.websiteUrl} onChange={updateField('websiteUrl')} />
            </FieldLabel>
          </div>
          <FieldLabel label='Goal'>
            <TextArea value={values.goal} onChange={updateField('goal')} rows={3} required />
          </FieldLabel>
          <FieldLabel label='One-liner'>
            <TextArea value={values.oneLiner} onChange={updateField('oneLiner')} rows={2} required />
          </FieldLabel>
          <FieldLabel label='Target Audience'>
            <Input value={values.targetAudience} onChange={updateField('targetAudience')} required />
          </FieldLabel>
          <FieldLabel label='Competitors' hint='Comma separated'>
            <TextArea value={values.competitors} onChange={updateField('competitors')} rows={2} />
          </FieldLabel>
          <FieldLabel label='Constraints' hint='Comma separated'>
            <TextArea value={values.constraints} onChange={updateField('constraints')} rows={2} />
          </FieldLabel>
          <div className='flex items-center justify-between gap-4 border-t border-[var(--line)] pt-4'>
            <p className='text-sm text-[var(--muted)]'>The project starts in Intake. Run workflow from the project page.</p>
            <Button type='submit' color='primary' className='bg-[var(--accent)] px-6 text-white' isLoading={createProject.isPending}>
              Create Project
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

function splitList (value) {
  return value
    .split(',')
    .map(item => item.trim())
    .filter(Boolean)
}

function FieldLabel ({ label, hint, children }) {
  return (
    <label className='grid gap-2'>
      <span className='text-sm font-medium text-[var(--ink)]'>{label}</span>
      {children}
      {hint && <span className='text-xs text-[var(--muted)]'>{hint}</span>}
    </label>
  )
}
