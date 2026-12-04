// import { useState } from "react";

// function RegistrationForm() {
//     const [userName, setUserName] = useState("");
//     const [errorMessage, setErrorMessage] = useState("");

//     function handleChange(event) {
//         setUserName(event.target.value);
//         if (userName < 2 || userName > 26) {
//             setErrorMessage("invalid username")
//         }
//     }
//   return (
//     <form>
//       <div>
//         <label>Username</label>
//         <input
//           value={userName}
//           type="text"
//           onChange={(e) => handleChange(e)}
//         />
//       </div>
//       <button type="submit">Register</button>
//     </form>
//   );
// }
// export default RegistrationForm;

// function RegistrationForm() {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm();

//   const registration = (data) => {
//     console.log("Registred!");
//     console.log(data);
//   };

//   return (
//     <form onSubmit={handleSubmit(registration)}>
//       <div>
//         <label>User name:</label>
//         <input
//           type="text"
//           {...register("username", {
//             required: { value: true, message: "User name us required:" },
//           })}
//         />
//         {errors.username && <p>{errors.username.message}</p>}
//       </div>
//       <button type="submit">Register</button>
//     </form>
//   );
// }
// export default RegistrationForm;

// Задание 1

import { useForm } from "react-hook-form";

// function RegistrationForm() {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isDirty, isValid },
//   } = useForm();

//   return (
//     <form style={{ maxHeight: "120px" }}>
//       <label htmlFor="name">Name:</label>
//       <input
//         id="name"
//         type="text"
//         placeholder="name"
//         {...register("name", { required: true })}
//       />

//       <label htmlFor="lastname">Last Name:</label>
//       <input
//         id="lastname"
//         type="text"
//         placeholder="Last Name"
//         {...register("lastname", { required: true })}
//       />
//       <div>
//         <p>{isDirty ? "Changes have been made" : "No changes yet"}</p>
//         <p>
//           {isValid ? "Form is complete" : "From is incomplete or has issues"}
//         </p>
//       </div>
//     </form>
//   );
// }
// export default RegistrationForm;

// function RegistrationForm() {
//   const {
//     register,
//     watch,
//     } = useForm();

// const selectdOption = watch("regOption")

//   return (
//     <form>
//           <select {...register("regOption")}>
//           <option value="personReg">person</option>
//               <option value="companyReg">company</option>
//           </select>
//           <input type="text" {...register("username")} placeholder="User Name" />
//           {selectdOption === "companyReg" && (
//               <input {...register("companyName")} placeholder="Company Name" />
//             )}
//     </form>
//   );
// }
// export default RegistrationForm;

const registrationFormValidation = {
  username: {
    required: { value: true, message: "User name is required!" },
    minLength: {
      value: 2,
      message: "User name should consist of at least two letter",
    },
    maxLength: {
      value: 32,
      message: "User name shouldn't consist of more then 32 letters",
    },
    pattern: {
      value: /^[A-Za-z]+$/i,
      message: "Invalid username",
    },
  },
  email: {
    required: {
      value: true,
      message: "Email is required!",
    },
    pattern: {
      value: /^[\w\-\\.]+@([\w-]+\.)+[\w-]{2,6}$/,
      message: "Invalid email",
    },
  },
};

function RegistrationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onSubmit" });

  const sendData = (data) => {
    console.log("Send data:", data);
  };

  return (
    <form onSubmit={handleSubmit(sendData)}>
      <label htmlFor="username">User Name</label>
      <input
        id="username"
        type="text"
        // {...register("username", {
        //   required: { value: true, message: "User name is required!" },
        //   minLength: {
        //     value: 2,
        //     message: "User name should consist of at least two letter",
        //   },
        //   maxLength: {
        //     value: 32,
        //     message: "User name shouldn't consist of more then 32 letters",
        //   },
        //   pattern: {
        //     value: /^[A-Za-z]+$/i,
        //     message: "Invalid username",
        //   },
        // })}
        {...register("username", registrationFormValidation.username)}
      />
      {errors.username && <p>{errors.username.message}</p>}

      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="text"
        // {...register("email", {
        //   required: {
        //     value: true,
        //     message: "Email is required!",
        //   },
        //   pattern: {
        //     value: /^[\w\-\.]+@([\w-]+\.)+[\w-]{2,6}$/,
        //     message: "Invalid email",
        //   },
        // })}
        {...register("email", registrationFormValidation.email)}
      />
      {errors.email && <p>{errors.email.message}</p>}
      <button type="submit">send</button>
    </form>
  );
}

export default RegistrationForm;

// import { useForm } from "react-hook-form";
// function RegistrationForm() {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm();
//   const validateUsername = (value) =>
//     value.includes("@") ? "Name shouldn't have @ symbol" : true;
//   return (
//     <form>
//       <input
//         type="text"
//         placeholder="User name"
//         {...register("username", {
//           required: true,
//           validate: validateUsername,
//         })}
//       />
//     </form>
//   );
// }
// export default RegistrationForm;
