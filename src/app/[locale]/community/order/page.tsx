"use client"
import React, {useState} from "react";
import Image from "next/image";
import GeneralModal from "@/components/platform/other/GeneralModal";

interface OrderClass{
    orderInfo: OrderBaseClass,
    type: string
}
interface OrderBaseClass{
    id: number,
    orderTime:string,
    orderNumber:string,
    image: string,
    avatar: string,
    authorName: string,
    commodityName: string,
    commodityCount: number,
    commodityPrice: number,
}
const orderBaseInfo1:OrderBaseClass[] = [
    {
        id:1,
        orderTime:"2023-04-20 15:30:00",
        orderNumber:"123456789",
        image:"/images/community/order/Test.png",
        avatar:"/images/platform/model/Avatar.png",
        authorName:"春天的大海",
        commodityName:"大数据智能AI课程，精通课程",
        commodityCount:10,
        commodityPrice:29,
    },
    {
        id:2,
        orderTime:"2023-04-20 15:30:00",
        orderNumber:"123456789",
        image:"/images/community/order/Test.png",
        avatar:"/images/platform/model/Avatar.png",
        authorName:"春天的大海",
        commodityName:"大数据智能AI课程，精通课程",
        commodityCount:10,
        commodityPrice:29,
    },
    {
        id:3,
        orderTime:"2023-04-20 15:30:00",
        orderNumber:"123456789",
        image:"/images/community/order/Test.png",
        avatar:"/images/platform/model/Avatar.png",
        authorName:"春天的大海",
        commodityName:"大数据智能AI课程，精通课程",
        commodityCount:10,
        commodityPrice:29,
    },
]
const orderBaseInfo2:OrderBaseClass[] = [
    {
        id:1,
        orderTime:"2023-04-20 15:30:00",
        orderNumber:"123456789",
        image:"/images/community/order/Test.png",
        avatar:"/images/platform/model/Avatar.png",
        authorName:"春天的大海",
        commodityName:"3D数据大模型，机器人模型",
        commodityCount:1,
        commodityPrice:18,
    },
    {
        id:2,
        orderTime:"2023-04-20 15:30:00",
        orderNumber:"123456789",
        image:"/images/community/order/Test.png",
        avatar:"/images/platform/model/Avatar.png",
        authorName:"春天的大海",
        commodityName:"3D数据大模型，机器人模型",
        commodityCount:10,
        commodityPrice:18,
    },
    {
        id:3,
        orderTime:"2023-04-20 15:30:00",
        orderNumber:"123456789",
        image:"/images/community/order/Test.png",
        avatar:"/images/platform/model/Avatar.png",
        authorName:"春天的大海",
        commodityName:"3D数据大模型，机器人模型",
        commodityCount:10,
        commodityPrice:18,
    },
]
const orderBaseInfo3:OrderBaseClass[] = [
    {
        id:1,
        orderTime:"2023-04-20 15:30:00",
        orderNumber:"123456789",
        image:"/images/community/order/Test.png",
        avatar:"/images/platform/model/Avatar.png",
        authorName:"春天的大海",
        commodityName:"JAVA系统开发，小程序开发",
        commodityCount:1,
        commodityPrice:1111111,
    },
    {
        id:2,
        orderTime:"2023-04-20 15:30:00",
        orderNumber:"123456789",
        image:"/images/community/order/Test.png",
        avatar:"/images/platform/model/Avatar.png",
        authorName:"春天的大海",
        commodityName:"JAVA系统开发，小程序开发",
        commodityCount:1,
        commodityPrice:1111111,
    },
    {
        id:3,
        orderTime:"2023-04-20 15:30:00",
        orderNumber:"123456789",
        image:"/images/community/order/Test.png",
        avatar:"/images/platform/model/Avatar.png",
        authorName:"春天的大海",
        commodityName:"JAVA系统开发，小程序开发",
        commodityCount:1,
        commodityPrice:111111,
    },
]


