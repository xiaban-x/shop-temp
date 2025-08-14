"use client"
import Image from 'next/image'
import ModelModal from "@/components/platform/other/ModelModal";
import React, {useState} from "react";
import PaymentMethod from "@/components/platform/other/PaymentMethod";
import Link from "next/link";
import ImageGallery from "@/components/community/mall/ImageGallery";
import PartyASBusinessCard from "@/components/community/mall/PartyASBusinessCard";
import shoppingCartStore from "@/stores/shoppingCartStore";
import ServiceListCard from "@/components/community/service/ServiceListCard";
import {ServiceInfoClass} from "@/app/[locale]/community/service/[list]/page";

//展览图的数据类型
export interface ImageGalleryClass {
    id: number,
    isStar: boolean,
    images: string[]
}
//项目列表数据类型
interface DeliveredProjectsClass{
    id: number,
    name: string,
    images: string,
}
//评价数据类型
interface EvaluateClass{
    id: number,
    name: string,
    avatar: string,
    content: string,
    star: number,
    date: string,
}
// 服务数据类型
interface ServiceClass {
    id: number,
    category: string,
    name: string,
    //展示的图片
    images: ImageGalleryClass
    introduce: string,
    skills: string[],
    deliveredProjects: DeliveredProjectsClass[],
    evaluate: EvaluateClass[],
    address: string,
    goodLanguage: string,
    proficiency: string,
    price: number,
}

