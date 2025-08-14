"use client"
import Image from 'next/image'
import ModelModal from "@/components/platform/other/ModelModal";
import React, {useState} from "react";
import PaymentMethod from "@/components/platform/other/PaymentMethod";
import ImageGallery from "@/components/community/mall/ImageGallery";
import PartyASBusinessCard from "@/components/community/mall/PartyASBusinessCard";
import shoppingCartStore from "@/stores/shoppingCartStore";

//展览图的数据类型
export interface ImageGalleryClass {
    id: number,
    isStar: boolean,
    images: string[]
}

// 商品数据类型
interface ProductClass {
    id: number,
    category: string,
    name: string,
    fileSize: string,
    fileType: string,
    saleCount: number,
    starCount: number,
    price: number,
    images: ImageGalleryClass
    // 添加其他需要的字段
}

const Page = () => {

    const [isCartModalOpen, setIsCartModalOpen] = useState(false);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
    const [isPay, setIsPay] = useState(false);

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
        console.log(shoppingCartStore.isOpenCart + "123123")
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
    //商品数据
    const productData: ProductClass =
        {
            id: 1,
            category: "模型",
            name: "狗狗3D模型，电商模型，超现实风，有材质，狗狗3D模型，电商模型，超现实风，有材质",
            price: 100,
            fileSize: "2.3mb",
            fileType: ".OBJ",
            saleCount: 12590,
            starCount: 90,
            images: imageGalleryData
        }
    return (
        <div className={"min-h-screen w-full mt-57px mb-40px flex justify-between"}>
            {/*正文部分*/}
            <div className={"w-full flex justify-center"}>
                <div className={"w-863px bg-#fff justify-center items-center flex-col px-23px pt-14px pb-40px"}>
                    {/*顶部分类介绍*/}
                    <div className={"text-12px font-semibold text-#878787"}>3ds Max模型详情
                    </div>
                    <div className={"w-full flex justify-center mt-15px"}>
                        <div className={"w-718px"}>
                            <div className={"flex flex-col"}>
                                {/*标题概要*/}
                                <div className={"mb-17px"}>
                                <span
                                    className={"mr-15px w-56px h-25px rounded-3px text-14px fw-400 btn btn-xs btn-primary text-base-100"}>{productData.category}</span>
                                    <span
                                        className={" text-20px text-#292929 font-semibold leading-38px"}>{productData.name}</span>
                                </div>
                                {/*图片导览部分*/}
                                {ImageGallery(imageGalleryData)}
                                {/*商品介绍部分*/}
                                <div>
                                    {/*<div className={"flex text-14px fw-400 items-center"}>*/}
                                    {/*    <Image src={"/images/platform/model/Avatar.png"} alt={"Avatar"} width={40} height={40}/>*/}
                                    {/*    <span className={"ml-16px"}>设计师的小卖店</span>*/}
                                    {/*</div>*/}
                                    {/*    <div className={"flex mt-19px items-center"}>*/}
                                    {/*<span*/}
                                    {/*    className={"btn btn-xs w-64px h-32px bg-primary mr-12px flex justify-center items-center text-base-100 fw-400"}>模型</span>*/}
                                    {/*        <span className={"text-24px fw-600"}> 3D汽车模型机器人模型，汽车人模，3D汽车模型</span>*/}
                                    {/*    </div>*/}
                                    {/*    <div className={"text-16px text-[#666] mt-13px"}>ID 25231560215</div>*/}
                                    {/*    <div className={"text-[#666] flex space-x-71px mt-27px"}>*/}
                                    {/*        <div>*/}
                                    {/*            <div>文件大小</div>*/}
                                    {/*            <div>2.3MB</div>*/}
                                    {/*        </div>*/}
                                    {/*        <div>*/}
                                    {/*            <div>文件类型</div>*/}
                                    {/*            <div>.OBJ</div>*/}
                                    {/*        </div>*/}
                                    {/*        <div>*/}
                                    {/*            <div>所属行业</div>*/}
                                    {/*            <div>汽车</div>*/}
                                    {/*        </div>*/}
                                    {/*    </div>*/}
                                    {/*    <div className={"text-[#666] flex space-x-71px mt-20px"}>*/}
                                    {/*        <div>*/}
                                    {/*            <div>销售数量</div>*/}
                                    {/*            <div>12650</div>*/}
                                    {/*        </div>*/}
                                    {/*        <div>*/}
                                    {/*            <div>模型评分</div>*/}
                                    {/*            <div className={"text-primary"}>4.6</div>*/}
                                    {/*        </div>*/}
                                    {/*        <div>*/}
                                    {/*            <div>视频预览</div>*/}
                                    {/*            <div>https://www.baidu.com</div>*/}
                                    {/*        </div>*/}
                                    {/*    </div>*/}
                                    {/*    <div className={"mt-23px text-primary fw-600"}>*/}
                                    {/*        <span className={"text-14px"}>￥</span>*/}
                                    {/*        <span className={"text-32px"}>128</span>*/}
                                    {/*    </div>*/}
                                    {/*    <div className={"flex mt-13px text-16px items-center"}>*/}
                                    {/*        <button*/}
                                    {/*            onClick={handleAddToCart}*/}
                                    {/*            className="w-112px h-40px rounded-5px bg-black flex justify-center items-center text-base-100 mr-16px*/}
                                    {/*    transition-opacity duration-300 focus:outline-none focus:ring-2 focus:ring-black active:opacity-50"*/}
                                    {/*        >*/}
                                    {/*            加入购物车*/}
                                    {/*        </button>*/}
                                    {/*        <button*/}
                                    {/*            onClick={handleBuyNow}*/}
                                    {/*            className="w-112px h-40px rounded-5px bg-primary justify-center items-center text-base-100 mr-10px*/}
                                    {/*    transition-opacity duration-300 focus:outline-none focus:ring-2 focus:ring-primary active:opacity-50"*/}
                                    {/*        >*/}
                                    {/*            <span>立即下载</span>*/}
                                    {/*            <span className="text-12px"> 95折</span>*/}
                                    {/*        </button>*/}
                                    {/*        <span className="text-12px">你已经是高级赞助者，可直接下载</span>*/}
                                    {/*    </div>*/}
                                </div>
                            </div>
                            <div>
                                <div className={"mb-12px mt-31px text-#292929"}>更多相似模型</div>
                                <div className={"flex space-x-21px"}>
                                    <Image src={"/images/community/mall/Product1.png"} alt={"More Recommend"} width={224}
                                           height={170} className={"rounded-3px"}/>
                                    <Image src={"/images/community/mall/Product2.png"} alt={"More Recommend"}  width={224}
                                           height={170} className={"rounded-3px"}/>
                                    <Image src={"/images/community/mall/Product1.png"} alt={"More Recommend"}  width={224}
                                           height={170} className={"rounded-3px"}/>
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
                            <div className={"text-14px text-#292929 font-semibold"}>文件大小</div>
                            <div className={"text-12px text-#666 fw-300 mt-8px"}>{productData.fileSize}</div>
                        </div>
                        <div className={"mb-32px"}>
                            <div className={"text-14px text-#292929 font-semibold"}>文件类型</div>
                            <div className={"text-12px text-#666 fw-300 mt-8px"}>{productData.fileType}</div>
                        </div>
                        <div className={"mb-32px"}>
                            <div className={"text-14px text-#292929 font-semibold"}>销售数量</div>
                            <div className={"text-12px text-#666 fw-300 mt-8px"}>{productData.saleCount}</div>
                        </div>
                        <div className={"mb-32px"}>
                            <div className={"text-14px text-#292929 font-semibold"}>收藏数</div>
                            <div className={"text-12px text-#666 fw-300 mt-8px"}>{productData.starCount}</div>
                        </div>
                        <div className={"mb-32px"}>
                            <div className={"text-14px text-#292929 font-semibold"}>商品价格</div>
                            <div className={"text-12px text-#292929 font-semibold mt-8px"}>
                                <span>￥</span>
                                <span className={"text-26px"}>{productData.price}</span>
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
                                                   }}>立即购买</button>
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
