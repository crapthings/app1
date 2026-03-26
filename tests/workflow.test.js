import test from 'node:test'
import assert from 'node:assert/strict'
import { createProjectRecord, runProjectWorkflowRecord, approveProjectRecord, rejectProjectRecord } from '../src/lib/domain/generate.js'

test('workflow run creates artifacts and moves qa to waiting approval', () => {
  const project = createProjectRecord({
    name: 'Test Project',
    goal: 'Create a launch copy pack for a SaaS product.',
    productName: 'Test Product',
    oneLiner: 'A workflow tool for marketers.',
    targetAudience: 'Marketers',
    constraints: []
  }, 'user-1')

  const result = runProjectWorkflowRecord(project)
  const qaStep = result.steps.find(step => step.stepKey === 'qa')

  assert.equal(result.artifacts.length, 3)
  assert.equal(qaStep.status, 'waiting_approval')
  assert.equal(result.status, 'review')
})

test('approval generates delivery package', () => {
  const project = runProjectWorkflowRecord(createProjectRecord({
    name: 'Test Project',
    goal: 'Create a launch copy pack for a SaaS product.',
    productName: 'Test Product',
    oneLiner: 'A workflow tool for marketers.',
    targetAudience: 'Marketers',
    constraints: []
  }, 'user-1'))

  const approved = approveProjectRecord(project, 'reviewer-1')

  assert.equal(approved.status, 'completed')
  assert.ok(approved.deliveryPackage)
  assert.equal(approved.workflowRun.status, 'completed')
})

test('rejection blocks workflow and stores notes', () => {
  const project = runProjectWorkflowRecord(createProjectRecord({
    name: 'Test Project',
    goal: 'Create a launch copy pack for a SaaS product.',
    productName: 'Test Product',
    oneLiner: 'A workflow tool for marketers.',
    targetAudience: 'Marketers',
    constraints: []
  }, 'user-1'))

  const rejected = rejectProjectRecord(project, 'Tighten the claims.', 'reviewer-1')
  const qaStep = rejected.steps.find(step => step.stepKey === 'qa')

  assert.equal(rejected.workflowRun.status, 'blocked')
  assert.equal(qaStep.status, 'rejected')
  assert.ok(qaStep.reviewNotes.includes('Tighten the claims.'))
})
