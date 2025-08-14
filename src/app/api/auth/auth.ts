import {axiosInstance} from "../../../../utils/req";

export interface LoginReqDataClass {
    credential: string;
    password: string;
}

export interface RegReqDataClass {
    username: string;
    nickname: string;
    password: string;
    plainPassword: string;
}
export interface ResetPWReqDataClass {
    oldPassword: string;
    password: string;
    plainPassword: string;
}
export interface SmsReqDataClass {
    business:string,
    phone:string,
}
export interface SmsRegDataReqClass {
    code:string,
    phone:string,
    username:string,
    nickname:string,
    password:string,
    plainPassword:string
}
export interface SmsRegResClass {
    "id": string,
    "nickname": string,
    "avatarPath": string,
    "username": string,
    "password": string,
    "phone": string,
    "email": string,
    "createdAt": Date,
    "updatedAt": Date,
    "accessTokens": [
        {
            "refreshToken": {
                "accessToken": string
            },
            "user": string
        }
    ],
    "deletedAt": Date,
    "avatarUrl": string
}

// 注册响应数据类型
export interface RegResClass {
    // 定义您需要的注册响应数据字段
}

// 重置密码响应数据类型
export interface ResetPWResClass {
    // 定义您需要的重置密码响应数据字段
}
// 登录响应数据类型
export interface LoginResClass {
    token: string;
    firstLogin: boolean;
    userId: string;
}
// 退出登录响应数据类型
export interface LogoutResClass {
    token: string;
}
import useSWR from 'swr';
import {AxiosError} from "axios";
import userStore from "@/stores/userStore";

const BASE_URL = '/api/user/auth';

// const useLogin = () => {
//     const [loginError, setLoginError] = useState<string | null>(null);
//     const { data: loginData, mutate: mutateLoginData } = useSWR<LoginResClass | null>('loginData', null, {
//         revalidateOnFocus: false, // 禁用窗口焦点时的重新验证
//     });
//
//     async function login(loginData:LoginDataClass) {
//         setLoginError(null);
//         try {
//             const response = await axiosInstance.post<LoginResClass>('/api/auth/auth/login', { ...loginData });
//             const token = response.data.token;
//             localStorage.setItem('token', token);
//             await mutateLoginData(response.data, false); // 更新数据但不重新验证
//             return response.data;
//         } catch (error) {
//             console.log(error)
//             // @ts-ignore
//             const axiosError = (error as AxiosError).response?.data.message;
//             setLoginError(axiosError || 'An error occurred.');
//             return axiosError;
//         }
//     }
//
//     return {
//         login,
//         isLoginLoading:false,
//         loginError,
//     };
// };
const login = async (loginData:LoginReqDataClass) => {
    const url = BASE_URL + "/login"
    const res = await axiosInstance.post<LoginResClass>(url, { ...loginData });
    userStore.setUser(res.data)
    return res.data;
}
// const useLogin = (loginReqData:LoginReqDataClass) => {
//     const url = BASE_URL + "/login"
//     const fetcher = () => axiosInstance.post<LoginResClass>(url,{ ...loginReqData }).then(res => res.data);
//     const {data, error, isLoading}  = useSWR<LoginResClass>(url,fetcher);
//     return {loginData: data, loginError: error, isLoginLoading: isLoading}
// };
// const useLogin = (loginReqData: LoginReqDataClass | undefined) => {
//         const url = BASE_URL + "/login"
//         const fetcher = () => axiosInstance.post<LoginResClass>(url,{ ...loginReqData }).then(res => res.data);
//         const {trigger,data, error}  = useSWRMutation<LoginResClass>(url,fetcher);
//        
//         return {loginTrigger:trigger,loginData: data, loginError: error}
// };

const logout = async () => {
    try {
        userStore.setUser(undefined)
        const response = await axiosInstance.post<LoginResClass>('/api/user/auth/logout');
        return response.data;
    } catch (error) { 
        const axiosError = error as AxiosError;
        // @ts-ignore
        return axiosError.response?.data.message || 'An error occurred.';
    }
};

