import {DigitalGoodCard, DigitalGoodGroupProps} from "@/components/dashboard/comment/card/DigitalGoodCard";
import {ServiceCommentCard} from "@/components/dashboard/comment/card/ServiceCommentCard";

const Page = () => {
    const digitalGoods: DigitalGoodGroupProps[] = [
        {
            digitalGoodGroup: [
                {
                    url: "/images/dashboard/comment/Rectangle 2842.png",
                    title: "我的城市没有海",
                    time: "2020.05.23",
                    desc: "3D模型汽车人模型",
                    star: 5,
                },
                {
                    url: "/images/dashboard/comment/Rectangle 2842.png",
                    title: "我的城市没有海",
                    time: "2020.05.23",
                    desc: "3D模型汽车人模型",
                    star: 4,
                },
                {
                    url: "/images/dashboard/comment/Rectangle 2842.png",
                    title: "我的城市没有海",
                    time: "2020.05.23",
                    desc: "3D模型汽车人模型",
                    star: 2,
                },
                {
                    url: "/images/dashboard/comment/Rectangle 2842.png",
                    title: "我的城市没有海",
                    time: "2020.05.23",
                    desc: "3D模型汽车人模型",
                    star: 5,
                },
                {
                    url: "/images/dashboard/comment/Rectangle 2842.png",
                    title: "我的城市没有海",
                    time: "2020.05.23",
                    desc: "3D模型汽车人模型",
                    star: 5,
                },
                {
                    url: "/images/dashboard/comment/Rectangle 2842.png",
                    title: "我的城市没有海",
                    time: "2020.05.23",
                    desc: "3D模型汽车人模型",
                    star: 5,
                },
                {
                    url: "/images/dashboard/comment/Rectangle 2842.png",
                    title: "我的城市没有海",
                    time: "2020.05.23",
                    desc: "3D模型汽车人模型",
                    star: 5,
                },
                {
                    url: "/images/dashboard/comment/Rectangle 2842.png",
                    title: "我的城市没有海",
                    time: "2020.05.23",
                    desc: "3D模型汽车人模型",
                    star: 5,
                },
            ],
        },
    ];
    return(
        <div className="flex flex-col w-full h-full">
            
            <div className="w-full h-617px mt-14px">
                <ServiceCommentCard />
            </div>
        </div>
    )
}

export default Page