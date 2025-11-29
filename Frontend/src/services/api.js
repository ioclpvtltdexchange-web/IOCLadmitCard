import axios from 'axios'

const API = axios.create({
    baseURL: 'http://localhost:5000/api',
    // you can adjust headers here if needed
})

export const authAPI = {
    login: (userId, password) => API.post('/auth/login', { userId, password }),
    logout: () => API.get('/auth/logout'),
}

// profile: attach token from localStorage and fetch profile
authAPI.profile = () => {
    const token = localStorage.getItem('token')
    return API.get('/auth/profile', { headers: { Authorization: `Bearer ${token}` } })
}

// generateRollNumber: generate and store roll number for user
authAPI.generateRollNumber = () => {
    const token = localStorage.getItem('token')
    return API.post('/auth/generate-roll-number', {}, { headers: { Authorization: `Bearer ${token}` } })
}

export default API
