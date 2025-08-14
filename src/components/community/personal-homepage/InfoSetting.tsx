import React, { useState, ChangeEvent } from "react";
import Image from "next/image";

export const InfoSetting = () => {
    const [avatarSrc, setAvatarSrc] = useState<string>("/images/platform/model/Avatar.png");

    const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]; // 获取用户选择的文件

        if (file) {
            const reader = new FileReader(); // 创建一个FileReader对象

            // 读取文件完成后的回调函数
            reader.onloadend = () => {
                // 获取上传后的图片地址
                const uploadedSrc = reader.result as string;
                setAvatarSrc(uploadedSrc); // 更新头像图片地址
            };

            // 读取文件
            reader.readAsDataURL(file); // 以DataURL格式读取文件
        }
    };
    const [selectedLanguage, setSelectedLanguage] = useState(""); // 默认没有选择语言

    const handleLanguageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedLanguage(event.target.value);
    };
    return (
        <div>
            <div className="flex items-center">
                <Image src={avatarSrc} alt="avatar" width={80} height={80} className="rounded-full" />
                <label htmlFor="avatarUpload" className="ml-13px px-16px text-14px text-#202020 rounded-3px fw-500 cursor-pointer border border-#D8D8D8" 
                       style={{paddingBlock:'7px'}}>
                    上传头像 
                </label>
                <input
                    id="avatarUpload"
                    type="file"
                    accept="image/*"
                    onChange={handleUpload}
                    className="hidden"
                /> {/* 文件上传按钮 */}
            </div>
            <div className={"mt-26px"}>
                <div className={"flex space-x-21px"}>
                    <div className={"w-279px"}>
                        <label className="form-control w-full">
                            <div className="label">
                                <span className="label-text text-14px text-#666">姓名</span>
                            </div>
                            <input type="text" placeholder="清输入你的昵称，最多12个字符" className="input input-bordered w-full h-50px text-16px rounded-3px bg-transparent" />
                        </label>
                    </div>
                    <div className={"w-279px"}> 
                        <label className="form-control w-full">
                            <div className="label">
                                <span className="label-text text-14px text-#666">地区</span>
                            </div>
                            <input type="text" placeholder="清输入你的昵称，最多12个字符" className="input input-bordered w-full h-50px text-16px rounded-3px bg-transparent" />
                        </label>
                    </div>
                    <div className="w-279px">
                        <label className="form-control w-full max-w-xs">
                            <div className="label">
                                <span className="label-text">语言</span>
                            </div>
                            <select
                                className={`select select-bordered w-full h-50px text-16px rounded-3px bg-transparent ${
                                    selectedLanguage ? "" : "text-gray-400"
                                }`}
                                onChange={handleLanguageChange}
                                value={selectedLanguage}
                            >
                                <option disabled value="">请选择你的语言</option>
                                <option value="汉语">汉语</option>
                                <option value="英语">英语</option>
                                <option value="法语">法语</option>
                            </select>
                        </label>
                    </div>
                </div>
                <div className={"flex space-x-21px mt-26px"}>
                    <div className={"w-279px"}>
                        <label className="form-control w-full">
                            <div className="label">
                                <span className="label-text text-14px text-#666">职业</span>
                            </div>
                            <input type="text" placeholder="请输入你的职业" className="input input-bordered w-full h-50px text-16px rounded-3px bg-transparent" />
                        </label>
                    </div>
                    <div className="w-279px">
                        <label className="form-control w-full max-w-xs">
                            <div className="label">
                                <span className="label-text">性别</span>
                            </div>
                            <select
                                className={`select select-bordered w-full h-50px text-16px rounded-3px bg-transparent ${
                                    selectedLanguage ? "" : "text-gray-400"
                                }`}
                                onChange={handleLanguageChange}
                                value={selectedLanguage}
                            >
                                <option disabled value="">请选择你的性别</option>
                                <option value="男">男</option>
                                <option value="女">女</option>
                                <option value="其他">其他</option>
                            </select>
                        </label>
                    </div>
                    <div className="w-279px">
                        <label className="form-control w-full max-w-xs">
                            <div className="label">
                                <span className="label-text">生日</span>
                            </div>
                            <select
                                className={`select select-bordered w-full h-50px text-16px rounded-3px bg-transparent ${
                                    selectedLanguage ? "" : "text-gray-400"
                                }`}
                                onChange={handleLanguageChange}
                                value={selectedLanguage}
                            >
                                <option disabled value="">请选择你的出生年月</option>
                                <option value="">汉语</option>
                                <option value="">英语</option>
                                <option value="">法语</option>
                            </select>
                        </label>
                    </div>
                </div>
                <div className={"w-882px mt-26px"}>
                    <label className="form-control w-full">
                        <div className="label">
                            <span className="label-text text-14px text-#666">个人签名</span>
                        </div>
                        <input type="text" placeholder="请输入你的个性签名，仅限30字以内" className="input input-bordered w-full h-50px text-16px rounded-3px bg-transparent" />
                    </label>
                </div>
            </div>
            <button className={"btn btn-primary p0 text-base-100 text-16px w-153px h-50px rounded-3px mt-41px"}>保存</button>
        </div>
    );
};
