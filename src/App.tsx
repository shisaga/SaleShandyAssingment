import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ToastContainer from './components/ui/ToastContainer';
import ScrollToTop from './components/ui/ScrollToTop';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Auth from './pages/Auth';
import Wishlist from './pages/Wishlist';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path="product/:id" element={<ProductDetails />} />
          <Route path="cart" element={<Cart />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="auth" element={<Auth />} />
          <Route path="account" element={
            <div className="container py-20 text-center">
              <h2 className="text-2xl font-bold mb-4">My Account</h2>
              <p className="text-text-2">Welcome to your account dashboard.</p>
            </div>
          } />
          <Route path="*" element={
            <div className="container py-20 text-center">
              <h2 className="text-2xl font-bold mb-4">404 - Page Not Found</h2>
              <p className="text-text-2">The page you are looking for does not exist.</p>
            </div>
          } />
        </Route>
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  );
}

export default App;
