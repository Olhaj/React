import { useContext } from "react";
import { useForm } from "react-hook-from";
import UserContext from "../../context";

function RegistrationForm() {
  const { loginUser } = useContext(UserContext);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  return (
    <form onSubmit={handleSubmit(loginUser)}>
      <div>
        <label>Login:</label>
        <input
          {...register("login", {
            required: { value: true, message: "Login is required!" },
          })}
        />
        {errors.login && <p>{errors.login.message}</p>}
      </div>
      <div>
        <label>Email:</label>
        <input
          {...register("email", {
            required: { value: true, message: "Email is required!" },
            pattern: /^\S+@\S+\.\S+$/,
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}
      </div>
      <div>
        <label>Password:</label>
        <input
          {...register("password", {
            required: { value: true, message: "Password is required!" },
            minLength: 6,
          })}
        />
        {errors.password && <p>{errors.password.message}</p>}
      </div>
      <button type="submit">Register</button>
    </form>
  );
}

export default RegistrationForm;
