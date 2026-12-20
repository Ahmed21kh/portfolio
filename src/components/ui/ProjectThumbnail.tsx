import Image from 'next/image'
import { Project } from '@/lib/data'
import ArchitectureDiagram from '@/components/ui/ArchitectureDiagram'

/** Fixed 16:10 preview slot: a real screenshot, or an architecture diagram for internal apps. */
export default function ProjectThumbnail({ project }: { project: Project }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-fg/10 bg-bg-secondary">
      {project.image ? (
        <Image
          src={project.image}
          alt={`Screenshot of ${project.name}`}
          fill
          sizes="(max-width: 639px) 82vw, 380px"
          className="object-cover object-top"
        />
      ) : project.architecture ? (
        <ArchitectureDiagram layers={project.architecture} title={project.name} className="h-full w-full" />
      ) : null}
    </div>
  )
}
