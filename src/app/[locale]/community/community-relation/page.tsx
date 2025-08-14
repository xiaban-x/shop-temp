"use client"
import Image from "next/image";
import React, {useState} from "react";

interface UserInfoBaseClass{
    avatar:string,
    name:string,
    personalSignature:string
}
interface UserInfoClass{
    userInfo:UserInfoBaseClass,
    isFollowed:boolean
}
interface CircleClass{
    userInfo:UserInfoBaseClass,
    joinCount:number,
    fansCount:number,
}
interface FansOrFollowClass{
    userInfo:UserInfoClass,
    isFans:boolean
}
const userInfoTest:UserInfoClass[] = [
    {
        userInfo:{
            avatar:"/images/community/recommend/Avatar.png",
            name:"热爱奶油笑不停",
            personalSignature:"但有些在观望的商家不是很清楚,所以今天我们来讲讲收钱吧。"
        },
        isFollowed:true
    },
    {
        userInfo:{
            avatar:"/images/community/recommend/Avatar.png",
            name:"热爱奶油笑不停",
            personalSignature:"但有些在观望的商家不是很清楚,所以今天我们来讲讲收钱吧。"
        },
        isFollowed:true
    },
    {
        userInfo:{
            avatar:"/images/community/recommend/Avatar.png",
            name:"热爱奶油笑不停",
            personalSignature:"但有些在观望的商家不是很清楚,所以今天我们来讲讲收钱吧。"
        },
        isFollowed:true
    },
    {
        userInfo:{
            avatar:"/images/community/recommend/Avatar.png",
            name:"热爱奶油笑不停",
            personalSignature:"但有些在观望的商家不是很清楚,所以今天我们来讲讲收钱吧。"
        },
        isFollowed:true
    },
    {
        userInfo:{
            avatar:"/images/community/recommend/Avatar.png",
            name:"热爱奶油笑不停",
            personalSignature:"但有些在观望的商家不是很清楚,所以今天我们来讲讲收钱吧。"
        },
        isFollowed:true
    },
    {
        userInfo:{
            avatar:"/images/community/recommend/Avatar.png",
            name:"热爱奶油笑不停",
            personalSignature:"但有些在观望的商家不是很清楚,所以今天我们来讲讲收钱吧。"
        },
        isFollowed:true
    },
    {
        userInfo:{
            avatar:"/images/community/recommend/Avatar.png",
            name:"热爱奶油笑不停",
            personalSignature:"但有些在观望的商家不是很清楚,所以今天我们来讲讲收钱吧。"
        },
        isFollowed:true
    },
]
const userInfoTest2:UserInfoClass[] = [
    {
        userInfo:{
            avatar:"/images/community/recommend/Avatar.png",
            name:"热爱奶油笑不停",
            personalSignature:"但有些在观望的商家不是很清楚,所以今天我们来讲讲收钱吧。"
        },
        isFollowed:false
    },
    {
        userInfo:{
            avatar:"/images/community/recommend/Avatar.png",
            name:"热爱奶油笑不停",
            personalSignature:"但有些在观望的商家不是很清楚,所以今天我们来讲讲收钱吧。"
        },
        isFollowed:false
    },
    {
        userInfo:{
            avatar:"/images/community/recommend/Avatar.png",
            name:"热爱奶油笑不停",
            personalSignature:"但有些在观望的商家不是很清楚,所以今天我们来讲讲收钱吧。"
        },
        isFollowed:false
    },
    {
        userInfo:{
            avatar:"/images/community/recommend/Avatar.png",
            name:"热爱奶油笑不停",
            personalSignature:"但有些在观望的商家不是很清楚,所以今天我们来讲讲收钱吧。"
        },
        isFollowed:false
    },
    {
        userInfo:{
            avatar:"/images/community/recommend/Avatar.png",
            name:"热爱奶油笑不停",
            personalSignature:"但有些在观望的商家不是很清楚,所以今天我们来讲讲收钱吧。"
        },
        isFollowed:false
    },
    {
        userInfo:{
            avatar:"/images/community/recommend/Avatar.png",
            name:"热爱奶油笑不停",
            personalSignature:"但有些在观望的商家不是很清楚,所以今天我们来讲讲收钱吧。"
        },
        isFollowed:false
    },
    {
        userInfo:{
            avatar:"/images/community/recommend/Avatar.png",
            name:"热爱奶油笑不停",
            personalSignature:"但有些在观望的商家不是很清楚,所以今天我们来讲讲收钱吧。"
        },
        isFollowed:false
    },
]
const CardLeft = (useInfo:UserInfoBaseClass) => {
    return(
        <div className={"flex items-center"}>
            <Image src={useInfo.avatar} width={52} height={52} alt={"avatar"} className={"rounded-full"}/>
            <div className={"ml-14px"}>
                <div className={"text-#292929 text-16px"}>{useInfo.name}</div>
                <div className={"text-12px text-#666 mt-6px"}>{useInfo.personalSignature}</div>
            </div>
        </div>
    )
}

