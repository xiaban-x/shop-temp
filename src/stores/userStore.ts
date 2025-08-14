import { makeAutoObservable } from "mobx";
import {LoginResClass} from "@/app/api/auth/auth";


class UserStore {
    token:string | undefined = '';
    userId:string | undefined = '';
    firstLogin: boolean | undefined = true;
    constructor() {
        makeAutoObservable(this);
    }
    setToken(name: string) {
        this.token = name
        // 将 token 保存到 localStorage 中
        localStorage.setItem('token', name);
    }
    setUserId(id: string) {
        this.userId = id
    }
    setFirstLogin(firstLogin: boolean) {
        this.firstLogin = firstLogin;
    }
    setUser(loginRes:LoginResClass | undefined){
        if(loginRes !== undefined){
            this.token = loginRes.token;
            localStorage.setItem('token', loginRes.token);
            localStorage.setItem('userId',loginRes.userId)
            this.userId = loginRes.userId;
            this.firstLogin = loginRes.firstLogin;
        }else{
            this.firstLogin= undefined;
            this.userId = undefined;
            localStorage.removeItem('token');
            localStorage.removeItem('userID');
            
        }
    }
}
const userStore = new UserStore()
export default userStore
