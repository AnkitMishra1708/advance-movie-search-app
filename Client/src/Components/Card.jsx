import React from "react";
import fakeProfile from "../assets/fakeProfile.png"
const imgBase = "https://image.tmdb.org/t/p/w185";

const Card = ({ title, image, isCircle = false }) => {
  return (
    <div
      className={`bg-black flex flex-col justify-center hover:scale-105 transition duration-300 cursor-pointer ${
        isCircle
          ? "w-28 h-28 sm:w-36 sm:h-36 md:w-[200px] md:h-[200px] rounded-full hover:ring-2 hover:ring-blue-500"
          : "w-32 h-52 mt-14 sm:w-48 sm:h-80 md:w-[220px] md:h-[320px]"
      }`}
    >
      <img
        src={image ? imgBase + image : fakeProfile}
        alt={title}
        loading="lazy"
        className={`w-full h-full bg-gray-800 mt-9 object-cover ${
          isCircle ? "rounded-full" : "rounded"
        }`}
      />

      <div>
        <p className="text-center mt-3 font-semibold truncate">{title}</p>
      </div>
    </div>
  );
};

export default Card;
