import React from "react";
import "./DropdownItem.css";

function DropdownItem(props) {
  return (
    <div>
      <li className="dropdownItem">
        <img src={props.img} alt="" />
        <a>{props.text}</a>
      </li>
    </div>
  );
}

export default DropdownItem;
