import { NavLink } from "react-router-dom";

const Navbar = () => {
  const user = null;

  const navLinks = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `font-semibold text-lg ${isActive ? "underline" : ""}`
          }
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/donation-campaigns"
          className={({ isActive }) =>
            `font-semibold text-lg ${isActive ? "underline" : ""}`
          }
        >
          Donation Campaigns
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/how-to-help"
          className={({ isActive }) =>
            `font-semibold text-lg ${isActive ? "underline" : ""}`
          }
        >
          How to Help
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `font-semibold text-lg ${isActive ? "underline" : ""}`
          }
        >
          Dashboard
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-white text-black shadow-lg">
      <div className="navbar-start">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            {/* Hamburger menu icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-white rounded-box w-52 text-black font-semibold text-lg"
          >
            {navLinks}
          </ul>
        </div>
        <NavLink
          to="/"
          className="btn btn-ghost normal-case text-2xl text-black font-semibold"
        >
          Ushno Daan
        </NavLink>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-2">{navLinks}</ul>
      </div>
      <div className="navbar-end">
        {user ? (
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                <img src={user.photoURL} alt="User Profile" />
              </div>
            </label>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-white rounded-box w-52 text-black font-semibold text-lg"
            >
              <li>
                <button>Logout</button>
              </li>
            </ul>
          </div>
        ) : (
          <NavLink
            to="/login"
            className="btn bg-black text-white hover:bg-gray-800 text-lg font-semibold"
          >
            Login
          </NavLink>
        )}
      </div>
    </div>
  );
};

export default Navbar;
