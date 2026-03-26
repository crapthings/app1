import { approveStepProcedure } from '@/lib/orpc/routers/workflow/approve-step'
import { rejectStepProcedure } from '@/lib/orpc/routers/workflow/reject-step'
import { retryStepProcedure } from '@/lib/orpc/routers/workflow/retry-step'
import { runProjectWorkflowProcedure } from '@/lib/orpc/routers/workflow/run-project-workflow'

export const workflowRouter = {
  runProjectWorkflow: runProjectWorkflowProcedure,
  retryStep: retryStepProcedure,
  approveStep: approveStepProcedure,
  rejectStep: rejectStepProcedure
}
