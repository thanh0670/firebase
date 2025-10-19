import { Routes, Route } from "react-router";
import LoginPage from "../pages/log/loginPage";
import ResPage from "../pages/log/resPage";
import PostData from "../pages/post/postData";
import LayoutHomePage from "../layouts/layoutHomePage";
import HomePage from "../pages/home/homePage";

export default function MainRoute() {
  return (
    <Routes>
      <Route path="/" element={<LayoutHomePage />}>
        <Route index element={<HomePage />} />
        <Route path="Login" element={<LoginPage />} />
        <Route path="Register" element={<ResPage />} />
        <Route path="PostData" element={<PostData />} />
      </Route>
    </Routes>
  );
}
