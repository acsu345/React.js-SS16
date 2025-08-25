import React, { Component } from "react";
import "../style/login.css";

interface State {
  isLoggedIn: boolean;
}

export default class LoginStatus extends Component<object, State> {
  state: State = {
    isLoggedIn: false,
  };

  toggleLogin = () => {
    this.setState((prevState) => ({
      isLoggedIn: !prevState.isLoggedIn,
    }));
  };

  render() {
    const { isLoggedIn } = this.state;

    return (
      <div className="login-status-container">
        <div className="login-card">
          <p className="login-text">
            {isLoggedIn ? (
              <>
                <span className="icon">✅</span> Xin chào, User!
              </>
            ) : (
              <>
                <span className="icon">🔒</span> Vui lòng đăng nhập để tiếp tục.
              </>
            )}
          </p>
          <button className="login-button" onClick={this.toggleLogin}>
            {isLoggedIn ? "Đăng xuất" : "Đăng nhập"}
          </button>
        </div>
      </div>
    );
  }
}
