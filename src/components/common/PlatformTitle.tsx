import Image from "next/image";
import {useTranslations} from "next-intl";
import TitleRight from "@/components/common/TitleRight";
 function PlatformTitle() {
    const t = useTranslations('index')
    return (
        <div
            className={"w-full h-80px fixed bg-opacity-100 bg-base-100 z-100 flex justify-center items-center top-0"}>
            <div className={"xl:w-1400px w-full h-full flex flex-col md:flex-row justify-center items-center"}>
                {/*左侧部分*/}
                <div className="flex gap-4 md:gap-0 flex-col xl:flex-row h-full justify-center items-center">
                    {/*LOGO*/}
                    <Image
                        src="/images/common/LOGO.png"
                        alt="LOGO"
                        width={85} // 图片宽度
                        height={28} // 图片高度
                    />
                    {/*搜索栏*/}
                    <div className={"flex sm:ml-26px w-full xl:w-583px"}>
                        <div
                            className={"w-78.5px h-40px flex justify-center items-center bg-[#F9F9F9] rounded-l-lg text-base border-0.5 border-r-0 border-[#D0D0D0] text-[#999999]"}>
                            <select className={"bg-[#f9f9f9]"}>
                                <option value="all">{t('all')}</option>
                                <option value="part">{t('part')}</option>
                            </select>
                        </div>
                        {/* sm md lg xl 2xl  */}
                        <div
                            className={"w-full xl:w-435.5px h-40px flex justify-center items-center bg-[#F9F9F9] text-base border-0.5 border-[#D0D0D0]"}>
                            <input type="text"
                                   className={"w-full h-40px pl-13.5px border-0.5 border-[#D0D0D0] bg-[#F9F9F9]"}
                                   placeholder={"搜索你想要的产品或服务"}/>
                        </div>
                        <div className={"w-69px h-40px flex justify-center items-center bg-[#666666] rounded-r-lg"}>
                            <Image src={"/images/common/Search.png"} alt={"search"} height={30} width={30}></Image>
                        </div>
                    </div>
                </div>
                {/*右侧部分*/}
                <TitleRight login={t('login')} register={t('register')} seller={t('seller')} employer={t('employer')} pricing={t('pricing')}></TitleRight>
            </div>
        </div>
    );
}

export default PlatformTitle
