import { NavLink } from "react-router-dom";

function NavLinkRoute() {
  const navMenu = [
    { id: 1, name: "Home", path: "/" },
    { id: 2, name: "About", path: "/about" },
  ];

  return (
    <nav>
      {navMenu.map(({ id, name, path }) => {
        return (
          <NavLink
            key={id}
            style={({ isActive }) => {
              return {
                color: isActive ? "yellow" : "blue",
              };
            }}
            to={path}
          >
            {name}
          </NavLink>
        );
      })}
    </nav>
  );
}

export default NavLinkRoute;
