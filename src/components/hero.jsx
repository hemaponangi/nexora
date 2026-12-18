function Hero(){
    return(
        <div className="heropreview">
            <div className="hero">
                <h1>Your Work. Your Progress. Your Mission.</h1>
                <p>Nexora helps you manage your projects, stay organized, and complete your tasks on time.</p>
                <a href="/login" className="getstarted">Get Started</a>
            </div>
            <div className="preview">
                <div className="productcard">
                    <div className="previewheader">
                        <h2>Nexora</h2>
                    </div>
                    <div className="taskpreview">
                        <h3>Complete Homepage</h3>
                        <span className="priority">★★★ HIGH</span><br/>
                        <span className="deadline">📅 Due Tomorrow</span>
                    </div>
                </div>
                <div className="smartalert"></div>
                <div className="assistantpreview">
                    <span>Nexora Assistant</span>
                    <p>Would you like help planning this task?</p>
                    <a className="plantask">plantask</a>
                </div>
            </div>
        </div>
    );
}
export default Hero;