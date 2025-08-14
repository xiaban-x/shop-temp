"use client"
import React, { useState } from 'react';

const Phone = () => {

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

    return (<>
        
        <input className="border-1 border-[#D9D9D9] rounded-3 p-18px mb-30px w-330px outline-none"
            type="text"
            id="inputField"
            value={phoneValue}
            onChange={phoneValueChange}
            placeholder="请输入你的手机号">
        </input>
        <div className='flex'>
            <input className="border-1 border-[#D9D9D9] rounded-3 p-18px mb-20px w-230px rounded-r-0 outline-none"
                type="text"
                id="inputField"
                value={codeValue}
                onChange={codeValueChange}
                placeholder="请输入手机验证码">
            </input>
            <button
                className="border-1 border-[#D9D9D9] rounded-3 text-white w-100px h-62px rounded-l-0 bg-[#292929]"
                onClick={code}
            >
                <span className=''>获取验证码</span>
            </button>
        </div>
    </>)
}
export default Phone
