import useSWR from "swr";
import {axiosInstance} from "../../../../utils/req";
import {PagingQueryRequest} from "@/app/api/circle/circle";

const baseUrl = "/api/feeds"

const useGetFeeds = (getFeeds:PagingQueryRequest) => {
    const url = `${baseUrl}`
    const fetcher = () => axiosInstance.post(url,getFeeds).then(res => res.data);

    const {data,error,isLoading} = useSWR(url,fetcher);
    return {feedsData: data,feedsError:error,isFeedsLoading:isLoading}
}
export {useGetFeeds}