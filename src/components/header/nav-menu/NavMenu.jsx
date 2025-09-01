import React, { useEffect, useState } from "react";
import "./NavMenu.css";
import { RxHamburgerMenu } from "react-icons/rx";
import { TbCirclePercentage } from "react-icons/tb";
import { LuShoppingBasket } from "react-icons/lu";
import { TbGiftCard } from "react-icons/tb";
import { FaFireFlameCurved } from "react-icons/fa6";
import ListNote from "./ListNote";
import { RiMenu2Fill } from "react-icons/ri";
import { BiSolidDiscount } from "react-icons/bi";
import { IoLocationOutline } from "react-icons/io5";



function NavMenu() {
  const [show, setShow] = useState(false);
  const controlNavbar = () => {
    if (window.scrollY > 100) {
      setShow(true);
    } else {
      setShow(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", controlNavbar);
    return () => {
      window.removeEventListener("scroll", controlNavbar);
    };
  }, []);

// .........................

const [isOpen, setIsOpen] = useState(false);

const toggleMenu = () => {

  setIsOpen(!isOpen);
  
};
  return (
    <>
      <nav className={`active ${show && "hidden"}`}>
      <div className="icon-burger" onClick={toggleMenu}>
          <RiMenu2Fill />
        </div>
        <div className="listItems px-4 py-1">
          <div className="dropdown">
            <button className="dropbtn">
              <RxHamburgerMenu />
            </button>
            <div className="dropdown-content">
              <div className="dropdown-header">
                <h2 className="font-1 title-1">محصولات</h2>
              </div>
              <div className="list-category">
                <ListNote />
              </div>
            </div>
          </div>

          <p className="font-1">دسته‌بندی کالاها</p>

        <div className="line-2"></div>
        
        <ul className={isOpen ? "nav-link active" : "nav-link "}>
          <li className="">
            <TbCirclePercentage className="list-icon" />
            <p className="font-2 ">شگفت‌انگیزها</p>
          </li>
          <li className="">
            <LuShoppingBasket className="list-icon" />
            <p className="font-2">سوپرمارکت</p>
          </li>
          <li className="">
            <TbGiftCard className="list-icon" />
            <p className="font-2">کارت هدیه</p>
          </li>
          <li className="">
            <FaFireFlameCurved className="list-icon" />
            <p className="font-2">پر‌فروش‌ترین</p>
          </li>
          <li className="">
            <BiSolidDiscount  className="list-icon" />
            <p className="font-2">تخفیف‌ها‌و‌پیشنهاد‌ها</p>
          </li>

          
          <div className="line-2"></div>

          <li className="">
            <p className="font-2">سوالی دارید</p>
          </li>
          <li className="">
            <p className="font-2">در دیجی‌کالا بفروشید!</p>
          </li>
        </ul>

        <div className="location">
        <IoLocationOutline className="location_outline" />
        <span className="font-location">ارسال به تهران , تهران</span>
        </div>


      




        </div>
      </nav>
    </>
  );
}

export default NavMenu;


       