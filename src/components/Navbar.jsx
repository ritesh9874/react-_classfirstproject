import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignContent: "center",
        backgroundColor: "black",
        padding: "10px",
        color:"white"
      }}
    >
      <div className="left">Hello</div>
      <div
        className="right"
      >
        <Link className="items" to={"/"}>Home</Link>
        <Link className="items" to={"/about"}>About</Link>
        <Link className="items" to={"/team"}>Team</Link>
        <Link className="items" to={"/contact"}>Contact</Link>
      </div>
    </div>
  );
};

export default Navbar;


