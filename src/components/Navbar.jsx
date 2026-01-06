import { NavLink } from "react-router-dom";

const Navbar = () => {
    return (
        <div className="bg-gray-200 sm:p-4 shadow-2xl p-1">
            <nav className="flex text-xs sm:text-base gap-3 sm:gap-5">
                
                <NavLink
                    to="/add"
                    className={({ isActive }) =>
                        isActive
                            ? "text-white bg-red-400 px-2 py-2 sm:px-3 sm:py-2 rounded text-center"
                            : "text-gray-700 hover:text-red-400 px-3 py-2 text-center"
                    }
                >
                    Add Coffee
                </NavLink>

                <NavLink
                    to="/collection"
                    className={({ isActive }) =>
                        isActive
                            ? "text-white bg-red-400 px-2 py-2 sm:px-3 sm:py-2 rounded text-center"
                            : "text-gray-700 hover:text-red-400 px-3 py-2 text-center"
                    }
                >
                    Collection
                </NavLink>

                <NavLink
                    to="/users"
                    className={({ isActive }) =>
                        isActive
                            ? "text-white bg-red-400 px-2 py-2 sm:px-3 sm:py-2 rounded text-center"
                            : "text-gray-700 hover:text-red-400 px-3 py-2 text-center"
                    }
                >
                    Users
                </NavLink>

                <NavLink
                    to="/signup"
                    className={({ isActive }) =>
                        isActive
                            ? "text-white bg-red-400 px-3 py-2 rounded text-center"
                            : "text-gray-700 hover:text-red-400 px-3 py-2 text-center"
                    }
                >
                    Sign Up
                </NavLink>

            </nav>
        </div>
    );
};

export default Navbar;
