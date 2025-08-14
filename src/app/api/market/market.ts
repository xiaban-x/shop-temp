import {axiosInstance} from "../../../../utils/req";
import useSWR from "swr";

const BASE_URL = "/api/market/market-prod";

const useGetProductsQuery = (pagingQueryItemRequestParametersClass:PagingQueryItemRequestParametersClass) => {
    let url = `${BASE_URL}?`;

    // 遍历对象的键值对
    Object.entries(pagingQueryItemRequestParametersClass).forEach(([key, value]) => {
        // 如果值不为 undefined 或 null，则添加到 URL 中
        if (value !== undefined && value !== null) {
            url += `${key}=${value}&`;
        }
    });

    // 移除最后一个 '&' 符号
    url = url.slice(0, -1);
    const fetcher = () => axiosInstance.get(url).then(r => r.data);
    const {data,error,isLoading} = useSWR(url,fetcher)
    return {getProductsQueryData:data,getProductsQueryError:error,getProductsQueryIsLoading:isLoading}
}



export {useGetProductsQuery}


export interface PagingQueryItemRequestParametersClass {
    page?: number;
    cursor?: number;
    limit?: number;
    search?: string;
    status?: string;
    isHot?: string;
    isBest?: string;
    isNew?: string;
    shelfTimeStart?: string;
    shelfTimeEnd?: string;
    prodCateId?: string;
    prodTypeId?: string;
    tagIds?: string;
    userId?: string;
    createdAtOrderBy?: string;
    updatedAtOrderBy?: string;
    clickCountOrderBy?: string;
    soldNumOrderBy?: string;
    stocksOrderBy?: string;
    totalStocksOrderBy?: string;
    returnNumOrderBy?: string;
    oriPriceOrderBy?: string;
    marketPriceOrderBy?: string;
    customOrderOrderBy?: string;
    versionOrderBy?: string;
    shelfTimeOrderBy?: string;
    trashed?: string;
}
