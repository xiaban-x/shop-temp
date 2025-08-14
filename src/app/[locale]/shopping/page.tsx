"use client"

import React, { useState, useEffect } from 'react';

const ShoppingCart = () => {
    const [cartItems, setCartItems] = useState([
        { id: 1, name: 'Product 1', price: 10, quantity: 1, selected: false },
        { id: 2, name: 'Product 2', price: 15, quantity: 1, selected: false },
    ]);

    const [selectAll, setSelectAll] = useState(false);
    const [totalPrice, setTotalPrice] = useState(0);
    const [selectedItemCount, setSelectedItemCount] = useState(0);

    useEffect(() => {
        const selectedItems = cartItems.filter(item => item.selected);
        const totalPrice = selectedItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        setTotalPrice(totalPrice);
        setSelectedItemCount(selectedItems.length);
    }, [cartItems]);

    const handleSelectAll = () => {
        const updatedCart = cartItems.map(item => ({ ...item, selected: !selectAll }));
        setCartItems(updatedCart);
        setSelectAll(!selectAll);
    };

    const handleSelectItem = (id: any) => {
        const updatedCart = cartItems.map(item =>
            item.id === id ? { ...item, selected: !item.selected } : item
        );
        setCartItems(updatedCart);
    };

    const handleRemoveItem = (id: any) => {
        const updatedCart = cartItems.filter(item => item.id !== id);
        setCartItems(updatedCart);
        setSelectAll(false);
    };

    return (
        <div>
            <table className="border-collapse border border-gray-300 w-1100px">
                <thead className='h-40px'>
                    <tr className="border-b border-gray-300">
                        <th className="text-center w-40">
                            <label className="flex items-center">
                                <input type="checkbox" onChange={handleSelectAll} checked={selectAll} className="ml-4" />
                                <span className='ml-3'>全选</span>
                            </label>
                        </th>
                        <th className="text-center w-40">Preview</th>
                        <th className="text-center w-150">Product Name</th>
                        <th className="text-center w-100">Price</th>
                        <th className="text-center w-80">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {cartItems.map(item => (
                        <tr key={item.id} className="border-b border-gray-300 h-100px">
                            <td className="text-center">
                                <label className="flex items-center">
                                    <input type="checkbox" onChange={() => handleSelectItem(item.id)} checked={item.selected} className="ml-4" />
                                </label>
                            </td>
                            <td className="text-center">Preview Image</td>
                            <td className="text-center max-w-[150px] whitespace-normal">{item.name}</td>
                            <td className="text-center">${item.price}</td>
                            <td className="text-center">
                                <button onClick={() => handleRemoveItem(item.id)}>Remove</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="border border-gray-300 h-80px p-0 mt-10">
                <div className="flex justify-between items-center  h-80px">
                    <div className='m-0 ml-6'>
                        <p>Selected Items: {selectedItemCount}</p>
                    </div>
                    <div className="flex items-center m-0  h-80px">
                        <p className="mr-15">Total Price: ${totalPrice}</p>
                        <button className="bg-black text-white px-4 py-2 rounded mt-0 mb-0 w-60 h-80px">Your Button</button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default ShoppingCart;


