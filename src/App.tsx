import { Routes, Route } from "react-router-dom";
import Header from "./Components/Header/Header";
import AboutUs from "./pages/about/About";
import Blog from "./pages/blog/Blog";
import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/Signup";
import Footer from "./Components/footer/Footer";
import MenuPage from "./pages/menu/Menupage";
import Homepage from "./pages/Home/Home";
// import Header from './components/Header';

// Pages

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/home" element={<Homepage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/menu" element={<MenuPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
