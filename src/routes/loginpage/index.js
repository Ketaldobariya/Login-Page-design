import React from "react";
import "./loginpage.scss";
import eye from "../../assets/images/eye.svg";
export default function Loginpage() {
  return (
    <div className="loginpage">
      <div className="auth-grid">
        <div className="leftside">
          <div className="contant">
            <div className="contant-width">
              <h5>Aenean consequat magna non neque porta fringilla.</h5>
              <div className="input">
                <label>Email</label>
                <input type="text" placeholder="Enter Your Email" />
              </div>
              <div className="input">
                <label>Password</label>
                <div className="input-relative">
                  <input type="text" placeholder="Enter Your Password" />
                  <div className="eye-svg">
                    <img src={eye} alt="eye" />
                  </div>
                </div>
              </div>
              <div className="fill-button-lg">
                <button>Login</button>
              </div>
              <div className="forgot-botton">
                <button>Forgot password</button>
              </div>
            </div>
          </div>
        </div>
        <div className="rightside">
          <div className="left-contant">
            <h4>Sit amet bibendum erat tempor. Nullam facilisis ac est feugiat porttitor</h4>
            <p>Sit amet bibendum erat tempor. Nullam facilisis ac est feugiat porttitor</p>
          </div>
        </div>
      </div>
    </div>
  );
}
