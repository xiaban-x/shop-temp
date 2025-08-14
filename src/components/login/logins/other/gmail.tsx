"use client"
import React, { useState } from 'react';
import Image from "next/image";

const Gmail = () => {

    //手机号双向绑定
    const [phoneValue, setPhoneValue] = useState('');
    const phoneValueChange = (e:any) => {
        setPhoneValue(e.target.value);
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

    //控制显示密码
    const [values, setValues] = useState({
        password: "",
        showPassword: false,
    });
    const handleClickShowPassword = () => {
        setValues({...values, showPassword: !values.showPassword});
    };
    //处理鼠标点击事件，始终保持在密码框中
    const handleMouseDownPassword = (event: any) => {
        event.preventDefault();
    };
    const handlePasswordChange = (prop: any) => (event: any) => {
        setValues({...values, [prop]: event.target.value});
    };



    return (<>

        <div className='flex border-1 border-[#D9D9D9] rounded-3px p-16px mb-25px w-286px h-50px order-last'>
            <input
                className='outline-none'
                type="text"
                id="mailValue"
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
                        <div className="absolute mt-2 w-48 bg-white  rounded">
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
        <div className='flex border-1 border-[#D9D9D9] rounded-3px p-16px mb-16px w-286px h-50px'>
            <input
                className=" outline-none"
                type={values.showPassword ? "text" : "password"}
                value={values.password}
                id="mailPassword"
                onChange={handlePasswordChange("password")}
                placeholder="请输入你的邮箱密码">
            </input>
            <button className='ml-50px' onClick={handleClickShowPassword} onMouseDown={handleMouseDownPassword}>
                {values.showPassword ?
                    <Image src="/images/login/eye.svg" alt="svg" width={23} height={0} className={`w-23px`}/> :
                    <Image src="/images/login/eyeNo.svg" alt="svg" width={23} height={0} className={`w-23px`}/>
                }
            </button>
        </div>
    </>)
}
export default Gmail
