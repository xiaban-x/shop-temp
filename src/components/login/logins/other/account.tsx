"use client"
import React, {useState} from 'react';
import Image from "next/image";

const Account = () => {

    //手机号双向绑定
    const [phoneValue, setPhoneValue] = useState('');
    const phoneValueChange = (e: any) => {
        setPhoneValue(e.target.value);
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

        <div className='flex border-1 border-[#D9D9D9] rounded-3 p-18px mb-30px w-330px order-last'>
            <input
                className='outline-none'
                type="text"
                id="inputField"
                value={phoneValue}
                onChange={phoneValueChange}
                placeholder="请输入你的账号">
            </input>
        </div>

        <div className='flex border-1 border-[#D9D9D9] rounded-3 p-18px mb-20px w-330px '>
            <input
                className=" outline-none"
                type={values.showPassword ? "text" : "password"}
                value={values.password}
                id="inputField"
                onChange={handlePasswordChange("password")}
                placeholder="请输入你的账号密码">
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
export default Account
