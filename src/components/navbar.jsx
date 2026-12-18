function Navbar(){
    return(
        <div className="navbar">
        <span className="logotext">NEXORA</span>
        <div className="ls">
            <a className="login" href="/login">Login</a>
        <a className="signup" href="/signup">Sign up</a>
        </div>
        
        </div>
    );
}
export default Navbar;