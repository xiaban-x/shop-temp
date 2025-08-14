import Image from "next/image";
import PersonalHomepageNav from "@/components/community/personal-homepage/PersonalHomepageNav";
import NavigationLink from "@/components/NavigationLink";
export default function modelLayout({children}:any) {
    return(
        <div className={"w-full pl-40px pr-136px pb-30px"}>
            <div className={"w-1290px bg-#F9F9F9"}>
                <Image src={"/images/community/personal-homepage/BG.png"} alt={"bg"} width={1290} height={154}></Image>
                <div className={"w-1290px pl-28px pt-26px pr-39px pb-19px"}>
                    <div className={"w-full flex items-end justify-between"}>
                        <div className={"flex items-center"}>
                            <Image src={"/images/platform/model/Avatar.png"} alt={"avatar"} width={60} height={60} className={"rounded-full bg-primary border"}></Image>
                            <div className={"ml-14px"}>
                                <div className={"text-[#202020] font-Inter text-5 font-not-italic font-600 lh-normal"}>一克钛官方中心</div>
                                <div className={"text-[#666] font-Inter text-3.25 font-not-italic font-400 lh-normal mt-5px"}>编辑个性签名</div>
                            </div>
                        </div>
                        <NavigationLink href={"/community/setting"} className={"px-26px py-8px btn btn-xs w-153px h-37px rounded-3px border-#A9A9A9 bg-transparent text-[#292929] font-Inter text-4 font-not-italic font-500"}>编辑个人信息</NavigationLink>
                    </div>
                    <div className={"flex justify-between mt-20px"}>
                        <div className={"space-x-39px flex items-center"}>
                            <div className={"flex items-center "}>
                                <span className={"w-18px h-17.2px i-my-icons-software_engineer"}></span>
                                <span className={"ml-8px text-14px fw-500"}>软件工程师</span>
                            </div>
                            <div className={"flex items-center "}>
                                <span className={"w-19px h-20px i-my-icons-male"}></span>
                                <span className={"ml-8px text-14px fw-500"}>男</span>
                            </div>
                            <div className={"flex items-center "}>
                                <span className={"w-21px h-22px i-my-icons-age"}></span>
                                <span className={"ml-8px text-14px fw-500"}>24岁</span>
                            </div>
                            <div className={"flex items-center"}>
                                <div className={"w-22px h-24px"}>
                                    <div className={"absolute"}>
                                        <span className={"w-10px h-10px i-my-icons-address_inside relative top-50% left-40%"}></span>
                                        <span className={" w-18px h-22px i-my-icons-address_outside relative right-10%"}></span>
                                    </div>
                                </div>
                                <span className={"ml-8px text-14px fw-500"}>杭州市</span>
                            </div>
                            <div className={"flex items-center "}>
                                <span className={"w-18px h-17.2px i-my-icons-software_engineer"}></span>
                                <span className={"ml-8px text-14px fw-500"}>软件工程师</span>
                            </div>
                        </div>
                        <div className={"flex space-x-35px"}>
                            <NavigationLink href={"/community/community-relation?nav=fans"} state={"粉丝"}>
                                <span>1520</span>
                                <span className={"fw-500"}>粉丝</span>
                            </NavigationLink>
                            <NavigationLink href={"/community/community-relation?nav=follow"} state={"关注"}>
                                <span>3952</span>
                                <span className={"fw-500"}>关注</span>
                            </NavigationLink>
                            <NavigationLink href={"/community/community-relation?nav=circle"} state={"圈子"}>
                                <span>18</span>
                                <span className={"fw-500"}>圈子</span>
                            </NavigationLink>
                        </div>
                    </div>
                </div>
                <div className={"w-full"} style={{borderBottom: "0.5px solid rgb(169, 169, 169)"}}></div>
            </div>
            <div className={"w-1290px min-h-412px rounded-2px pt-25px pl-28px bg-#F9F9F9"}>
                <PersonalHomepageNav></PersonalHomepageNav>
                {children}
            </div>
        </div>
    )
}