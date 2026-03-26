import { companyTemplate, departments } from '@/lib/domain/company-template'
import {
  approveProjectRecord,
  createProjectRecord,
  rejectProjectRecord,
  runProjectWorkflowRecord
} from '@/lib/domain/generate'

function getStore () {
  if (!globalThis.__AI_COMPANY_OS_STORE__) {
    const demoProject = createProjectRecord({
      name: 'AI Company OS Launch Copy',
      customerName: 'Internal',
      goal: 'Produce a first shipping copy package for the MVP landing page and cold outreach.',
      productName: 'AI Company OS',
      websiteUrl: 'https://example.com',
      oneLiner: 'A configurable AI company operating system with structured handoffs and approvals.',
      targetAudience: 'Indie hackers and small SaaS teams',
      competitors: ['generic prompt workflows', 'manual marketing docs'],
      constraints: ['Avoid hard ROI claims', 'Keep tone sharp and practical'],
      requestedDeliverables: ['landing_page', 'emails', 'social_posts']
    }, 'demo-reviewer')

    const completedDemo = approveProjectRecord(runProjectWorkflowRecord(demoProject), 'demo-reviewer')

    globalThis.__AI_COMPANY_OS_STORE__ = {
      templates: [companyTemplate],
      departments,
      projects: [completedDemo]
    }
  }

  return globalThis.__AI_COMPANY_OS_STORE__
}

export async function getProjects () {
  return structuredClone(getStore().projects)
}

export async function getProjectById (projectId) {
  const project = getStore().projects.find(item => item.id === projectId)
  return project ? structuredClone(project) : null
}

export async function createProject (input, userId) {
  const store = getStore()
  const project = createProjectRecord(input, userId)
  store.projects.unshift(project)
  return structuredClone(project)
}

export async function runProjectWorkflow (projectId) {
  const store = getStore()
  const index = store.projects.findIndex(item => item.id === projectId)
  if (index === -1) return null
  store.projects[index] = runProjectWorkflowRecord(store.projects[index])
  return structuredClone(store.projects[index])
}

export async function approveProject (projectId, reviewerId) {
  const store = getStore()
  const index = store.projects.findIndex(item => item.id === projectId)
  if (index === -1) return null
  store.projects[index] = approveProjectRecord(store.projects[index], reviewerId)
  return structuredClone(store.projects[index])
}

export async function rejectProject (projectId, note, reviewerId) {
  const store = getStore()
  const index = store.projects.findIndex(item => item.id === projectId)
  if (index === -1) return null
  store.projects[index] = rejectProjectRecord(store.projects[index], note, reviewerId)
  return structuredClone(store.projects[index])
}

export async function getApprovedContext (projectId) {
  const project = await getProjectById(projectId)
  return project?.approvedContext || null
}

export async function getDeliveryPackage (projectId) {
  const project = await getProjectById(projectId)
  return project?.deliveryPackage || null
}

export async function getTimeline (projectId) {
  const project = await getProjectById(projectId)

  if (!project) return null

  return project.steps.map(step => ({
    id: step.id,
    stepKey: step.stepKey,
    status: step.status,
    attempts: step.attempts,
    startedAt: step.startedAt,
    completedAt: step.completedAt,
    reviewNotes: step.reviewNotes || []
  }))
}

export async function getTemplates () {
  return structuredClone(getStore().templates)
}
