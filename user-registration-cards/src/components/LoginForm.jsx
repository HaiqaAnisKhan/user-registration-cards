import { useState } from "react";
import "./LoginForm.css";
//LoginForm component receives a prop 'onAddUser' to handle adding the user
export function LoginForm({ onAddUser }){
    const [email,setEmail] = useState(''); //Stores email input
    const [password,setPassword] = useState(''); //Stores password input
    const [name,setName] = useState(''); // Stores name input
    const [errors,setErrors] = useState({}); // Stores validation errors
    const [designation, setDesignation] = useState(''); // Stores designation input
    const [about, setAbout] = useState(''); // Stores about input

    function emailFun(event){
        setEmail(event.target.value); // Update email state with input value
    }
    function passwordFun(event){
        setPassword(event.target.value); // Update password state with input value
    }
    function nameFun(event){
        setName(event.target.value);
    }
    function validate(){
    const newErrors = {}; // Temporary object to store errors
   // to Validate name field
    if(!name){
      newErrors.name = "Name is required";
    } else if (name.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }
    //to Validate email field
    if (!email){
      newErrors.email = "Email is required";  // Email cannot be empty and regex check also required here
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email is invalid";
    }

    return newErrors;
    }
    function handleSubmit(event) {
        event.preventDefault(); // Prevent default form submission (page reload)
        const formErrors = validate();
        if (Object.keys(formErrors).length === 0) {
            // If no validation errors, call onAddUser prop with user data
            onAddUser({ name, email, password,designation, about });
            console.log("Form Submitted Successfully:");
            console.log("Name:", name);
            console.log("Email:", email);
            console.log("Password:", password);
            setName('');
            setEmail('');
            setPassword('');
            setDesignation('');
            setAbout('');
            setErrors({}); 
        } else {
            setErrors(formErrors);
        }
    }
    return(
        <form onSubmit={handleSubmit}>
           <h1 style={{ color: '#7a560e' }}>LOGIN FORM</h1>
            <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={nameFun}
            />
            {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
            <input 
            type="text"
            onChange={emailFun}
            placeholder="email@gmail.com"
            value={email}
            />
            {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
            <input
            type="password"
            onChange={passwordFun}
            placeholder="Enter Password"
            value={password}
            />
            <input
            type="text"
            placeholder="Enter Designation"
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            />
            <input
            type="text"
            placeholder="About yourself"
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            />
            <button type="submit">Login</button>
        </form>
    );
}