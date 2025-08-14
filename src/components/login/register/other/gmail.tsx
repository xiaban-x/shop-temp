"use client"
import React, { useState } from 'react';

const Gmail = () => {

    //手机号双向绑定
    const [phoneValue, setPhoneValue] = useState('');
    const phoneValueChange = (e:any) => {
        setPhoneValue(e.target.value);
    };

    //验证码双向绑定
    const [codeValue, setCodeValue] = useState('');
    const codeValueChange = (e:any) => {
        setCodeValue(e.target.value);
    };

    //登录
    //验证码验证
    const code = (e:any) => {
        console.log(e)
    };

    //邮箱下拉框
    const options = ['@gmail.com', '@qq.com', '@163.com', '@126.com']; //邮箱列表
    const [selectedOption, setSelectedOption] = useState(options[0]); // 默认选中第一个选项
    const [isOpen, setIsOpen] = useState(false); // 控制下拉框是否展开

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    const handleOptionSelect = (option:any) => {
        setSelectedOption(option);
        setIsOpen(false);
    };



    return (<>

        <div className='flex border-1 border-[#D9D9D9] rounded-5px p-11px mb-26px w-285px h-50px order-last pl-16px'>
            <input
                className='outline-none'
                type="text"
                id="inputField"
                value={phoneValue}
                onChange={phoneValueChange}
                placeholder="请输入你的邮箱">
            </input>
            <div className=' ml-[-70px]'>
                <div className="relative inline-block">
                    <button
                        className=" text-[#292929] font-semibold px-4 rounded inline-flex items-center text-15px"
                        onClick={toggleDropdown}
                    >
                        {selectedOption}
                        <svg
                            className="fill-current h-4 w-4 ml-0"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                        >
                            <path d="M10 12l-6-6 1.41-1.41L10 9.17l4.59-4.58L16 6z" />
                        </svg>
                    </button>
                    {isOpen && (
                        <div className="absolute mt-2 bg-white  rounded">
                            {options.map((option) => (
                                <div
                                    key={option}
                                    className="py-2 px-4 cursor-pointer hover:bg-gray-100"
                                    onClick={() => handleOptionSelect(option)}
                                >
                                    {option}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>

        <div className='flex h-50px '>
            <input className="border-1 border-[#D9D9D9] rounded-5px p-18px mb-26px w-188px h-50px rounded-r-0 outline-none"
                type="text"
                id="inputField"
                value={codeValue}
                onChange={codeValueChange}
                placeholder="输入邮箱验证码">
            </input>
            <button
                className="border-1 border-[#D9D9D9] rounded-r-5px text-white w-98px bg-[#292929]"
                onClick={code}
            >
                <span className=''>获取验证码</span>
            </button>
        </div>
    </>)
}
export default Gmail
