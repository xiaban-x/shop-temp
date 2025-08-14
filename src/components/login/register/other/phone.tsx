"use client"
import React, { useState } from 'react';
import {SmsRegDataReqClass, SmsReqDataClass, sendSms} from "@/app/api/auth/auth";

const Phone = ({getPhone,getCode}:any) => {

    //手机号双向绑定
    const [phoneValue, setPhoneValue] = useState('');
    const phoneValueChange = (e:any) => {
        setPhoneValue(e.target.value);
    };

    //验证码双向绑定
    const [codeValue, setCodeValue] = useState('');
    const codeValueChange = (e:any) => {
        setCodeValue(e.target.value);
        getCode(codeValue);
        // console.log(codeValue)
    };
    // const phone
    // const {sendSms,isSmsLoading,smsError} = sendSms();
    //登录
    //验证码验证
    const code = (phone:string) => {
        // 校验手机号格式
        const isValidPhone = /^1\d{10}$/.test(phone);

        if (!isValidPhone) {
            // 弹出错误信息
            alert('请输入合法的手机号');
            return; // 不进行下一步
        }

        const smsReq: SmsReqDataClass = { phone: phone, business: 'register' };
        sendSms(smsReq).then(r => {
            console.log(r);
        });
        const regReq:SmsRegDataReqClass = {phone:phone,code:codeValue,password:"123456Abc@",plainPassword:"123456Abc@",nickname:`用户${phone}`,username:`user${phone}`};
        console.log(regReq)
        getPhone(regReq);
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
            <input className="border-1 border-[#D9D9D9] rounded-3 p-18px mb-30px w-230px rounded-r-0 outline-none"
                type="text"
                id="inputField"
                value={codeValue}
                onChange={codeValueChange}
                placeholder="输入手机验证码">
            </input>
            <button
                className="border-1 border-[#D9D9D9] rounded-3 text-white w-100px h-62px rounded-l-0 bg-[#292929]"
                onClick={() => code(phoneValue)}
            >
                <span className=''>获取验证码</span>
            </button>
        </div>
    </>)
}
export default Phone
