import React from "react";
import "./header.scss"
import search from "../../assets/images/large-serch.svg";
import bell from "../../assets/images/bell.svg";
import profile from "../../assets/images/profile pic.png";
import down from "../../assets/images/white-down-arrow.svg";
export default function Header(){
    return(
        <header>
        <div className="header">
            <div className="header-right">
                <div className="search">
                    <img src={search} alt="search"/>
                </div>
                <div className="search bell">
                    <img src={bell} alt="bell"/>
                </div>
                <div className="header-profile">
                    <div className="profile-flex">
                        <div className="profile-pic">
                            <img src={profile} alt="profile"/>
                        </div>
                        <div className="header-profilename">
                            <p>Chadwick</p>
                            <img src={down} alt="down"/>
                        </div>
                    </div>
                </div>
            </div>
            
        </div>
        </header>
    );
}