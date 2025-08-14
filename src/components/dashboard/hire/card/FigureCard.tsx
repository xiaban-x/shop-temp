"use client";

import Image from "next/image";

export interface PersonInfo {
  avatar: string;
  name: string;
  language: string;
  location: string;
  type: string;
  motto: string;
}

export interface FigureCardProps {
  personInfo: PersonInfo;
  colorIndex: number;
}

export const FigureCard = (props: FigureCardProps) => {
  const colorList = [
    {
      bgColor: "bg-[#20DC49]",
      textColor: "text-[#20DC49]",
      icon1: "i-my-icons-earthgreen",
      icon2: "i-my-icons-locationgreen",
    },
    {
      bgColor: "bg-[#FF5C38]",
      textColor: "text-[#FF5C38]",
      icon1: "i-my-icons-earchred",
      icon2: "i-my-icons-locationred",
    },
    {
      bgColor: "bg-[#1087F4]",
      textColor: "text-[#1087F4]",
      icon1: "i-my-icons-earchblue",
      icon2: "i-my-icons-locationblue",
    },
    {
      bgColor: "bg-[#FD8618]",
      textColor: "text-[#FD8618]",
      icon1: "i-my-icons-earchorange",
      icon2: "i-my-icons-locationorange",
    },
  ];
  return (
    <div
      className={`flex flex-col w-218px h-250px ${
        colorList[props.colorIndex].bgColor
      } rounded-10px`}
    >
      <div className="w-full h-0 relative">
        <div className="w-full flex justify-center absolute top-0 transform -translate-y-1/2 rounded-full overflow-hidden">
          <Image
            src={props.personInfo.avatar}
            alt="#"
            width={50}
            height={50}
            className=" rounded-full "
          />
        </div>
      </div>

      {/* 名字 */}
      <div
        className="text-center mt-31px text-white text-base font-normal"
      >
        {props.personInfo.name}
      </div>

      <div className="w-full h-34px flex justify-center mt-9px">
        <div className="w-129px h-34px bg-white flex flex-row justify-center rounded-30px px-12px py-8px">
          <div
            className={`w-18px h-18px ${colorList[props.colorIndex].icon1}`}
          />
          <div
            className={`text-sm font-normal ${
              colorList[props.colorIndex].textColor
            }`}
          >
            {props.personInfo.language}
          </div>
          <div
            className={`ml-11px w-13.117px h-15.746px ${
              colorList[props.colorIndex].icon2
            }`}
          />
          <div
            className={`text-sm font-normal ${
              colorList[props.colorIndex].textColor
            }`}
          >
            {props.personInfo.location}
          </div>
        </div>
      </div>

      <div className="w-full h-34px flex justify-center mt-7px">
        <div className="w-129px h-34px bg-white flex flex-row justify-center rounded-30px px-12px py-8px">
          <div
            className={`text-sm font-normal ${
              colorList[props.colorIndex].textColor
            }`}
          >
            {props.personInfo.type}
          </div>
        </div>
      </div>

      <div className="w-full flex justify-center mt-22px">
        <div
          className={`w-168px bg-[${
            colorList[props.colorIndex].textColor
          }] flex flex-row justify-center`}
        >
          <div className="text-sm font-normal text-white">
            {props.personInfo.motto}
          </div>
        </div>
      </div>
    </div>
  );
};
