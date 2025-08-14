import Image from "next/image";
import React from "react";

const HeadIntroduceNotAtTop = () => {
    return <div className={"fixed z-999 w-81.9vw h-64px top-40px bg-base-100 flex items-center justify-between"}>
                {/*圈子左侧*/}
                <div className={"flex items-center"}>
                    <Image src={"/images/community/circle/AvatarNotAtTop.png"} alt={"avatar"} width={36}
                           height={36} className={"ml-20px mr-21px"}></Image>
                    <span className={"text-24px font-semibold"}>新智元</span>
                    <Image src={"/images/community/circle/Medal1.png"} alt={"medal"} width={25}
                           height={25} className={"ml-25px mr-8px"}></Image>
                    <Image src={"/images/community/circle/Medal2.png"} alt={"medal"} width={25}
                           height={25}></Image>
                </div>
                {/*关注和加入圈子部分*/}
                <div className={"flex items-center"}>
                    <div className={"btn btn-sm w-90px h-32px text-sm bg-transparent border border-primary text-primary"}>关注</div>
                    <div className={"w-150px h-32px ml-15px mr-25px p0 btn btn-sm bg-primary text-base-100 flex justify-center items-center"}>
                        <span className={"text-base font-medium relative left-7px"}>￥29</span>
                        <span className={"text-xs font-medium mr-10px"}>/月</span>
                        <span className={"text-sm font-semibold pr-15px"}>加入圈子</span>
                    </div>
                </div>
            </div>
}

export default HeadIntroduceNotAtTop
