import { useState } from "react";
function Signup(){
     function handlesubmit(e){
            e.preventDefault();
            if(!name || !email || !password || !confirmpassword){
                alert("please fill in all fields");
                return;
            }
            if(password!==confirmpassword){
                alert("passwords do not match");
                return;
            }
            alert("Account created successfully!!");
        }
    const [name,setname]=useState("");
    const [email,setemail]=useState("");
    const [password,setpassword]=useState("");
    const [confirmpassword,setconfirmpassword]=useState("");
    return(
        <div>
            <div className="signuppage">
                <div className="signupcard">
                    
                    <h1>Create your Account</h1>
                    <p>Join Nexora and start managing your work</p>
                    <form onSubmit={handlesubmit}>
                    <div className="formGroup">
                        <label>Full Name</label>
                        <input type="text" placeholder="enter your name" value={name} onChange={(e)=>setname(e.target.value)}/>
                    </div>
                    <div className="formGroup">
                        <label>Email</label>
                        <input type="email" placeholder="enter your email" value={email} onChange={(e)=>setemail(e.target.value)}/>
                    </div>
                    <div className="formGroup">
                        <label>password</label>
                        <input type="password" placeholder="enter your password" value={password} onChange={(e)=>setpassword(e.target.value)}/>
                    </div>
                    <div className="formGroup">
                        <label>Confirm Password</label>
                        <input type="password" placeholder="confirm password" value={confirmpassword} onChange={(e)=>setconfirmpassword(e.target.value)}/>
                    </div>
                    <button className="loginButton">create Account</button>
                    </form>
                    <p className="signupText">Already have an account? <a>login</a></p>
                    
                </div>
            </div>
        </div>
    );
}
export default Signup;