const Page = () => {
    const [activeNavTab, setActiveNavTab] = useState<string>('all');
    const [orderBaseInfo1State,setOrderBaseInfo1State ] = useState<OrderBaseClass[]>(orderBaseInfo1);
    const [orderBaseInfo2State,setOrderBaseInfo2State ] = useState<OrderBaseClass[]>(orderBaseInfo2);
    const [orderBaseInfo3State,setOrderBaseInfo3State ] = useState<OrderBaseClass[]>(orderBaseInfo3);

    const All = (orderBaseInfo1State:OrderBaseClass[]) => {
        return(
            <div className={"space-y-10px"}>
                {orderBaseInfo1State.map((item,index)=>(
                    <Card key={index} type={"课程"} orderInfo={item}></Card>
                ))}
                {orderBaseInfo2State.map((item,index)=>(
                    <Card key={index} type={"商品"} orderInfo={item}></Card>
                ))}
                {orderBaseInfo3State.map((item,index)=>(
                    <Card key={index} type={"服务"} orderInfo={item}></Card>
                ))}
            </div>
        )
    }
    const Commodity = () => {
        return(
            <div className={"space-y-10px"}>
                {orderBaseInfo1State.map((item,index)=>(
                    <Card key={index} type={"课程"} orderInfo={item}></Card>
                ))}
            </div>
        )
    }
    const Course = () => {
        return(
            <div className={"space-y-10px"}>
                {orderBaseInfo2State.map((item,index)=>(
                    <Card key={index} type={"商品"} orderInfo={item}></Card>
                ))}
            </div>
        )
    }
    const Service = () => {
        return(
            <div className={"space-y-10px"}>
                {orderBaseInfo3State.map((item,index)=>(
                    <Card key={index} type={"服务"} orderInfo={item}></Card>
                ))}
            </div>
        )
    }

    const Card = (data:OrderClass) => {
        const {id,orderNumber,orderTime,image,authorName,avatar,commodityName,commodityPrice,commodityCount} = data.orderInfo;
        const count = data.type == '课程' ? `${commodityCount}章节` : `${commodityCount}个`;
        const [showDel,setShowDel] = useState<boolean>(false);
        const confirmDel = () => {
            const updateOrderBaseInfo = orderBaseInfo1State.filter( item => item.id !== id);
            setOrderBaseInfo1State(updateOrderBaseInfo)
            setShowDel(false);
        }
        return(
            <div className={"w-820px h-313px bg-base-100 pt-25px pb-28px pl-24px pr-23px"}>
                <div className={"border border-#E6E6E6"}>
                    <div className={"h-70px bg-#F3F6F6 flex items-center fw-300"}>
                        <span className={"ml-18px"}>下单时间：{orderTime}</span>
                        <span className={"ml-50px"}>订单号：{orderNumber}</span>
                    </div>
                    <div className={"flex items-center h-190px relative"}>
                        <div className={"relative ml-18px"}>
                            <Image src={image} alt={"image"} width={276} height={154}/>
                            <div className={"flex items-center justify-center w-66px h-28px rounded-2px bg-#00000066 " +
                                "text-base-100 text-14px fw-500 absolute top-8px right-9px"}>
                                {data.type}
                            </div>
                        </div>
                        <div className={"ml-21px space-y-11px"}>
                            <div className={"flex items-center"}>
                                <Image src={avatar} alt={"avatar"} width={33} height={33} className={"rounded-full"}/>
                                <span className={"ml-11px text-12px fw-300 text-#666"}>{authorName}</span>
                            </div>
                            <div className={"text-18px fw-600"}>{commodityName}</div>
                            <div className={"text-14px fw-300 text-#666"}>{count}</div>
                            <div className={"text-18px"}>
                                <span>支付：</span>
                                <span className={"fw-500 text-#507999"}>￥{commodityPrice}</span>
                            </div>
                        </div>
                        <button className={"w-140px h-full absolute right-0 flex justify-center items-center text-18px text-#999 border-l border-#E6E6E6"}
                                onClick={() => setShowDel(true)}>
                            删除订单
                        </button>
                    </div>
                </div>
                {
                    <GeneralModal isOpen={showDel} type={2}>
                        <div className={"w-full h-full flex flex-col items-center"}>
                            <div className={"text-14px fw-500 mt-63px"}>是否删除该订单？删除后不可恢复</div>
                            <div className={"text-12px mt-66px"}>
                                <button className={"btn btn-xs w-95px h-24px rounded-full p0 bg-base-100 border-primary text-primary fw-500"}
                                        onClick={() => setShowDel(false)}>取消</button>
                                <button className={"ml-45px btn btn-xs btn-primary w-95px h-24px rounded-full p0 text-base-100 fw-500"}
                                        onClick={() => confirmDel()}>确认</button>
                            </div>
                        </div>
                    </GeneralModal>
                }
            </div>
        )
    }
    const renderContent = () => {
        switch (activeNavTab) {
            case 'all':
                return All(orderBaseInfo1State);
            case 'commodity':
                return Commodity();
            case 'course':
                return Course();
            case 'service':
                return Service()
            default:
                return All(orderBaseInfo1State);
        }
    };
    return(
        <div className={"flex mt-16px text-#292929"}>
            {/*左侧三个导航栏*/}
            <div className={"justify-between items-end w-10vw"}>
                <div className={"mb-16px flex flex-col w-10vw"}>
                    <div className={"flex"}>
                        {activeNavTab === 'all' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                        <button
                            className={ "pr-4.5vw h-48px w-10vw " + (activeNavTab === 'all' ? "hover:text-primary text-primary font-semibold bg-#FFE5D9 bg-opacity-40 rounded-[3px] border-#292929" : "bg-transparent hover:text-primary text-#646464")}
                            onClick={() => setActiveNavTab('all')}
                        >
                            全部订单
                        </button>
                        {activeNavTab === 'all' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                    </div>
                    <div className={"flex"}>
                        {activeNavTab === 'commodity' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                        <button
                            className={ "pr-4.5vw h-48px w-10vw " + (activeNavTab === 'commodity' ? "hover:text-primary text-primary font-semibold bg-#FFE5D9 bg-opacity-40 rounded-[3px] border-#292929" : "bg-transparent hover:text-primary text-#646464")}
                            onClick={() => setActiveNavTab('commodity')}
                        >商品订单
                        </button>
                        {activeNavTab === 'commodity' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                    </div>
                    <div className={"flex"}>
                        {activeNavTab === 'course' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                        <button
                            className={ "pr-4.5vw h-48px w-10vw " + (activeNavTab === 'course' ? "hover:text-primary text-primary font-semibold bg-#FFE5D9 bg-opacity-40 rounded-[3px] border-#292929" : "bg-transparent hover:text-primary text-#646464")}
                            onClick={() => setActiveNavTab('course')}
                        >课程订单
                        </button>
                        {activeNavTab === 'course' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                    </div>
                    <div className={"flex"}>
                        {activeNavTab === 'service' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                        <button
                            className={ "pr-4.5vw h-48px w-10vw " + (activeNavTab === 'service' ? "hover:text-primary text-primary font-semibold bg-#FFE5D9 bg-opacity-40 rounded-[3px] border-#292929" : "bg-transparent hover:text-primary text-#646464")}
                            onClick={() => setActiveNavTab('service')}
                        >服务订单
                        </button>
                        {activeNavTab === 'service' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                    </div>
                </div>
            </div>
            <div className={"ml-40px pb-30px"}>
                {renderContent()}
            </div>
        </div>
    )
}
export default Page