const Page = () => {

    const [isCartModalOpen, setIsCartModalOpen] = useState(false);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
    const [isPay, setIsPay] = useState(false);
    const handleAddToCart = () => {
        setIsCartModalOpen(true);
        // 处理加入购物车逻辑
    };

    const handleBuyNow = () => {
        setIsPaymentModalOpen(true);
        // 处理购买逻辑
    };

    const handlePaymentSuccess = () => {
        setIsPay(true);
        setIsPaymentModalOpen(false);
        setIsSuccessModalOpen(true);
        // 处理支付成功逻辑
    };

    // 打开购物车
    const handleOpenShoppingCart = () => {
        setIsCartModalOpen(false);
        shoppingCartStore.setIsOpenCart(true);
    }
    //展览图数据
    const imageGalleryData: ImageGalleryClass = {
        id: 1,
        isStar: false,
        images: [
            '/images/community/mall/Product1.png',
            '/images/community/mall/Product2.png',
            '/images/community/mall/Product1.png',
            '/images/community/mall/Product1.png',
            '/images/community/mall/Product1.png',
            '/images/community/mall/Product2.png',
            '/images/community/mall/Product1.png',
            '/images/community/mall/Product2.png',
        ]
    }
    //服务案例数据
    const deliveredProjects: DeliveredProjectsClass[] = [
        {
            id: 1,
            name: "黎明之夜",
            images: "",
        },
        {
            id: 2,
            name: "巴黎大街",
            images: "",
        },
        {
            id: 3,
            name: "世博园议会",
            images: "",
        },
        {
            id: 4,
            name: "巴尔葛琦奥服",
            images: "",
        },
        {
            id: 5,
            name: "鸟巢演唱会",
            images: "",
        },
    ]
    //评价数据
    const evaluates: EvaluateClass[] = [
        {
            id: 1,
            name: "我的城市没有海",
            avatar: "/images/platform/model/Avatar.png",
            content: "尽管在这一学期我的进步很大，但在学习生活中仍然存在着许多问题，比如说我在学习上虽然很有钻研精神，可我的基础环节相对于好同学而言还是比较薄弱的，在面对困难的时候，缺乏冷静，也缺乏韧劲，所以今后我要在这些方面下足功夫以弥补这些缺点，提高我的基础水平，尤其在英语方面，我要化更多的时间，这样才能更上一层楼。",
            star: 5,
            date: "2022-10-10",
        }
    ]
    //商品数据
    const serviceData: ServiceClass =
        {
            id: 1,
            category: "模型",
            name: "我会做网站ui设计、仪表板、移动应用程序、UIUX设计、UIUX设计UIUX设计、UIUX设计",
            images: imageGalleryData,
            introduce: "你好！我是Alinam，一名高级Web开发人员，庆祝在Fiverr工作12周年！我已经在这里完成了4000多个WordPress项目，对于我在全球范围内的成功感到非常谦卑和感激！：）我的热情是创建美观、适合移动设备的WordPress网站。我负责复杂的WordPress预订网站、多语言网页设计、复杂表单、WPBakery和Elementor。我可以重新设计您现有的网站，也可以将Wix、Figma、PSD转换为WordPress！一旦我交付网站，我确保您无需编码技能即可轻松编辑它。请与我联系并告知您的要求",
            skills: ["现代、响应式WordPress 设计","轻松编辑的Wordpress（Elementor/WPBakery)","快速加载、防黑客、SEO友好","博客、实时聊天、号召性用语按钮、简洁的代码","Mailchimp通讯表格、Google地图和分析"],
            deliveredProjects: deliveredProjects,
            evaluate: evaluates,
            address: "纽约",
            goodLanguage: "中文",
            proficiency: "中级",
            price: 100,
        }
    //推荐服务数据
    const productInfos:ServiceInfoClass[] = [
        {
            id:1,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            proficiency: "专家",
            avatar: "/images/platform/model/Avatar.png",
            author: "刘亚兰",
            isStar: false
        },
        {
            id:2,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            proficiency: "专家",
            avatar: "/images/platform/model/Avatar.png",
            author: "刘亚兰",
            isStar: false
        },
        {
            id:3,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            proficiency: "专家",
            avatar: "/images/platform/model/Avatar.png",
            author: "刘亚兰",
            isStar: false
        },
    ]
    const StarComment = ( numberOfStars:number) => {
        const divArray = Array.from({ length: numberOfStars }, (_, index) => index + 1);

        return (
            <div className={"flex space-x-5px"}>
                {divArray.map((index) => (
                    <span key={index} className={"i-my-icons-service_star"}>
                    </span>
                ))}
            </div>
        );
    }
    return (
        <div className={"min-h-screen w-full mt-57px mb-40px flex justify-between text-#292929"}>
            {/*正文部分*/}
            <div className={"w-full flex justify-center"}>
                <div className={"w-863px bg-#fff justify-center items-center flex-col px-23px pt-14px pb-40px"}>
                    {/*顶部分类介绍*/}
                    <div className={"text-12px font-semibold text-#878787"}>3ds
                        Max模型详情
                    </div>
                    <div className={"w-full flex justify-center mt-15px"}>
                        <div className={"w-718px"}>
                            <div className={"flex flex-col"}>
                                {/*标题概要*/}
                                <div className={"mb-17px"}>
                                <span
                                    className={"mr-15px w-56px h-25px rounded-3px text-14px fw-400 btn btn-xs btn-primary text-base-100"}>{serviceData.category}</span>
                                    <span
                                        className={" text-20px text-#292929 font-semibold leading-38px"}>{serviceData.name}</span>
                                </div>
                                {/*图片导览部分*/}
                                {ImageGallery(imageGalleryData)}
                            </div>
                            {/*自我介绍*/}
                            <div>
                                <div className={"text-18px font-semibold mb-17px"}>自我介绍</div>
                                <div className={"bg-#F6F6F6 rounded-3px text-14px text-#666 fw-400 leading-24px px20px py-15px"}>{serviceData.introduce}</div>
                            </div>
                            {/*我所会的技能*/}
                            <div className={"mt-34px"}>
                                <div className={"text-18px font-semibold"}>我所会的技能</div>
                                <div className={"pl-17px space-y-13px mt-17px fw-500"}>
                                    {serviceData.skills.map((item,index)=>(
                                        <div key={index} className={"flex items-center"}>
                                            <span className={"w-20px h-19px i-my-icons-skill mr-8px"}></span>
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {/*交付过的项目*/}
                            <div className={"mt-37px"}>
                                <div className={"flex justify-between"}>
                                    <div className={"text-18px font-semibold"}>交付过的项目</div>
                                    <div>
                                        <span>查看全部项目(</span>
                                        <span>{serviceData.deliveredProjects.length}</span>
                                        <span>) &gt;</span>
                                    </div>
                                </div>
                                {/*图片集*/}
                                <div></div>
                            </div>
                            {/*评论*/}
                            <div className={"mt-34px"}>
                                <div className={"text-18px font-semibold mb-20px"}>他们认为我的服务如何</div>
                                {/*评论卡片*/}
                                <div className={"flex items-start mb-20px"}>
                                    <Image src={serviceData.evaluate[0].avatar} alt={"avatar"} width={52} height={52}/>
                                    <div className={"ml-10px"}>
                                        <div className={"flex items-end mb-5px"}>
                                            {/*姓名*/}
                                            <div className={"font-semibold mr-10px"}>{serviceData.evaluate[0].name}</div>
                                            {/*时间*/}
                                            <div className={"text-12px text-#666"}>{serviceData.evaluate[0].date}</div>
                                        </div>
                                        <div className={"text-12px text-#666 mb-5px w-636px"}>{serviceData.evaluate[0].content}</div>
                                        <div>
                                            {
                                                StarComment(serviceData.evaluate[0].star)
                                            }
                                        </div>
                                    </div>
                                </div>
                                <div className={"pt-14px border-t border-#CDCDCD"}>
                                    <span>查看全部评论 </span>
                                    <span>&gt;</span>
                                </div>
                            </div>
                            <div className={"mt-34px"}>
                                <div className={"mb-17px text-18px font-semibold text-#292929"}>或许你对他们的服务也感兴趣</div>
                                <div className={"flex space-x-43px"}>
                                    {productInfos.map((item,index)=>(
                                        <div key={index}>
                                            {ServiceListCard(item)}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <ModelModal isOpen={isCartModalOpen} handleClose={() => setIsCartModalOpen(false)}>
                        {/* 加入购物车成功的内容 */}
                        <div className={"w-654px h-358px flex flex-col justify-center pt-18px"}>
                            <div className={"flex flex-col justify-center items-center"}>
                                <div className={"bg-[#38EC96] flex justify-center items-center w-87px h-87px rounded-full"}>
                                    <span className={"i-my-icons-success w-60px h-60px"}></span>
                                </div>
                                <div className={"mt-24px text-16px"}>已成功加入购物车</div>
                            </div>
                            <div className={"flex justify-between mt-73px"}>
                                <div className={"btn ml-84px"} onClick={() => {
                                    handleOpenShoppingCart()
                                }}>查看购物车</div>
                                <div className={"btn mr-68px bg-base-100"}
                                     onClick={() => setIsCartModalOpen(false)}>继续看看
                                </div>
                            </div>
                        </div>
                    </ModelModal>

                    <ModelModal isOpen={isPaymentModalOpen} handleClose={() => setIsPaymentModalOpen(false)}>
                        {/* 支付页面 */}
                        <div className={"w-869px h-638px"}>
                            {/* 支付相关的内容 */}
                            <div className={"w-full h-full"}>
                                {/*顶部黑色部分*/}
                                <div className={"bg-black flex pt-21px pl-45px pb-20px rounded-t-15px"}>
                                    <div className={"mr-14px border-2px border-base-100 rounded-full"}>
                                        <Image src={"/images/platform/model/Avatar.png"} alt={"Avatar"} width={50}
                                               height={50}/>
                                    </div>
                                    <div>
                                        <div className={"text-base-100 mb-5px"}>我的城市还没有海</div>
                                        <div
                                            className={"flex justify-center items-center w-72px h-23px bg-base-100 rounded-full text-12px"}>普通用户
                                        </div>
                                    </div>
                                </div>

                                {/*主体部分*/}
                                <div className={"flex pl-45px h-544px w-full"}>
                                    {/*左侧部分*/}
                                    <div className={"text-14px fw-600 pt-25px border-r-1px border-[#ADADAD] pr-24px"}>
                                        <div>商品信息</div>
                                        <div className={"mt-20px"}>
                                            <Image src={"/images/platform/model/DetailSmallCard.png"} alt={"Avatar"}
                                                   width={120}
                                                   height={120}/>
                                        </div>
                                        <div className={"mt-20px"}>
                                            <div>商品名称</div>
                                            <div className={"fw-300 w-159px"}>3D汽车让模型机器人模型</div>
                                        </div>
                                        <div className={"mt-20px"}>
                                            <div>商品Id</div>
                                            <div className={"fw-300"}>054454856122</div>
                                        </div>
                                        <div className={"mt-20px"}>
                                            <div>商品价格</div>
                                            <div className={"fw-300"}>59.00</div>
                                        </div>
                                        <div
                                            onClick={() => setIsPaymentModalOpen(false)}
                                            className={"btn btn-xs w-101px h-34px mt-23px rounded-full bg-base-100 border-1px border-base-300"}>返回上页
                                        </div>
                                        <div className={"btn btn-xs w-101px h-34px mt-20px"} onClick={() => handlePaymentSuccess()}>模拟支付成功效果</div>
                                    </div>
                                    {/*右侧部分*/}
                                    <div className={"text-14px w-full"}>
                                        {/*右侧的上半部分*/}
                                        <div
                                            className={"pt-20px pb-32.5px pl-52px flex items-center justify-between pr-93px border-b-1px border-[#ADADAD]"}>
                                            <div className={"flex flex-col space-y-7px"}>
                                                <div className={"text-16px fw-600 text-[#292929]"}>订单信息</div>
                                                <div  className={"text-14px text-[#292929]"}>
                                                    <span className={"text-[#666]"}>商品订单：</span>
                                                    <span>254024550151102</span>
                                                </div>
                                                <div>
                                                    <span className={"text-[#666]"}>付款订单：</span>
                                                    <span>25124151102</span>
                                                </div>
                                                <div>
                                                    <span className={"text-[#666]"}>商品价格：</span>
                                                    <span>59.00元</span>
                                                </div>
                                                <div>
                                                    <span className={"text-[#666]"}>付款价格：</span>
                                                    <span>59.00</span>
                                                </div>
                                                <div>
                                                    <span className={"text-[#666]"}>会员抵消：</span>
                                                    <span>0.00元</span>
                                                    <span className={"text-[#666] text-10px ml-9px"}>开通会员更划算，</span>
                                                    <span className={"text-primary text-10px"}>去开通</span>
                                                </div>
                                                <div>
                                                    <span className={"text-[#666]"}>订单生成时间：</span>
                                                    <span>2023-12-12 14:23:20</span>
                                                </div>
                                            </div>
                                            {/*盖章部分*/}
                                            <div
                                                className={"w-117px h-117px flex justify-center items-center border-4px rounded-full"}>
                                                <div
                                                    className={"w-87px h-87px flex justify-center items-center border-1px rounded-full text-14px fw-600 transform rotate-[-15deg]"}>
                                                    订单已生成
                                                </div>
                                            </div>
                                        </div>
                                        {/*右侧下半部分*/}
                                        <div className={"pt-20px pb-32.5px pl-52px flex flex-col pr-50px "}>
                                            <div className={"text-16px fw-600 mb-10px"}>付款方式</div>
                                            <div className={"flex"}>
                                                {/*二维码*/}
                                                <div>
                                                    <Image src={"/images/platform/model/QRCode.png"} alt={"QRCode"}
                                                           width={124}
                                                           height={124}/>
                                                </div>
                                                {/*选择付款方式*/}
                                                <PaymentMethod></PaymentMethod>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </ModelModal>

                    <ModelModal isOpen={isSuccessModalOpen} handleClose={() => setIsSuccessModalOpen(false)}>
                        {/* 支付成功的内容 */}
                        <div className={"w-654px h-358px flex flex-col justify-center pt-18px text-24px"}>
                            <div className={"flex flex-col justify-center items-center"}>
                                <div className={"flex items-center mt-70px"}>
                                    <div className={"bg-[#38EC96] flex justify-center pt-3px items-center w-34px h-34px rounded-full"}>
                                        <span className={"i-my-icons-success w-24px h-24px"}></span>
                                    </div>
                                    <div className={"ml-9px text-25px text-#5BC666 font-semibold"}>付款成功</div>
                                </div>
                                <div className={"text-#292929 mt-18px font-semibold"}>你的商品已购买成功</div>
                                <div className={"w-full mt-103px border-t border-#ADADAD pt-23px pl-442px pb-24px pr-26px"}>
                                   <button className={"mr-9px w-84px h-30px rounded-3px text-#666 border-0.5 border-#DDD btn btn-sm btn-ghost fw-500"}
                                        onClick={()=>setIsSuccessModalOpen(false)}>返回</button>
                                   <button className={"w-84px h-30px rounded-3px text-base-100 btn btn-sm btn-primary fw-500"}>去下载</button>
                                </div>
                            </div>
                        </div>
                    </ModelModal>
                </div>
            </div>
            {/*右侧部分*/}
            <div className={"mr-20px"}>
                <PartyASBusinessCard></PartyASBusinessCard>
                {/*商品信息*/}
                <div className={"w-300px bg-#F7F8F9 mt-12px"}>
                    {/*上半部分*/}
                    <div className={"pt-10px pl-20px border-b-1 border-#E1E1E1"}>
                        <div className={"text-#292929 font-semibold"}>商品信息</div>
                        <div className={"mt-8px border-b border-#E1E1E1 flex text-14px font-light items-center bg-#F7F8F9 pb-9px pt-9px"}>
                            <Image src={"/images/platform/model/Avatar.png"} alt={"avatar"} width={24} height={24} className={"border border-primary rounded-full relative z-5"}></Image>
                            <Image src={"/images/platform/model/Avatar.png"} alt={"avatar"} width={24} height={24} className={"border border-primary rounded-full relative z-4 right-8px"}></Image>
                            <Image src={"/images/platform/model/Avatar.png"} alt={"avatar"} width={24} height={24} className={"border border-primary rounded-full relative z-3 right-16px"}></Image>
                            <div className={"text-#9D9D9D"}>
                                <span>等20人下载</span>
                            </div>
                        </div>
                    </div>
                    {/*下半部分*/}
                    <div className={"px-24px py-16px"}>
                        <div className={"mb-32px"}>
                            <div className={"text-14px text-#292929 font-semibold"}>所在地区</div>
                            <div className={"text-12px text-#666 fw-300 mt-8px"}>{serviceData.address}</div>
                        </div>
                        <div className={"mb-32px"}>
                            <div className={"text-14px text-#292929 font-semibold"}>擅长语言</div>
                            <div className={"text-12px text-#666 fw-300 mt-8px"}>{serviceData.goodLanguage}</div>
                        </div>
                        <div className={"mb-32px"}>
                            <div className={"text-14px text-#292929 font-semibold"}>熟练阶段</div>
                            <div className={"text-12px text-#666 fw-300 mt-8px"}>{serviceData.proficiency}</div>
                        </div>
                        <div className={"mb-32px"}>
                            <div className={"text-14px text-#292929 font-semibold"}>服务案例</div>
                            <div className={"text-12px text-#666 fw-300 mt-8px"}>{serviceData.deliveredProjects.length}</div>
                        </div>
                        <div className={"mb-32px"}>
                            <div className={"text-14px text-#292929 font-semibold"}>服务价格</div>
                            <div className={"text-12px text-#292929 font-semibold mt-8px"}>
                                <span>￥</span>
                                <span className={"text-26px"}>{serviceData.price}起</span>
                            </div>
                        </div>
                        {/*两个按钮*/}
                        <div className={"flex items-end"}>
                            <button className={"w-116px h-36px fw-500 rounded-3px text-base-100 btn btn-sm btn-neutral bg-#383B3F"}
                                onClick={()=>{
                                    setIsCartModalOpen(true)
                                }}>加入购物车</button>
                            <div className={"ml-11px"}>
                                <div>
                                    <span className={"w-14px h-14px i-my-icons-purchase_item"}></span>
                                    <span className={"text-10px text-#666 ml-3px"}>购买事项</span>
                                </div>
                                {
                                    isPay?<button className={"w-116px h-36px fw-500 rounded-3px text-base-100 btn btn-sm btn-primary"}>去下载</button>:<button className={"w-116px h-36px fw-500 rounded-3px text-base-100 btn btn-sm btn-primary"}
                                                   onClick={()=>{
                                                       setIsPaymentModalOpen(true)
                                                   }}>购买服务</button>
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Page
