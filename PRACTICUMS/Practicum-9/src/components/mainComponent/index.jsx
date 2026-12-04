import { useContext } from "react";
import RegistrationForm from "../mainComponent/index";
import UserContext from "../../context/index";
import UserProfile from "../userProfile/index";

function MainComponent() {
  const { isRegistered } = useContext(UserContext);
  return <div>{isRegistered ? <UserProfile /> : <RegistrationForm />}</div>;
}

export default MainComponent;
