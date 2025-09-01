import React from 'react'
import Adverstiment from '../header/adverstiment/Adverstiment'
import Navbar from '../header/navbar/Navbar'
import NavMenu from '../header/nav-menu/NavMenu'
import NavbarBottom from '../bottom/NavbarBottom'



interface ILayout{
    children: React.ReactNode
}

function Layout({children}: ILayout) {
  return (
    <>
     <Adverstiment />
      <Navbar />
      <NavMenu />
      <NavbarBottom />
   
      {children}
    </>
  )
}

export default Layout
