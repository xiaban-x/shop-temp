"use client"
import {unstable_setRequestLocale} from 'next-intl/server';

import {useTranslations} from 'next-intl';
import { MenuItemType } from '@/components/type/types';
import { useEffect } from 'react';
import React, { useState } from 'react';



const PricingPage = () => {

    const moneyItems: MenuItemType[] = [
        {
            label: '￥CNY',
            key: '1',
        },
        {
            label: '￥DWS',
            key: '2',
        },
        {
            label: '￥WER',
            key: '3',
        },
    ];

    const freeItems: MenuItemType[] = [
        {
            label: '￥CNY',
            key: '1',
        },
        {
            label: '￥DWS',
            key: '2',
        },
        {
            label: '￥WER',
            key: '3',
        },
    ];

    const commonItems: MenuItemType[] = [
        {
            label: '￥CNY',
            key: '1',
        },
        {
            label: '￥DWS',
            key: '2',
        },
        {
            label: '￥WER',
            key: '3',
        },
    ];

    const specializedItems: MenuItemType[] = [
        {
            label: '￥CNY',
            key: '1',
        },
        {
            label: '￥DWS',
            key: '2',
        },
        {
            label: '￥WER',
            key: '3',
        },
    ];

    const [selectItems, setSelectItems] = useState<MenuItemType | undefined>(moneyItems[0]);

    const handleSelectChange = (event: any) => {
        const selectedKey = event.target.value;
        const selectedItem = moneyItems.find(item => item.key === selectedKey);
        if (selectedItem) {
            setSelectItems(selectedItem); // 更新选择的值
        }
    };

    return (
            <div>
                <div className={"xl:w-300px h-10px justify-center item-center relative"}>
                    <select className="text-sm select h-10px w-100px pl-0 pb-0" value={selectItems?.key} onChange={handleSelectChange}>
                        <option>{selectItems?.label}</option>
                        {moneyItems.map((itemGroup, index) => (
                        itemGroup.key !== selectItems?.key ? (
                            <option key={index} value={itemGroup.key}>{itemGroup.label}</option>
                        ) : null
                        ))}
                    </select>
                </div>
                <div className="flex justify-between mt-10 h-570px space-x-5">
                    <div className="w-1/3 border border-gray-300 rounded-lg overflow-hidden flex flex-col">
                        <div className="bg-gray-200 p-4 h-141px flex-col">
                            <div className="mt-2 text-24px">
                                <i>基础版</i>
                            </div>
                            <div className="mt-4 text-32px">
                                <i>免费</i>
                            </div>
                        </div>
                        <div className="border-t border-gray-300 flex-grow flex flex-col justify-between">
                            <div className="bg-white p-4 flex-grow">
                            <ul className="menu rounded-box">
                                {freeItems.map((itemGroup, index) => (
                                    <label className="label cursor-pointer h-8" key={index}>
                                        <li className="flex flex-row items-center mt-0">
                                            <div className={itemGroup.key === '1' ? 'i-my-icons-check' : 'i-my-icons-uncheck'}></div>
                                            <span className="label-text pl-1 text-14px">{itemGroup.label}</span>
                                        </li>
                                    </label>
                                ))}
                            </ul>
                            </div>
                            <div className="flex justify-center pb-4">
                                <button className="btn btn-wide">Wide</button>
                            </div>
                        </div>
                    </div>
                    <div className="w-1/3 border border-gray-300 rounded-lg overflow-hidden flex flex-col">
                        <div className="bg-gray-200 p-4 h-141px">
                        <div className="mt-2 text-24px">
                                <i>基础版</i>
                            </div>
                            <div className="mt-4 text-32px">
                                <i>免费</i>
                            </div>
                        </div>
                        <div className="border-t border-gray-300 flex-grow flex flex-col justify-between">
                            <div className="bg-white p-4 flex-grow">
                            <ul className="menu rounded-box">
                                {freeItems.map((itemGroup, index) => (
                                    <label className="label cursor-pointer h-8" key={index}>
                                        <li className="flex flex-row items-center mt-0">
                                            <div className={itemGroup.key === '1' ? 'i-my-icons-check' : 'i-my-icons-uncheck'}></div>
                                            <span className="label-text pl-1">{itemGroup.label}</span>
                                        </li>
                                    </label>
                                ))}
                            </ul>
                            </div>
                            <div className="flex justify-center pb-4">
                                <button className="btn btn-wide bg-black text-white">Wide</button>
                            </div>
                        </div>
                    </div>
                    <div className="w-1/3 border border-gray-300 rounded-lg overflow-hidden flex flex-col">
                        <div className="bg-gray-200 p-4 h-141px">
                        <div className="mt-2 text-24px">
                                <i>基础版</i>
                            </div>
                            <div className="mt-4 text-32px">
                                <i>免费</i>
                            </div>
                        </div>
                        <div className="border-t border-gray-300 flex-grow flex flex-col justify-between">
                            <div className="bg-white p-4 flex-grow">
                            <ul className="menu rounded-box">
                                {freeItems.map((itemGroup, index) => (
                                    <label className="label cursor-pointer h-8" key={index}>
                                        <li className="flex flex-row items-center mt-0">
                                            <div className={itemGroup.key === '1' ? 'i-my-icons-check' : 'i-my-icons-uncheck'}></div>
                                            <span className="label-text pl-1">{itemGroup.label}</span>
                                        </li>
                                    </label>
                                ))}
                            </ul>
                            </div>
                            <div className="flex justify-center pb-4">
                                <button className="btn btn-wide bg-black text-white">Wide</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    );
};



export default PricingPage;
