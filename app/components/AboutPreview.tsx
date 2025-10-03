import {Link} from "react-router";

const AboutPreview = () => {
    return (
        <section className="mt-12 p-10 flex flex-col md:flex-row items-center gap-8 bg-gray-900">
            <div className="flex flex-col md:flex-row md:items-start items-center gap-10 mb-12">
                <img src='/images/profile.jpg' alt='Profile'
                     className="w-40 h-40 rounded-full object-cover border-4 border-blue-500 shadow-md"/>
                <div>
                    <h2 className="text-3xl font-bold text-white mb-2">
                        Hey, I'm Lemon
                    </h2>
                    <p className="text-gray-200 mb-4 max-w 4xl">
                        I'm a passionate developer with a love for creating intuitive and user-friendly applications. With a background in computer science and years of experience in the tech industry, I specialize in full-stack development, focusing on building scalable web applications. When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or enjoying outdoor adventures.
                    </p>

                    <Link to='/about' className="inline-block text-blue-400 hover:underline text-sm">
                        Learn More About Me
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default AboutPreview;
