import axios from "axios"

export const api = axios.create({
  baseURL: "https://crudcrud.com/api/f3d237f32b4145de853fb2e0729865c5/livros"
})