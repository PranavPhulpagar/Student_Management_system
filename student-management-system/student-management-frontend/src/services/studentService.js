import api from "../api/axios";


export const getAllStudents = () => {

    return api.get("/students");

};


export const addStudent = (student) => {

    return api.post("/students", student);

};


export const updateStudent = (id, student) => {

    return api.put(
        `/students/${id}`,
        student
    );

};


export const deleteStudent = (id) => {

    return api.delete(
        `/students/${id}`
    );

};


export const searchStudent = (name) => {

    return api.get(
        `/students/search?name=${encodeURIComponent(name)}`
    );

};