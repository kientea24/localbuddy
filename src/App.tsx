import { Suspense } from "react";
import { useRoutes, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/home";
import Login from "./components/Login";
import AccountCreate from "./components/AccountCreate";
import Profile from "./components/Profile";
import MapPage from "./components/MapPage";
import OpportunitiesList from "./components/OpportunitiesList";
import QandA from "./components/QandA";
import AllEvents from "./components/AllChatRooms";
import routes from "tempo-routes";

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/create-account" element={<AccountCreate />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/reviews-map" element={<MapPage />} />
          <Route path="/opportunities" element={<OpportunitiesList />} />
          <Route path="/qanda" element={<QandA />} />
          <Route path="/cities" element={<AllEvents />} />
        </Routes>
        {import.meta.env.VITE_TEMPO === "true" && useRoutes(routes)}
      </>
    </Suspense>
  );
}

export default App;
