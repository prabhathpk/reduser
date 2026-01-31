import React, { useState } from "react";
import { connect } from "react-redux";
import HelloTech from "./HelloTech";
import LiftingStateUpExample from "./examples/1-LiftingStateUp";
import PropsDrillingExample from "./examples/2-PropsDrilling";
import ContextAPIExample from "./examples/3-ContextAPI";
import StateManagementAnalysis from "./examples/4-StateManagementAnalysis";

const App = ({ tech }) => {
  const [activeTab, setActiveTab] = useState(1);

  return ( 
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <HelloTech tech={tech} />
      
      <div style={{ marginTop: "30px", marginBottom: "20px" }}>
        <h2>React State Management Examples</h2>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            onClick={() => setActiveTab(1)}
            style={{
              padding: "10px 20px",
              backgroundColor: activeTab === 1 ? "#4CAF50" : "#ccc",
              color: activeTab === 1 ? "white" : "black",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            1. Lifting State Up
          </button>
          <button
            onClick={() => setActiveTab(2)}
            style={{
              padding: "10px 20px",
              backgroundColor: activeTab === 2 ? "#4CAF50" : "#ccc",
              color: activeTab === 2 ? "white" : "black",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            2. Props Drilling
          </button>
          <button
            onClick={() => setActiveTab(3)}
            style={{
              padding: "10px 20px",
              backgroundColor: activeTab === 3 ? "#4CAF50" : "#ccc",
              color: activeTab === 3 ? "white" : "black",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            3. Context API
          </button>
          <button
            onClick={() => setActiveTab(4)}
            style={{
              padding: "10px 20px",
              backgroundColor: activeTab === 4 ? "#4CAF50" : "#ccc",
              color: activeTab === 4 ? "white" : "black",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            4. State Analysis
          </button>
        </div>
      </div>

      <div style={{ marginTop: "20px" }}>
        {activeTab === 1 && <LiftingStateUpExample />}
        {activeTab === 2 && <PropsDrillingExample />}
        {activeTab === 3 && <ContextAPIExample />}
        {activeTab === 4 && <StateManagementAnalysis />}
      </div>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    tech: state.tech,
  };
};

export default connect(mapStateToProps)(App);