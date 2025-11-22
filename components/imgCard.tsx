import React from "react";
import Image from "next/image";

interface ImgCardProps {
  place?: string;
  image?: string;
}

const imgCard = ({ place, image }: ImgCardProps) => {
  return (
    <div className="relative w-[352px] h-[449px] rounded-[10px] overflow-hidden shrink-0 snap-center">
      <Image
        src={image || "/image6.png"}
        alt={`Image of ${place}`}
        fill
        className="object-cover"
      />
      <div className="absolute bottom-0 p-4 w-full text-start text-white bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.58)_90%)] rounded-b-[10px]">
        <h1 className="font-medium text-[24px] sm:text-[28px] md:text-[32px]">{place}</h1>
        <p className="font-light text-[14px] sm:text-[15px] md:text-[16px]">
          Starting from <span>INR 5999/-*</span>
        </p>
      </div>
    </div>
  );
};

export default imgCard;
