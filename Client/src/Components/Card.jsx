import React from "react";
const imgBase = "https://image.tmdb.org/t/p/original";

const Card = ({ title, image, isCircle = false }) => {
  return (
    <div
      className={`bg-black flex flex-col justify-center overflow-hidden hover:scale-105 transition duration-300 cursor-pointer ${
        isCircle
          ? "w-28 h-28 sm:w-36 sm:h-36 md:w-[200px] md:h-[200px] rounded-full hover:ring-2 hover:ring-blue-500"
          : "w-32 h-52 sm:w-48 sm:h-80 md:w-[220px] md:h-[320px]"
      }`}
    >
      <img
        src={image ? imgBase + image : "/no-image.png"}
        alt={title}
        className={`w-full h-full bg-gray-800 object-cover ${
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
