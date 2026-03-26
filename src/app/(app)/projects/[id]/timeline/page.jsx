import { notFound } from 'next/navigation'
import { getProjectById } from '@/lib/infrastructure/repositories/project-repository'
import { ProjectLayout } from '@/modules/projects/project-layout'
import { ProjectTimelineClient } from '@/modules/projects/project-timeline-client'

export default async function ProjectTimelinePage ({ params }) {
  const { id } = await params
  const project = await getProjectById(id)

  if (!project) notFound()

  return (
    <ProjectLayout project={project} pathname={`/projects/${id}/timeline`}>
      <ProjectTimelineClient projectId={id} />
    </ProjectLayout>
  )
}
