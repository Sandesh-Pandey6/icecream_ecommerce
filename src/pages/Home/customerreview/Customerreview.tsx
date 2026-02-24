import type { FC } from "react";
import ReviewCard from "./card";
// import ReviewCard from "../components/ReviewCard";
// import { REVIEWS } from "./data/reviewData";

const CustomerReviews: FC = () => {
  // src/reviews/data/reviewData.ts
  const REVIEWS = [
    {
      id: 1,
      name: "Sarah Johnson",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      rating: 5,
      review:
        "Absolutely amazing food! The BBQ platter was the best I've ever had.",
      time: "2 days ago",
    },
    {
      id: 2,
      name: "Michael Brown",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      rating: 4,
      review: "Great atmosphere and friendly staff. Highly recommended!",
      time: "5 days ago",
    },
    {
      id: 3,
      name: "Emily Carter",
      image:
        "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop",
      rating: 5,
      review: "The desserts were outstanding. Loved every bite!",
      time: "1 week ago",
    },
  ];

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-5xl font-bold text-gray-900 mb-3">
          What Our Customers Say
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Real reviews from our happy customers who love our food and service
        </p>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {REVIEWS.map((review) => (
          <ReviewCard
            key={review.id}
            name={review.name}
            image={review.image}
            rating={review.rating}
            review={review.review}
            time={review.time}
          />
        ))}
      </div>
    </section>
  );
};

export default CustomerReviews;
