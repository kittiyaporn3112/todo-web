import axios from 'axios'

export const updateTask = async (token, id, form) => {
    return axios.put('http://localhost:5000/api/task/' + id, form, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
}

export const changeStatus = async (token, id, form) => {
    return axios.put('http://localhost:5000/api/task/status-task' + id, form, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
}

export const removeTask = async (token, id) => {
    return axios.delete('http://localhost:5000/api/task/' + id, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
}

export const createTask = async (token, todoId, form) => {
    return axios.post('http://localhost:5000/api/task/' + todoId, form, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
}