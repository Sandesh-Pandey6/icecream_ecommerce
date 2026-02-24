// import React from "react";

import Card from "./component/Card";

// interface CardProps {
//   image: string;
//   title: string;
//   description: string;
//   buttonText?: string;
//   onButtonClick?: () => void;
//   className?: string;
//   to?: string;
// }



const Blog = () => {
  /*
    ===============================
    TEMPORARY STATIC DATA
    -------------------------------
    👉 This `blogPosts` array will be
       REPLACED by an API response
    ===============================
  */
  const blogPosts = [
    {
      id: 1,
      title: "The Journey of Artic Delights",
      description:
        "Discover how our ice cream shop began its journey with a passion for creating unique flavors that delight the taste buds.",
      image:
        "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    },
    {
      id: 2,
      title: "The Art of Perfect Ice Cream Scoops",

      description:
        "Learn the craft behind creating the perfect scoop of ice cream. Explore the process from churning to serving",
      image:
        "https://images.unsplash.com/photo-1516559828984-fb3b99548b21?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    },
    {
      id: 3,
      title: "Chilling Adventures with Exotic Flavors",
      description:
        "Step into a world of cool treats with our adventurous range of exotic ice cream flavors. From tropical fruits to rare spices",
      image:
        "https://images.unsplash.com/photo-1534706936160-d5ee67737249?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    },
    {
      id: 4,
      title: "Crafting the Perfect Scoop",

      description:
        "Learn about our meticulous process of crafting the perfect ice cream scoop. We source only the finest ingredients",
      image:
        "https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    },
    {
      id: 5,
      title: "Behind the Scenes at Artic Delights",
      description:
        "Get a sneak peek behind the scenes at our shop! Meet our passionate team and see how we create our delicious ice cream flavors daily.",
      image:
        "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    },
    {
      id: 6,
      title: "Ice Cream Through the Ages",

      description:
        "Dive into the fascinating history of ice cream, from its ancient origins to modern-day innovations.",
      image:
        "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    },

    {
      id: 7,
      title: "Vegan Ice Cream Revolution",
      description:
        "Explore our range of delicious vegan ice creams that are changing the game for dairy-free desserts.",
      image:
        "https://images.unsplash.com/photo-1516559828984-fb3b99548b21?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    },
    {
      id: 8,
      title: "Ice Cream Pairings: A Gourmet Guide",
      description:
        "Discover unexpected and delightful flavor combinations that will elevate your ice cream experience.",
      image:
        "https://images.unsplash.com/photo-1488900128323-21503983a07e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    },
    {
      id: 9,
      title: "The Science of Ice Cream",

      description:
        "Uncover the fascinating science behind what makes ice cream so creamy, smooth, and delicious.",
      image:
        "https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    },
    {
      id: 10,
      title: "Ice Cream Around the World",
      description:
        "Take a global tour of ice cream traditions and unique flavors from different cultures.",
      image:
        "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    },
    {
      id: 11,
      title: "Seasonal Scoops: Our Limited Edition Flavors",
      description:
        "Get a taste of our special seasonal offerings and the inspiration behind these unique creations",
      image:
        "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    },
    {
      id: 12,
      title: "From Farm to Cone: Our Ingredient Story",
      description:
        "Learn about our commitment to sourcing the finest ingredients and supporting local farmers",
      image:
        "https://images.unsplash.com/photo-1516559828984-fb3b99548b21?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    },
    {
      id: 13,
      title: "Ice Cream Social: Hosting the Perfect Party",
      description:
        "Tips and tricks for throwing an unforgettable ice cream-themed gathering for friends and family.",
      image:
        "https://images.unsplash.com/photo-1488900128323-21503983a07e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    },
  ];

  /*
    ===============================
    WHERE API CALL WILL GO
    -------------------------------
    👉 Replace the static `blogPosts`
       with useState + useEffect
    👉 Example:
    
    const [blogPosts, setBlogPosts] = useState([]);

    useEffect(() => {
      fetch("API_URL_HERE")
        .then(res => res.json())
        .then(data => setBlogPosts(data));
    }, []);
    ===============================
  */

  /*
    This function will later:
    👉 navigate to /blogs/:id
    👉 OR fetch single blog detail
  */
  //   const handleReadMore = (postId: number) => {
  //     console.log(`Reading blog post ${postId}`);
  //     // Later: navigate(`/blogs/${postId}`)
  //   };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 text-center mb-4">
            Our Blogs
          </h1>
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto">
            Insights, tutorials, and stories from our team to help you stay
            ahead in the ever-evolving world of technology
          </p>
        </div>
      </div>

      {/* Blog Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {/* 
            This map will stay EXACTLY the same
            even after API integration
          */}
          {blogPosts.map((post) => (
            <Card
              key={post.id}
              image={post.image}
              title={post.title}
              description={post.description}
              buttonText="Read More"
              //   onButtonClick={() => handleReadMore(post.id)}
              to="/about"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
