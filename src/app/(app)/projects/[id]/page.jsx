import { notFound } from 'next/navigation'
import { getProjectById } from '@/lib/infrastructure/repositories/project-repository'
import { ProjectLayout } from '@/modules/projects/project-layout'
import { ProjectOverviewClient } from '@/modules/projects/project-overview-client'

export default async function ProjectOverviewPage ({ params }) {
  const { id } = await params
  const project = await getProjectById(id)

  if (!project) notFound()

  return (
    <ProjectLayout project={project} pathname={`/projects/${id}`}>
      <ProjectOverviewClient projectId={id} />
    </ProjectLayout>
  )
}
