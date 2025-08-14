import {axiosInstance} from "../../../../utils/req";
import useSWR from "swr";
import {Meta, PagingQueryRequest} from "@/app/api/circle/circle";

const BASE_URL = "/api/user"

const useGetUserDetail = (id:string) => {
    const url  = `${BASE_URL}/${id}`
    const fetcher = () => axiosInstance.get<UserDetailResClass>(url).then(r => r.data);
    const {data,isLoading,error} = useSWR<UserDetailResClass>(url,fetcher);
    return {userDetailData:data,isUserDetailLoading:isLoading,userDetailError:error}
}

const useGetFollowers = (pagingQueryRequest:PagingQueryRequest) => {
    const url = `${BASE_URL}/followers`;
    const fetcher = () => axiosInstance.get<GetFollowersResClass>(url,{params:pagingQueryRequest}).then(r => r.data);
    const {data,error,isLoading} = useSWR<GetFollowersResClass>(url,fetcher);
    return {followersData:data,isFollowersLoading:isLoading,followersError:error}
}

const useGetFollows = (pagingQueryRequest:PagingQueryRequest) => {
    const url = `${BASE_URL}/follows`;
    const fetcher = () => axiosInstance.get<GetFollowsResClass>(url,{params:pagingQueryRequest}).then(r => r.data);
    const {data,error,isLoading} = useSWR<GetFollowsResClass>(url,fetcher);
    return {followsData:data,isFollowsLoading:isLoading,followsError:error};
}

const useGetProfessions = () => {
    const url = `${BASE_URL}/professions`;
    const fetcher = () => axiosInstance.get<GetProfessionsResClass>(url).then(r => r.data);
    const {data,error,isLoading} = useSWR<GetProfessionsResClass>(url,fetcher);
    return {professionsData:data,isProfessionsLoading:isLoading,professionsError:error};
}

const useGetHobbies = () => {
    const url = `${BASE_URL}/hobbies`;
    const fetcher = () => axiosInstance.get<GetHobbiesResClass>(url).then(r => r.data);
    const {data,error,isLoading} = useSWR<GetHobbiesResClass>(url,fetcher);
    return {hobbiesData:data,isHobbiesLoading:isLoading,hobbiesError:error};
}

const patchUserInfo = async () => {
    return await axiosInstance.patch(BASE_URL).then(r => r.data);
}
const follow =  async (userId:string) => {
    const url = `${BASE_URL}/follow`
    return await axiosInstance.post(url, {userId}).then(r => r.data);
}
const unfollow =  async (userId:string) => {
    const url = `${BASE_URL}/unfollow`
    return await axiosInstance.post(url, {userId}).then(r => r.data);
}

export {useGetUserDetail,useGetFollowers,useGetFollows,useGetProfessions}

export interface UserDetailResClass{
    id: string;
    nickname: string;
    username: string;
    slogan: string;
    description: string;
    birthday: string;
    country: string;
    city: string;
    avatarUrl: string;
    age: number | null;
    followingCount: number;
    followerCount: number;
    circleCount: number;
}

export interface GetFollowersResClass {
    
}
export interface GetFollowsResClass {
    items:string[],
    meta:Meta
}
export interface GetProfessionsResClass {
    
}
export interface GetHobbiesResClass {
    
}