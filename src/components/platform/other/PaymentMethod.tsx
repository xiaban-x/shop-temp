"use client"
import React, { useState } from 'react';

const PaymentMethod = () => {
    const [selectedMethod, setSelectedMethod] = useState('微信'); // 默认选中微信

    const handleMethodSelection = (method:string) => {
        setSelectedMethod(method);
    };

    const renderPaymentMethods = () => {
        const methods = [
            { name: '微信', iconClass: 'i-my-icons-wechat', label: '微信' },
            { name: '支付宝', iconClass: 'i-my-icons-alipay', label: '支付宝' },
            // { name: '银联', iconClass: 'i-my-icons-union_pay', label: '银联' },
            // { name: 'paypal', iconClass: 'i-my-icons-paypal', label: 'paypal' },
            { name: '余额', iconClass: 'i-my-icons-balance', label: '余额' },
        ];

        return methods.map((method, index) => (
            <div
                key={index}
                onClick={() => handleMethodSelection(method.name)}
                className={`btn btn-xs w-91px h-36px bg-base-100 border-1px border-black pl0 ${
                    selectedMethod === method.name ? 'bg-black' : ''
                }`}
            >
        <span className={`w-25px h-25px rounded-full flex justify-center items-center`}>
          <span className={`${method.iconClass} w-20px h-16px`}></span>
        </span>
                <span className={`${
                    selectedMethod === method.name ? 'text-base-100' : 'text-black'
                }`}>{method.label}</span>
            </div>
        ));
    };

    return (
        <div className={"ml-25px"}>
            <div>
                <span className={"text-[#666] text-14px"}>选择付款方式，默认</span>
                <span className={"text-primary"}>微信支付</span>
            </div>
            <div className={"flex mt-16px space-x-12px"}>
                {renderPaymentMethods()}
            </div>
            <div className={"mt-15px text-18px"}>
                <span>订单已生成，请在</span>
                <span className={"text-primary"}>60s</span>
                <span>内扫描二维码进行支付</span>
            </div>
            <div className={"mt-7px mb-5px"}>
                <span>付款金额：</span>
                <span className={"text-primary text-24px"}>59.00</span>
                <span>元</span>
            </div>
            <div className={"flex items-center"}>
                <span>支付即视为您已同意《购买须知》</span>
                <span className={"btn btn-circle btn-xs leading-12px p0 text-xs w-24px bg-black flex justify-center items-center text-base-100 rounded-full"}>
                                                        ?
                                                    </span>
            </div>
        </div>
    );
};

export default PaymentMethod;
