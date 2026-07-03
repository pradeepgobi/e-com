import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Nav } from "../components/Nav";
import Footer from "../components/Footer";
import Intro from "../pages/Intro";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Browse from "../pages/Browse";
import PostListing from "../pages/PostListing";
import Trading from "../pages/Trading";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import OrderTracking from "../pages/OrderTracking";
import ProductDetail from "../pages/ProductDetail";
import Wishlist from "../pages/Wishlist";
import MyListings from "../pages/MyListings";
import Profile from "../pages/Profile";
import NotFound from "../pages/NotFound";
import { GlobalProvider } from "../context/GlobalContext";

function BackgroundBlobs() {
  return (
    <div className="bg-mesh">
      <div className="bg-blob blob-1" />
      <div className="bg-blob blob-2" />
      <div className="bg-blob blob-3" />
    </div>
  );
}

function AppContent() {
  const location = useLocation();
  const hideNav = location.pathname === "/" || location.pathname === "/login";

  return (
    <>
      <BackgroundBlobs />
      {!hideNav && <Nav />}
      <main className="min-h-screen relative z-10 flex flex-col">
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Intro />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/browse" element={<Browse />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/trading" element={<Trading />} />
            <Route path="/post" element={<PostListing />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/tracking" element={<OrderTracking />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/my-listings" element={<MyListings />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        {!hideNav && <Footer />}
      </main>
    </>
  );
}

export default function App() {
  return (
    <GlobalProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </GlobalProvider>
  );
}
