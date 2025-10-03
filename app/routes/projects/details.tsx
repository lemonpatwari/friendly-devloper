import type {Route} from "./+types/details"
import type {Project} from "~/type";
import {Link} from "react-router";
import {FaArrowLeft} from "react-icons/fa";
import projects from "~/routes/projects/index";

export async function clientLoader({request, params}: Route.ClientLoaderArgs)
    : Promise<Project> {
    const res = await fetch(`http://localhost:8000/projects/${params.id}`);

    if (!res.ok) {
        throw new Response("Failed to fetch project details", {status: res.status});
    }

    const project: Project = await res.json();
    return project;
}

export function HydrateFallback() {
    return <div>Loading project details...</div>;
}


const ProjectDetails = ({loaderData}: Route.ComponentProps) => {
    const project = loaderData as { project: Project[] };
    return (
        <>
            <Link to='/projects'
                  className="flex item-center text-blue-400 hover:text-blue-500 transition mb-6">
                <FaArrowLeft className="mr-2"/> Back To Projects
            </Link>

            <div className="grid gap-8 md:grid-cols-2 item-start">
                <div>
                    <img src={project.image} alt={project.title} className="w-full rounded-lg shadow-md"/>
                </div>

                <div>
                    <h1 className="text-3xl font-bold text-blue-400 mb-4">
                        {project.title}
                    </h1>
                    <p className="text-gray-300 text-sm mb-4">{new Date(project.date).toDateString()} . {project.category}</p>
                    <p className="text-gray-300 mb-6">{project.description}</p>
                    <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-blue-500 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-600 transition"
                    >View Live Site</a>
                </div>

            </div>
        </>
    );
};

export default ProjectDetails;
