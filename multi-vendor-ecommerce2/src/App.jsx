import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home'; 
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './pages/Dashboard';
import CustomerProducts from "./pages/CustomerProducts";
import CustomerCart from "./pages/CustomerCart";
import CustomerOrdersPage from "./pages/CustomerOrdersPage"; // import orders page

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard/*" element={<Dashboard />} />

        {/* Customer routes */}
        <Route path="/dashboard/customer/products" element={<CustomerProducts />} />
        <Route path="/dashboard/customer/cart" element={<CustomerCart />} />
        <Route path="/dashboard/customer/orders" element={<CustomerOrdersPage />} />
      </Routes>
    </Router>
  );
}

export default App;
