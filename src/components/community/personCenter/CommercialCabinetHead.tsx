"use client"
import Image from "next/image";
import React, {useState} from "react";

const data = {
    id: 1,
    image: "/images/community/circle/CirclePic.png",
    name: "张天明",
    introduce: "我心永恒~，我心永恒~，我心永恒~，我心永恒~",
    productCount: 10,
    likeCount: 100,
}
const CommercialCabinetHead = () => {
    const [isLike, setIsLike] = useState<boolean>(false);
    return(
        <div className={"bg-base-100 h-240px relative"}>
            {/*背景*/}
            <Image src={"/images/community/circle/CircleDetailBG.png"} alt={"background"} width={0} height={0}
                   sizes={"100vw"} className={"w-full h-140px"}></Image>
            <div className={"flex items-start h-100px"}>
                {/*圈子文字介绍*/}
                <div className={"flex w-full ml-20px mt-8px"}>
                    <div className={""}>
                        {/*圈子头像*/}
                        <Image src={data.image} alt={"pic"} width={300} height={160}
                               className={"absolute top-70px z-5"}></Image>
                        {/*主要文字部分*/}
                        <div className={"ml-320px"}>
                            <div className={"flex items-center"}>
                                <span className={"text-2xl font-semibold"}>{data.name}</span>
                            </div>
                            <div className={"text-sm text-#9E9E9E"}>{data.introduce}</div>
                            {/*底部头像创建等信息*/}
                            <div className={"flex items-center mt-19px text-14px text-#999"}>
                                <span className={"text-#3C3C3C text-12px mr-4px"}>{data.productCount}</span>
                                <span>商品</span>
                                <span className={"text-#3C3C3C text-12px mr-4px ml-10px"}>{data.likeCount}</span>
                                <span>粉丝</span>
                            </div>
                        </div>
                    </div>
                    {/*关注和加入圈子部分*/}
                    <div className={"flex items-center absolute bottom-25px right-26px"}>
                        {
                            isLike ?
                                <button className={"rounded-3px btn btn-sm btn-outline w-90px h-32px border border-#D2D2D2 text-#C7C7C7 fw-500 text-sm"}
                                        onClick={() => setIsLike(false)}>已关注</button>
                                    :
                                <button className={"rounded-3px fw-500 btn btn-sm btn-outline btn-primary w-90px h-32px text-sm border border-primary"}
                                        onClick={() => setIsLike(true)}>关注</button>
                                
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CommercialCabinetHead