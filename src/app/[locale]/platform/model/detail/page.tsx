"use client"
import Image from 'next/image'
import ModelModal from "@/components/platform/other/ModelModal";
import React, {useState} from "react";
import PaymentMethod from "@/components/platform/other/PaymentMethod";
import Link from "next/link";
const Page = () => {

    const [isCartModalOpen, setIsCartModalOpen] = useState(false);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

    const handleAddToCart = () => {
        setIsCartModalOpen(true);
        // 处理加入购物车逻辑
    };

    const handleBuyNow = () => {
        setIsPaymentModalOpen(true);
        // 处理购买逻辑
    };

    const handlePaymentSuccess = () => {
        setIsPaymentModalOpen(false);
        setIsSuccessModalOpen(true);
        // 处理支付成功逻辑
    };

    return (
        <div className={"flex justify-center items-center"}>
            <div className={"xl:w-1400px justify-center items-center flex-col mt-43px mb-40px"}>
                <div className={"flex"}>
                    {/*图片导览部分*/}
                    <div className={"mr-44px"}>
                        <div className={"mb-12px"}>
                            <Image src={"/images/platform/model/DetailBigCard.png"} alt={"Model Card"} width={548}
                                   height={426}/>
                        </div>
                        <div className={"flex space-x-6px"}>
                            <Image src={"/images/platform/model/DetailSmallCard.png"} alt={"Model Card"} width={86}
                                   height={86}/>
                            <Image src={"/images/platform/model/DetailSmallCard.png"} alt={"Model Card"} width={86}
                                   height={86}/>
                            <Image src={"/images/platform/model/DetailSmallCard.png"} alt={"Model Card"} width={86}
                                   height={86}/>
                            <Image src={"/images/platform/model/DetailSmallCard.png"} alt={"Model Card"} width={86}
                                   height={86}/>
                            <Image src={"/images/platform/model/DetailSmallCard.png"} alt={"Model Card"} width={86}
                                   height={86}/>
                            <Image src={"/images/platform/model/DetailSmallCard.png"} alt={"Model Card"} width={86}
                                   height={86}/>
                        </div>
                    </div>
                    {/*商品介绍部分*/}
                    <div>
                        <div className={"flex text-14px fw-400 items-center"}>
                            <Image src={"/images/platform/model/Avatar.png"} alt={"Avatar"} width={40} height={40}/>
                            <span className={"ml-16px"}>设计师的小卖店</span>
                        </div>
                        <div className={"flex mt-19px items-center"}>
                            <span
                                className={"btn btn-xs w-64px h-32px bg-primary mr-12px flex justify-center items-center text-base-100 fw-400"}>模型</span>
                            <span className={"text-24px fw-600"}> 3D汽车模型机器人模型，汽车人模，3D汽车模型</span>
                        </div>
                        <div className={"text-16px text-[#666] mt-13px"}>ID 25231560215</div>
                        <div className={"text-[#666] flex space-x-71px mt-27px"}>
                            <div>
                                <div>文件大小</div>
                                <div>2.3MB</div>
                            </div>
                            <div>
                                <div>文件类型</div>
                                <div>.OBJ</div>
                            </div>
                            <div>
                                <div>所属行业</div>
                                <div>汽车</div>
                            </div>
                        </div>
                        <div className={"text-[#666] flex space-x-71px mt-20px"}>
                            <div>
                                <div>销售数量</div>
                                <div>12650</div>
                            </div>
                            <div>
                                <div>模型评分</div>
                                <div className={"text-primary"}>4.6</div>
                            </div>
                            <div>
                                <div>视频预览</div>
                                <div>https://www.baidu.com</div>
                            </div>
                        </div>
                        <div className={"mt-23px text-primary fw-600"}>
                            <span className={"text-14px"}>￥</span>
                            <span className={"text-32px"}>128</span>
                        </div>
                        <div className={"flex mt-13px text-16px items-center"}>
                            <button
                                onClick={handleAddToCart}
                                className="w-112px h-40px rounded-5px bg-black flex justify-center items-center text-base-100 mr-16px
                                transition-opacity duration-300 focus:outline-none focus:ring-2 focus:ring-black active:opacity-50"
                            >
                                加入购物车
                            </button>
                            <button
                                onClick={handleBuyNow}
                                className="w-112px h-40px rounded-5px bg-primary justify-center items-center text-base-100 mr-10px
                                transition-opacity duration-300 focus:outline-none focus:ring-2 focus:ring-primary active:opacity-50"
                            >
                                <span>立即下载</span>
                                <span className="text-12px"> 95折</span>
                            </button>
                            <span className="text-12px">你已经是高级赞助者，可直接下载</span>
                        </div>
                    </div>
                </div>
                <div>
                    <div className={"mb-22px mt-51px"}>更多相似模型</div>
                    <div className={"flex space-x-17px"}>
                        <Image src={"/images/platform/model/MoreSimilarityPic.png"} alt={"More Card"} width={219}
                               height={159}/>
                        <Image src={"/images/platform/model/MoreSimilarityPic.png"} alt={"More Card"} width={219}
                               height={159}/>
                        <Image src={"/images/platform/model/MoreSimilarityPic.png"} alt={"More Card"} width={219}
                               height={159}/>
                        <Image src={"/images/platform/model/MoreSimilarityPic.png"} alt={"More Card"} width={219}
                               height={159}/>
                        <Image src={"/images/platform/model/MoreSimilarityPic.png"} alt={"More Card"} width={219}
                               height={159}/>
                        <Image src={"/images/platform/model/MoreSimilarityPIc.png"} alt={"More Card"} width={219}
                               height={159}/>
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
                            <div className={"btn ml-84px"}>查看购物车</div>
                            <div className={"btn mr-68px bg-base-100"}
                                 onClick={() => setIsCartModalOpen(false)}>继续看看
                            </div>
                        </div>
                    </div>
                </ModelModal>

                <ModelModal isOpen={isPaymentModalOpen} handleClose={() => setIsPaymentModalOpen(false)}>
                    {/* 支付页面 */}
                    <div className={"w-1029px h-692px"}>
                        {/* 支付相关的内容 */}
                        <div className={"w-full h-full"}>
                            {/*顶部黑色部分*/}
                            <div className={"bg-black flex pt-21px pl-45px pb-22px rounded-t-15px"}>
                                <div className={"mr-14px border-2px border-base-100 rounded-full"}>
                                    <Image src={"/images/platform/model/Avatar.png"} alt={"Avatar"} width={50}
                                           height={50}/>
                                </div>
                                <div>
                                    <div className={"text-base-100 text-16px mb-6px"}>我的城市还没有海</div>
                                    <div
                                        className={"flex justify-center items-center w-72px h-23px bg-base-100 rounded-full text-12px"}>普通用户
                                    </div>
                                </div>
                            </div>

                            {/*主体部分*/}
                            <div className={"flex pl-45px h-595px w-full"}>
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
                                </div>
                                {/*右侧部分*/}
                                <div className={"text-14px w-full"}>
                                    {/*右侧的上半部分*/}
                                    <div className={"pt-25px pb-32.5px pl-52px flex items-center justify-between pr-93px border-b-1px border-[#ADADAD]"}>
                                        <div className={"flex flex-col space-y-7px"}>
                                            <div className={"text-16px fw-600 text-[#292929]"}>订单信息</div>
                                            <div>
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
                                        <div className={"w-117px h-117px flex justify-center items-center border-4px rounded-full"}>
                                            <div className={"w-87px h-87px flex justify-center items-center border-1px rounded-full text-14px fw-600 transform rotate-[-15deg]"}>
                                                订单已生成
                                            </div>
                                        </div>
                                    </div>
                                    {/*右侧下半部分*/}
                                    <div className={"pt-25px pb-32.5px pl-52px flex flex-col pr-93px "}>
                                        <div className={"text-16px fw-600 mb-12px"}>付款方式</div>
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
                                    <div className={"btn"} onClick={() => handlePaymentSuccess()}>模拟支付成功效果</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </ModelModal>

                <ModelModal isOpen={isSuccessModalOpen} handleClose={() => setIsSuccessModalOpen(false)}>
                    {/* 支付成功的内容 */}
                    <div className={"w-654px h-358px flex flex-col justify-center pt-18px text-24px"}>
                        <div className={"flex flex-col justify-center items-center"}>
                            <div className={"bg-primary flex justify-center items-center w-78px h-78px rounded-full"}>
                                <span className={"i-my-icons-success w-60px h-60px"}></span>
                            </div>
                            <div className={"mt-32px mb-22px"}>购买成功</div>
                            <div className={"mb-40px"}>
                                <span>下载链接：</span>
                                <Link href={"https://www.baidu.com"} className={"underline"}>www.baidu.com</Link>
                            </div>
                        </div>
                    </div>
                </ModelModal>
            </div>
        </div>
    )
}

export default Page
