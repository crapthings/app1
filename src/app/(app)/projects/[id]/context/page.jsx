import { notFound } from 'next/navigation'
import { getProjectById } from '@/lib/infrastructure/repositories/project-repository'
import { ProjectContextClient } from '@/modules/projects/project-context-client'
import { ProjectLayout } from '@/modules/projects/project-layout'

export default async function ProjectContextPage ({ params }) {
  const { id } = await params
  const project = await getProjectById(id)

  if (!project) notFound()

  return (
    <ProjectLayout project={project} pathname={`/projects/${id}/context`}>
      <ProjectContextClient projectId={id} />
    </ProjectLayout>
  )
}
