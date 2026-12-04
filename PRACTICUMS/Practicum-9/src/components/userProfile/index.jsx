import { useContext } from "react";
import UserContext from "../../context/index";

function UserProfile() {
  const { userData, logoutUser } = useContext(UserContext);

  return (
    <div>
      <h1>User Profile</h1>
      <p>Login: {userData.login}</p>
      <p>Email: {userData.email}</p>
      <button onClick={logoutUser}>Logout</button>
    </div>
  );
}

export default UserProfile;
