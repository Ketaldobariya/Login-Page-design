import React from "react";
import "./leftsidecontant.scss"
import logo from "../../../assets/logo/logo.svg"
import home from "../../../assets/images/home.svg"
import chart from "../../../assets/images/chart-line-light.svg"
import down from "../../../assets/images/arrow-down.svg"
import piechart from "../../../assets/images/pie-chart-white.svg"
import roundquetion from "../../../assets/images/help-circle-primary.svg" 
export default function Leftsidecontant(){
    return(
        <div className="left-side">
            <div className="sidebar">
                <div className="logo">
                    <div className="logo-svg">
                        <img src={logo} alt="logo"/>
                    </div>
                </div>
                <div className="sidebar-contant">
                    <div className="dashboard">
                        <div className="homesvg">
                            <img src={home} alt="home"/>
                        </div>
                        <div className="text">
                            <span>Dashboard</span>
                        </div>
                    </div>
                    <div className="dashboard">
                        <div className="homesvg">
                            <img src={chart} alt="chart"/>
                        </div>
                        <div className="text">
                            <span>Performance</span>
                            <img src={down} alt="down"/>
                        </div>
                    </div>
                    <div className="dashboard pie">
                        <div className="homesvg">
                            <img src={piechart} alt="piechart"/>
                        </div>
                        <div className="text">
                            <span>Portfolio</span>
                        </div>
                    </div>
                </div>
                <div className="help">
                    <div className="help-text">
                        <p>Need help?</p>
                        <span>Submit a request to receive support.</span>
                    </div>
                    <div className="helpcenterbtn">
                        <button>
                            <span>Help centre</span>
                            <img src={roundquetion} alt="roundquetion"/>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}