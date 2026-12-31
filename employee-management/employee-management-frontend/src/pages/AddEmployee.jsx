import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";

function AddEmployee() {

    const navigate = useNavigate();

    const [employee, setEmployee] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        department: "",
        designation: "",
        salary: ""
    });

    function handleChange(e) {

        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            await api.post("/employees", {
                ...employee,
                salary: Number(employee.salary)
            });

            alert("Employee added successfully");

            navigate("/employees");

        } catch (error) {

            alert(error.response?.data?.message || "Unable to add employee");
        }
    }

    return (

        <>
            <Navbar />

            <div className="form-container">

                <h2>Add Employee</h2>

                <form onSubmit={handleSubmit}>

                    <input
                        name="firstName"
                        placeholder="First Name"
                        value={employee.firstName}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="lastName"
                        placeholder="Last Name"
                        value={employee.lastName}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        value={employee.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="phone"
                        placeholder="Phone"
                        value={employee.phone}
                        onChange={handleChange}
                    />

                    <input
                        name="department"
                        placeholder="Department"
                        value={employee.department}
                        onChange={handleChange}
                    />

                    <input
                        name="designation"
                        placeholder="Designation"
                        value={employee.designation}
                        onChange={handleChange}
                    />

                    <input
                        name="salary"
                        type="number"
                        placeholder="Salary"
                        min="0"
                        value={employee.salary}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        Save Employee
                    </button>

                </form>

            </div>
        </>
    );
}

export default AddEmployee;