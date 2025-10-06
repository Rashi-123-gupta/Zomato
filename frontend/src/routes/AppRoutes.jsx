import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import UserRegister from '../pages/auth/UserRegister';
import UserLogin from '../pages/auth/UserLogin';
import PartnerRegister from '../pages/auth/FoodPartnerRegister';
import PartnerLogin from '../pages/auth/FoodPartnerLogin';
import ShowFood from '../pages/general/ShowFood';
import Profile from '../pages/food-partner/Profile';
import CreateFood from '../pages/food-partner/CreateFood';
import Saved from '../pages/general/Saved';

const AppRoutes = () => {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/user/register" element={<UserRegister />} />
          <Route path="/user/login" element={<UserLogin />} />
          <Route path="/partner/register" element={<PartnerRegister />} />
          <Route path="/partner/login" element={<PartnerLogin />} />
          <Route path="/" element={<ShowFood />} />
          <Route path="/create-food" element={<CreateFood />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/food-partner/:id" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  );
};

export default AppRoutes;