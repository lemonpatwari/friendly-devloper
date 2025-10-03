import type {Project} from "~/type";
import ProjectCard from "~/components/ProjectCard";

type FeaturedProjectsProps = {
    projects: Project[];
    count: number;
}
const FeaturedProjects = ({projects, count = 5}: FeaturedProjectsProps) => {
    const  featured = projects.filter((p)=> p.featured).slice(0, count);
    return (
        <section>
            <div className="text-2xl font-bold mb-6 text-gray-200">
                Featured Projects
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
                {featured.map((project) => (
                    <ProjectCard key={project.id} project={project}/>
                ))}
            </div>

        </section>
    );
};

export default FeaturedProjects;
