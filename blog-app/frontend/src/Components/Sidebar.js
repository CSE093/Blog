import { NavLink } from "react-router-dom";

const Sidebar = ({ role }) => {
  const links =
    role === "admin"
      ? [
          { to: "/admin/dashboard", label: "Dashboard" },
          { to: "/admin/users", label: "Users" },
          { to: "/admin/blogs", label: "Blogs" },
          { to: "/admin/categories", label: "Categories" }
        ]
      : [
          { to: "/dashboard", label: "Dashboard" },
          { to: "/profile", label: "Profile" },
          { to: "/create-blog", label: "Create Blog" },
          { to: "/my-blogs", label: "My Blogs" }
        ];

  return (
    <aside className="sidebar">
      {links.map((link) => (
        <NavLink key={link.to} to={link.to}>
          {link.label}
        </NavLink>
      ))}
    </aside>
  );
};

export default Sidebar;
