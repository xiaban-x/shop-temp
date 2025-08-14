import useSWR from "swr";
import {axiosInstance} from "../../../../utils/req";

const baseUrl = "/api/v1/posts"
interface GetPostsFeedsResponse {

}

export interface GetPostsFeedsRequest {
    page?:number,
    cursor?:number,
    limit?:number,
    circleId:string,
}
const useGetPostsFeeds = (getPostsFeedsRequest:GetPostsFeedsRequest) => {
    
    const fetcher = (url:string) => axiosInstance.get<GetPostsFeedsResponse>(url + `?page=${getPostsFeedsRequest.page}&cursor=${getPostsFeedsRequest.cursor}&limit=${getPostsFeedsRequest.limit}&circleId=${getPostsFeedsRequest.circleId}`).then(res => res.data);
    const {data,error,isLoading} = useSWR(baseUrl + '/feeds',fetcher);
    return {postsFeedsData: data,postsFeedsError:error,isPostsFeedsLoading:isLoading}
}

export {useGetPostsFeeds}