import React from "react";
import SearchBar from "../components/SearchBar";
import NetworkList from "../components/NetworkList";
import "../css/Network.css";
import Header from "../components/Header";

const NetworkPage: React.FC = () => {
  return (
    <div className="network-container">
      <Header />
      <div>
        <h1 className="network-title">Alumni Network</h1>
        <p className="network-subtitle">
          Discover, connect, and collaborate with alumni from your institution.
        </p>

        <SearchBar />

        <NetworkList />
      </div>
    </div>
  );
};

export default NetworkPage;
