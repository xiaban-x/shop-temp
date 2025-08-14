"use client"
import React, {useState} from 'react';
import Image from "next/image";

const message = (category:string,isRead:string) => {
    return(
        <div className={"flex items-center mb-31px"}>
            {/*头像*/}
            <div>
                <Image src={"/images/platform/model/Avatar.png"} alt={"avatar"} width={38} height={38}/>
            </div>
            {/*文字部分*/}
            <div className={"flex ml-11px"}>
                {/*红点*/}
                {isRead === 'read'?'':<i className={"i-my-icons-red_point w-6px h-6px pt-0"}></i>}
                {/*消息部分*/}
                <div>
                    <div className={"text-14px"}>你的会员日专属福利已更新，快来领取今日小惊喜，仅此一天!</div>
                    <div className={"text-12px"}>
                        <span className={"text-[#999]"}>2023-12-02 08:12:32</span>
                        <span className={"text-primary ml-15px"}>查看详情</span>
                    </div>
                </div>
            </div>
            <div>{category}</div>
        </div>
    )
}


const Page = () => {
    const [selectedTab, setSelectedTab] = useState('all');
    const [selectedRead, setSelectedRead] = useState('read');

    const AllMessages = () => message('全部消息',selectedRead);
    const ProductMessages = () => message('商品消息',selectedRead);
    const ServiceMessages = () => message('服务消息',selectedRead);
    const InternalMessages = () => message('站内消息',selectedRead);
    let content;
    switch (selectedTab) {
        case 'all':
            content = <AllMessages/>;
            break;
        case 'products':
            content = <ProductMessages/>;
            break;
        case 'services':
            content = <ServiceMessages/>;
            break;
        case 'internal':
            content = <InternalMessages/>;
            break;
        default:
            content = <AllMessages/>;
    }

    return (
        <div className="flex justify-center items-center">
            <div className="xl:w-1400px">
                <div className="w-full h-598px flex justify-center">
                    {/* 左侧导航栏 */}
                    <div className="w-168px bg-[#F3F5F6]">
                        <div className="w-168px flex flex-col">
                            <span className={`w-168px h-55px btn btn-md bg-[#F3F5F6] ${selectedTab === 'all'? 'text-black' :'text-[#666]'}`} onClick={() => setSelectedTab('all')}>全部消息</span>
                            <span className={`w-168px h-55px btn btn-md bg-[#F3F5F6] ${selectedTab === 'products'? 'text-black' :'text-[#666]'}`} onClick={() => setSelectedTab('products')}>商品消息</span>
                            <span className={`w-168px h-55px btn btn-md bg-[#F3F5F6] ${selectedTab === 'services'? 'text-black' :'text-[#666]'}`} onClick={() => setSelectedTab('services')}>服务消息</span>
                            <span className={`w-168px h-55px btn btn-md bg-[#F3F5F6] ${selectedTab === 'internal'? 'text-black' :'text-[#666]'}`} onClick={() => setSelectedTab('internal')}>站内消息</span>
                        </div>
                    </div>

                    {/* 右侧内容区 */}
                    <div className="pl-24px flex-1">
                        {/* 消息顶部导航 */}
                        <div className="flex justify-between mb-4">
                            <div className="flex text-14px">
                                <button onClick={() => setSelectedRead('read')}
                                        className={`mr-4 ${selectedRead === 'read' ? 'text-black' : 'text-[#999]'} px-3 py-1 rounded hover:bg-primary`}>全部(4021)
                                </button>
                                <button onClick={() => setSelectedRead('unread')}
                                        className={`mr-4 ${selectedRead === 'unread' ? 'text-black' : 'text-[#999]'} px-3 py-1 rounded hover:bg-primary`}>未读(21)
                                </button>
                            </div>
                            {/* 其他的标题/控件 */}
                        </div>

                        {/* 右侧内容根据选中的选项渲染 */}
                        {content}
                        {content}
                        {content}
                        {content}
                        {content}
                        {content}
                        {content}
                        {content}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Page;
