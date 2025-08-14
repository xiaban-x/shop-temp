import {unstable_setRequestLocale} from 'next-intl/server';

import {useTranslations} from 'next-intl';
import Image from "next/image";
import MerryGoRound from "@/components/platform/homePage/MerryGoRound";
import Card from "@/components/platform/homePage/Card";
import HomePageCarousel from "@/components/platform/homePage/HomePageCarousel";

interface part3Slides {
    text: string,
    image: string
}

//@ts-ignore
export default function IndexPage({params: {locale}}) {
    unstable_setRequestLocale(locale);
    // Once the request locale is set, you
    // can call hooks from `next-intl`
    const t = useTranslations('homePage');


    const part3Slides: part3Slides[] = [
        {
            text: t("part3_card1"),
            image: "/images/platform/homePage/BigCard1.png"
        },
        {
            text: t("part3_card2"),
            image: "/images/platform/homePage/card1.png"
        },
        {
            text: t("part3_card3"),
            image: "/images/platform/homePage/BigCard1.png"
        }
    ]
    // 添加更多图片路径
    return (<div className={"relative top-130px"}>
        {/*第一部分*/}
        <div className={"xl:h-650px w-full bg-base-200 flex justify-center relative"}>
            <div className={"flex flex-col xl:flex-row"}>
                <div>
                    <div className={"w-680px font-semibold leading-[50px] text-50px mt-109px mb-36px"}>{t('homePagePart1Title')}</div>
                    <div className={"w-615px text-[#999999] text-18px leading-[26px] z-10 relative"}>{t('homePagePart1Content')}</div>
                    {/*搜索栏*/}
                    <div
                        className={"w-700px h-75px bg-white border-[#D0D0D0] border-1px z-10 relative mt-28px rounded-full grid justify-items-end"}>
                        <div className={"w-172px h-73px bg-primary flex justify-center items-center rounded-full"}>
                            <Image
                                src="/images/common/Search.png"
                                alt="Search"
                                width={60} // 图片宽度
                                height={60} // 图片高度
                            />
                        </div>
                    </div>
                    {/*左下角三个小头像*/}
                    <div className="flex items-center mt-64px">
                        <Image
                            src="/images/platform/homePage/HomePageAvatar1.png"
                            alt="Avatar 1"
                            height={64}
                            width={64}
                            className={"h-64px w-64px relative z-20"}
                        />
                        <Image
                            src="/images/platform/homePage/HomePageAvatar2.png"
                            alt="Avatar 2"
                            height={64}
                            width={64}
                            className={"h-64px w-64px ml-[-14px] relative z-10"}
                        />
                        <Image
                            src="/images/platform/homePage/HomePageAvatar3.png"
                            alt="Avatar 3"
                            height={64}
                            width={64}
                            className={"h-64px w-64px ml-[-14px] relative z-5"}
                        />
                        <div>
                            <span className={"text-[16px] font-normal"}>{t("alreadyHave")}</span>
                            <span className={"text-2xl text-[#FF5C38] font-semibold"}>26501+</span>
                            <span className={"text-[16px] font-normal"}>{t('purchaseService')}</span>
                        </div>
                    </div>
                </div>
                {/*轮播图*/}
                <div className={"w-518px xl:h-323px xl:mt-82px xl:ml-190px md:ml-130px ml-30 pb-100px relative z-10"}>
                    <MerryGoRound></MerryGoRound>
                </div>
            </div>
            {/*第一部分的曲线*/}
            <span className={"hidden xl:flex i-my-icons-homepage_part1_line w-1625px h-270px absolute z-5 right-0 top-225px "}></span>
        </div>
        {/*第二部分*/}
        <div className={"bg-base-100 w-full relative"}>
            <div className={"flex flex-wrap justify-center items-center xl:flex-row relative top-[-52px]"}>
                <Card title={t('3dModels')} content={t('3dModelsContent')} url={"/images/platform/homePage/Card1.png"}
                      bgc={"#DAF5EF"}></Card>
                <Card title={t('plugin')} content={t('3dModelsContent')} url={"/images/platform/homePage/Card2.png"}
                      bgc={"#FFFDCF"}></Card>
                <Card title={t('chartletTexture')} content={t('3dModelsContent')}
                      url={"/images/platform/homePage/Card3.png"}
                      bgc={"#E9F8FE"}></Card>
                <Card title={t('mapDiagram')} content={t('3dModelsContent')} url={"/images/platform/homePage/Card4.png"}
                      bgc={"#FEE1FF"}></Card>
                <Card title={t('sundry')} content={t('3dModelsContent')} url={"/images/platform/homePage/Card5.png"}
                      bgc={"#E5FFE8"}></Card>
            </div>
            <div className={"flex justify-center text-[30px] font-500 mb-37px"}>{t('part2Content')}</div>
            {/*赞助商*/}
            <div className={"h-35px flex flex-wrap md:flex-row justify-center mb-120px md:mb-70px"}>
                <span className={"w-126px h-full mr-78px i-my-icons-duolingo"}></span>
                <span className={"w-161px h-full mr-78px i-my-icons-microsoft"}></span>
                <span className={"w-93px h-full mr-78px i-my-icons-spotify"}></span>
                <span className={"w-93px h-full mr-78px i-my-icons-amazon"}></span>
                <span className={"w-84px h-full mr-78px i-my-icons-google"}></span>
                <span className={"w-65px h-full mr-78px i-my-icons-uber"}></span>
                <span className={"w-149px h-full mr-78px i-my-icons-instacart"}></span>
                <span className={"w-81px h-full i-my-icons-disney"}></span>
            </div>
        </div>
        {/*第三部分*/}
        <div className={"bg-base-200 w-full h-full p25 flex flex-col md:flex-row justify-center items-center"}>
            {/*轮播图*/}
            <HomePageCarousel slides={part3Slides}/>
            <div className={"ml-137.5px"}>
                <div className={"w-509px text-[45px] fw-600 mt-20px md:mt-0"}>{t('part3Title')}</div>
                <div className={"text-[26px] fw-400 text-base-302"}>
                    <span>{t('part3Link')}</span>
                    <span className={"w-29px h-29px ml-16px btn btn-circle i-my-icons-display"}></span>
                </div>
                <div className={"text-[26px] space-y-71px mt-67px"}>
                    <div className={"flex items-center"}><span
                        className={"w-64px h-64px i-my-icons-homepage3content1 mr-15px"}></span>
                        <div className={"w-494px"}>{t('part3Content1')}</div>
                    </div>
                    <div className={"flex items-center"}><span
                        className={"w-64px h-64px i-my-icons-homepage3content2 mr-15px"}></span>
                        <div className={"w-494px"}>{t('part3Content2')}</div>
                    </div>
                    <div className={"flex items-center"}><span
                        className={"w-64px h-64px i-my-icons-homepage3content3 mr-15px"}></span>
                        <div className={"w-494px"}>{t('part3Content3')}</div>
                    </div>
                </div>
            </div>
        </div>
        {/*第四部分*/}
        <div className={"bg-base-100 w-full flex flex-col md:flex-row justify-center items-center pb-133px"}>
            {/*左边标题和按钮部分*/}
            <div>
                <div className={"text-[45px] fw-600 leading-[50px]"}>{t('part4Title')}</div>
                <div className={"w-678px text-[20px] fw-500 leading-[40px] mt-37px mb-74px"}>{t('part4Content')}</div>
                <div
                    className={"w-204px btn btn-ghost text-[20px] fw-500 bg-primary text-base-100"}>{t('part4Btn')}</div>
            </div>
            {/*右边大球部分*/}
            <div
                className={"w-765px h-765px rounded-full border-1px border-[#FFDED6] flex items-center justify-center relative bottom-40px"}>
                <span className={"i-my-icons-ball1 relative bottom-333px left-480px"}></span>
                <span className={"i-my-icons-ball3 relative bottom-265px left-320px"}></span>
                <span className={"i-my-icons-ball2 relative left-25px"}></span>
                <span className={"i-my-icons-ball2 relative top-200px left-100px"}></span>
                <div
                    className={"w-533px h-533px rounded-full border-1px border-[#FFDED6] flex items-center justify-center"}>
                    <Image width={454} height={337} src="/images/platform/homePage/RingedPlanet.png" alt="RingedPlanet"
                           className={"w-454px object-contain"}/>
                </div>
                <span className={"i-my-icons-ball1 relative top-200px left-25px"}></span>
            </div>
        </div>
        {/*第五部分*/}
        <div className={"bg-base-200 w-full flex flex-col md:flex-row justify-center p40px pt-56px"}>
            {/*左边文字部分*/}
            <div className={"relative left-100px"}>
                <div className={"w-630px text-[45px] fw-600 mb-37px mt-62px"}>{t('part5Title')}</div>
                <div className={"w-600px text-[20px] fw-500"}>{t('part5Content')}</div>
                <div className={"flex text-[20px] fw-500 mt-62px space-x-10px relative right-50px"}>
                    <div className={"flex flex-col justify-center items-center"}><span
                        className={"w-40px h-40px i-my-icons-homepage5icon1"}></span>
                        <div className={"flex justify-center w-180px"}>{t('part5icon1')}</div>
                    </div>
                    <div className={"flex flex-col justify-center items-center"}><span
                        className={"w-40px h-40px i-my-icons-homepage5icon2"}></span>
                        <div className={"flex justify-center w-180px"}>{t('part5icon2')}</div>
                    </div>
                    <div className={"flex flex-col justify-center items-center"}><span
                        className={"w-40px h-40px i-my-icons-homepage5icon3"}></span>
                        <div className={"flex justify-center w-180px"}>{t('part5icon3')}</div>
                    </div>
                    <div className={"flex flex-col justify-center items-center"}><span
                        className={"w-40px h-40px i-my-icons-homepage5icon4"}></span>
                        <div className={"flex justify-center w-180px"}>{t('part5icon4')}</div>
                    </div>
                </div>
                {/*八个图标部分*/}
                <div className={"flex text-[20px] fw-500 space-x-10px relative right-50px"}>
                    <div className={"flex flex-col justify-center items-center"}><span
                        className={"w-40px h-40px i-my-icons-homepage5icon5"}></span>
                        <div className={"flex justify-center w-180px"}>{t('part5icon5')}</div>
                    </div>
                    <div className={"flex flex-col justify-center items-center"}><span
                        className={"w-40px h-40px i-my-icons-homepage5icon6"}></span>
                        <div className={"flex justify-center w-180px"}>{t('part5icon6')}</div>
                    </div>
                    <div className={"flex flex-col justify-center items-center"}><span
                        className={"w-40px h-40px i-my-icons-homepage5icon7"}></span>
                        <div className={"flex justify-center w-180px"}>{t('part5icon7')}</div>
                    </div>
                    <div className={"flex flex-col justify-center items-center"}><span
                        className={"w-40px h-40px i-my-icons-homepage5icon8"}></span>
                        <div className={"flex justify-center w-180px"}>{t('part5icon8')}</div>
                    </div>
                </div>
            </div>
            {/*右边图片群部分*/}
            <div className={"flex  relative right-50px"}>
                <Image src="/images/platform/homePage/part5pic1.png" alt="pic" width={178} height={178}
                       className={"w-178px object-contain relative top-140px left-148px"}/>
                <Image src="/images/platform/homePage/part5pic2.png" alt="pic" width={178} height={178}
                       className={"w-178px object-contain relative bottom-180px left-93px"}/>
                <div className={"w-533px h-634px border-1px rounded-30px flex"}>
                    <Image src="/images/platform/homePage/part5pic3.png" alt="pic" width={178} height={178}
                           className={"w-178px object-contain relative top-200px left-30px"}/>
                    <Image src="/images/platform/homePage/part5pic4.png" alt="pic" width={244} height={244}
                           className={"w-244px object-contain relative right-30px"}/>
                    <Image src="/images/platform/homePage/part5pic5.png" alt="pic" width={162} height={162}
                           className={"w-162px object-contain relative bottom-265px right-100px"}/>
                    <Image src="/images/platform/homePage/part5pic6.png" alt="pic" width={144} height={144}
                           className={"w-144px object-contain relative top-190px right-230px"}/>
                </div>
            </div>
        </div>
        {/*第六部分*/}
        <div className={"flex flex-col w-full justify-center items-center md:flex-row p126px"}>
            {/*左侧图像部分*/}
            <div className={"w-586px h-666px bg-[#FCF7FF] rounded-30px flex flex-col justify-center items-center relative pb-30px"}>
                <div className={"w-86px h-86px border-1px border-[#B28DCE] rounded-full bg-base-100 flex justify-center items-center"}>
                    <Image src="/images/platform/homePage/Part6pencil.png" alt="pencil" width={35} height={35}
                           className={"w-35px h-35px"}/>
                </div>
                <div className={"relative z-20 mt-32px"}>
                    <Image src="/images/platform/homePage/Part6book.png" alt="book" width={374} height={370}
                           className={"w-374px h-370px"}/>
                </div>
                {/*曲线部分*/}
                <span className={"i-my-icons-homepage6line w-586px h-158px absolute top-1/4 z-10]"}></span>
            </div>
            {/*右侧文字和按钮部分*/}
            <div className={"ml-115px"}>
                <div className={"w-630px text-45px fw-600 leading-[60px]"}>{t('part6Title')}</div>
                <div className={"w-624px text-26px fw-300 text-base-302 mt-17px mb-73px"}>{t('part6Content')}</div>
                <div
                    className={"w-204px h-59px btn btn-ghost flex text-[20px] text-base-100 bg-primary"}>{t('part6Btn')}</div>
                <div className={" text-20px fw-300 text-base-302 mt-20px"}>{t('alreadyHave')} <span
                    className={"text-primary"}>4021</span> {t('customizedService')}</div>
            </div>
        </div>
        {/*第七部分*/}
        <div className={"bg-[#672D21] w-full text-base-100 flex flex-col md:flex-row justify-center items-center p50px"}>
            {/*左侧文字和按钮部分*/}
            <div>
                <div className={"w-630px text-[45px] fw-600"}>{t('part7Title')}</div>
                <div className={"w-540px text-[20px] fw-500 mt-32px mb-57px"}>{t('part7Content')}</div>
                <div className={"flex"}>
                    <input placeholder={t('part7input')}
                           className={"w-502px h-59px bg-base-100 pl-20px text-20px text-black border-[#D0D0D0] border-1px z-10 relative rounded-10px grid justify-items-end"}></input>
                    <div
                        className={"w-123px h-59px bg-primary flex justify-center items-center rounded-10px relative right-123px z-10"}>
                        <Image
                            src="/images/common/Search.png"
                            alt="Search"
                            width={36} // 图片宽度
                            height={36} // 图片高度
                        />
                    </div>
                </div>
            </div>
            {/*右侧图片部分*/}
            <div className={"ml-33px flex flex-col justify-center items-center space-y-52px"}>
                <div
                    className={"w-304px h-148px flex justify-center items-center border-base-100 border-1px  rounded-[15px] p24px pr-34px bg-base-100 bg-opacity-30"}>
                    <div className={"w-100px h-100px"}><Image src="/images/platform/homePage/Part6Avatar1.png"
                                                              alt="avatar" width={100} height={100}
                                                              className={"w-100px h-100px"}/></div>
                    <div className={"ml-15px"}>
                        <div>DevinTang</div>
                        <div>{t('seniorDesigner')}</div>
                    </div>
                </div>
                <div className={"flex"}>
                    <div
                        className={"w-304px h-148px flex justify-center border-base-100 border-1px items-center rounded-[15px] p24px pr-34px bg-base-100 bg-opacity-30"}>
                        <div className={"w-100px h-100px"}><Image src="/images/platform/homePage/Part6Avatar1.png"
                                                                  alt="avatar" width={100} height={100}
                                                                  className={"w-100px h-100px"}/></div>
                        <div className={"ml-15px"}>
                            <div>DevinTang</div>
                            <div>{t('seniorDesigner')}</div>
                        </div>
                    </div>
                    <div
                        className={"w-304px h-148px ml-54px flex justify-center border-base-100 border-1px items-center rounded-[15px] p24px pr-34px bg-base-100 bg-opacity-30"}>
                        <div className={"w-100px h-100px"}><Image src="/images/platform/homePage/Part6Avatar1.png"
                                                                  alt="avatar" width={100} height={100}
                                                                  className={"w-100px h-100px"}/></div>
                        <div className={"ml-15px"}>
                            <div>DevinTang</div>
                            <div>{t('seniorDesigner')}</div>
                        </div>
                    </div>
                </div>

                <div
                    className={"w-304px h-148px flex justify-center border-base-100 border-1px items-center rounded-[15px] p24px pr-34px bg-base-100 bg-opacity-30"}>
                    <div className={"w-100px h-100px"}><Image src="/images/platform/homePage/Part6Avatar1.png"
                                                              alt="avatar" width={100} height={100}
                                                              className={"w-100px h-100px"}/></div>
                    <div className={"ml-15px"}>
                        <div>DevinTang</div>
                        <div>{t('seniorDesigner')}</div>
                    </div>
                </div>
            </div>
        </div>
    </div>);
}
