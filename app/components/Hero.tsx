import {Link} from "react-router";
import React from "react";

type HeroProps = {
    name?: string;
    text?: string;
}

const Heo: React.FC<HeroProps> = ({name='[NAME]',text="This is a simple hero section to welcome users to the website. It includes a title and a brief description to engage visitors."}) => {
    return (
        <header className="text-center py-20 px-4 bg-gray-900 text-white transition-colors duration-300">
            <h2 className="text-4xl font-bold mb-4">Hey, I'm {name}</h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-6">
                {text}
            </p>
            <div className="flex justify-center gap-4">
                <Link
                    to="/projects"
                    className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition-colors duration-300">
                    View Projects
                </Link>
                <Link
                    to="/contact"
                    className="bg-gray-700 hover:bg-gray-800 text-white font-semibold py-2 px-4 rounded transition-colors duration-300">
                    Contact Me
                </Link>
            </div>
        </header>
    );
};

export default Heo;
