import { Link, NavLink } from "react-router-dom";

function Nav() {
  const menu = [
    { id: 1, name: "Home", path: "/" },
    { id: 2, name: "About", path: "/about" },
    { id: 3, name: "Contacts", path: "/contacts" },
  ];

  return (
    <nav>
      {/* это куда мы должны отправить пользователя */}
      {/* <Link to="/">Home page</Link>
      <Link to="/about">About page</Link>
      <Link to="/contacts">Contacts page</Link> */}
      {/* что бы пользователь мог видеть где находиться пользователь */}
      {/* <NavLink
        style={({ isActive }) => {
          return {
            color: isActive ? "Red" : "blue",
          };
        }}
        to="/"
      >
        Home page
      </NavLink>
      <NavLink
        style={({ isActive }) => {
          return {
            color: isActive ? "Red" : "blue",
          };
        }}
        to="/about"
      >
        About page
      </NavLink>
      <NavLink
        style={({ isActive }) => {
          return {
            color: isActive ? "Red" : "blue",
          };
        }}
        to="/contacts"
      >
        Contacts page
      </NavLink> */}
      {menu.map(({ id, name, path }) => {
        return (
          <NavLink
            key={id}
            style={({ isActive }) => {
              return {
                color: isActive ? "Red" : "blue",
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

export default Nav;
