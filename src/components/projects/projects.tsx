import type { FC } from "react";
import { ProjectsData } from "@/data/projects";
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent
} from "@/components/ui/hover-card";

export const Projects: FC = () => {
  const { title, projects } = ProjectsData;

  return (
    <>
      <div className='md:max-w-2xl max-w-md max-sm:w-xs mx-auto mt-25 mb-15'>
        <h1 className='text-3xl md:text-4xl max-md:text-center font-bold mb-10 '>
          {title}
        </h1>

        <div className='max-lg:grid-cols-3'>
          {projects.map((project) => (
            <div className='flex w-full max-w-md ml-3 flex-col'>
              <h3 className='mt-1 text-lg font-semibold text-foreground'>
                {project.projectName}
              </h3>
              <p className='text-sm text-muted-foreground font-semibold'>
                {project.description}
              </p>
              <div className='flex gap-3.5 mt-4'>
                {project.technologies.map((technology) => (
                  <HoverCard openDelay={10} closeDelay={75}>
                    <HoverCardTrigger asChild>
                      <img
                        className='size-6.5 hover:scale-110 transition'
                        src={technology.icon}
                      />
                    </HoverCardTrigger>
                    <HoverCardContent>
                      <p className='font-medium text-sm'>{technology.name}</p>
                    </HoverCardContent>
                  </HoverCard>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
