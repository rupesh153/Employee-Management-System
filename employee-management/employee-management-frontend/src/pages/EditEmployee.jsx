import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";

function EditEmployee() {

    const { id } = useParams();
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

    useEffect(() => {

        api.get(`/employees/${id}`)
            .then(response => {
                setEmployee(response.data);
            })
            .catch(error => {
                console.error(error);
                alert("Employee not found");
                navigate("/employees");
            });

    }, [id, navigate]);

    function handleChange(e) {

        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            await api.put(`/employees/${id}`, {
                ...employee,
                salary: Number(employee.salary)
            });

            alert("Employee updated successfully");

            navigate("/employees");

        } catch (error) {

            alert(error.response?.data?.message || "Update failed");
        }
    }

    return (

        <>
            <Navbar />

            <div className="form-container">

                <h2>Edit Employee</h2>

                <form onSubmit={handleSubmit}>

                    {[
                        ["firstName", "First Name"],
                        ["lastName", "Last Name"],
                        ["email", "Email"],
                        ["phone", "Phone"],
                        ["department", "Department"],
                        ["designation", "Designation"],
                        ["salary", "Salary"]
                    ].map(([name, label]) => (

                        <input
                            key={name}
                            name={name}
                            type={name === "salary" ? "number" :
                                  name === "email" ? "email" : "text"}
                            placeholder={label}
                            value={employee[name] ?? ""}
                            onChange={handleChange}
                            required={["firstName", "lastName", "email", "salary"].includes(name)}
                        />

                    ))}

                    <button type="submit">
                        Update Employee
                    </button>

                </form>

            </div>
        </>
    );
}

export default EditEmployee;