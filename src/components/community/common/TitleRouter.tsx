"use client"
import NavigationLink from "@/components/NavigationLink";
import {usePathname} from "next/navigation";

const TitleRouter = () => {
    const pathname = usePathname()
    return (
        <div className={"flex items-center"}>
            <NavigationLink href={"/community"}>
                <div className={"w-100px h-74px flex justify-center items-center"}>
                    <div
                        className={"w-33px h-74px flex justify-center items-center" + (pathname === "/community" ? "border-primary border-b-2px" : "")}>
                        <span
                            className={"w-33px h-33px " + (pathname === "/community" ? "i-my-icons-community_home2" : "i-my-icons-community_home1")}></span>
                    </div>
                </div>
            </NavigationLink>
            <NavigationLink href={"/shopping"}>
                <div className={"w-100px h-74px flex justify-center items-center"}>
                    <div
                        className={"w-33px h-74px flex justify-center items-center" + (pathname === "/community" ? "border-primary border-b-2px" : "")}>
                    <span
                        className={"w-33px h-33px " + (pathname === "/shopping" ? "i-my-icons-store2" : "i-my-icons-store1")}></span>
                    </div>
                </div>
            </NavigationLink>
            <NavigationLink href={"/auth"}>
                <div className={"w-100px h-74px flex justify-center items-center"}>
                    <div
                        className={"w-33px h-74px flex justify-center items-center" + (pathname === "/community" ? "border-primary border-b-2px" : "")}>
                    <span
                        className={"w-33px h-33px " + (pathname === "/auth" ? "i-my-icons-user2" : "i-my-icons-user1")}></span>
                    </div>
                </div>
            </NavigationLink>
        </div>
    )
}

export default TitleRouter;
