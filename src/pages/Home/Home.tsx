// import { useState } from "react";
import Featureddish from "./Featureddish";
import Latestblog from "./Latestblog";
import CustomerReviews from "./customerreview/Customerreview";
import { Link } from "react-router-dom";
import ReviewSystem from "./customerreview/Reviewform";

// Types
// interface MenuItem {
//   id: number;
//   name: string;
//   description: string;
//   price: number;
//   image: string;
//   category: string;
// }

// interface Review {
//   id: number;
//   name: string;
//   rating: number;
//   comment: string;
//   date: string;
//   avatar: string;
// }

// interface BlogPost {
//   id: number;
//   title: string;
//   excerpt: string;
//   image: string;
//   date: string;
//   author: string;
// }

// Sample Data
// const featuredItems: MenuItem[] = [
//   {
//     id: 1,
//     name: "Signature BBQ Platter",
//     description:
//       "Slow-smoked ribs, brisket, and pulled pork with our secret sauce",
//     price: 32.99,
//     image:
//       "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&h=500&fit=crop",
//     category: "BBQ",
//   },
//   {
//     id: 2,
//     name: "Gourmet Burger Deluxe",
//     description: "Wagyu beef, aged cheddar, caramelized onions, truffle aioli",
//     price: 18.99,
//     image:
//       "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=500&fit=crop",
//     category: "Burgers",
//   },
//   {
//     id: 3,
//     name: "Spicy Nashville Chicken",
//     description: "Crispy fried chicken with our legendary hot sauce",
//     price: 15.99,
//     image:
//       "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500&h=500&fit=crop",
//     category: "Chicken",
//   },
// ];

// const reviews: Review[] = [
//   {
//     id: 1,
//     name: "Sarah Johnson",
//     rating: 5,
//     comment:
//       "Absolutely amazing food! The BBQ platter was the best I've ever had. Will definitely be coming back!",
//     date: "2 days ago",
//     avatar: "https://i.pravatar.cc/150?img=1",
//   },
//   {
//     id: 2,
//     name: "Michael Chen",
//     rating: 5,
//     comment:
//       "The atmosphere is great and the service is top-notch. The burger was cooked to perfection!",
//     date: "1 week ago",
//     avatar: "https://i.pravatar.cc/150?img=12",
//   },
//   {
//     id: 3,
//     name: "Emily Rodriguez",
//     rating: 4,
//     comment:
//       "Great place for a family dinner. Kids loved the chicken tenders and we enjoyed the steaks!",
//     date: "2 weeks ago",
//     avatar: "https://i.pravatar.cc/150?img=5",
//   },
// ];

// const blogPosts: BlogPost[] = [
//   {
//     id: 1,
//     title: "The Secret Behind Our Award-Winning BBQ Sauce",
//     excerpt:
//       "Learn about the 15 ingredients that make our BBQ sauce legendary and how we perfected the recipe over 20 years...",
//     image:
//       "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800&h=500&fit=crop",
//     date: "Jan 5, 2026",
//     author: "Chef Marcus",
//   },
//   {
//     id: 2,
//     title: "Farm to Table: Meet Our Local Suppliers",
//     excerpt:
//       "Discover the local farms and producers who help us bring the freshest ingredients to your plate every day...",
//     image:
//       "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&h=500&fit=crop",
//     date: "Dec 28, 2025",
//     author: "Sarah Miller",
//   },
//   {
//     id: 3,
//     title: "New Year, New Menu Items",
//     excerpt:
//       "Exciting new dishes are coming this month! Get a sneak peek at what our culinary team has been working on...",
//     image:
//       "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=500&fit=crop",
//     date: "Dec 20, 2025",
//     author: "Chef Marcus",
//   },
// ];

const Homepage = () => {
  // const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  // const renderStars = (rating: number) => {
  //   return (
  //     <div className="flex gap-1">
  //       {[...Array(5)].map((_, i) => (
  //         <span
  //           key={i}
  //           className={i < rating ? "text-orange-500" : "text-gray-300"}
  //         >
  //           ★
  //         </span>
  //       ))}
  //     </div>
  //   );
  // };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange-50 to-orange-100">
        <div className="absolute inset-0 bg-gray/40 z-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=1080&fit=crop')",
          }}
        ></div>

        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold text-gray-900 mb-6 animate-fade-in">
            Flavor Worth
            <span className="text-orange-600"> Savoring</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8">
            Experience culinary excellence with every scoop
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/menu">
              <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all hover:scale-105 shadow-lg">
                View Menu
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Menu Items */}
      {/* <section className="py-20 px-4 max-w-7xl mx-auto bg-white">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Featured <span className="text-orange-600">Dishes</span>
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">
            Chef's special recommendations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredItems.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-200"
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <span className="absolute top-4 right-4 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  {item.category}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {item.name}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {item.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-orange-600">
                    ${item.price}
                  </span>
                  <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg font-semibold transition-all hover:scale-105 shadow-md">
                    Order Now
                  </button>
                </div>
              </div>

              {hoveredItem === item.id && (
                <div className="absolute inset-0 bg-orange-500/5 pointer-events-none"></div>
              )}
            </div>
          ))}
        </div>
      </section> */}
      <Featureddish />

      {/* Stats Section */}
      {/* <section className="py-16 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-white mb-2">500+</div>
              <div className="text-orange-50 text-lg">Menu Items</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">50K+</div>
              <div className="text-orange-50 text-lg">Happy Customers</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">25+</div>
              <div className="text-orange-50 text-lg">Expert Chefs</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">15</div>
              <div className="text-orange-50 text-lg">Years Experience</div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Customer Reviews */}
      <CustomerReviews />

      {/* Blog Section */}
      {/* <section className="py-20 px-4 max-w-7xl mx-auto bg-white">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Latest From Our <span className="text-orange-600">Blog</span>
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">
            Stories, recipes, and culinary insights
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-200 group"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.author}</span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                  {post.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <button className="text-orange-600 font-semibold hover:text-orange-700 transition-colors flex items-center gap-2">
                  Read More →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section> */}
      <Latestblog />

      {/* CTA Section */}
      <section className="py-20 px-4 ">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-black mb-3">
            Customer Feedback
          </h2>
          <p className="text-gray-500">Review for the kind improvement</p>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Image */}

          <div className="flex justify-center lg:justify-start">
            <img
              src="https://images.unsplash.com/photo-1534706936160-d5ee67737249?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
              alt="Delicious food"
              className="w-2xl h-120 rounded-3xl shadow-2xl object-cover object-center
              "
            />
          </div>

          {/* Right Content */}
          <div className="w-1/2">
            <ReviewSystem />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;
