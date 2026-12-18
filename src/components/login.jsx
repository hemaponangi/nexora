import { useState } from "react";
function Login() {
    function handleSubmit(e){
        e.preventDefault();
        if(!email || !password){
            alert("please enter both email and password");
            return;
        }
        console.log(email);
        console.log(password);
        setmessage("Login Successful!")
    }
    const[email,setEmail]=useState("");
    const[password, setPassword]=useState("");
    const[message, setmessage]=useState("");
    return (
        
        <div className="loginPage">
            <div className="loginCard">
                <h1>Welcome back</h1>
                <p>Sign in to continue to Nexora</p>
                <form onSubmit={handleSubmit}>
                <div className="formGroup">
                    <label>Email</label>
                    <input type="email" placeholder="Enter your email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                </div>
                <div className="formGroup">
                    <label>Password</label>
                    <input type="password" placeholder="Enter your password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
                </div>
                <button className="loginButton">Login</button>
                {message && <p className="loginmessage">{message}</p>}
                </form>
                <p className="signupText">Don't have an account? <a>Sign Up</a></p>
            </div>
        </div>
    );
}

export default Login;
