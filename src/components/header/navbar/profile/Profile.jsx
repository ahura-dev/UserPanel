import React, { useEffect, useRef, useState } from 'react'
import './Profile.css'
import DropdownItem from '../Dropdown/DropdownItem';
import user from "../../../../assets/user.png";
import edit from "../../../../assets/edit.png";
import order from "../../../../assets/order.png";
import club from "../../../../assets/club-point.svg";
import list from "../../../../assets/list.png";
import ask from "../../../../assets/ask.png";
import logout from "../../../../assets/logout.png";
import arrow from "../../../../assets/arrow.png";





function Profile() {

    const [open, setOpen] = useState(false);

    let menuRef = useRef();
  
    useEffect(() => {
      let handler = (e) => {
        if (!menuRef.current.contains(e.target)) {
          setOpen(false);
        }
      };
  
      document.addEventListener("mousedown", handler);
  
      return () => {
        document.removeEventListener("mousedown", handler);
      };
    });

  return (
    <>
            <div className="profile-container" ref={menuRef}>
        <div
          className="menu-trigger"  onClick={() => { setOpen(!open) }}  >
          <img src={user} alt="" />
          <img src={arrow} alt="" className="arrow-dropdown" />
        </div>
        

        <div className={`dropDown-menu ${open ? "active" : "inactive"}`}>
          <h3>اهورا</h3>
          {/* <p>پروفایل  دیجی کالا </p> */}
          <ul>
            <DropdownItem text={"اهورا انصاری"} img={user} />
            <DropdownItem text={"ویرایش"} img={edit} />
            <DropdownItem text={"سفارش"} img={order} />
            <DropdownItem text={"دیجی کلاب"}  img={club}  className="digi-club" />
            <DropdownItem text={"لیست"} img={list} />
            <DropdownItem text={"دیدگاه و پرسش"} img={ask} />
            <DropdownItem text={" خروج"} img={logout} />
          </ul>
        </div>
      </div>
    </>
  )
}

export default Profile
