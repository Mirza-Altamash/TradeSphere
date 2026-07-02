import React from "react";

import Dashboard from "./Dashboard";
import TopBar from "../components/layout/TopBar";
import WatchList from "../components/WatchList";
import { GeneralContextProvider } from "../components/GeneralContext";

const Home = () => {
  return (
    <div className="dashboard-container">
      <div className="watchlist-container">
        <GeneralContextProvider>
          <WatchList />
        </GeneralContextProvider>
      </div>
      <div className="main-content">
        <TopBar />
        <Dashboard />
      </div>
    </div>
  );
};

export default Home;