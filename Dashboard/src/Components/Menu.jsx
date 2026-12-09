import { useEffect, useRef, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import "./Menu.css";

const navigationLinks = [
    { label: "Dashboard", path: "/" },
    { label: "Orders", path: "/Order" },
    { label: "Holdings", path: "/Holdings" },
    { label: "Positions", path: "/Positions" },
    { label: "Funds", path: "/funds" },
    { label: "Apps", path: "/App" },
];

const getInitials = (name) => {
    if (!name || typeof name !== "string") return "ZU";
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
        return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return parts[0].slice(0, 2).toUpperCase() || "ZU";
};

export default function Menu({ user }) {
    const [isProfileDropDown, setIsProfileDropDown] = useState(false);
    const profileRef = useRef(null);

    useEffect(() => {
        if (!isProfileDropDown) return;

        const handleClickOutside = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setIsProfileDropDown(false);
            }
        };

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setIsProfileDropDown(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [isProfileDropDown]);

    const displayName = user?.username || "User Name";
    const displayEmail = user?.email || "user@example.com";
    const initials = getInitials(user?.username);

    return (
        <div className="menu-container">

            {/* Logo */}
            <Link to="/" className="brand-logo">
                <img src="/logo.png" alt="Stock Trading Logo" />
            </Link>

            {/* Navigation */}
            <div className="menus">

                <nav className="navigation">
                    {navigationLinks.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/"}
                            className={({ isActive }) =>
                                isActive ? "menu selected" : "menu"
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                {/* User Profile */}
                <div className="profile-wrapper" ref={profileRef}>

                    <button
                        type="button"
                        className="profile"
                        aria-expanded={isProfileDropDown}
                        aria-haspopup="menu"
                        onClick={() =>
                            setIsProfileDropDown(!isProfileDropDown)
                        }
                    >
                        <span className="avatar">{initials}</span>

                        <span className="username">{user?.username || "USERID"}</span>

                        <span className="profile-arrow">
                            {isProfileDropDown ? "▲" : "▼"}
                        </span>
                    </button>

                    {isProfileDropDown && (
                        <div className="profile-dropdown">

                            <div className="dropdown-user">
                                <span className="avatar">{initials}</span>

                                <div>
                                    <p className="dropdown-name">
                                        {displayName}
                                    </p>

                                    <p className="dropdown-email">
                                        {displayEmail}
                                    </p>
                                </div>
                            </div>

                            <hr />

                            <Link
                                to="/"
                                onClick={() => setIsProfileDropDown(false)}
                            >
                                Dashboard
                            </Link>

                            <Link
                                to="/funds"
                                onClick={() => setIsProfileDropDown(false)}
                            >
                                Manage Funds
                            </Link>

                            <Link
                                to="/logout"
                                onClick={() => setIsProfileDropDown(false)}
                            >
                                Logout
                            </Link>

                        </div>
                    )}

                </div>

            </div>
        </div>
    );
}
