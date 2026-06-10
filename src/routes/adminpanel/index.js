import React from "react";
import "./adminpanel.scss"
import Leftsidecontant from "./leftsidecontant";
import Header from "../../component/header";
import Portfolio from "./portfolio";
export default function AdminPanel(){
    return(
        <div className="adminpanel">
            <Leftsidecontant/>
            <div>
            <Header/>
            <Portfolio/>
            </div>
            <div className="black"></div>
        </div>
    );
}