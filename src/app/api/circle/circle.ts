import useSWR from "swr";
import {axiosInstance} from "../../../../utils/req";

const BASE_URL = "/api/circles";

//查看圈子列表（id列表）
const useGetCircleList = (getCircles:PagingQueryRequest) => {
    // const [error, setError] = useState<string | null>(null);
    const url = `${BASE_URL}?page=${getCircles.page}&cursor=${getCircles.cursor}&limit=${getCircles.limit}`
    const fetcher = () => axiosInstance.get<GetCirclesResponse>(url).then(res => res.data);
    // const { mutate: mutateCirclesData } = useSWR<GetCirclesResponse | null>('useGetCircles', null, {
    //     revalidateOnFocus: false, // 禁用窗口焦点时的重新验证
    // });
    const {data,error,isLoading} = useSWR<GetCirclesResponse>(url,fetcher);
    return {circlesData: data,circlesError:error,isCirclesLoading:isLoading}
}

const useGetCircleDetail = (id:string) => {
    const url =  `${BASE_URL}/${id}`;
    const fetcher = () => axiosInstance.get<CircleData>(url).then(res => res.data);
    // const { mutate: mutateCirclesData } = useSWR<GetCirclesResponse | null>('useGetCircles', null, {
    //     revalidateOnFocus: false, // 禁用窗口焦点时的重新验证
    // });
    const {data,error,isLoading} = useSWR<CircleData>(url,fetcher);
    return {circleData: data,circleError:error,isCircleLoading:isLoading}
}
//
//添加圈子
const addCircle = async (addCircle:AddCircleRequest) => {
    const url = `${BASE_URL}`
    const res = await axiosInstance.post<AddCircleResClass>(url,addCircle).then(res => res.data);
    // circleStore.setCircleNoPublish(res);
    // circleStore.setAddCircleReqData(addCircle);
    return res;
}
//发布圈子
const publishCircle = async (id:string) => {
    const url = `${BASE_URL}/publish`
    const r = await axiosInstance.post(url,{id}).then(r => r.data);
    return r.data;
}
//获取圈子标签
const useGetCircleTags = () => {
    const url = `${BASE_URL}/tags`;
    const fetcher = () => axiosInstance.get<CircleTagsResClass[]>(url).then(res =>res.data);
    const {data,error,isLoading} = useSWR(url,fetcher)
    return {circleTagsData: data,circleTagsError:error,isCircleTagsLoading:isLoading};
}
//圈子详情
const useCircleDetail = (id:string) => {
    const url = `${BASE_URL}/${id}`;
    const fetcher = () => axiosInstance.get<CircleDetailResClass>(url).then(res =>res.data);
    const {data,error,isLoading} = useSWR(url,fetcher)
    return {circleDetailData: data,circleDetailError:error,isCircleDetailLoading:isLoading};
}

export interface GetCirclesResponse {
    items:CircleItem[];
    meta:Meta;
}
interface User {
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
}
// 不完整的
export interface CircleItem {
    updatedAt: string;
    id: string;
    createdAt: string;
    user: User;
    free: boolean;
    name: string;
    description: string;
    memberCount: number;
    followerCount: number;
    coverUrl: string;
    bgImageUrl: string;
}
// 完整的
export interface CircleData{
    updatedAt: string;
    id: string;
    createdAt: string;
    user: User;
    fees: FeesClass[];
    name: string;
    description: string;
    memberCount: number;
    followerCount: number;
    onlineMemberCount: number;
    coverUrl: string;
    bgImageUrl: string;
    tagList: CircleTagsResClass[];
}
interface Fee {
    updatedAt: string;
    id: string;
    createdAt: string;
    type: string;
    amount: number;
}

export interface AddCircleResClass {
    updatedAt?: string;
    id?: string;
    createdAt?: string;
    free?: boolean;
    name?: string;
    description?: string;
    memberCount?: number;
    followerCount?: number;
    fees?: Fee[];
    coverUrl?: string;
    bgImageUrl?: string;
}

export interface AddCircleRequest {
    fees?: FeesClass[];
    name?: string;
    description?: string;
    cover?: string;
    bgImage?: string;
    tags?: string[],

}
interface FeesClass{
    type:string;
    amount:number;
}

export interface Meta {
    totalItems: number;
    itemCount: number;
    perPage: number;
    totalPages: number;
    currentPage: number;
}

export interface PagingQueryRequest {
    page?:number;
    cursor?:number;
    limit?:number;
}

export interface CircleTagsResClass{
    id:string;
    name:string;
}

export interface CircleDetailResClass{
    id:string;
    name:string;
    description:string;
    memberCount:number;
    followerCount:number;
    coverUrl:string;
    bgImageUrl:string;
    onlineMemberCount: 0;
    fees:Fee[];
    user:User;
    tagList:CircleTagsResClass[];
}
export {useGetCircleList,addCircle,publishCircle,useGetCircleTags,useCircleDetail,useGetCircleDetail}