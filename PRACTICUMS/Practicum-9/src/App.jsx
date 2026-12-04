import "./App.css";
import MainComponent from "./components/mainComponent";
import UserProvider from "./components/userProvider/index";

function App() {
  return (
    <UserProvider>
      <MainComponent />
    </UserProvider>
  );
}

export default App;
