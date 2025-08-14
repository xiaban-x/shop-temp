import Image from "next/image";
import LanguageSelector from "@/components/LanguageSelector";
import Link from "next/link";
import {useTranslations} from "next-intl";
import NavigationLink from "../NavigationLink";

export function SellerTitle() {
    const t = useTranslations('index')
    return (
        <div className={"mb-11px"}>
            <div className={"flex justify-center items-center"}>
                <div className="mt-20px flex gap-4 md:gap-0 flex-col md:flex-row h-full justify-center items-center">
                    <Image
                        src="/images/common/LOGO.png"
                        alt="LOGO"
                        width={85} // 图片宽度
                        height={28} // 图片高度
                        // style={{ width: '85px',height: '28px' }}
                    />
                    <div className={"flex ml-26px w-full xl:w-583px md:mr-132px  "}>
                        <div
                            className={"w-78.5px h-40px flex justify-center items-center bg-[#F9F9F9] rounded-l-lg text-base border-0.5 border-r-0 border-[#D0D0D0] text-[#999999]"}>
                            <select className={"bg-[#f9f9f9]"}>
                                <option value="all">{t('all')}</option>
                                <option value="part">{t('part')}</option>
                            </select>
                        </div>
                        <div
                            className={"w-full xl:w-435.5px h-40px flex justify-center items-center bg-[#F9F9F9] text-base border-0.5 border-[#D0D0D0]"}>
                            <input type="text"
                                   className={"w-full h-40px pl-13.5px border-0.5 border-[#D0D0D0] bg-[#F9F9F9]"}
                                   placeholder={"搜索你想要的产品或服务"}/>
                        </div>
                        <div className={"w-69px h-40px flex justify-center items-center bg-[#666666] rounded-r-lg"}>
                            <Image src={"/images/common/Search.png"} alt={"search"} height={30} width={30}
                                   style={{height: '30px'}}></Image>
                        </div>


                        
                    </div>
                    <div className="hidden xl:flex items-center">
                        <i className="i-tabler-world text-2xl"></i>
                        <LanguageSelector></LanguageSelector>

                        <NavigationLink href={"/becomeASeller"} className={"w-64px ml-27px mr-32px"}>{t('seller')}</NavigationLink>
                        <NavigationLink href={"/employer"} className={"w-64px"}>{t('employer')}</NavigationLink>
                    </div>
                </div>
                <div className={"hidden xl:flex"}>
                    <div
                        className={"w-44px h-44px bg-[#EEEEEE] rounded-full justify-center items-center btn btn-circle mt-16px ml-39px "}>
                        <Image
                            src="/images/common/ShopCar.png"
                            alt="shopCar"
                            width={28} // 图片宽度
                            height={28} // 图片高度
                        />
                    </div>
                    <div
                        className={"w-81px h-38px mt-20px text-base-100 bg-primary rounded-2xl ml-23px mr-11px"}>{t('login')}</div>
                    <div
                        className={"w-81px h-38px mt-20px text-[#1A1A1A] bg-[#FFFFFF] border-[#D0D0D0] rounded-2xl"}>{t('register')}</div>
                </div>
            </div>
            {/* <div className={"border-[#D0D0D0] border-0.5px mt-20px"}></div> */}
        </div>
    );
}
