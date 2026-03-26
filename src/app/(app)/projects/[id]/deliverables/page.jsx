import { notFound } from 'next/navigation'
import { getProjectById } from '@/lib/infrastructure/repositories/project-repository'
import { ProjectDeliverablesClient } from '@/modules/projects/project-deliverables-client'
import { ProjectLayout } from '@/modules/projects/project-layout'

export default async function ProjectDeliverablesPage ({ params }) {
  const { id } = await params
  const project = await getProjectById(id)

  if (!project) notFound()

  return (
    <ProjectLayout project={project} pathname={`/projects/${id}/deliverables`}>
      <ProjectDeliverablesClient projectId={id} />
    </ProjectLayout>
  )
}
