import React from "react";

export default function Notes(props) {
  return (
    <li>
      <a href="#">
        <h2 className="title-font">{props.title}</h2>
        <hr />
        <p className="content-font">{props.content}</p>
        <hr />
        <p className="model-font">{props.model}</p>
      </a>
    </li>
  );
}
