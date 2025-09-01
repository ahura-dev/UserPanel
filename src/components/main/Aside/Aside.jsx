import React from 'react'
import "./Aside.css"
import { AiFillEdit } from "react-icons/ai";
import order from "../../../assets//order.png";
import list from "../../../assets/list.png";
import user from "../../../assets/user.png";
import logout from "../../../assets/logout.png";
import home from "../../../assets/home.png";
import sign from "../../../assets/sign.png";
import star from "../../../assets/star.png";
import giftcard from "../../../assets/giftcard.png";
import notifications from "../../../assets/notifications.png";
import schedule from "../../../assets/schedule.png";
import ListMission from '../listmission/ListMission';




function Aside() {
  return (
    <>
    <div className="aside col-12 col-lg-4 col-md-9  ">
        <div className="pro-edit">
          <div className="name-number">
            <h2>اهوار انصاری </h2>
            <p>0912345678</p>
          </div>
          <div className="edit-number">
            <AiFillEdit className="edit-num" />
          </div>
        </div>

        <div className="pro-wallet">
          <div className="wallet-money">
            <h2>کیف پول</h2>
            <p className="blue-icon">فعالسازی</p>
          </div>
          <div className="edit-wallet">
            <p>- تومان</p>
          </div>
        </div>
        <div className="pro-digi">
          <div className="digi-mission">
            <h2>دیجی کلاب</h2>
            <p className="blue-icon">مشاهده‌ماموریت‌ها</p>
          </div>
          <div className="edit-digi">
            <p>- امتیاز</p>
          </div>
        </div>
        {/* ............... */}
        <ul>
          <ListMission text={"گزارش فعالیت ها"} img={home} />
          <ListMission text={" دیجی پلاس"} img={star} />
          <ListMission text={"سفارش ها"} img={order} />
          <ListMission text={"لیست ها"} img={list} />
          <ListMission text={"آدرس ها"} img={sign} />
          <ListMission text={" کارت های هدیه"} img={giftcard} />
          <ListMission text={" پیغام ها "} img={notifications} />
          <ListMission text={"بازدیدهای اخیر "} img={schedule} />
          <ListMission text={"اطلاعات حساب کاربری"} img={user} />
          <ListMission text={" خروج"} img={logout} />
        </ul>
      </div>
      
    </>
  )
}

export default Aside
