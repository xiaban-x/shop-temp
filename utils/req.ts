import axios from 'axios'

// 创建一个 axios 实例
const axiosInstance = axios.create({
    baseURL: process.env.NODE_ENV === 'production' ? 'https://1kti.com' : 'https://1kti.com',
    timeout: 10000,
});

// 添加请求拦截器
axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    config.headers['Accept'] = 'application/vnd.dpexpo.v1+json';
    return config;
}, (error) => {
    return Promise.reject(error);
});

// axios的get请求
// export function getAxios({
//                              url,
//                              params={}
//                          }:any) {
//     return new Promise((resolve, reject) => {
//         axios.get(url, {
//             params,
//         }).then(res => {
//             resolve(res.postsFeeds)
//         }).catch(err => {
//             reject(err)
//         })
//     })
// }

// axios的post请求
export function postAxios(
                              url:string,
                              data:any
                          ) {
    return new Promise((resolve, reject) => {
        axios({
            url,
            method: 'post',
            data
        }).then(res => {
            resolve(res.data)
        }).catch(err => {
            // console.log(err.response.data.message)
            reject(err)
        })
    })
}

export {axios,axiosInstance}
