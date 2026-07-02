import React from "react";
import { Route, Routes } from "react-router-dom";

import Apps from "../components/Apps";
import Funds from "../components/Funds";
import Holdings from "../features/holdings/Holdings";

import Orders from "../features/orders/Orders";
import Positions from "../features/positions/Positions";
import Summary from "../components/Summary";
import WatchList from "../components/WatchList";

const Dashboard = () => {
  return (
    <div className="content">
      <Routes>
        <Route exact path="/" element={<Summary />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/holdings" element={<Holdings />} />
        <Route path="/positions" element={<Positions />} />
        <Route path="/funds" element={<Funds />} />
        <Route path="/apps" element={<Apps />} />
      </Routes>
    </div>
  );
};

export default Dashboard;