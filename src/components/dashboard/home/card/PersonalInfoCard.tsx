import Image from "next/image";

export default function PersonalInfoCard() {
  return (
    <div className="w-250px h-175px border-1 border-[#B9B9B9] rounded-10px flex flex-col items-center justify-center">
      <div>
        <div className="w-62px h-62px rounded-full flex justify-center items-center overflow-hidden">
          <Image
            width={62}
            height={62}
            alt="#"
            src="/images/dashboard/hire/Rectangle 2798.png"
          />
        </div>
      </div>
      <div className="my-10px text-lg font-extralight h-18px">2023-06-10</div>
      <div className="h-18px text-base font-semibold">你好，我是cclucky</div>
    </div>
  );
}