// const useRegister = () => {
//     const [regError, setRegError] = useState<string | null>(null);
//     const { mutate: mutateRegisterData } = useSWR<RegResClass | null>('registerData', null, {
//         revalidateOnFocus: false, // 禁用窗口焦点时的重新验证
//     });
//
//     async function register(requestData: RegReqDataClass) {
//         setRegError(null);
//         try {
//             const response = await axiosInstance.post<RegResClass>('/api/v1/auth/auth/register', { ...requestData });
//             mutateRegisterData(response.data, false); // 更新数据但不重新验证
//             return response.data;
//         } catch (error) {
//             const axiosError = error as AxiosError;
//             // @ts-ignore
//             setRegError(axiosError.response?.data.message || 'An error occurred.');
//         }
//     }
//
//     return {
//         register,
//         isRegLoading: false, // 这里您可以根据需要添加加载状态
//         regError,
//     };
// }
const register = async (requestData: RegReqDataClass) => {
    const url = BASE_URL + "/register";
    const res = await axiosInstance.post<RegResClass>(url,{ ...requestData });
    return res.data;
}
// const useResetPassword = () => {
//     const [error, setError] = useState<string | null>(null);
//     const { mutate: mutateResetPasswordData } = useSWR<ResetPWResClass | null>('resetPasswordData', null, {
//         revalidateOnFocus: false, // 禁用窗口焦点时的重新验证
//     });
//
//     async function resetPassword(resetPasswordData: ResetPasswordReqDataClass) {
//         setError(null);
//         try {
//             const response = await axiosInstance.patch<ResetPWResClass>('/api/v1/auth/auth/reset-passowrd', { ...resetPasswordData });
//             mutateResetPasswordData(response.data, false); // 更新数据但不重新验证
//             return response.data;
//         } catch (error) {
//             const axiosError = error as AxiosError;
//             // @ts-ignore
//             setError(axiosError.response?.data.message || 'An error occurred.');
//         }
//     }
//
//     return {
//         resetPassword,
//         isResetLoading: false, // 这里您可以根据需要添加加载状态
//         resetError: error,
//     };
// }
const resetPassword = async (resetPasswordData: ResetPWReqDataClass) => {
    const url = BASE_URL + "/reset-password";
    const res =  await axiosInstance.post<ResetPWResClass>(url,{ ...resetPasswordData });
    return res.data;
}


// 通过短信验证码注册账户
// const useSmsRegister = () => {
//     const [smsRegistersError, setSmsRegisterError] = useState<string | null>(null);
//     const { mutate: mutateSmsRegisterData } = useSWR<SmsRegisterRes>('smsRegisterData', null, {
//         revalidateOnFocus: false, // 禁用窗口焦点时的重新验证
//     });
//
//     async function smsRegister(requestData: SmsRegisterReq) {
//         setSmsRegisterError(null);
//         try {
//             const response = await axiosInstance.post<SmsRegisterRes>('/api/auth/auth/smsRegister', { ...requestData });
//             mutateSmsRegisterData(response.data, false); // 更新数据但不重新验证
//             return response.data;
//         } catch (error) {
//             const axiosError = error as AxiosError;
//             // @ts-ignore
//             setSmsRegisterError(axiosError.response?.data.message || 'An error occurred.');
//         }
//     }
//
//     return {
//         smsRegister,
//         isSmsRegisterLoading: false, // 这里您可以根据需要添加加载状态
//         smsRegistersError,
//     };
// }
const smsRegister = async (requestData: SmsRegDataReqClass) => {
    const url = BASE_URL + "/smsRegister";
    const res = await axiosInstance.post<SmsRegResClass>(url,{ ...requestData });
    return res.data;
}

// 发送短信验证码
// const useSms = () => {
//     const [smsError, setSmsError] = useState<string | null>(null);
//     const { mutate: mutateSmsData } = useSWR<boolean>('smsData', null, {
//         revalidateOnFocus: false, // 禁用窗口焦点时的重新验证
//     });
//
//     async function sendSms(requestData: SmsReq) {
//         setSmsError(null);
//         try {
//             const response = await axiosInstance.post<boolean>('/api/auth/auth/sms', { ...requestData });
//             mutateSmsData(response.data, false); // 更新数据但不重新验证
//             return response.data;
//         } catch (error) {
//             const axiosError = error as AxiosError;
//             // @ts-ignore
//             setSmsError(axiosError.response?.data.message || 'An error occurred.');
//            
//         }
//     }
//
//     return {
//         sendSms,
//         isSmsLoading: false, // 这里您可以根据需要添加加载状态
//         smsError,
//     };
// }
const sendSms = async (requestData: SmsReqDataClass) => {
    const url = BASE_URL + "/sms";
    const res = await axiosInstance.post<boolean>(url,{ ...requestData });
    return res.data;
}

const useAccount = () => {
    
}
export { login,logout, register,resetPassword,useAccount,sendSms, smsRegister};
