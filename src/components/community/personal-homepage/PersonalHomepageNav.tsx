"use client"
import React, {useState} from "react";
import {usePathname} from "next/navigation";
import NavigationLink from "@/components/NavigationLink";

const PersonalHomepageNav = () => {
    const pathname = usePathname();
    const paths =  pathname.split("/");
    const test = paths[paths.length-1]
    console.log(test)
    const labels = [
        {
            url:"dynamic",
            classNameActive: "i-my-icons-tdesigndata3 w-16.67px h-16.67px",
            classNameNoActive: "i-my-icons-tdesigndata1 w-16.67px h-16.67px",
            text:"动态"
        },
        {
            url:"course",
            classNameActive: "i-my-icons-personal_course2 w-15px h-13px",
            classNameNoActive: "i-my-icons-personal_course1 w-15px h-13px",
            text:"课程"
        },
        {
            url:"product",
            classNameActive: "i-my-icons-fluentmdl2product3 w-14px h-16px",
            classNameNoActive: "i-my-icons-fluentmdl2product1 w-14px h-16px",
            text:"商品"
        },
        {
            url:"hire",
            classNameActive: "i-my-icons-hire3 w-17px h-15px",
            classNameNoActive: "i-my-icons-hire1 w-17px h-15px",
            text:"雇佣"
        },
        {
            url:"circle",
            classNameActive: "i-my-icons-personal_circle2 w-16px h-16px",
            classNameNoActive: "i-my-icons-personal_circle1 w-16px h-16px",
            text:"圈子"
        },
        {
            url:"resume",
            classNameActive: "i-my-icons-resume2 w-13.81px h-17px",
            classNameNoActive: "i-my-icons-resume1 w-13.81px h-17px",
            text:"简历"
        },
        {
            url:"comment",
            classNameActive: "i-my-icons-comment3 w-16.56px h-14.8px",
            classNameNoActive: "i-my-icons-comment1 w-16.56px h-14.8px",
            text:"评价"
        },
        {
            url:"earnings",
            classNameActive: "i-my-icons-income3 w-24px h-24px",
            classNameNoActive: "i-my-icons-income1 w-24px h-24px",
            text:"收益"
        },
    ]
    return(
        <div className={"flex space-x-10px"}>
            { labels.map((item,index)=>{
                return(
                    <NavigationLink href={`/community/personal-homepage/${item.url}`} key={index} >
                        <button className={"rounded-full w-92px h-29px flex items-center justify-center " +
                            `${test === item.url ? "bg-primary text-base-100 " : "text-#666 border-#D8D8D8 border"}`}>
                            <span className={test === item.url ? `${item.classNameActive}` : `${item.classNameNoActive}`}></span>
                            <span className={"ml-8px fw-500"}>{item.text}</span>
                        </button>
                    </NavigationLink>
                )
            })}
        </div>
    )
}

export default PersonalHomepageNav