import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Dashboard() {

    const [employees, setEmployees] = useState([]);

    useEffect(() => {

        api.get("/employees")
            .then(response => {
                setEmployees(response.data);
            })
            .catch(error => {
                console.error("Error fetching employees", error);
            });

    }, []);

    const departments = new Set(
        employees.map(employee => employee.department)
    );

    return (

        <>
            <Navbar />

            <div className="dashboard">

                <h2>Dashboard</h2>

                <div className="stats">

                    <div className="stat-card">
                        <h3>Total Employees</h3>
                        <h1>{employees.length}</h1>
                    </div>

                    <div className="stat-card">
                        <h3>Departments</h3>
                        <h1>{departments.size}</h1>
                    </div>

                </div>

                <Link to="/employees">
                    <button>Manage Employees</button>
                </Link>

            </div>
        </>
    );
}

export default Dashboard;