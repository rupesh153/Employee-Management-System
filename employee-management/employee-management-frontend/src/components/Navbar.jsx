import { useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    function logout() {

        localStorage.removeItem("token");
        localStorage.removeItem("username");

        navigate("/");
    }

    return (

        <nav className="navbar">

            <h2>Employee Management System</h2>

            <div>
                <span>
                    Welcome, {localStorage.getItem("username")}
                </span>

                <button onClick={logout}>
                    Logout
                </button>
            </div>

        </nav>
    );
}

export default Navbar;