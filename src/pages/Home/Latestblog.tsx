import type { FC } from "react";
import { Link } from "react-router-dom";
import Card from "../blog/component/Card";
// import Card from "../components/Card";
// import { BLOGS } from "./data/blogData";

const Latestblog: FC = () => {
  // src/blog/data/blogData.ts
  const BLOGS = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      title: "Why Fresh Ingredients Matter",
      description:
        "Discover how fresh ingredients elevate taste, nutrition, and overall dining experience.",
      slug: "/blog/fresh-ingredients",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1516559828984-fb3b99548b21?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      title: "Top 5 Dishes You Must Try",
      description:
        "Our chef’s hand-picked favourites that customers absolutely love.",
      slug: "/blog/top-5-dishes",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      title: "Secrets Behind Our Recipes",
      description:
        "A behind-the-scenes look at how our signature recipes are created.",
      slug: "/blog/recipe-secrets",
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      title: "Healthy Eating Made Easy",
      description: "Simple tips to enjoy delicious food while staying healthy.",
      slug: "/blog/healthy-eating",
    },
  ];

  // only show 4 blogs
  const blogs = BLOGS.slice(0, 4);

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      {/* Header + View More */}
      <div className="text-center mb-12">
        <h2 className="text-5xl font-bold text-black mb-3">Latest blog</h2>
        <p className="text-gray-500">
          Read our latest stories, tips and Updates
        </p>
        <div className="flex  justify-end items-end gap-4 justify-center flex-wrap">
          <Link to="/blog">
            <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2    rounded-lg text-lg font-semibold transition-all hover:scale-105 shadow-lg">
              View More
            </button>
          </Link>
        </div>
      </div>

      {/* Blog Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {blogs.map((blog) => (
          <Card
            key={blog.id}
            image={blog.image}
            title={blog.title}
            description={blog.description}
            to={blog.slug}
            buttonText="Read More"
          />
        ))}
      </div>
    </section>
  );
};

export default Latestblog;
