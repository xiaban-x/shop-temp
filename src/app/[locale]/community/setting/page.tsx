"use client"
import {InfoSetting} from "@/components/community/personal-homepage/InfoSetting";
import {useState} from "react";

const PrivateSetting = () =>{
    const [rememberAccount, setRememberAccount] = useState<boolean>(false);

    const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRememberAccount(event.target.checked);
    };
    return <div className={"flex items-center space-x-82px"}>
        <label className="flex cursor-pointer gap-2 flex items-center">
            <span className="label-text text-15px fw-400">公开我的动态</span>
            <input
                type="checkbox"
                value="synthwave"
                className="toggle toggle-lg checked:bg-[#FF5C38] checked:border-[#FF5C38]"
                checked={rememberAccount}
                onChange={handleCheckboxChange}
            />
        </label>
        <label className="flex cursor-pointer gap-2 flex items-center">
            <span className="label-text text-15px fw-400">公开我的动态</span>
            <input
                type="checkbox"
                value="synthwave"
                className="toggle toggle-lg checked:bg-[#FF5C38] checked:border-[#FF5C38]"
                checked={rememberAccount}
                onChange={handleCheckboxChange}
            />
        </label>
        <label className="flex cursor-pointer gap-2 flex items-center">
            <span className="label-text text-15px fw-400">公开我的动态</span>
            <input
                type="checkbox"
                value="synthwave"
                className="toggle toggle-lg checked:bg-[#FF5C38] checked:border-[#FF5C38]"
                checked={rememberAccount}
                onChange={handleCheckboxChange}
            />
        </label>
        <label className="flex cursor-pointer gap-2 flex items-center">
            <span className="label-text text-15px fw-400">公开我的动态</span>
            <input
                type="checkbox"
                value="synthwave"
                className="toggle toggle-lg checked:bg-[#FF5C38] checked:border-[#FF5C38]"
                checked={rememberAccount}
                onChange={handleCheckboxChange}
            />
        </label>
    </div>
}
const Page = () => {
    const [selectNav,setSelectNav] = useState<string>("info");
    return(
        <div className={"bg-#F9F9F9 ml-40px pl-28px pt-26px w-1290px h-713px"}>
            <div className={"text-20px text-#999 mb-32px"}>
                <button className={`${selectNav === 'info'?"text-#202020 fw-600":""}`}
                        onClick={() => setSelectNav('info')}>资料设置</button>
                <button className={`${selectNav === 'privacy'?"text-#202020 fw-600":""}` + " ml-47px"}
                        onClick={() => setSelectNav('privacy')}>隐私设置</button>
            </div>
            {
                selectNav === 'info'?<InfoSetting/>:<PrivateSetting/>
            }
        </div>
    )
}

export default Page;