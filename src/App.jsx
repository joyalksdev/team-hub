import React from "react";
import Users from "./components/Users";
import UserDetails from "./components/UserDetails";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RootLayout from "./routes/RootLayout";
import Home from "./pages/home";
import About from "./pages/About";
import Help from "./pages/Help";

const App = () => {
  return (
    
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<UserDetails />} />
          <Route path="/help" element={<Help />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
