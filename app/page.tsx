"use client";
import { useState, useRef, useEffect } from "react";
import Links from "@/components/Links";
import Image from "next/image";
import Link from "next/link";
import ImgCard from "@/components/imgCard";

export default function Home() {
  const [isActive, setIsActive] = useState("Hotel");
  const aboutLinks = [
    "Hotel",
    "Tour",
    "Activity",
    "Holiday Rentals",
    "Car",
    "Cruise",
    "Flights",
  ];
  const places = [
    { name: "Shimla", image: "/image6.png" },
    { name: "Manali", image: "/Mask1.png" },
    { name: "Leh", image: "/Mask2.png" },
  ];
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement | null>(null);
  const [thumbLeft, setThumbLeft] = useState(0);
  const [thumbWidth, setThumbWidth] = useState(40);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const update = () => {
      const trackWidth = el.clientWidth;
      const totalWidth = el.scrollWidth;
      const maxScroll = Math.max(0, totalWidth - trackWidth);
      const scrollLeft = el.scrollLeft;

      // Thumb width proportional to visible area relative to total scrollable content
      const calculatedThumbWidth = Math.max(
        28,
        Math.round((trackWidth / totalWidth) * trackWidth)
      );
      const maxThumbLeft = Math.max(0, trackWidth - calculatedThumbWidth);
      const left = maxScroll > 0 ? (scrollLeft / maxScroll) * maxThumbLeft : 0;

      setThumbWidth(calculatedThumbWidth);
      setThumbLeft(left);
    };

    // initial update
    update();

    // listeners
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [places.length]);
  return (
    <div>
      <div className="min-h-screen hero-background flex items-center justify-center">
        <nav className="flex fixed top-0 w-full h-18 border-b shadow-sm border-[#1E2125]/10 bg-white backdrop-blur-sm z-20">
          <div className="max-w-[1330px] w-full px-4 mx-auto flex justify-between items-center">
            <div className="flex items-center">
              <Image
                src="/sarvatrah.png"
                alt="Sarvatrah Logo"
                width={150}
                height={50}
              />
            </div>
            <div className="hidden md:flex items-center gap-5 lg:gap-10 text-[16px] lg:text-[18px] font-normal">
              <Link href="/">Home</Link>
              <Link href="/">Adventure</Link>
              <Link href="/">Activities</Link>
              <Link href="/">Holiday</Link>
              <Link href="/">Pilgrimage</Link>
            </div>
            <div className="hidden md:flex justify-center items-center md:px-3 lg:px-6 md:py-2.5 lg:py-3 text-[16px] lg:text-[18px]  rounded-[37px] border  border-[#1E2125]/55">
              <Link href={"/"}>Register / Sign In</Link>
            </div>
            <div className="md:hidden gap-4 flex">
              <button>
                <Image
                  src="/profile-icon.png"
                  alt="Menu Icon"
                  width={24}
                  height={24}
                />
              </button>
              <button>
                <Image
                  src="/menu-icon.png"
                  alt="Menu Icon"
                  width={24}
                  height={24}
                />
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="w-full min-h-screen flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-9xl font-bold mb-2 text-white drop-shadow-lg uppercase leading-[45px] md:leading-[50px] lg:leading-[70px] xl:leading-[100px]">
            Sarvatrah
          </h1>
          <p className="text-[28px] md:text-[36px] lg:text-[48px] xl:text-[64px] font-light mb-2 text-white drop-shadow-md ">
            Explore The Wanderer Within
          </p>
          <p className=" text-base md:text-lg lg:text-xl font-light mb-8 text-white drop-shadow-md">
            Discover amazing places at
            <span className="font-normal"> exclusive deals</span>
          </p>
          <div className="mt-4 flex gap-6">
            {aboutLinks.map((link) => (
              <Links
                key={link}
                about={link}
                isActive={isActive}
                setActive={setIsActive}
              />
            ))}
          </div>

          <div className="w-full bg-[#000000]/25 md:bg-white/90 rounded-[10px] md:rounded-[43px] backdrop-blur-[10px] flex flex-col md:flex-row items-center gap-3 md:gap-0 px-6 md:px-2 py-10 md:py-3 max-w-[384px] md:max-w-150 lg:max-w-214 mt-10">
            <input
              type="text"
              placeholder="Explore SARVATRAH"
              className="w-full md:flex-1 outline-none rounded-[43px] md:rounded-none bg-white md:bg-transparent text-[16px] md:text-[20px] px-6 md:ml-6 md:px-0 py-3.5 md:py-0 text-[#1E2125] placeholder:text-[#61666B]"
            />

            <button className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 md:py-2.5 bg-[#2789FF] rounded-[43px] text-[18px] text-white font-medium">
              <div className="w-4 h-4">
                <Image
                  src="/search.png"
                  alt="Menu Icon"
                  width={24}
                  height={24}
                />
              </div>
              search
            </button>
          </div>
        </section>
      </div>

      {/* detail */}
      <div className="min-h-screen flex items-center ">
        <div className="flex flex-col md:flex-row items-start gap-5  md:ml-[110px] w-full p-8 md:p-0">
          <div className="w-[336px] shrink-0">
            <h1 className="w-full text-[24px] md:text-[36px] leading-[30px] md:leading-[45px] text-start font-semibold text-[#1E2125]">
              <span className="font-light">Discover</span> the World's Best
              Unforgettable Holiday Escapes!
            </h1>
            <p className="font-normal leading-[22px] md:leading-7 text-[15px] md:text-[18px] text-[#61666B] text-start mt-6 ">
              Of course! There are countless holiday destinations around the
              world, catering to various interests and preferences. Here are
              some popular holiday destinations across different continents.
            </p>
            <button className="mt-6 md:mt-20 px-8 py-2 font-medium text-[18px] text-[#1E2125] border border-[#61666B] rounded-[43px]">
              View Destinations
            </button>
          </div>
          <div className="relative ml-0 md:ml-6 flex-1 w-full overflow-visible ">
            <div
              ref={scrollerRef}
              className="flex gap-7 overflow-x-auto md:overflow-x-hidden snap-x snap-mandatory scroll-smooth py-3 md:py-0 touch-pan-x scrollbar-hide flex-nowrap"
            >
              {places.map((place) => (
                <ImgCard
                  key={place.name}
                  place={place.name}
                  image={place.image}
                />
              ))}
            </div>

            {/* Mobile progress bar (track + thumb). Hidden on md+ */}
            <div className="md:hidden mt-3 mb-6 md:mb-0 flex justify-center">
              <div className="relative w-[85vw] h-1 bg-gray-200 rounded-full overflow-hidden">
                <div
                  ref={thumbRef}
                  className="absolute left-0 top-0 h-1 bg-[#1E2125] rounded-full shadow-sm transition-transform duration-150 ease-out"
                  style={{
                    width: `${thumbWidth}px`,
                    transform: `translateX(${thumbLeft}px)`,
                  }}
                />
              </div>
            </div>

            <div className="hidden md:flex absolute top-1/2 -left-6 -translate-y-1/2 h-[50px] w-[50px] bg-white  rounded-full justify-center items-center shadow-lg">
              <Image
                src="/Polygon.png"
                alt="Prev"
                width={24}
                height={24}
                className="text-[#575757] p-1.5 -ml-1"
              />
            </div>
            <div className="hidden md:flex absolute top-1/2 right-24 -translate-y-1/2 h-[50px] w-[50px] bg-white  rounded-full justify-center items-center shadow-lg">
              <Image
                src="/PolygonR.png"
                alt="Next"
                width={24}
                height={24}
                className="text-[#575757] p-1.5 ml-1"
              />
            </div>
          </div>
        </div>
      </div>

      {/* views  */}
      <div className="p-6 pb-0 md:p-6 bg-linear-to-r from-[#E9EDF2] to-[#CED4DB] min-h-screen w-full flex flex-col md:flex-row items-center justify-between md:justify-evenly text-[#1E2125] ">
        <div className="text-start max-w-[487px] mt-10 md:mt-0">
          <h1 className="font-normal text-[48px] md:text-[96px]">Pilgrimage</h1>
          <p className="text-[15px] md:text-[18px] leading-[22px] md:leading-7 mb-6">
            Pilgrimage is a journey undertaken by individuals, often for
            religious or spiritual reasons, to visit a sacred place or site that
            holds special significance to their faith.
          </p>
          <button className="rounded-[43px] border border-[#1E2125] w-60 h-[50px] mb-10">
            View pilgrimages
          </button>
          <div className="bg-white max-w-[359px] md:max-w-[459px] w-full h-36 md:h-[172px] text-start leading-6 md:leading-7 p-6 md:p-8 mt-6 rounded-[15px] opacity-80 space-y-3">
            <h1 className="font-extrabold text-[24px] md:text-[28px]  ">
              12 Jyotirlinga Darshan
            </h1>
            <p className=" text-[20px] md:text-[20px] text-[#1E2125]">
              24 Days - 23 Nights
            </p>
            <div className="flex justify-between">
              <p className="text-[22px] md:text-[24px] font-semibold text-[#EE0405]">
                INR 57,000/-
              </p>
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full ">
                <Image
                  src="/Vector.png"
                  alt="Vector image"
                  width={150}
                  height={150}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="relative w-[383.68px] h-[367px] md:w-[759px] md:h-[726px] ">
          {/* BACKGROUND — only this layer blends */}
          <div className="absolute inset-0 bg-[url('/Group4.png')] bg-cover bg-center mix-blend-multiply"></div>

          {/* FOREGROUND — not affected by blending */}
          <div className="relative z-10 p-1 md:p-20 ">
            <div className="flex justify-center">
              <Image
                src="/Group1.png"
                alt="Group1 Image"
                width={500}
                height={500}
                className=" w-[151.65px] h-[151.65px] md:w-[287.95px] md:h-[287.95px]"
              />
            </div>

            <div className="flex justify-between items-start mt-10">
              <Image
                src="/Group2.png"
                alt="Group2 Image"
                width={500}
                height={500}
                className=" w-[122.84px] h-[122.84px] md:w-[243px] md:h-[243px]"
              />
              <Image
                src="/Group3.png"
                alt="Group3 Image"
                width={500}
                height={500}
                className=" w-[100.09px] h-[100.09px] md:w-[198px] md:h-[198px]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* adventures section */}

      <div className="flex flex-col md:flex-row justify-evenly items-center min-h-screen mt-0 md:mt-20 p-4">
        <div className="max-w-[380.5px] md:max-w-[825px] w-full max-h-[326px] md:max-h-[652px] order-2 md:order-1">
          <div className="relative w-full h-[226px] md:h-[452px]  bg-[#F1F7FF] rounded-[25px] md:rounded-[40px] ">
            <div className="absolute -top-10 md:-top-30 left-3 flex justify-between items-end w-full px-5 md:px-15 ">
              <Image
                src="/adv1.png"
                alt="Adventure Image"
                width={337.5}
                height={397}
                className="object-cover w-[168px] md:w-[337px] h-[198.5px] md:h-[397px]"
              />

              <Image
                src="/adv2.png"
                alt="Adventure Background"
                width={283.46}
                height={334}
                className="object-cover shadow-[0px_4px_40px_rgba(0,0,0,0.10)] rounded-3xl w-[141.73px] md:w-[283.46px] h-[167px] md:h-[334px]"
              />
            </div>
            <div className="absolute -bottom-15  md:-bottom-27 left-7 flex items-start  w-full">
              <div>
                <p className="leading-5 md:leading-[33px] text-start text-[#EE0405] font-italic text-[14px] md:text-[24px] max-w-[153px] md:max-w-[251px]">
                  <span className="text-[20px] md:font-semibold font-semibolditalic md:text-[32px]">
                    Upto 20% off
                  </span>{" "}
                  on Various Destinations
                </p>
              </div>
              <div className="relative">
                <Image
                  src="/adv3.png"
                  alt="Adventure Background"
                  width={186.29}
                  height={221}
                  className="object-cover w-[93.14px] md:w-[186.29px] h-[110.5px] md:h-[221px] shadow-[0px_4px_30px_rgba(0,0,0,0.10)"
                />
                <Image
                  src="/youtube.png"
                  alt="Adventure Background"
                  width={34.84}
                  height={25}
                  className="object-cover absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[17.42px] md:w-[34.84px] h-[12.5px] md:h-[25px]"
                />
              </div>
            </div>
            <div className="hidden md:flex absolute -top-25 right-45">
              <Image
                src="/Rectangle1.png"
                alt="Adventure Background"
                width={6.93}
                height={8}
                className="object-cover"
              />
            </div>
            <div className="hidden md:flex absolute -bottom-10 left-45">
              <Image
                src="/Rectangle2.png"
                alt="Adventure Background"
                width={6.93}
                height={8}
                className="object-cover"
              />
            </div>
          </div>
        </div>
        <div className="text-start max-w-[409px] w-full space-y-5 order-1 md:order-2">
          <h1 className="font-semibold text-[36px] leading-[45px] text-[#1E2125]">
            <span className="font-light">Unleash</span>Your Wanderlust Discover
            Thrilling Travel Adventures!
          </h1>
          <p className="text-[18px] leading-7 text-[#61666B] ">
            Fuel your wanderlust with Travel Adventure's thrilling journeys,
            where every step leads to extraordinary landscapes and cultural
            encounters that will leave you inspired and awestruck.
          </p>
          <button className="text-[18px] font-medium border border-[#61666B] rounded-[43px] w-60 h-[50px] mt-4 md:mt-8">
            View Adventures
          </button>
        </div>
      </div>
    </div>
  );
}
