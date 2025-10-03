import type {Route} from "./+types/home/index";
import FeaturedProjects from "~/components/FeaturedProjects";
import type {PostMeta, Project} from "~/type";
import AboutPreview from "~/components/AboutPreview";
import LatestPost from "~/components/LatestPost";

const API_URL = import.meta.env.VITE_BASE_URL;

export function meta({}: Route.MetaArgs) {
    return [
        {title: "The Friendly Dev | Welcome"},
        {name: "description", content: "Custom website development!"},
    ];
}

export async function loader({
                                 request
}: Route.LoaderArgs): Promise<{ projects: Project[]; posts: PostMeta[]}> {
    const url = new URL(request.url);

    const [projectRes,postRes] = await Promise.all([
        fetch(`${API_URL}/projects`),
        fetch(new URL('/posts-meta.json', request.url))
    ]);

    if (!projectRes.ok || !postRes.ok) {
        throw new Error(`Failed to load data: ${projectRes.status} ${postRes.status}`);
    }
    const [projectsData, blogData] = await Promise.all([
        projectRes.json(),
        postRes.json()
    ]);

    return {
        projects: projectsData,
        posts: blogData
    }



    /*const res = await fetch(`${API_URL}/projects`);
    const data = await res.json();
    return {projects: data};*/
}


const HomePage = ({loaderData}:Route.ComponentProps) => {
    const {projects,posts} = loaderData;
    return <>
        <FeaturedProjects projects={projects} count={2}/>
        <AboutPreview/>
        <LatestPost posts={posts} count={2}/>
    </>;
}

export default HomePage;
