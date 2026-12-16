import { useRef, useState } from "react";

import Navbar from "../components/Navbar";
import StudentTable from "../components/StudentTable";
import StudentForm from "../components/StudentForm";


function Dashboard() {

    const [showModal, setShowModal] = useState(false);
    const [editingStudent, setEditingStudent] = useState(null);

    const tableRef = useRef();


    // =========================================================
    // ROLE
    // =========================================================

    const role = localStorage.getItem("role");

    const isAdmin = role === "ADMIN";


    // =========================================================
    // ADD
    // =========================================================

    const handleAddStudent = () => {

        if (!isAdmin) {
            return;
        }

        setEditingStudent(null);

        setShowModal(true);
    };


    // =========================================================
    // EDIT
    // =========================================================

    const handleEditStudent = (student) => {

        if (!isAdmin) {
            return;
        }

        setEditingStudent(student);

        setShowModal(true);
    };


    // =========================================================
    // CLOSE
    // =========================================================

    const handleClose = () => {

        setShowModal(false);

        setEditingStudent(null);
    };


    return (

        <>

            <Navbar />


            <div className="container mt-4">


                {/* DASHBOARD HEADER */}

                <div className="d-flex justify-content-between align-items-center mb-3">

                    <div>

                        <h3 className="mb-1">
                            Dashboard
                        </h3>

                        <p className="text-muted mb-0">

                            {isAdmin
                                ? "Manage student records"
                                : "View and search student records"}

                        </p>

                    </div>


                    {/* ADD STUDENT - ADMIN ONLY */}

                    {isAdmin && (

                        <button
                            className="btn btn-success"
                            onClick={handleAddStudent}
                        >
                            + Add Student
                        </button>

                    )}

                </div>


                {/* STUDENT TABLE */}

                <StudentTable
                    ref={tableRef}
                    onEdit={handleEditStudent}
                />


                {/* STUDENT FORM */}

                {isAdmin && (

                    <StudentForm
                        show={showModal}
                        handleClose={handleClose}
                        editingStudent={editingStudent}
                        refreshStudents={() =>
                            tableRef.current.refreshStudents()
                        }
                    />

                )}

            </div>

        </>
    );
}

export default Dashboard;