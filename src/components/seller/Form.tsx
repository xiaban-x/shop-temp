
"use client"
// FormComponent.js
import React, { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import ButtonCount from './ButtonCount';


const Form = ({ name1, name1ms, nickname1, nickname1ms, pic1, phone1, phone1ms, code1, cdoe1ms, submit1 ,code2}: any) => {
  const pathname = usePathname()
  const router = useRouter();
  const path = pathname.substring(pathname.indexOf('/'), pathname.indexOf('/seller'));
  let targetPath = path + '/seller' + '/check';

  const handleNextButtonClick = (e: any) => {
    // Use history.push to navigate to the desired route
    e.preventDefault();
    router.push(targetPath);
  };
  const [name, setName] = useState('');
  const [nickname, setNickname] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [profilePic, setProfilePic] = useState("");
  //   const [isValidPhoneNumber, setIsValidPhoneNumber] = useState(true);

  //   const handleSubmit = (e) => {
  //     e.preventDefault();
  //     // 处理提交逻辑，可以发送到服务器或执行其他操作
  //     console.log('Submitted:', { name, nickname, phoneNumber, verificationCode });
  //   };
  const handleChange = (e: any) => {
    const inputValue = e.target.value;

    // 添加字数限制，这里假设限制为 30 个字符
    if (inputValue.length <= 30) {
      setName(inputValue);
    }
  };

  const handleChange1 = (e: any) => {
    const inputValue = e.target.value;

    // // 使用正则表达式检查手机号格式
    // const phoneRegex = /^[1-9]\d{9}$/; // 这个正则表达式简单地验证是否为 10 位数字
    // const isValid = phoneRegex.test(inputValue);

    // setIsValidPhoneNumber(isValid);

    // if (isValid) {
    setPhoneNumber(inputValue);
    // }
  };
  const handleChange2 = (e: any) => {
    const inputValue = e.target.value;

    // 添加字数限制，这里假设限制为 30 个字符
    if (inputValue.length <= 30) {
      setNickname(inputValue);
    }
  };
  const handleChange3 = (e: any) => {
    const inputValue = e.target.value;

    // 添加字数限制，这里假设限制为 30 个字符
    if (inputValue.length <= 30) {
      setVerificationCode(inputValue);
    }
  };
  const handleProfilePicChange = (e: any) => {
    const file = e.target.files[0];
    setProfilePic(URL.createObjectURL(file));
  };


  const handleImageClick = () => {
    // 当点击图片时，触发隐藏按钮的点击事件
    document.getElementById('profilePic')?.click();
  };


  return (
    // <form onSubmit={handleSubmit}>
    <form>
      <div className='flex flex-col text-16px mb-50px font-normal leading-35px'>
        <label htmlFor="name" >{name1}</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={handleChange}
          placeholder={name1ms}
          style={{
            padding: '5px',
            width: '700px',// 可以根据需要调整
            backgroundColor: '#FCFCFC',
            borderRadius: '3px',
            marginTop: '8px',
            fontSize: '16px',
            flexShrink: 0,
            lineHeight: '35px'
          }}
        />
      </div>

      <div className='flex flex-col text-16px mb-50px font-normal leading-35px'>
        <label htmlFor="nickname">{nickname1}</label>
        <input
          type="text"
          id="nickname"
          value={nickname}
          onChange={handleChange2}
          placeholder={nickname1ms}
          style={{
            padding: '5px',
            width: '700px',// 可以根据需要调整
            backgroundColor: '#FCFCFC',
            borderRadius: '3px',
            marginTop: '8px',
            fontSize: '16px',
            flexShrink: 0,
            lineHeight: '35px'
          }}
        />
      </div>

      {/* <div className='flex flex-col text-16px mb-120px'>
        <label htmlFor="profilePic">{pic1}</label>
        <input type="file" id="profilePic" accept="image/*" />
        
      </div> */}
      {/* <div className='flex flex-col text-16px font-normal leading-35px mb-36px'> <label htmlFor="profilePic">{pic1}</label> <input type="file" id="profilePic" accept="image/*" onChange={handleProfilePicChange} /> {profilePic && <Image src={profilePic} alt="Profile Pic" width={76} height={76} className='shrink-0 mt-8px  rounded-full' />} </div> */}
      <div className='flex flex-col text-16px font-normal leading-35px mb-36px'>
        <label htmlFor="profilePic" className='flex flex-col'>
          <div>{pic1}</div>
          <div>{profilePic ? (
            <Image
              src={profilePic}
              alt="Profile Pic"
              width={76}
              height={76}
              className='shrink-0 mt-8px rounded-full cursor-pointer'
              onClick={handleImageClick}
            />
          ) : (
            <div className='cursor-pointer text-20px font-600 border-solid border-2 border-gray w-40px flex justify-center items-center' >+</div>
          )}</div>
        </label>
        <input
          type="file"
          id="profilePic"
          accept="image/*"
          className="hidden"
          onChange={handleProfilePicChange}
        />
      </div>

      <div className='flex items-center justify-between mb-90px'>
        <div className='flex flex-col text-16px font-normal leading-35px'>
          <label htmlFor="phoneNumber">{phone1}</label>
          <input
            type="tel"
            id="phoneNumber"
            value={phoneNumber}
            onChange={handleChange1}
            placeholder={phone1ms}
            style={{
              padding: '5px',
              width: '423px',// 可以根据需要调整
              backgroundColor: '#FCFCFC',
              borderRadius: '3px',
              marginTop: '8px',
              fontSize: '16px',
              flexShrink: 0,
              lineHeight: '35px'
            }}
          />
        </div>

        <div className='flex flex-col text-16px  ml-44px font-normal leading-35px'>
          <label htmlFor="verificationCode">{code1}</label>
          <input
            type="text"
            id="verificationCode"
            value={verificationCode}
            onChange={handleChange3}
            placeholder={cdoe1ms}
            style={{
              padding: '5px',
              width: '276px',// 可以根据需要调整
              backgroundColor: '#FCFCFC',
              borderRadius: '3px',
              marginTop: '8px',
              fontSize: '16px',
              flexShrink: 0,
              lineHeight: '35px'
            }}
          />
        </div>
        <div>
          <div className="ml-14px mt-40px">
            <ButtonCount code={code2}></ButtonCount>
          </div>
        </div>
      </div>

      <button type="submit" className='w-310px h-50px shrink-0 bg-[#FF5C38] text-white text-16px ml-345px rounded-3px leading-35px font-medium' onClick={handleNextButtonClick}>{submit1}</button>
    </form>
  );
};

export default Form;
