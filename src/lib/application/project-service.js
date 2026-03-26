import {
  approveProject,
  createProject,
  getApprovedContext,
  getDeliveryPackage,
  getProjectById,
  getProjects,
  getTemplates,
  getTimeline,
  rejectProject,
  runProjectWorkflow
} from '@/lib/infrastructure/repositories/project-repository'

export const projectService = {
  getProjects,
  getProjectById,
  createProject,
  runProjectWorkflow,
  approveProject,
  rejectProject,
  getApprovedContext,
  getDeliveryPackage,
  getTimeline,
  getTemplates
}
