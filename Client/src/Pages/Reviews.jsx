import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GetMyReview, RemoveReview } from "../Helper/ReviewApi";
import Navbar from "../Components/Navbar";
import MovieChatBot from "../Components/MovieChatBot";

const Reviews = () => {
  const navigate = useNavigate();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchReviews() {
      setLoading(true);
      try {
        const data = await GetMyReview();
        setReviews(data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchReviews();
  }, []);

  const handleRemoveReview = async (reviewId) => {
    const res = await RemoveReview(reviewId);
    setReviews((prev) => prev.filter((r) => r._id !== reviewId));
  };

  const ratingShadow = (rating) => {
    switch (rating) {
      case 1:
        return "inset 0 -10px 10px rgba(239,68,68,0.6)";
      case 2:
        return "inset 0 -10px 16px rgba(234,179,8,0.6)";
      case 3:
        return "inset 0 -10px 16px rgba(249,115,22,0.6)";
      case 4:
        return "inset 0 -10px 16px rgba(34,197,94,0.6)";
      case 5:
        return "inset 0 -10px 16px rgba(168,85,247,0.6)";
      default:
        return "none";
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen px-4 sm:px-6 md:px-10 py-8 pb-15 bg-black text-white">
        <h1 className="text-2xl sm:text-3xl font-bold mb-6">
          My Reviews ({reviews.length})
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {loading ? (
            <p className="flex text-gray-100 text-2xl">Loading...</p>
          ) : reviews.length === 0 ? (
            <p className="text-gray-400">
              No reviews yet. Write your first one 🎬
            </p>
          ) : (
            reviews.map((r) => {
              return (
                <div
                  key={r._id}
                  className="flex flex-col sm:flex-row gap-4 bg-black p-4 rounded-xl border border-white hover:bg-gray-950 hover:scale-[1.02] transition-all duration-300 cursor-pointer"
                  style={{
                    boxShadow: ratingShadow(r.rating),
                  }}
                  onClick={() =>
                    navigate(
                      r.type === "tv"
                        ? `/detailed/tv/${r.mediaId}`
                        : `/detailed/movie/${r.mediaId}`,
                    )
                  }
                >
                  <img
                    src={`https://image.tmdb.org/t/p/w200${r.posterPath}`}
                    alt={r.mediaTitle}
                    className="w-full sm:w-20 h-52 sm:h-28 object-cover rounded-lg"
                  />

                  <div className="flex flex-col justify-between w-full">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="text-base sm:text-lg font-semibold text-white wrap-break-word">
                          {r.mediaTitle}
                        </h3>

                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveReview(r._id);
                          }}
                          className="shrink-0 bg-red-500 px-2 py-1 rounded-full hover:bg-red-700"
                        >
                          ✕
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-gray-400 mt-1">
                        On{" "}
                        {new Date(r.createdAt)
                          .toLocaleDateString("en-GB", {
                            weekday: "long",
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                          })
                          .replace(/\//g, "-")}
                      </p>
                    </div>

                    <p className="text-gray-300 mt-3 text-sm sm:text-base line-clamp-3">
                      {r.comment}
                    </p>

                    <div className="flex justify-between items-center mt-3">
                      <span className="text-sm text-white">
                        Rating: {r.rating || "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      <MovieChatBot />
    </>
  );
};

export default Reviews;
