import { Routes, Route } from "react-router-dom";
import Sidebar from "../components/sidebar";
import DashboardHome from "./DashboardHome";
import ProductsPage from "./ProductsPage";
import ProfilePage from "./ProfilePage";
import CategoriesPage from "./CategoriesPage";
import OrdersPage from "./OrdersPage";

function Dashboard() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-6">
        <Routes>
          <Route path="/" element={<DashboardHome />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route path="orders" element={<OrdersPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default Dashboard;
