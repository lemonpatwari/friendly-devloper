import type {Route} from "./+types/index"
import type {PostMeta} from "~/type";
import PostCard from "~/components/PostCard";
import Pagination from "~/components/Pagination";
import {useState} from "react";
import PostFilter from "~/components/PostFilter";

export async function loader({request}: Route.LoaderArgs):
    Promise<{ posts: PostMeta[] }> {
    const url = new URL('/posts-meta.json', request.url);
    const res = await fetch(url.href);

    if (!res.ok) {
        throw new Error(`Failed to load posts meta.json: ${res.status}`);
    }

    const data = await res.json();

    data.sort((a: PostMeta, b: PostMeta) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return {posts: data};
}

const BlogPage = ({loaderData}: Route.ComponentProps) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');
    const blogPerPage = 3;

    const {posts} = loaderData as { posts: PostMeta[] };


    const filteredPosts = posts.filter((post) =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // calculate total pages
    const totalPages = Math.ceil(filteredPosts.length / blogPerPage);

    // get current projects
    const indexOfLastProject = currentPage * blogPerPage;
    const indexOfFirstProject = indexOfLastProject - blogPerPage;
    const currentBlogs = filteredPosts.slice(indexOfFirstProject, indexOfLastProject);


    return (
        <div className="max-w-3xl mx-auto mt-10 px-6 py-6 bg-gray-900">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">
                Blog page
            </h2>

            <PostFilter
                searchQuery={searchQuery}
                onSearchChange={(q) => {
                    setSearchQuery(q);
                    setCurrentPage(1)
                }}
            />


            <div>
                {currentBlogs == 0 ? (
                    <p className="text-gray-400 text-center">No blog found</p>
                ) :
                    currentBlogs.map((blog) => (
                        <PostCard key={blog.id} post={blog}/>
                        ))
                }
            </div>




            <Pagination totalPages={totalPages} currentPage={currentPage} onPageChange={setCurrentPage}/>
        </div>
    );
};

export default BlogPage;
