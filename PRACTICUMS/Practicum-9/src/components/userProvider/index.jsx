import { useState } from "react";
import UserContext from "../../context/index";

function UserProvider({ children }) {
  const [isRegistered, setIsRegistered] = useState(false);
  const [userData, setUserData] = useState({});

  const loginUser = (data) => {
    setUserData(data);
    setIsRegistered(true);
  };

  const logoutUser = () => {
    setIsRegistered(false);
    setUserData({});
  };

  return (
    <UserContext.Provider
      value={{ isRegistered, userData, setIsRegistered, setUserData }}
    >
      {children}
    </UserContext.Provider>
  );
}

export default UserProvider;
