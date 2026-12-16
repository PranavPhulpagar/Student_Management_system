import {
    useEffect,
    useState,
    forwardRef,
    useImperativeHandle
} from "react";

import {
    getAllStudents,
    deleteStudent,
    searchStudent
} from "../services/studentService";


const StudentTable = forwardRef(({ onEdit }, ref) => {

    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);


    // =========================================================
    // ROLE
    // =========================================================

    const role = localStorage.getItem("role");

    const isAdmin = role === "ADMIN";


    // =========================================================
    // LOAD STUDENTS
    // =========================================================

    const loadStudents = async () => {

        try {

            setLoading(true);

            const response = await getAllStudents();

            setStudents(response.data);

        } catch (error) {

            console.error(error);

            alert("Unable to load students.");

        } finally {

            setLoading(false);
        }
    };


    // =========================================================
    // INITIAL LOAD
    // =========================================================

    useEffect(() => {

        loadStudents();

    }, []);


    // =========================================================
    // EXPOSE REFRESH METHOD
    // =========================================================

    useImperativeHandle(ref, () => ({

        refreshStudents() {
            loadStudents();
        }

    }));


    // =========================================================
    // SEARCH
    // =========================================================

    const handleSearch = async () => {

        if (!search.trim()) {

            loadStudents();

            return;
        }

        try {

            setLoading(true);

            const response =
                await searchStudent(search);

            setStudents(response.data);

        } catch (error) {

            console.error(error);

            alert("Unable to search students.");

        } finally {

            setLoading(false);
        }
    };


    // =========================================================
    // DELETE
    // =========================================================

    const handleDelete = async (id) => {

        if (!isAdmin) {
            return;
        }


        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );


        if (!confirmDelete) {
            return;
        }


        try {

            await deleteStudent(id);

            alert("Student deleted successfully!");

            loadStudents();

        } catch (error) {

            console.error(error);

            if (error.response?.status === 403) {

                alert(
                    "Access denied. Only ADMIN can delete students."
                );

            } else {

                alert("Unable to delete student.");
            }
        }
    };


    return (

        <div className="card shadow mt-4">

            <div className="card-body">


                {/* HEADER */}

                <div className="d-flex justify-content-between align-items-center mb-3">

                    <h4 className="mb-0">
                        Students
                    </h4>


                    {/* SEARCH */}

                    <div className="d-flex">

                        <input
                            type="text"
                            className="form-control me-2"
                            placeholder="Search by name..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }

                            onKeyDown={(e) => {

                                if (e.key === "Enter") {
                                    handleSearch();
                                }

                            }}
                        />


                        <button
                            className="btn btn-primary"
                            onClick={handleSearch}
                        >
                            Search
                        </button>

                    </div>

                </div>


                {/* TABLE */}

                <div className="table-responsive">

                    <table className="table table-bordered table-hover align-middle">

                        <thead className="table-dark">

                            <tr>

                                <th>ID</th>

                                <th>Name</th>

                                <th>Age</th>

                                <th>Actions</th>

                            </tr>

                        </thead>


                        <tbody>


                            {/* LOADING */}

                            {loading ? (

                                <tr>

                                    <td
                                        colSpan="4"
                                        className="text-center py-4"
                                    >

                                        <div
                                            className="spinner-border text-primary"
                                            role="status"
                                        ></div>

                                        <div className="mt-2">
                                            Loading students...
                                        </div>

                                    </td>

                                </tr>

                            ) : students.length === 0 ? (

                                /* NO STUDENTS */

                                <tr>

                                    <td
                                        colSpan="4"
                                        className="text-center"
                                    >
                                        No students found
                                    </td>

                                </tr>

                            ) : (

                                /* STUDENTS */

                                students.map((student) => (

                                    <tr key={student.id}>

                                        <td>
                                            {student.id}
                                        </td>

                                        <td>
                                            {student.name}
                                        </td>

                                        <td>
                                            {student.age}
                                        </td>


                                        {/* ACTIONS */}

                                        <td>

                                            {isAdmin ? (

                                                <>

                                                    <button
                                                        className="btn btn-warning btn-sm me-2"
                                                        onClick={() =>
                                                            onEdit(student)
                                                        }
                                                    >
                                                        Edit
                                                    </button>


                                                    <button
                                                        className="btn btn-danger btn-sm"
                                                        onClick={() =>
                                                            handleDelete(
                                                                student.id
                                                            )
                                                        }
                                                    >
                                                        Delete
                                                    </button>

                                                </>

                                            ) : (

                                                <span className="text-muted">
                                                    View only
                                                </span>

                                            )}

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
});


export default StudentTable;    