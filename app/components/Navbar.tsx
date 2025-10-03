import {useState} from "react";
import {NavLink} from "react-router";
import {FaLaptop, FaTimes, FaBars} from "react-icons/fa";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const base = 'transition hover:text-blue-400';
    const active = 'text-blue-400 font-semibold';
    return (
        <nav className="bg-gray-800 border-b border-gray-700 shadow-md sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                <NavLink
                    to="/"
                    className="flex items-center gap-2 text-lg font-bold text-blue-300">
                    <FaLaptop className="text-blue-400 text-xl"/>
                    <span>The Friendly Developer</span>
                </NavLink>

                <div className="hidden md:flex items-center gap-6">
                    <div className="space-x-4 text-sm text-gray-300">
                        <NavLink to='/' className={({isActive}) => isActive ? active : base}>Home</NavLink>
                        <NavLink to='/projects' className={({isActive}) => isActive ? active : base}>Projects</NavLink>
                        <NavLink to='/blog' className={({isActive}) => isActive ? active : base}>Blog</NavLink>
                        <NavLink to='/about' className={({isActive}) => isActive ? active : base}>About</NavLink>
                        <NavLink to='/contact' className={({isActive}) => isActive ? active : base}>Contact</NavLink>
                    </div>
                </div>

                <div className="md:hidden flex items-center gap-4">
                    <button onClick={() => setMenuOpen(!menuOpen)} className="text-blue-400 text-xl cursor-pointer" title="Menu">
                        {menuOpen ? <FaTimes/> : <FaBars/>}
                    </button>
                </div>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div className="absolute top-full left-0 w-full bg-gray-800 border-t border-gray-700 shadow-md md:hidden">
                        <div className="flex flex-col items-center gap-4 py-4 text-sm text-gray-300">
                            <NavLink onClick={() => setMenuOpen(false)} to='/' className={({isActive}) => isActive ? active : base}>Home</NavLink>
                            <NavLink onClick={() => setMenuOpen(false)} to='/projects' className={({isActive}) => isActive ? active : base}>Projects</NavLink>
                            <NavLink onClick={() => setMenuOpen(false)} to='/blog' className={({isActive}) => isActive ? active : base}>Blog</NavLink>
                            <NavLink onClick={() => setMenuOpen(false)} to='/about' className={({isActive}) => isActive ? active : base}>About</NavLink>
                            <NavLink onClick={() => setMenuOpen(false)} to='/contact' className={({isActive}) => isActive ? active : base}>Contact</NavLink>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
