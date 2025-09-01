import React from 'react'
import "./NavbarBottom.css"
import { CiHome } from "react-icons/ci";
import { FaShop } from "react-icons/fa6";
import { AiFillCodeSandboxCircle } from "react-icons/ai";
import { PiPhoneCallFill } from "react-icons/pi";
import { FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

function NavbarBottom() {
  return (
    <>
     <div className="nav_bottom ">
<div className="nav_bottom_items d-flex ">


<div className="col  bg-white d-flex justify-content-center align-items-center p-2 flex-column">
    <CiHome className='bottom_icon'/>
<Link to="/">
<span>خانه</span>
</Link>
</div>



<div className="col  bg-white d-flex justify-content-center align-items-center p-2 flex-column ">
<FaShop className='bottom_icon'/>
 <Link to="/store">
 <span>فروشگاه</span>
 </Link>
</div>


<div className="col bg-white d-flex justify-content-center align-items-center p-2 flex-column">
<AiFillCodeSandboxCircle  className='bottom_icon'/>
    <span>دسته بندی</span>
</div>

<div className="col bg-white d-flex justify-content-center align-items-center p-2 flex-column">
<PiPhoneCallFill  className='bottom_icon'/>
    <span>ارتباط با ما</span>
</div>

<div className="col bg-white d-flex justify-content-center align-items-center p-2 flex-column">
<FaUser className='bottom_icon'/>
    <span>دیجی‌کالای‌من</span>
</div>

</div>
     </div>
    </>
  )
}

export default NavbarBottom
