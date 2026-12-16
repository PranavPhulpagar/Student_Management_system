import { useEffect, useRef, useState } from "react";

import Navbar from "../components/Navbar";
import StudentTable from "../components/StudentTable";
import StudentForm from "../components/StudentForm";

import { getAllStudents } from "../services/studentService";
import { getAllUsers } from "../services/userService";


function Dashboard() {

    const [showModal, setShowModal] = useState(false);
    const [editingStudent, setEditingStudent] = useState(null);

    const [students, setStudents] = useState([]);
    const [userCount, setUserCount] = useState(0);

    const [statsLoading, setStatsLoading] = useState(true);

    const tableRef = useRef();


    // =========================================================
    // USER INFORMATION
    // =========================================================

    const username = localStorage.getItem("username");
    const role = localStorage.getItem("role");

    const isAdmin = role === "ADMIN";


    // =========================================================
    // LOAD DASHBOARD STATISTICS
    // =========================================================

    const loadDashboardStats = async () => {

        try {

            setStatsLoading(true);

            // Get students
            const studentResponse = await getAllStudents();

            const studentData = studentResponse.data || [];

            setStudents(studentData);


            // Get users only for ADMIN
            if (isAdmin) {

                try {

                    const userResponse = await getAllUsers();

                    setUserCount(
                        (userResponse.data || []).length
                    );

                } catch (error) {

                    console.error(
                        "Unable to load user statistics:",
                        error
                    );

                    setUserCount(0);
                }
            }

        } catch (error) {

            console.error(
                "Unable to load dashboard statistics:",
                error
            );

        } finally {

            setStatsLoading(false);
        }
    };


    // =========================================================
    // INITIAL LOAD
    // =========================================================

    useEffect(() => {

        loadDashboardStats();

    }, [isAdmin]);


    // =========================================================
    // CALCULATE STATISTICS
    // =========================================================

    const totalStudents = students.length;

    const averageAge =
        totalStudents > 0
            ? (
                students.reduce(
                    (total, student) =>
                        total + Number(student.age || 0),
                    0
                ) / totalStudents
            ).toFixed(1)
            : "0.0";


    // =========================================================
    // ADD STUDENT
    // =========================================================

    const handleAddStudent = () => {

        if (!isAdmin) {
            return;
        }

        setEditingStudent(null);
        setShowModal(true);
    };


    // =========================================================
    // EDIT STUDENT
    // =========================================================

    const handleEditStudent = (student) => {

        if (!isAdmin) {
            return;
        }

        setEditingStudent(student);
        setShowModal(true);
    };


    // =========================================================
    // CLOSE MODAL
    // =========================================================

    const handleClose = () => {

        setShowModal(false);
        setEditingStudent(null);
    };


    // =========================================================
    // REFRESH AFTER ADD / EDIT
    // =========================================================

    const refreshAfterChange = async () => {

        // Refresh table
        if (tableRef.current) {
            tableRef.current.refreshStudents();
        }

        // Refresh dashboard statistics
        await loadDashboardStats();
    };


    return (

        <>

            <Navbar />


            <main className="dashboard-page">

                <div className="container py-4">


                    {/* =================================================
                        DASHBOARD HEADER
                    ================================================= */}

                    <div className="dashboard-header mb-4">

                        <div>

                            <h1 className="dashboard-title">
                                Dashboard
                            </h1>

                            <p className="dashboard-subtitle">
                                Welcome back,{" "}
                                <strong>
                                    {username || "User"}
                                </strong>
                                . Here's your student management
                                overview.
                            </p>

                        </div>


                        {/* ADMIN ADD BUTTON */}

                        {isAdmin && (

                            <button
                                className="btn add-student-btn"
                                onClick={handleAddStudent}
                            >
                                <span className="me-2">
                                    +
                                </span>

                                Add Student
                            </button>

                        )}

                    </div>


                    {/* =================================================
                        WELCOME / ROLE CARD
                    ================================================= */}

                    <div className="welcome-card mb-4">

                        <div>

                            <h4>
                                Student Management Overview
                            </h4>

                            <p>
                                {isAdmin
                                    ? "You have administrator access and can manage students and users."
                                    : "You have read-only access to student records."}
                            </p>

                        </div>


                        <div className="role-badge">

                            {isAdmin
                                ? "🛡️ ADMIN"
                                : "👤 USER"}

                        </div>

                    </div>


                    {/* =================================================
                        STATISTICS
                    ================================================= */}

                    <div className="row g-3 mb-4">


                        {/* TOTAL STUDENTS */}

                        <div className="col-12 col-md-6 col-xl-4">

                            <div className="stat-card">

                                <div className="stat-icon student-stat-icon">
                                    👨‍🎓
                                </div>

                                <div>

                                    <div className="stat-label">
                                        Total Students
                                    </div>

                                    <div className="stat-value">

                                        {statsLoading
                                            ? "—"
                                            : totalStudents}

                                    </div>

                                    <div className="stat-description">
                                        Student records
                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* AVERAGE AGE */}

                        <div className="col-12 col-md-6 col-xl-4">

                            <div className="stat-card">

                                <div className="stat-icon age-stat-icon">
                                    📊
                                </div>

                                <div>

                                    <div className="stat-label">
                                        Average Age
                                    </div>

                                    <div className="stat-value">

                                        {statsLoading
                                            ? "—"
                                            : averageAge}

                                    </div>

                                    <div className="stat-description">
                                        Years
                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* CURRENT ROLE */}

                        <div className="col-12 col-md-6 col-xl-4">

                            <div className="stat-card">

                                <div className="stat-icon role-stat-icon">
                                    🔐
                                </div>

                                <div>

                                    <div className="stat-label">
                                        Your Access
                                    </div>

                                    <div className="stat-value stat-role-value">

                                        {role || "USER"}

                                    </div>

                                    <div className="stat-description">

                                        {isAdmin
                                            ? "Full management access"
                                            : "Read-only access"}

                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* TOTAL USERS - ADMIN ONLY */}

                        {isAdmin && (

                            <div className="col-12 col-md-6 col-xl-4">

                                <div className="stat-card">

                                    <div className="stat-icon users-stat-icon">
                                        👥
                                    </div>

                                    <div>

                                        <div className="stat-label">
                                            Total Users
                                        </div>

                                        <div className="stat-value">

                                            {statsLoading
                                                ? "—"
                                                : userCount}

                                        </div>

                                        <div className="stat-description">
                                            Registered accounts
                                        </div>

                                    </div>

                                </div>

                            </div>

                        )}

                    </div>


                    {/* =================================================
                        STUDENT TABLE
                    ================================================= */}

                    <StudentTable
                        ref={tableRef}
                        onEdit={handleEditStudent}
                    />


                    {/* =================================================
                        ADD / EDIT MODAL
                    ================================================= */}

                    {isAdmin && (

                        <StudentForm
                            show={showModal}
                            handleClose={handleClose}
                            editingStudent={editingStudent}
                            refreshStudents={refreshAfterChange}
                        />

                    )}

                </div>

            </main>

        </>
    );
}

export default Dashboard;