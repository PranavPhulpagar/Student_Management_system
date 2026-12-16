import { useEffect, useState } from "react";

import { addStudent, updateStudent } from "../services/studentService";

function StudentForm({ show, handleClose, editingStudent, refreshStudents }) {

    const isEditMode = Boolean(editingStudent);

    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (show) {
            if (editingStudent) {
                setName(editingStudent.name ?? "");
                setAge(editingStudent.age ?? "");
            } else {
                setName("");
                setAge("");
            }
            setError("");
        }
    }, [show, editingStudent]);

    if (!show) {
        return null;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name.trim()) {
            setError("Name cannot be empty.");
            return;
        }

        const ageNumber = Number(age);
        if (!ageNumber || ageNumber <= 0) {
            setError("Age must be greater than 0.");
            return;
        }

        const payload = { name: name.trim(), age: ageNumber };

        try {
            setSubmitting(true);
            setError("");

            if (isEditMode) {
                await updateStudent(editingStudent.id, payload);
            } else {
                await addStudent(payload);
            }

            refreshStudents();
            handleClose();
        } catch (err) {
            console.error("Save student error:", err);
            if (err.response?.status === 403) {
                setError("Access denied. Only ADMIN users can do this.");
            } else if (err.response?.data?.message) {
                setError(err.response.data.message);
            } else {
                setError("Unable to save student. Please try again.");
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <>
            <div className="modal-backdrop-custom" onClick={handleClose} />

            <div className="custom-modal">
                <form onSubmit={handleSubmit}>
                    <div className="custom-modal-header">
                        <div>
                            <div className="modal-icon">
                                {isEditMode ? "✏️" : "➕"}
                            </div>
                            <div>
                                <h4>{isEditMode ? "Edit Student" : "Add Student"}</h4>
                                <p>
                                    {isEditMode
                                        ? "Update this student's details."
                                        : "Enter details for the new student."}
                                </p>
                            </div>
                        </div>
                        <button type="button" className="modal-close" onClick={handleClose} aria-label="Close">
                            &times;
                        </button>
                    </div>

                    <div className="custom-modal-body">
                        {error && (
                            <div className="alert alert-danger py-2" role="alert">
                                {error}
                            </div>
                        )}

                        <label htmlFor="student-name">Name</label>
                        <input
                            id="student-name"
                            type="text"
                            className="form-control"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter student name"
                            autoFocus
                        />

                        <label htmlFor="student-age" className="mt-3">Age</label>
                        <input
                            id="student-age"
                            type="number"
                            min="1"
                            className="form-control"
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            placeholder="Enter student age"
                        />
                    </div>

                    <div className="custom-modal-footer">
                        <button type="button" className="btn btn-outline-secondary" onClick={handleClose} disabled={submitting}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary" disabled={submitting}>
                            {submitting ? "Saving..." : isEditMode ? "Save Changes" : "Add Student"}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}

export default StudentForm;