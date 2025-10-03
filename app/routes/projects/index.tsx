import type {Route} from "./+types/index"
import type {Project} from "~/type";
import ProjectCard from "~/components/ProjectCard";
import {useState} from "react";
import Pagination from "~/components/Pagination";
import {AnimatePresence, motion} from "framer-motion";

const API_URL = import.meta.env.VITE_BASE_URL;

export function meta({}: Route.MetaArgs) {
    return [
        {title: "The Friendly Dev | Projects"},
        {name: "description", content: "My website project portfolio"},
    ];
}

export async function loader({request}: Route.LoaderArgs):
    Promise<{ projects: Project[] }> {
    const res = await fetch(`${API_URL}/projects`);
    const data = await res.json();
    return {projects: data};
}


const ProjectPage = ({loaderData}: Route.ComponentProps) => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const projectsPerPage = 3;

    const {projects} = loaderData as { projects: Project[] };

    // get unique categories
    const categories = ['All', ...new Set(projects.map((project) => project.category))];

    // filter projects by category
    const filteredProjects = selectedCategory === 'All'
        ? projects
        : projects.filter((project) => project.category === selectedCategory);

    // calculate total pages
    const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);

    // get current projects
    const indexOfLastProject = currentPage * projectsPerPage;
    const indexOfFirstProject = indexOfLastProject - projectsPerPage;
    const currentProjects = filteredProjects.slice(indexOfFirstProject, indexOfLastProject);


    return (
        <>
            <h2 className="text-3xl font-bold text-white mb-8 text-center">
                Projects Page
            </h2>

            <div className="flex flex-wrap gap-2 mb-8">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => {
                            setSelectedCategory(category);
                            setCurrentPage(1); // reset to first page on category change
                        }}
                        className={`px-3 py-1 rounded-full text-sm font-medium cursor-pointer ${
                            selectedCategory === category
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                        }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <AnimatePresence mode="wait">
                <motion.div className="grid gap-6 sm:grid-cols-2">
                    {currentProjects.map((project) => (
                        <motion.div key={project.id} layout>
                            <ProjectCard project={project}/>
                        </motion.div>
                    ))}
                </motion.div>
            </AnimatePresence>


            <Pagination totalPages={totalPages} currentPage={currentPage} onPageChange={setCurrentPage}/>
        </>
    );
};

export default ProjectPage;
