import React from 'react'
import { Link } from 'react-router-dom'

function Nav() {
  return (
    <>
      <div className="navSection">
        <div className="title">
          <h2>MyMart</h2>
        </div>
        <div className="search">
          <input type="search" name="" id="" placeholder='seacch....' />
        </div>
        <div className="user">
          <div className="user-detail">
            SignIn/sign/up
          </div>
          <div className="cart">Cart</div>
        </div>
      </div>
      <div className="SubMenu">
        <ul>
          <Link to='/mobile'><li>Mobiles</li></Link>
          <Link to='/computer'><li>Computers</li></Link>  
          <Link to="/watches"><li>Watches</li></Link>
          <Link to="/MenWear"><li>MenWear</li></Link>
          <Link to="/Woman"><li>Women wear</li></Link>
          <Link to="/Furniture"><li>Furniture</li></Link>
          <Link to="/Ac"><li>Ac</li></Link>
          <Link to="/Kitchen"><li>Kitchen</li></Link>
          <Link to="/Speakers"><li>Speakers</li></Link>
          <Link to="/Tv"><li>Tv</li></Link>
          <Link to="/Books"><li>Books</li></Link>
          <Link to="/Fridge"><li>Fridge</li></Link>

        </ul>
      </div>

    </>

  )
}

export default Nav