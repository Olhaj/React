// import "./App.css";
import { Routes, Route } from "react-router-dom";

// function App() {
//   // так мы находим сылку страницы
//   const page = window.location.pathname;
// // так мы не когда не делаем
//   return (
//     <div>
//       <nav>
//         <a href="/products">Products</a>
//         <a href="/main">Main</a>
//         <a href="/about">About</a>
//       </nav>
//       {page === "/products" ? (
//         <h1>Products Page</h1>
//       ) : page === "/main" ? (
//         <h1>Main Page</h1>
//       ) : page === "/about" ? (
//         <h1>About Page</h1>
//       ) : (
//         <h1>Home</h1>
//       )}
//     </div>
//   );
// }

// export default App;

// function App() {
// //так тоже не нужно делать так как много кода
//   const [mainPage, setMainPage] = useState(true);
//   const [aboutPage, setAboutPage] = useState(false);
//   const [productsPage, setProductsPage] = useState(false);
//   const [contactsPage, setContactsPage] = useState(false);

//   const goToMainPage = () => {
//     setMainPage(true);
//     setAboutPage(false);
//     setProductsPage(false);
//     setContactsPage(false);
//   };

//   const goToAboutPage = () => {
//     setMainPage(false);
//     setAboutPage(true);
//     setProductsPage(false);
//     setContactsPage(false);
//   };

//   const goToProductsPage = () => {
//     setMainPage(false);
//     setAboutPage(false);
//     setProductsPage(true);
//     setContactsPage(false);
//   };

//   const goToContactsPage = () => {
//     setMainPage(false);
//     setAboutPage(false);
//     setProductsPage(false);
//     setContactsPage(true);
//   };

//   return (
//     <div>
//       <nav>
//         <button onClick={goToMainPage}>Main</button>
//         <button onClick={goToAboutPage}>About</button>
//         <button onClick={goToProductsPage}>Products</button>
//         <button onClick={goToContactsPage}>Contacts</button>
//       </nav>

//       {mainPage ? (
//         <h1>Main Page</h1>
//       ) : aboutPage ? (
//         <h1>About Page</h1>
//       ) : productsPage ? (
//         <h1>Products Page</h1>
//       ) : contactsPage ? (
//         <h1>Contacts Page</h1>
//       ) : (
//         <h1>404 page</h1>
//       )}
//     </div>
//   );
// }

// export default App;

// import Home from "./pages/home/index";
// import About from "./pages/about/index";
// import Contacts from "./pages/contacts/index";
// import Nav from "./components/nav/index";
// import NotFoundPage from "./pages/notFoundPage/index";

// function App() {
//   const location = useLocation();

//   if (location.pathname === "/") {
//     document.title = "Home";
//   } else if (location.pathname === "/about") {
//     document.title = "About";
//   } else if (location.pathname === "/contacts") {
//     document.title = "Contacts";
//   } else {
//     document.title = "Not Found";
//   }

//   return (
//     <div>
//       <Nav />
//       {/* здесь передаем сыллки для перехода на страницы */}
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contacts" element={<Contacts />} />
//         <Route path="*" element={<NotFoundPage />} />
//       </Routes>
//     </div>
//   );
// }

// export default App;

import Home from "./components/home/index";
import About from "./components/about/index";
import NavLinkRoute from "./components/navLink";

function App() {
  return (
    <>
      <NavLinkRoute />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}

export default App;
