import axios from 'axios'

export const login = async (form) => {
    return axios.post('http://localhost:5000/api/login', form)
}

export const register = async (form) => {
    return axios.post('http://localhost:5000/api/register', form)
}