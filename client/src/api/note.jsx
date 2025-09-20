import axios from "axios"

export const fav = async (token) => {
    return axios.get('http://localhost:5000/api/fav', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
}

export const createNote = async (token, form) => {
    return axios.post('http://localhost:5000/api/todo', form, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
}

export const listNote = async (token) => {
    return axios.get('http://localhost:5000/api/todos', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
}

export const removeNote = async (token, id) => {
    return axios.delete('http://localhost:5000/api/todo/' + id, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
}

export const readNote = async (token, id) => {
    return axios.get('http://localhost:5000/api/todo/' + id, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
}

export const updateNote = async (token, id, form) => {
    return axios.put('http://localhost:5000/api/todo/' + id, form, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
}