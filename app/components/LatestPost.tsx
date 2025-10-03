import type {PostMeta} from "~/type";
import PostCard from "~/components/PostCard";

type FeaturedProjectsProps = {
    posts: PostMeta[];
    count: number;
}
const LatestPost = ({posts, count = 5}: FeaturedProjectsProps) => {
    const  sorted = [...posts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const latest = sorted.slice(0, count);
    return (
        <section>
            <div className="text-2xl font-bold mb-6 text-gray-200">
                Latest Blog
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
                {latest.map((item) => (
                    <PostCard post={item} key={item.id}/>
                ))}
            </div>

        </section>
    );
};

export default LatestPost;
