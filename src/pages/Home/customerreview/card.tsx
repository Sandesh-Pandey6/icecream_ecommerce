import { Star } from "lucide-react";

interface ReviewCardProps {
  name: string;
  image: string;
  rating: number;
  review: string;
  time: string;
}

export default function ReviewCard({
  name,
  image,
  rating,
  review,
  time,
}: ReviewCardProps) {
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition">
      <div className="flex items-start gap-4">
        <img
          src={image}
          alt={name}
          className="w-16 h-16 rounded-full object-cover border-4 border-orange-500"
        />

        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900">{name}</h3>

          <div className="flex gap-1 mt-1">
            {[...Array(rating)].map((_, i) => (
              <Star
                key={i}
                className="w-5 h-5 fill-orange-500 text-orange-500"
              />
            ))}
          </div>
        </div>
      </div>

      <p className="mt-4 text-gray-700 leading-relaxed">"{review}"</p>

      <p className="mt-4 text-sm text-gray-500">{time}</p>
    </div>
  );
}
