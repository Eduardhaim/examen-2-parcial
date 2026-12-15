import axios from "axios";

const api = axios.create({
    baseURL: 'https://7f24707x-5000.use2.devtunnels.ms'
})

export default api;