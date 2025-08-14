import {DynamicCard, DynamicCardClass} from "@/components/community/recommend/DynamicCard";
import React from "react";

const page = () => {
    const recommendData:DynamicCardClass[] = [
        {
            id:1,
            title: "AIDL如何分片传输大量Parcelable数据列表",
            content: "如下所示是本次升级适配里的示例代码总和，其实 M3 模式下降级，到M2效果真的是一个体力活类似上面三个典型的例子，看出来跟踪默认 Ul的实现并不轻松，虽然于团来…",
            labels: ["图片","视频"],
            avatar: "/images/platform/model/Avatar.png",
            name: "李明",
            likes: 22
        },
        {
            id:2,
            title: "AIDL如何分片传输大量Parcelable数据列表",
            content: "如下所示是本次升级适配里的示例代码总和，其实 M3 模式下降级，到M2效果真的是一个体力活类似上面三个典型的例子，看出来跟踪默认 Ul的实现并不轻松，虽然于团来…",
            labels: ["图片","视频"],
            avatar: "/images/platform/model/Avatar.png",
            name: "李明",
            likes: 22
        },
        {
            id:3,
            title: "AIDL如何分片传输大量Parcelable数据列表",
            content: "如下所示是本次升级适配里的示例代码总和，其实 M3 模式下降级，到M2效果真的是一个体力活类似上面三个典型的例子，看出来跟踪默认 Ul的实现并不轻松，虽然于团来…",
            labels: ["图片","视频"],
            avatar: "/images/platform/model/Avatar.png",
            name: "李明",
            likes: 22
        },
    ]
    return(
        <div className={"space-y-10px mt-27px"}>
            {recommendData.map((item,index)=>(
                <div key={index}>{DynamicCard(item)}</div>
            ))}
        </div>
    )
}

export default page