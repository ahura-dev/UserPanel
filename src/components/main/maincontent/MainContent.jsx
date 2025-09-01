import React from "react";
import "./MainContent.css";
import Aside from "../Aside/Aside";
import Section from "../section/Section";

function MainContent() {
  return (
    <>
      <div className="main">
        <div className="container">
          <div className="content ">
            <Aside />
            <Section />
          </div>
        </div>
      </div>
    </>
  );
}

export default MainContent;
