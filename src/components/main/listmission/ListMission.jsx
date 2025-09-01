import React from 'react'
import  "./ListMission.css"

function ListMission(props) {
  return (
    <div>
      <li className='listMission'>
      <img src={props.img} alt="" />
      <a>{props.text}</a>
      </li>
    </div>
  )
}

export default ListMission