const CardFansOrFollow = (userInfo:FansOrFollowClass) => {
    console.log(userInfo.isFans)
    return(
        <div className={"flex items-center justify-between w-820px h-95px p-21px bg-#fff rounded-3px text-14px"}>
            <CardLeft avatar={userInfo.userInfo.userInfo.avatar} name={userInfo.userInfo.userInfo.name} personalSignature={userInfo.userInfo.userInfo.personalSignature}/>
            {
                userInfo.isFans
                    ?
                    <div className={"flex"}>
                        {userInfo.userInfo.isFollowed && <button className={"w-63px h-25px bg-#F1F1F1 rounded-3px mr-12px btn btn-xs p0 text-14px fw-400"}>
                            互关
                        </button>}
                        <button className={"w-63px h-25px bg-#F1F1F1 rounded-3px flex items-center btn btn-xs p0 text-14px fw-400"}>
                            <span className={"i-my-icons-private_letter w-14.69px h-13.42px relative left-3px"}></span>
                            <span>私信</span>
                        </button>
                    </div>
                    :
                    <div className={"flex"}>
                        <button className={"w-63px h-25px bg-#F1F1F1 rounded-3px mr-12px  btn btn-xs p0 text-14px fw-400"}>已关注</button>
                        <button className={"w-63px h-25px bg-#F1F1F1 rounded-3px flex items-center btn btn-xs p0 text-14px fw-400"}>
                            <span className={"i-my-icons-private_letter w-14.69px h-13.42px relative left-3px"}></span>
                            <span>私信</span>
                        </button>
                    </div>
            }
        </div>
    )
}

const CardCircle = (userInfo:CircleClass) => {
    return(
        <div className={"flex items-center flex items-center justify-between w-820px h-95px p-21px bg-#fff rounded-3px text-12px"}>
            <CardLeft avatar={userInfo.userInfo.avatar} name={userInfo.userInfo.name} personalSignature={userInfo.userInfo.personalSignature}/>
            <div>
                <span>
                    <span>{userInfo.joinCount}</span>
                    <span className={"text-#999 ml-2px"}>加入</span>
                </span>
                <span className={"ml-10px"}>
                    <span>{userInfo.fansCount}</span>
                    <span className={"text-#999 ml-2px"}>粉丝</span>
                </span>
            </div>
        </div>
    )
}
const fans = () => {
    return(
        <div>
            <span>粉丝：</span>
            <span>28</span>
            <div className={"space-y-10px mt-9px"}>
                {userInfoTest.map((item,index)=> (
                    <CardFansOrFollow isFans={true} userInfo={item}  key={index}/>
                ))}
            </div>
        </div>
    )
}

const follow = () => {
    return (
        <div>
            <span>关注：</span>
            <span>28</span>
            <div className={"space-y-10px mt-9px"}>
                {userInfoTest2.map((item,index)=> (
                    <CardFansOrFollow userInfo={item} isFans={false} key={index}/>
                ))}
            </div>
        </div>
    )
}

const circle = () => {
    return (
        <div>
            <span>圈子：</span>
            <span>28</span>
            <div className={"space-y-10px mt-9px"}>
                {userInfoTest.map((item,index)=> (
                    <CardCircle userInfo={item.userInfo}  key={index} fansCount={10} joinCount={25}/>
                ))}
            </div>
        </div>
    )
}
const Page = (props:any) => {
    const [activeNavTab, setActiveNavTab] = useState(props.searchParams.nav);

    const renderContent = () => {
        switch (activeNavTab) {
            case 'fans':
                return fans();
            case 'follow':
                return follow();
            case 'circle':
                return circle();
            default:
                return fans(); // 默认显示粉丝内容
        }
    };
    return(
        <div className={"flex mt-16px"}>
            {/*左侧三个导航栏*/}
            <div className={"justify-between items-end w-10vw"}>
                <div className={"mb-16px flex flex-col w-10vw"}>
                    <div className={"flex"}>
                        {activeNavTab === 'fans' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                        <button
                            className={ "pr-4.5vw h-48px w-10vw " + (activeNavTab === 'fans' ? "hover:text-primary text-primary font-semibold bg-#FFE5D9 bg-opacity-40 rounded-[3px] border-#292929" : "bg-transparent hover:text-primary text-#646464")}
                            onClick={() => setActiveNavTab('fans')}
                        >
                            粉丝
                        </button>
                        {activeNavTab === 'fans' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                    </div>
                    <div className={"flex"}>
                        {activeNavTab === 'follow' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                        <button
                            className={ "pr-4.5vw h-48px w-10vw " + (activeNavTab === 'follow' ? "hover:text-primary text-primary font-semibold bg-#FFE5D9 bg-opacity-40 rounded-[3px] border-#292929" : "bg-transparent hover:text-primary text-#646464")}
                            onClick={() => setActiveNavTab('follow')}
                        >关注
                        </button>
                        {activeNavTab === 'follow' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                    </div>
                    <div className={"flex"}>
                        {activeNavTab === 'circle' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                        <button
                            className={ "pr-4.5vw h-48px w-10vw " + (activeNavTab === 'circle' ? "hover:text-primary text-primary font-semibold bg-#FFE5D9 bg-opacity-40 rounded-[3px] border-#292929" : "bg-transparent hover:text-primary text-#646464")}
                            onClick={() => setActiveNavTab('circle')}
                        >圈子
                        </button>
                        {activeNavTab === 'circle' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                    </div>
                </div>
            </div>
            <div className={"ml-40px pb-30px"}>
                {renderContent()}
            </div>
        </div>
    )
}

export default Page;