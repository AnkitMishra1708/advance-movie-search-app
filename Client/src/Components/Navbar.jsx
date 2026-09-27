import React, { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  Home,
  Heart,
  Bookmark,
  MessageSquare,
  User,
  LogOut,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { FetchCurrentUser, FetchLogoutUser } from "../Helper/FetchCurrentUser";
import { Toaster, toast } from "react-hot-toast";
import SearchBar from "./SearchBar.jsx";

const Navbar = () => {
  const navigate = useNavigate();
  const [openProfile, setOpenProfile] = useState(false);
  const dropdownRef = useRef(null);
  const sidebarRef = useRef(null);
  const [user, setUser] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    async function currentUser() {
      const userdata = await FetchCurrentUser();
      setUser(userdata);
    }
    currentUser();
  }, []);

  const logout = async () => {
    setMobileMenu(false);
    await FetchLogoutUser();
    setTimeout(() => {
      toast.success("User logged out Successfully!");
      navigate("/login");
    }, 700);
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenProfile(false);
      }
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target) &&
        !event.target.closest(".menu-toggle-btn")
      ) {
        setMobileMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleRefresh = () => {
    window.location.reload();
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-4 px-4 py-3 rounded-xl transition font-medium ${
      isActive
        ? "bg-green-500/10 text-green-400"
        : "text-zinc-300 hover:bg-zinc-900 hover:text-white"
    }`;

  return (
    <>
      <Toaster />

      <div className="bg-black sticky top-0 z-50">
        <nav className="w-full text-white bg-black/70 backdrop-blur-md border-b border-zinc-800 shadow-xl px-4 md:px-6 py-4">
          <div className="flex justify-between items-center">
            <h1
              onClick={handleRefresh}
              className="text-xl md:text-2xl font-bold cursor-pointer text-green-400 hover:text-green-300 transition"
            >
              PotatoFilms
            </h1>

            <div className="hidden md:flex flex-1 justify-center px-12">
              <div className="w-full max-w-md">
                <SearchBar />
              </div>
            </div>

            <div className="hidden md:flex items-center font-medium gap-6">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "text-green-400 font-semibold"
                    : "text-gray-300 hover:text-white transition"
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/favourite-list"
                className={({ isActive }) =>
                  isActive
                    ? "text-green-400 font-semibold"
                    : "text-gray-300 hover:text-white transition"
                }
              >
                FavouriteList
              </NavLink>
              <NavLink
                to="/watch-list"
                className={({ isActive }) =>
                  isActive
                    ? "text-green-400 font-semibold"
                    : "text-gray-300 hover:text-white transition"
                }
              >
                WatchList
              </NavLink>
              <NavLink
                to="/reviews"
                className={({ isActive }) =>
                  isActive
                    ? "text-green-400 font-semibold"
                    : "text-gray-300 hover:text-white transition"
                }
              >
                Reviews
              </NavLink>

              <div className="relative cursor-pointer" ref={dropdownRef}>
                <div
                  onClick={() => setOpenProfile(!openProfile)}
                  className="w-10 h-10 bg-green-500 hover:bg-green-600 transition text-white flex items-center justify-center rounded-full font-bold shadow-md shadow-green-500/20"
                >
                  {user?.fullName?.charAt(0).toUpperCase() || "U"}
                </div>

                {openProfile && (
                  <div className="absolute right-0 mt-3 w-48 bg-zinc-900 rounded-xl shadow-2xl border border-zinc-800 overflow-hidden py-1 z-50">
                    <div className="px-4 py-2 border-b border-zinc-800">
                      <p className="text-xs text-zinc-400 truncate">
                        Logged in as
                      </p>
                      <p className="text-sm font-semibold text-zinc-200 truncate">
                        {user?.fullName || "User"}
                      </p>
                    </div>
                    <NavLink
                      to="/profile-page"
                      onClick={() => setOpenProfile(false)}
                    >
                      <button className="w-full text-left px-4 py-2.5 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white transition flex items-center gap-2">
                        <User size={16} /> Profile
                      </button>
                    </NavLink>
                    <button
                      onClick={logout}
                      className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 transition border-t border-zinc-800 flex items-center gap-2"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                )}
              </div>
            </div>

            <button
              className="md:hidden p-1 menu-toggle-btn text-zinc-300 hover:text-white transition"
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              {mobileMenu ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

          <div className="mt-3 md:hidden">
            <SearchBar />
          </div>
        </nav>
      </div>

      {mobileMenu && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300"
          onClick={() => setMobileMenu(false)}
        />
      )}

      <div
        ref={sidebarRef}
        className={`fixed top-0 right-0 h-full w-[280px] bg-[#0f0f0f] border-l border-zinc-800 z-50 p-6 flex flex-col shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          mobileMenu ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between pb-6 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 text-white flex items-center justify-center rounded-full font-bold">
              {user?.fullName?.charAt(0).toUpperCase() || "U"}
            </div>
            <div className="max-w-[150px]">
              <p className="text-sm font-bold text-white truncate">
                {user?.fullName || "Welcome!"}
              </p>
              <p className="text-xs text-zinc-400 truncate">
                {user?.email || "Movie Fan"}
              </p>
            </div>
          </div>
          <button
            onClick={() => setMobileMenu(false)}
            className="p-1 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition"
          >
            <X size={22} />
          </button>
        </div>

        <div className="flex flex-col gap-2 mt-6 flex-1">
          <NavLink
            to="/"
            onClick={() => setMobileMenu(false)}
            className={navLinkClass}
          >
            <Home size={20} /> Home
          </NavLink>
          <NavLink
            to="/favourite-list"
            onClick={() => setMobileMenu(false)}
            className={navLinkClass}
          >
            <Heart size={20} /> FavouriteList
          </NavLink>
          <NavLink
            to="/watch-list"
            onClick={() => setMobileMenu(false)}
            className={navLinkClass}
          >
            <Bookmark size={20} /> WatchList
          </NavLink>
          <NavLink
            to="/reviews"
            onClick={() => setMobileMenu(false)}
            className={navLinkClass}
          >
            <MessageSquare size={20} /> Reviews
          </NavLink>
          <NavLink
            to="/profile-page"
            onClick={() => setMobileMenu(false)}
            className={navLinkClass}
          >
            <User size={20} /> Profile
          </NavLink>
        </div>

        {/* Logout pinned at the bottom, calls logout() directly instead of navigating */}
        <button
          onClick={logout}
          className="flex items-center gap-4 px-4 py-3 rounded-xl font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition border-t border-zinc-800 mt-2"
        >
          <LogOut size={20} /> Logout
        </button>
      </div>
    </>
  );
};

export default Navbar;
