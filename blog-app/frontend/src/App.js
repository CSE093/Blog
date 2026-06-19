import { Navigate, Route, Routes } from "react-router-dom";
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import ProtectedRoute from "./Components/ProtectedRoute";
import AdminBlogs from "./Pages/Admin/Blogs";
import AdminCategories from "./Pages/Admin/Categories";
import AdminDashboard from "./Pages/Admin/AdminDashboard";
import AdminLogin from "./Pages/Admin/AdminLogin";
import Users from "./Pages/Admin/Users";
import BlogDetails from "./Pages/User/BlogDetails";
import CreateBlog from "./Pages/User/CreateBlog";
import Dashboard from "./Pages/User/Dashboard";
import EditBlog from "./Pages/User/EditBlog";
import Home from "./Pages/User/Home";
import Login from "./Pages/User/Login";
import MyBlogs from "./Pages/User/MyBlogs";
import Profile from "./Pages/User/Profile";
import Register from "./Pages/User/Register";

function App() {
  return (
    <>
      <Navbar />
      <main className="page-shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/blogs/:id" element={<BlogDetails />} />

          <Route element={<ProtectedRoute role="user" />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/create-blog" element={<CreateBlog />} />
            <Route path="/my-blogs" element={<MyBlogs />} />
            <Route path="/edit-blog/:id" element={<EditBlog />} />
          </Route>

          <Route element={<ProtectedRoute role="admin" />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<Users />} />
            <Route path="/admin/blogs" element={<AdminBlogs />} />
            <Route path="/admin/categories" element={<AdminCategories />} />
            <Route path="/admin/blogs/edit/:id" element={<EditBlog adminMode />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
