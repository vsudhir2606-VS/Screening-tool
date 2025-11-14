import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { HomeIcon, UserGroupIcon, ShieldExclamationIcon, ChatBubbleLeftRightIcon, GlobeAltIcon, Cog6ToothIcon, CheckBadgeIcon } from './icons';
import { AuthContext } from '../context/AuthContext';

const Header: React.FC = () => {
  const authContext = useContext(AuthContext);

  if (!authContext) {
    return null; // or a loading state
  }

  const { currentUser, logout } = authContext;

  const linkClass = "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors";
  const activeLinkClass = "bg-indigo-700 text-white";
  const inactiveLinkClass = "text-slate-300 hover:bg-slate-700 hover:text-white";

  const navLinks = [
    { to: "/", icon: <HomeIcon />, label: "Home" },
    { to: "/customers", icon: <UserGroupIcon />, label: "Customers" },
    { to: "/rpl", icon: <ShieldExclamationIcon />, label: "RPL" },
    { to: "/comments", icon: <ChatBubbleLeftRightIcon />, label: "Comments" },
    { to: "/countries", icon: <GlobeAltIcon />, label: "Countries" },
    { to: "/aprv", icon: <CheckBadgeIcon />, label: "APRV" },
    { to: "/settings", icon: <Cog6ToothIcon />, label: "Settings" },
  ];

  return (
    <header className="bg-slate-800 shadow-md sticky top-0 z-40">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 text-white font-bold text-lg">
              Screening Tool
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {navLinks.map(link => (
                  <NavLink key={link.to} to={link.to} className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : inactiveLinkClass}`}>
                    {link.icon}
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6">
              {currentUser && (
                <div className="flex items-center gap-4">
                  <span className="text-slate-300 text-sm">Welcome, <span className="font-bold text-white">{currentUser.username}</span></span>
                  <button
                    onClick={logout}
                    className="px-3 py-2 bg-slate-700 text-sm text-white rounded-md hover:bg-indigo-600 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;