import axios from "axios";

const API = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});


export const fetchUsers = () => API.get("/users");


export const createUser = (user: any) => API.post("/users", user);


export const updateUser = (id: number, user: any) => API.put(`/users/${id}`, user);


export const deleteUser = (id: number) => API.delete(`/users/${id}`);
