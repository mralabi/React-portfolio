import { useState } from "react";

function Header() {
    return (
        <>
    <header>
    <div className="logo">
       <span>Lekan Alabi</span>
    </div>

    <nav>
      <ul>
        <li><a href="#about">About Me</a></li>
        <li><a href="#services">My Services</a></li>
        <li><a href="#works">My Works</a></li>
        <li><a href="#contact">My Contact</a></li>
      </ul>
    </nav>
  </header>
  </>
    )
}

export default Header;