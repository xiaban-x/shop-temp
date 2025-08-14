"use client"
import Image from "next/image";
import React from "react";
import {usePathname, useRouter} from "next/navigation";
    
const LeftNav = () => {
    const router = useRouter();
    const pathname = usePathname()
    const routerPage = (routerName:string) => {
        const language = pathname.startsWith("/en") ? "/en" : "/zh";
        router.push(`${language}/community${routerName}`)
    }
    return(
        <div className={"flex flex-col h-full justify-between fixed left-0 bg-#F2F3F5 top-40px border-r border-#D6DDE4"}>
            <div className={"mt-18px"}>
                <div className={"w-70px h-63px"}>
                    <button className={"btn text-sm font-medium w-70px h-63px bg-#F2F3F5 flex flex-col justify-center gap-1"}
                            onClick={() => routerPage('/homepage')}>
                        <span className={"w-23px h-23px  flex items-center justify-center " + (pathname.includes('homepage')?'i-my-icons-home_logo_active':'i-my-icons-home_logo_inactive')}></span>
                        <span className={(pathname.includes('homepage')?"text-primary":" text-#383B3F") + " whitespace-nowrap"}>首页</span>
                    </button>
                </div>
                <div className={"w-70px h-63px"}>
                    <button className={"btn text-sm font-medium bg-#F2F3F5 w-70px h-63px flex flex-col justify-center gap-1"}
                            onClick={() => routerPage('/mall')}>
                        <span className={"w-22px h-22px " + (pathname.includes('mall')?'i-my-icons-shopping_logo_active':'i-my-icons-shopping_logo_inactive')}></span>
                        <span className={(pathname.includes('mall')?"text-primary":" text-#383B3F") + " whitespace-nowrap"}>商城</span>
                    </button>
                </div>
                <div className={"w-70px h-63px"}>
                    <button className={"btn text-sm font-medium bg-#F2F3F5 w-70px h-63px flex flex-col justify-center gap-1"}
                            onClick={() => routerPage('/service')}>
                        <span className={"w-22px h-22px " + (pathname.includes('service')?'i-my-icons-service_logo_active':'i-my-icons-service_logo_inactive')}></span>
                        <span className={(pathname.includes('service')?"text-primary":" text-#383B3F") + " whitespace-nowrap"}>服务</span>
                    </button>
                </div>

                {/*分隔行*/}
                <div className={"flex justify-center mt-15px"}>
                    <div className="w-[39px] h-[0px] border border-#D3D3D3"></div>
                </div>
                <div className={"w-70px h-63px"}>
                    <button className={"btn text-sm font-medium  bg-#F2F3F5 w-70px h-63px flex flex-col items-center justify-center gap-1"}
                            onClick={() => routerPage('/circle')}>
                        <span className={"w-21.68px h-18.02px " + (pathname.includes('circle')?'i-my-icons-planet_logo_active':'i-my-icons-planet_logo_inactive')}></span>
                        <span className={(pathname.includes('circle')?"text-primary":" text-#383B3F") + " whitespace-nowrap"}>圈子</span>
                    </button>
                </div>
                <div className={"btn btn-xs bg-#F2F3F5 w-70px h-51px flex justify-center"}>
                    <div className={"relative w-28px h-28px flex flex-col "}>
                        <Image src={"/images/community/title/RedDot.png"} alt={"dot"} width={10} height={10} className={"absolute top--5px right--5px"} />
                        <Image src={"/images/community/title/Circle1.png"} alt={"circle"} width={28} height={28} />
                    </div>
                </div>
                <div className={"btn btn-xs bg-#F2F3F5 w-70px h-51px flex justify-center"}>
                    <div className={"relative w-28px flex flex-col "}>
                        <Image src={"/images/community/title/RedDot.png"} alt={"dot"} width={10} height={10} className={"absolute top--5px right--5px"} />
                        <Image src={"/images/community/title/Circle2.png"} alt={"circle"} width={28} height={28} />
                    </div>
                </div>
                <div className={"btn btn-xs bg-#F2F3F5 w-70px h-51px flex justify-center"}>
                    <div className={"relative w-28px flex flex-col "}>
                        <Image src={"/images/community/title/Circle3.png"} alt={"circle"} width={28} height={28} />
                    </div>
                </div>
                <div className={"btn btn-xs bg-#F2F3F5 w-70px h-51px flex justify-center"}>
                    <div className={"relative w-28px flex flex-col "}>
                        <Image src={"/images/community/title/XBOX.png"} alt={"circle"} width={28} height={28} />
                    </div>
                </div>
            </div>
            <div className={"flex w-70px justify-center items-center fixed bottom-17px"}>
                <div className={"btn btn-circle bg-#F2F3F5 w-48px h-40px m0 p0 relative w-40px"}>
                    <div className={"w-40px h-40px bg-white rounded-full flex justify-center items-center"}>
                        <Image src={"/images/community/title/Robot.png"} alt={"circle"} width={31} height={28} />
                    </div>
                    <div className={"absolute top--5px right--10px w-18px h-18px bg-white rounded-full flex justify-center items-center text-blue-500 text-xs font-normal font-['Inter']"}>Hi</div>
                </div>
            </div>
        </div>
    );
}

export default LeftNav
