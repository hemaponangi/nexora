function Settings(){
    return(
        <div className="settingspage">
            <h1>settings</h1>
            <p>manage your profile and application preferences.</p>
            <div className="settingssection">
                <h2>Profile</h2>
                <div className="profileinfo">
                    <div className="profileavatar">US</div>
                    <div>
                        <h3>Users</h3>
                        <p>user@nnexora.com</p>
                    </div>
                </div>
            </div>
            <div className="settingssection">
                <h2>preferences</h2>
                <div className="settingitem">
                    <div>
                        <h3>Email Notifications</h3>
                        <p>Receive updates about your tasks and projects.</p>
                    </div>
                    <input type="checkbox" defaultChecked/>
                </div>
                <div className="settingitem">
                    <div>
                        <h3>Darkmode</h3>
                        <p>Use Nexoras dark interface.</p>
                    </div>
                    <input type="checkbox" defaultChecked/>
                </div>
            </div>
        </div>
    );
}
export default Settings;