const AboutPage = () => {
    return (
        <div className="max-w-5xl mx-auto px-6 py-16 bg-gray-900">
            <div className="flex flex-col md:flex-row md:items-start items-center gap-10 mb-12">
                <img src='/images/profile.jpg' alt='Profile'
                     className="w-40 h-40 rounded-full object-cover border-4 border-blue-500 shadow-md"/>
                <div>
                    <h2 className="text-3xl font-bold text-white mb-2">
                        Hey, I'm Lemon
                    </h2>
                    <p className="text-gray-300 text-lg">
                        I'm a passionate developer with a love for creating intuitive and user-friendly applications. With a background in computer science and years of experience in the tech industry, I specialize in full-stack development, focusing on building scalable web applications. When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or enjoying outdoor adventures.
                    </p>
                </div>
            </div>

            {/* Bio Section */}
            <div className="mb-12">
                <h3 className="text-2xl font-semibold text-white mb-4">My Mission</h3>
                <p className="text-gray-300 text-lg">
                    My mission is to leverage technology to solve real-world problems and enhance people's lives. I believe in the power of collaboration and continuous learning, and I'm always eager to take on new challenges that push me to grow both personally and professionally.
                </p>
            </div>

            {/* Tech i use */}
            <div>
                <h3 className="text-2xl font-semibold text-white mb-4">Technologies I Use</h3>
                <div className="flex flex-wrap gap-4">
                    {['JavaScript', 'TypeScript', 'React', 'Node.js', 'Express', 'MongoDB', 'GraphQL', 'Docker', 'Kubernetes', 'AWS'].map((tech) => (
                        <span key={tech} className="bg-gray-600 text-white px-3 py-1 rounded-full text-sm font-medium shadow">
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </div>

    );
};

export default AboutPage;
