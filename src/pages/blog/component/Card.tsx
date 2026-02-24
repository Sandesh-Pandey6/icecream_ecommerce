import { Link } from "react-router-dom";

interface CardProps {
  image: string;
  title: string;
  description: string;
  buttonText?: string;
  to?: string;
  onButtonClick?: () => void;
  className?: string;
}

export default function Card({
  image,
  title,
  description,
  buttonText = "Read More",
  to,
  onButtonClick,
  className,
}: CardProps) {
  return (
    <div
      className={`w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-lg transition hover:shadow-xl ${
        className ?? ""
      }`}
    >
      {/* Image */}
      <div className="h-56 w-full overflow-hidden">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>

      {/* Content */}
      <div className="p-6 text-center">
        <h3 className="mb-3 text-lg font-semibold text-gray-900">{title}</h3>

        <p className="mb-6 text-sm text-gray-600 leading-relaxed">
          {description}
        </p>

        {to ? (
          <Link
            to={to}
            className="inline-block rounded-md bg-gradient-to-r from-red-500 to-orange-400 px-6 py-2 text-sm font-semibold text-white transition hover:opacity-90"
          >
            {buttonText}
          </Link>
        ) : (
          <button
            onClick={onButtonClick}
            className="rounded-md bg-gradient-to-r from-red-500 to-orange-400 px-6 py-2 text-sm font-semibold text-white transition hover:opacity-90"
          >
            {buttonText}
          </button>
        )}
      </div>
    </div>
  );
}
