
import Image from "next/image";
import { useTranslations } from "next-intl";
import IntroduceNav from "@/components/seller/IntroduceNav";
import IntroduceNavWithPic from "@/components/seller/IntroduceNavWithPic";


export default function Page() {
    const t = useTranslations('index');
    const u = useTranslations('seller');
    return (
        <div>
            <div className={"border-[#D0D0D0] border-0.5px mt-20px h-0"}></div>
            {/* 头部 */}
            <div className={"bg-primary flex flex-col sm:flex-row h-650px  justify-center items-center shrink-0"}>
                {/* 左边布局 */}
                <div>
                    <div className={"flex items-center justify-center lg:justify-start"}>
                        <div className={"text-white text-40px"}>
                            {t("seller")}
                        </div>
                        <div>
                            <Image src="/images/seller/coin.png" alt="coin" width={83} height={74} />
                        </div>
                    </div>
                    <div>
                        <div className={"text-white  sm:text-13px md:text-26px mt-4 flex items-center justify-center lg:justify-start"}>
                            {u("part8content1")}
                        </div>
                        <div className={"text-white flex items-center justify-center sm:2px md:text-18px mt-3 lg:pr-40% lg:justify-start w-759px"}>
                            {u("part8content2")}
                        </div>
                        <div className={" mt-10 flex items-center justify-center lg:justify-start shrink-0"}>
                            <div className={"text-white text-14px w-30 h-65px"}>
                                <div className={"sm:25px lg:text-28px"}>6210</div>
                                {u("part8title1")}
                            </div>
                            <div className={"text-white text-14px w-30"}>
                                <div className={"sm:25px lg:text-28px"}>51530</div>
                                {u("part8title2")}
                            </div>
                            <div className={"text-white text-14px w-30"}>
                                <div className={"sm:25px lg:text-28px"}>¥256441.00</div>
                                {u("part8title3")}
                            </div>
                        </div>
                        <div className="flex items-center justify-center lg:justify-start">
                            <IntroduceNav buttonText={u("part8title4")} buttonStyle={"btn w-178px h-50px bg-white text-primary text-18px mt-56px"} role={"introduce"}></IntroduceNav>
                        </div>
                    </div>
                </div>
                {/* 右边布局 */}
                <div className="hidden lg:flex flex-col lg:flex-row">
                    <div className="flex">
                        <div className={" flex-3 bg-[#f5f5f5] rounded-2 w-153px h-180px flex  items-center flex-col mt-20% shrink-0"}>
                            <div className="mt-37px"><Image src="/images/seller/zigzag line.png" alt="zigzag line" width={107} height={32} className="shrink-0" /></div>
                            <div className="text-20px leading-[20px] mt-28px w-100px font-thin">
                            {u("part8title27")}
                            </div>
                        </div>
                        <div className={"flex-4"}>
                            <div className={"ml-10%  bg-[#f5f5f5] rounded-full w-164px h-44px flex justify-center items-center shrink-0 "}>
                                <Image src="/images/seller/Upload to the Cloud.png" alt="Upload to the Cloud" width={28} height={28} className="shrink-0" />
                                <div className="text-20px leading-[20px] ml-13px font-thin">
                                {u("part8title28")}
                                </div>
                            </div>
                            <div className={"flex justify-center items-center mt-30% ml-10% shrink-0"}>
                                <Image src="/images/seller/blocks composition.png" alt="blocks composition" width={309} height={340} />
                            </div>
                        </div>
                        <div className={"flex-3"}>
                            <div className={" bg-[#f5f5f5] rounded-2 w-164px h-117px flex justify-center items-center flex-col shrink-0 mt-2%"}>
                                <Image src="/images/seller/receive cash.png" alt="receive cash" width={68} height={68} className="shrink-0" />
                                <div className="text-16px leading-[20px] font-thin flex justify-center items-center">
                                {u("part8title29")}
                                </div>
                            </div>
                            <div className={" ml-25% mt-50% bg-[#f5f5f5] rounded-2 w-204px h-117px flex justify-center items-center flex-col shrink-0"}>
                                <Image src="/images/seller/geometric composition of translucent rectangles.png" alt="geometric composition of translucent rectangles" width={114} height={56} className="shrink-0" />
                                <div className="20px leading-[20px] mt-9px font-thin ">
                                {u("part8title30")}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 在这里你可以出售什么 */}
            <div className={"mt-60px flex justify-center items-center"}>
                <div>
                    <Image src="/images/seller/plastic rectangle and two deformed ovals.png" alt="plastic rectangle and two deformed ovals" width={81} height={68} className="shrink-0" />
                </div>
                <div className={"text-40px font-semibold ml-27px leading-[68px]"}>
                    {u("part8content3")}
                </div>
            </div>

            {/* 五个3D模型介绍排列 */}
            <div className={"ml-12% mr-12% mt-20px flex flex-col lg:flex-row justify-center items-center"} >
                <div className={"bg-[#F3F3F3]  flex flex-col justify-center items-center w-266px h-360px shrink-0"}>
                    <div>
                        <Image src="/images/seller/Rectangle 259.png" alt="Rectangle 259" width={223} height={172} className="shrink-0" />
                    </div>
                    <div className={"text-18px mt-20px mb-20px"}>
                        {u("part8title5")}
                    </div>

                    <div className={"w-187px h-78px text-gray text-14px "}>
                        {u("part8content4")}
                    </div>
                </div>
                <div className={"bg-[#F3F3F3]  flex flex-col justify-center items-center ml-20px w-266px h-360px shrink-0"}>
                    <div>
                        <Image src="/images/seller/Rectangle 261.png" alt="Rectangle 261" width={223} height={172} className="shrink-0" />
                    </div>
                    <div className={" text-18px mt-20px mb-20px"}>
                        {u("part8title5")}
                    </div>

                    <div className={"w-187px h-78px text-gray text-14px"}>
                        {u("part8content4")}
                    </div>
                </div>
                <div className={"bg-[#F3F3F3] flex flex-col justify-center items-center ml-20px w-266px h-360px shrink-0"}>
                    <div>
                        <Image src="/images/seller/Rectangle 263.png" alt="Rectangle 263" width={223} height={172} className="shrink-0" />
                    </div>
                    <div className={"text-18px mt-20px mb-20px"}>
                        {u("part8title5")}
                    </div>

                    <div className={"w-187px h-78px text-gray text-14px"}>
                        {u("part8content4")}
                    </div>
                </div>
                <div className={"bg-[#F3F3F3]  flex flex-col justify-center items-center ml-20px w-266px h-360px shrink-0"}>
                    <div>
                        <Image src="/images/seller/Rectangle 265.png" alt="Rectangle 265" width={223} height={172} className="shrink-0" />
                    </div>
                    <div className={"text-18px mt-20px mb-20px"}>
                        {u("part8title5")}
                    </div>

                    <div className={"w-187px h-78px text-gray text-14px"}>
                        {u("part8content4")}
                    </div>
                </div>
                <div className={"bg-[#F3F3F3] flex  flex-col justify-center items-center ml-20px w-266px h-360px shrink-0"}>
                    <div>
                        <Image src="/images/seller/Rectangle 267.png" alt="Rectangle 267" width={223} height={172} className="shrink-0" />
                    </div>
                    <div className={"text-18px mt-20px mb-20px"}>
                        {u("part8title5")}
                    </div>

                    <div className={"w-187px h-78px text-gray text-14px"}>
                        {u("part8content4")}
                    </div>
                </div>
            </div>

            {/* 他们成为商家后的感受 */}
            <div className={"mt-60px flex justify-center items-center"}>

                <div>
                    <Image src="/images/seller/cards with rounded corners, glass sphere and glass ellipse.png" alt="cards with rounded corners, glass sphere and glass ellipse" width={100.509} height={68} className="shrink-0" />
                </div>
                <div className={"text-40px font-semibold ml-27px leading-[68px]"}>
                    {u("part8content5")}
                </div>
            </div>

            {/* 用户评论 */}
            <div className={"flex text-white mt-57px justify-center items-center flex-col lg:flex-row"}>
                {/* 评论1（左边） */}
                <div className={"sm:w-420px sm:h-349px lg:w-688px lg:h-349px bg-gray rounded-20px pt-30px pl-54px pr-49px  shrink-0"}>
                    <div className={"flex"}>
                        <div className="mt-15px">
                            <Image src="/images/seller/Ellipse 45.png" alt="Ellipse 45" width={82} height={82} />
                        </div>
                        <div className={"ml-17px"}>
                            <div className=" text-20px font-inter -mb-34px leading-[68px] font-semibold">{u("part8title25")}</div>
                            <div className="text-16px font-inter -mt-34px leading-[68px]">{u("part8title26")}</div>
                        </div>
                    </div>
                    <div className={"mt-25px text-18px leading-[30px]"}>
                        {u("part8content20")}
                    </div>
                </div>
                {/* 评论（中间） */}
                <div className={" ml-23px mr-26px flex flex-col"}>
                    {/* （评论2） */}
                    <div className={"bg-[#592014] rounded-20px w-243px pl-17px pt-14px pr-21px h-165px shrink-0 tooltip text-left"} data-tip={u("part8content19")}>
                        <div className="flex">
                            <div>
                                <Image src="/images/seller/Ellipse 46.png" alt="Ellipse 46" width={50} height={50} />
                            </div>
                            <div className="flex flex-col ml-10px">
                                <div className="font-inter text-16px leading-[40px] font-semibold leading-normal">{u("part8title25")}</div>
                                <div className="font-inter  -mt-5px leading-[16px] text-14px ">{u("part8title26")} </div>
                            </div>
                        </div>
                        <div className="mt-13px text-16px leading-[30px] truncate">
                            {u("part8content19")}
                        </div>
                    </div>
                    {/* （评论3） */}
                    <div className={"bg-[#053DA9] rounded-20px pl-17px pt-13px pr-21px mt-19px w-243px h-165px shrink-0 tooltip text-left"} data-tip={u("part8content19")}>
                        <div className="flex">
                            <div><Image src="/images/seller/Ellipse 47.png" alt="Ellipse 47" width={50} height={50} /></div>
                            <div className="flex flex-col ml-10px">
                                <div className="mb-5px text-16px leading-[40px] font-semibold leading-normal">{u("part8title25")}</div>
                                <div className="font-inter text-14px -mt-5px leading-[16px] ">{u("part8title26")}</div>
                            </div>
                        </div>
                        <div className="mt-13px text-16px leading-[30px] truncate">
                            {u("part8content19")}
                        </div>
                    </div>
                </div>
                {/* 评论4（右边） */}
                <div className="sm:w-349px sm:h-349px lg:w-420px lg:h-349px  bg-[#0CA047] rounded-20px pt-26px pl-45px pr-42px shrink-0" >
                    <div className="flex flex-col justify-center items-center">
                        <div>
                            <Image src="/images/seller/Ellipse 44.png" alt="Ellipse 44" width={82} height={82} />
                        </div>
                        <div className="text-16px leading-[40px] font-semibold text-16px">{u("part8title25")}</div>
                        <div className="text-14px -mt-5px leading-[16px] font-medium">{u("part8title26")}</div>
                    </div>
                    <div className="mt-12px leading-[30px] text-16px">
                        {u("part8content19")}
                        {u("part8content19")}
                    </div>
                </div>
            </div>

            {/* 成为商家后如何交付工作 */}
            <div className="flex justify-center items-center mt-162px">
                <div>
                    <Image src="/images/seller/gradient cards with rounded corners and lens.png" alt="gradient cards with rounded corners and lens" width={94} height={106} className="shrink-0 " />
                </div>
                <div className="text-40px font-inter font-semibold ml-15px leading-[68px]">
                    {u("part8content6")}
                </div>
            </div>
            {/* 介绍如何交付工作 */}
            <div className="flex flex-col lg:flex-row mt-85px justify-center ">
                {/* 1.创作一些数字商品 */}
                <div className="">
                    <div>
                        <Image src="/images/seller/isometric view of young woman working on laptop.png" alt="isometric view of young woman working on laptop" width={303} height={304} className="shrink-0" />
                    </div>
                    <div className="ml-30px">
                        <div className="text-24px mt-43px font-inter font-semibold leading-[68px] ">
                            {u("part8title6")}
                        </div>
                        <div className="w-306px h-48px text-gray text-18px">
                            {u("part8content7")}
                        </div>
                    </div>
                </div>
                {/* 2.上传到平台审核 */}
                <div className="mt-12px ml-151.5px mr-151.5px">
                    <div>
                        <Image src="/images/seller/isometric view of young woman reading document.png" alt="isometric view of young woman reading document" width={403} height={292} className="shrink-0" />
                    </div>
                    <div className="ml-76px">
                        <div className="text-24px mt-43px font-inter font-semibold leading-[68px] ">
                            {u("part8title7")}
                        </div>
                        <div className="text-gray text-18px  w-324px">
                            {u("part8content8")}
                        </div>
                    </div>
                </div>
                {/* 3.获得商品报酬 */}
                <div className="mt-23px">
                    <div>
                        <Image src="/images/seller/Bitcoin advisor woman in red suit leaning on a pile of coins.png" alt="Bitcoin advisor woman in red suit leaning on a pile of coins" width={351} height={281} className="shrink-0" />
                    </div>
                    <div className="ml-55px">
                        <div className="text-24px mt-41px font-inter font-semibold leading-[68px] ">
                            {u("part8title8")}
                        </div>
                        <div className="text-gray text-18px w-324px h-48px w-270px">
                            {u("part8content9")}
                        </div>
                    </div>
                </div>
            </div>

            {/* 底部 */}
            <div className="w-full h-640px shrink-0 bg-[#F7F7F7] flex justify-center items-center mt-109px">
                <div className="flex justify-center  mt-40px pl-260px pr-329px ">
                    <div className="hidden md:bg-[#983535] w-611px h-428px flex justify-center items-center rounded-30px shrink-0">
                        <Image src="/images/seller/front view of studio desk.png" alt="front view of studio desk" width={338} height={338} />
                    </div>
                    <div className="flex flex-col ml-90px">
                        <div className="text-45px font-inter font-semibold mb-40px leading-[68px] w-630px ">
                            {u("part8content10")}
                        </div>
                        <div>
                            <IntroduceNavWithPic buttonText={u("part8title4")}></IntroduceNavWithPic>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}