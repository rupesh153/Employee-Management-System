import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    async function handleRegister(e) {

        e.preventDefault();

        try {

            const response = await api.post("/auth/register", {
                username,
                password
            });

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("username", response.data.username);

            alert("Registration successful");

            navigate("/dashboard");

        } catch (error) {

            alert(error.response?.data?.message || "Registration failed");
        }
    }

    return (

        <div className="auth-container">

            <form className="auth-card" onSubmit={handleRegister}>

                <h2>Employee Management</h2>

                <h3>Create Account</h3>

                <input
                    type="text"
                    placeholder="Enter Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={6}
                    required
                />

                <button type="submit">
                    Register
                </button>

                <p>
                    Already have an account?
                    <Link to="/"> Login</Link>
                </p>

            </form>

        </div>
    );
}

export default Register;