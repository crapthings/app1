export const workflowStepOrder = ['intake', 'research', 'copy_strategy', 'qa']

export function createWorkflowSteps () {
  return [
    createStep('step-intake', 'intake', 'dept-intake'),
    createStep('step-research', 'research', 'dept-research'),
    createStep('step-copy', 'copy_strategy', 'dept-copy'),
    createStep('step-qa', 'qa', 'dept-qa')
  ]
}

export function createStep (id, stepKey, departmentId) {
  return {
    id,
    stepKey,
    departmentId,
    status: 'pending',
    attempts: 0,
    inputArtifactIds: [],
    outputArtifactId: null,
    reviewNotes: [],
    startedAt: null,
    completedAt: null
  }
}

export function markStep (step, status, extra = {}) {
  return {
    ...step,
    status,
    ...extra
  }
}
