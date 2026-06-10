import React from "react";
import "./portfolio.scss"
import search from "../../../assets/images/search.svg";
import short from "../../../assets/images/Sorting.svg"
export default function Portfolio(){
    return(
        <div className="portfolio">
            <div className="title">
                <h1>Portfolio</h1>
            </div>
            <div className="getstart">
                <h2>Get started</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas metus felis, commodo in metus sed, mattis dictum nibh.</p>
                <div className="primarybtn">
                    <button>Portfolio setup</button>
                </div>
            </div>
            <div className="portfoliocard">
                <div className="card-grid">
                    <div className="firstcard">
                        <h5>NAV</h5>
                        <span>-</span>
                        <p>Last updated : </p>
                    </div>
                    <div className="firstcard">
                        <h5>NAV</h5>
                        <span>-</span>
                        <p>Last updated : </p>
                    </div>
                    <div className="firstcard">
                        <h5>NAV</h5>
                        <span>-</span>
                        <p>Last updated : </p>
                    </div>
                </div>
                <div className="tablebox">
                    <div className="firsttable">
                        <div className="title">
                            <span>Statistics</span>
                        </div>
                        <div className="data">
                            <span>No data</span>
                        </div>
                    </div>
                    <div className="firsttable">
                        <div className="title">
                            <span>Industries</span>
                        </div>
                        <div className="data">
                            <span>No data</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="tabledata">
                <div className="tableheader">
                    <ul>
                        <li className="list1">Funds</li>
                        <li className="list2">Assets</li>
                    </ul>
                </div>
                <div className="searchbar">
                    <div className=" headr-search">
                        <div className="search">
                            <input type="text" placeholder="Search"/>
                            <div className="searchsvg">
                                <img src={search} alt="search"/>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="show-table-data">
                    <table>
                        <thead>
                        <tr>
                            <th align="left">
                                <div className="table-head">
                                    <span>Name</span>
                                    <img src={short} alt="short"/>
                                </div>
                            </th>
                            <th align="left">
                                <div className="table-head">
                                    <span>Aloc</span>
                                    <img src={short} alt="short"/>
                                </div>
                            </th>
                            <th align="left">
                                <div className="table-head">
                                    <span>NAV(USD)</span>
                                    <img src={short} alt="short"/>
                                </div>
                            </th>
                            <th align="left">
                                <div className="table-head">
                                    <span>Return</span>
                                    <img src={short} alt="short"/>
                                </div>
                            </th>
                            <th align="left">
                                <div className="table-head">
                                    <span>Actions</span>
                                </div>
                            </th>
                        </tr>
                        </thead>
                        <div className="padding"></div>
                        <tbody>
                            <tr>
                                <td>
                                    <span>No data</span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}