
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";

function EmployeeList() {

    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    // Load all employees
    async function loadEmployees() {

        try {
            setLoading(true);
            setErrorMessage("");

            const response = await api.get("/employees");

            setEmployees(response.data);

        } catch (error) {

            console.error("Error loading employees:", error);

            setErrorMessage("Failed to load employees.");

        } finally {
            setLoading(false);
        }
    }

    // Load employees when component starts
   useEffect(() => {

    let ignore = false;

    async function fetchEmployees() {

        try {
            setLoading(true);
            setErrorMessage("");

            const response = await api.get("/employees");

            if (!ignore) {
                setEmployees(response.data);
            }

        } catch (error) {

            console.error("Error loading employees:", error);

            if (!ignore) {
                setErrorMessage("Failed to load employees.");
            }

        } finally {

            if (!ignore) {
                setLoading(false);
            }

        }
    }

    fetchEmployees();

    return () => {
        ignore = true;
    };

}, []);

    // Delete employee
    async function deleteEmployee(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await api.delete(`/employees/${id}`);

            alert("Employee deleted successfully!");

            loadEmployees();

        } catch (error) {

            console.error("Delete employee error:", error);

            alert("Failed to delete employee.");

        }
    }

    // Search employee
    async function searchEmployee() {

        if (search.trim() === "") {
            loadEmployees();
            return;
        }

        try {

            setLoading(true);
            setErrorMessage("");

            const response = await api.get(
                `/employees/search?name=${encodeURIComponent(search.trim())}`
            );

            setEmployees(response.data);

        } catch (error) {

            console.error("Search employee error:", error);

            setErrorMessage("Failed to search employees.");

        } finally {
            setLoading(false);
        }
    }

    // Reset search
    function resetSearch() {

        setSearch("");
        loadEmployees();

    }

    return (

        <>
            <Navbar />

            <div className="container">

                <h2>Employee Management</h2>

                {/* Search Toolbar */}

                <div className="toolbar">

                    <input
                        type="text"
                        placeholder="Search employee by name"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                searchEmployee();
                            }
                        }}
                    />

                    <button onClick={searchEmployee}>
                        Search
                    </button>

                    <button onClick={resetSearch}>
                        Reset
                    </button>

                    <Link to="/add-employee">
                        <button>Add Employee</button>
                    </Link>

                </div>

                {/* Loading Message */}

                {loading && <p>Loading employees...</p>}

                {/* Error Message */}

                {errorMessage && (
                    <p style={{ color: "red" }}>
                        {errorMessage}
                    </p>
                )}

                {/* Employee Table */}

                {!loading && (

                    <table>

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Department</th>
                                <th>Designation</th>
                                <th>Salary</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {employees.map((employee) => (

                                <tr key={employee.id}>

                                    <td>{employee.id}</td>

                                    <td>
                                        {employee.firstName} {employee.lastName}
                                    </td>

                                    <td>{employee.email}</td>

                                    <td>{employee.department}</td>

                                    <td>{employee.designation}</td>

                                    <td>{employee.salary}</td>

                                    <td>

                                        <Link to={`/edit-employee/${employee.id}`}>
                                            <button>Edit</button>
                                        </Link>

                                        <button
                                            onClick={() => deleteEmployee(employee.id)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                )}

                {/* Empty Employee Message */}

                {!loading && employees.length === 0 && !errorMessage && (
                    <p>No employees found.</p>
                )}

            </div>
        </>

    );
}

export default EmployeeList;
