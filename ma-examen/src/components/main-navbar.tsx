import { NavLink } from "react-router";

type NavItem = {
  to: string
  label: string
  end?: boolean
}

const navItems: NavItem[] = [
  { to: "/", label: "Página Principal", end: true },
  { to: "/stats", label: "Estadísticas" },
];

const getNavClass = (isActive: boolean) =>
  `nav-link p-2 ${isActive ? "active bg-secondary" : "text-secondary"}`

const getNavStyle = (isActive: boolean) => ({
  color: isActive ? "white" : "black",
})

const MainNavbar = () => {
  return (
    <nav>
      <ul className="nav nav-underline">
        {navItems.map(({ to, label, end }, index) => (
          <li
            className="nav-item"
            key={index}
          >
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) => getNavClass(isActive)}
              style={({ isActive }) => getNavStyle(isActive)}
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default MainNavbar
