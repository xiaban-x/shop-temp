import React from "react";

const IconsGroup = () => {
    return(
        <div className={"text-#8493A5 fw-550 text-sm space-y-13px mt-29px"}>
            <div>
                <span className={"w-17px h-16px i-my-icons-yi_ke_tai mr-11px"}></span>
                <span className={"text-xs"}>一克钛</span>
            </div>
            <div>
                <div className={"flex"}>
                        <span className={"w-16px h-16px rounded-full bg-#8493A5 flex justify-center items-center text-base-100 mr-7px"}>?</span>
                    <span>关于一克钛</span>
                </div>
                <div className={"text-xs"}>
                    <span className={"mr-30px"}>友情链接</span>
                    <span>免责声明</span>
                </div>
            </div>
            <div>
                <div className={"flex"}>
                        <span
                            className={"w-16px h-16px rounded-full bg-#8493A5 flex justify-center items-center mr-7px"}>
                            <span className={"i-my-icons-link w-8px h-8px"}></span>
                        </span>
                    <span>更多分享</span>
                </div>
                <div className={"space-x-14px flex items-center"}>
                    <span className={"i-my-icons-twitter w-15px h-15px"}></span>
                    <span className={"i-my-icons-wechat_link w-19px h-19px"}></span>
                    <span className={"i-my-icons-circle_of_friends w-18px h-18px"}></span>
                    <span className={"i-my-icons-facebook w-14px h-14px"}></span>
                    <span className={"i-my-icons-qq w-12px h-14px"}></span>
                </div>
            </div>
            <div>
                <div className={"flex"}>
                        <span
                            className={"w-16px h-16px rounded-full bg-#8493A5 flex justify-center items-center mr-7px"}>
                            <span className={"i-my-icons-put_on_records  w-8px h-8px"}></span>
                        </span>
                    <span>备案信息</span>
                </div>
                <div>京ICP备2023033343号-1</div>
            </div>
        </div>
    )
}

export default IconsGroup
