
"use client"
import React, { useState, useEffect } from 'react';

const ButtonCount = ({code} : any) => {
  const [seconds, setSeconds] = useState(60);
  const [isCounting, setIsCounting] = useState(false);

  const handleClick = (event:any) => {
    event.preventDefault()
    if (!isCounting) {
      setIsCounting(true);
    }
  };

  useEffect(() => {
    let intervalId: string | number | NodeJS.Timeout | undefined;

    if (isCounting) {
      intervalId = setInterval(() => {
        setSeconds((prevSeconds) => {
          if (prevSeconds === 1) {
            clearInterval(intervalId);
            setIsCounting(false);
          }
          return prevSeconds - 1;
        });
      }, 1000);
    }

    return () => clearInterval(intervalId);
  }, [isCounting]);

  return (
    <button
      onClick={handleClick}
      disabled={isCounting}
      className='text-white text-16px w-133px h-50px shrink-0 rounded-3px bg-[#4E4E4E] leading-15px'
    >
      {isCounting ? `${seconds}s` : code}
    </button>
  );
};

export default ButtonCount;
