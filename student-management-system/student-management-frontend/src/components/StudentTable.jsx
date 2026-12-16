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
    const [loading, setLoading] = useState(true);

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(5);

    // Sorting
    const [sortField, setSortField] = useState("id");
    const [sortDirection, setSortDirection] = useState("asc");

    const role = localStorage.getItem("role");
    const isAdmin = role === "ADMIN";

    // =====================================================
    // LOAD STUDENTS
    // =====================================================

    const loadStudents = async () => {

        try {

            setLoading(true);

            const response = await getAllStudents();

            setStudents(response.data);
            setCurrentPage(1);

        } catch (error) {

            console.error(error);

            alert("Unable to load students.");

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {

        loadStudents();

    }, []);

    // =====================================================
    // REFRESH FROM PARENT
    // =====================================================

    useImperativeHandle(ref, () => ({

        refreshStudents() {
            loadStudents();
        }

    }));

    // =====================================================
    // SEARCH
    // =====================================================

    const handleSearch = async () => {

        const searchText = search.trim();

        if (!searchText) {

            loadStudents();

            return;
        }

        try {

            setLoading(true);

            const response = await searchStudent(searchText);

            setStudents(response.data);
            setCurrentPage(1);

        } catch (error) {

            console.error(error);

            alert("Unable to search students.");

        } finally {

            setLoading(false);
        }
    };

    // =====================================================
    // CLEAR SEARCH
    // =====================================================

    const handleClearSearch = () => {

        setSearch("");

        loadStudents();

    };

    // =====================================================
    // SORT
    // =====================================================

    const handleSort = (field) => {

        if (sortField === field) {

            setSortDirection(
                sortDirection === "asc"
                    ? "desc"
                    : "asc"
            );

        } else {

            setSortField(field);
            setSortDirection("asc");

        }

        setCurrentPage(1);

    };

    // =====================================================
    // SORT STUDENTS
    // =====================================================

    const sortedStudents = [...students].sort((a, b) => {

        let valueA = a[sortField];
        let valueB = b[sortField];

        if (typeof valueA === "string") {

            valueA = valueA.toLowerCase();
            valueB = valueB.toLowerCase();

        }

        if (valueA < valueB) {

            return sortDirection === "asc"
                ? -1
                : 1;

        }

        if (valueA > valueB) {

            return sortDirection === "asc"
                ? 1
                : -1;

        }

        return 0;

    });

    // =====================================================
    // PAGINATION
    // =====================================================

    const totalPages = Math.ceil(
        sortedStudents.length / itemsPerPage
    );

    const startIndex =
        (currentPage - 1) * itemsPerPage;

    const endIndex =
        startIndex + itemsPerPage;

    const currentStudents =
        sortedStudents.slice(
            startIndex,
            endIndex
        );

    // =====================================================
    // CHANGE ITEMS PER PAGE
    // =====================================================

    const handleItemsPerPageChange = (e) => {

        setItemsPerPage(
            Number(e.target.value)
        );

        setCurrentPage(1);

    };

    // =====================================================
    // DELETE
    // =====================================================

    const handleDelete = async (id) => {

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
                    "Access denied. Only ADMIN users can delete students."
                );

            } else {

                alert("Unable to delete student.");

            }

        }
    };

    // =====================================================
    // INITIAL
    // =====================================================

    const getInitial = (name) => {

        if (!name) {
            return "?";
        }

        return name
            .charAt(0)
            .toUpperCase();

    };

    // =====================================================
    // SORT ICON
    // =====================================================

    const getSortIcon = (field) => {

        if (sortField !== field) {
            return "↕";
        }

        return sortDirection === "asc"
            ? "↑"
            : "↓";

    };

    // =====================================================
    // PAGE NUMBERS
    // =====================================================

    const pageNumbers = [];

    for (let i = 1; i <= totalPages; i++) {

        pageNumbers.push(i);

    }

    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="student-record-card">

            {/* =================================================
                HEADER
            ================================================= */}

            <div className="student-record-header">

                <div>

                    <h4 className="student-record-title">
                        Student Records
                    </h4>

                    <p className="student-record-subtitle">

                        {students.length}{" "}

                        {students.length === 1
                            ? "record"
                            : "records"}

                    </p>

                </div>

                {/* SEARCH */}

                <div className="student-search-area">

                    <div className="student-search-box">

                        <span className="search-icon">
                            🔍
                        </span>

                        <input
                            type="text"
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

                    </div>

                    <button
                        className="btn student-search-btn"
                        onClick={handleSearch}
                    >
                        Search
                    </button>

                    {search && (

                        <button
                            className="btn student-clear-btn"
                            onClick={handleClearSearch}
                        >
                            Clear
                        </button>

                    )}

                </div>

            </div>

            {/* =================================================
                TABLE
            ================================================= */}

            <div className="table-responsive">

                <table className="student-table">

                    <thead>

                        <tr>

                            <th
                                onClick={() =>
                                    handleSort("id")
                                }
                                className="sortable-header"
                            >
                                ID {getSortIcon("id")}
                            </th>

                            <th
                                onClick={() =>
                                    handleSort("name")
                                }
                                className="sortable-header"
                            >
                                STUDENT {getSortIcon("name")}
                            </th>

                            <th
                                onClick={() =>
                                    handleSort("age")
                                }
                                className="sortable-header"
                            >
                                AGE {getSortIcon("age")}
                            </th>

                            <th className="text-end">
                                ACTIONS
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {loading ? (

                            <tr>

                                <td
                                    colSpan="4"
                                    className="student-loading"
                                >

                                    <div className="spinner-border spinner-border-sm me-2">
                                    </div>

                                    Loading students...

                                </td>

                            </tr>

                        ) : students.length === 0 ? (

                            <tr>

                                <td
                                    colSpan="4"
                                    className="student-empty"
                                >

                                    <div className="empty-icon">
                                        🎓
                                    </div>

                                    <h5>
                                        No students found
                                    </h5>

                                    <p>
                                        Try searching with a
                                        different name.
                                    </p>

                                </td>

                            </tr>

                        ) : (

                            currentStudents.map((student) => (

                                <tr key={student.id}>

                                    {/* ID */}

                                    <td>

                                        <span className="student-id">
                                            #{student.id}
                                        </span>

                                    </td>

                                    {/* NAME */}

                                    <td>

                                        <div className="student-info">

                                            <div className="student-avatar">

                                                {getInitial(
                                                    student.name
                                                )}

                                            </div>

                                            <div>

                                                <div className="student-name">
                                                    {student.name}
                                                </div>

                                                <div className="student-label">
                                                    Student
                                                </div>

                                            </div>

                                        </div>

                                    </td>

                                    {/* AGE */}

                                    <td>

                                        <span className="age-badge">

                                            {student.age}

                                            <span className="age-text">
                                                {" "}years
                                            </span>

                                        </span>

                                    </td>

                                    {/* ACTIONS */}

                                    <td className="text-end">

                                        {isAdmin ? (

                                            <>

                                                <button
                                                    className="btn btn-sm student-edit-btn"
                                                    onClick={() =>
                                                        onEdit(student)
                                                    }
                                                >
                                                    ✏️ Edit
                                                </button>

                                                <button
                                                    className="btn btn-sm student-delete-btn"
                                                    onClick={() =>
                                                        handleDelete(
                                                            student.id
                                                        )
                                                    }
                                                >
                                                    🗑 Delete
                                                </button>

                                            </>

                                        ) : (

                                            <span className="view-only-badge">
                                                🔒 View only
                                            </span>

                                        )}

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

            {/* =================================================
                PAGINATION FOOTER
            ================================================= */}

            {!loading && students.length > 0 && (

                <div className="student-record-footer">

                    <div>

                        Showing{" "}

                        <strong>
                            {startIndex + 1}
                        </strong>

                        {" - "}

                        <strong>
                            {Math.min(
                                endIndex,
                                sortedStudents.length
                            )}
                        </strong>

                        {" "}of{" "}

                        <strong>
                            {sortedStudents.length}
                        </strong>

                    </div>

                    <div className="pagination-controls">

                        {/* ITEMS PER PAGE */}

                        <select
                            className="items-per-page"
                            value={itemsPerPage}
                            onChange={
                                handleItemsPerPageChange
                            }
                        >

                            <option value="5">
                                5 / page
                            </option>

                            <option value="10">
                                10 / page
                            </option>

                            <option value="20">
                                20 / page
                            </option>

                        </select>

                        {/* PREVIOUS */}

                        <button
                            className="pagination-btn"
                            disabled={currentPage === 1}
                            onClick={() =>
                                setCurrentPage(
                                    currentPage - 1
                                )
                            }
                        >
                            ‹
                        </button>

                        {/* PAGE NUMBERS */}

                        {pageNumbers.map((page) => (

                            <button
                                key={page}
                                className={`pagination-btn ${
                                    currentPage === page
                                        ? "active"
                                        : ""
                                }`}
                                onClick={() =>
                                    setCurrentPage(page)
                                }
                            >
                                {page}
                            </button>

                        ))}

                        {/* NEXT */}

                        <button
                            className="pagination-btn"
                            disabled={
                                currentPage === totalPages
                            }
                            onClick={() =>
                                setCurrentPage(
                                    currentPage + 1
                                )
                            }
                        >
                            ›
                        </button>

                    </div>

                    <div className="role-indicator">

                        {isAdmin
                            ? "🛡️ ADMIN access"
                            : "👁️ Read-only access"}

                    </div>

                </div>

            )}

        </div>

    );

});

export default StudentTable;