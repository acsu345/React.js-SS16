import React, { Component } from "react";
import "../style/theme.css";

type State = {
  isDarkMode: boolean;
};

export default class ThemeSwitcher extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      isDarkMode: false,
    };
  }

  toggleTheme = () => {
    this.setState((prevState) => ({
      isDarkMode: !prevState.isDarkMode,
    }));
  };

  render() {
    const { isDarkMode } = this.state;
    return (
      <div className={`theme-container ${isDarkMode ? "dark" : "light"}`}>
        <h2 className="theme-text">
          {isDarkMode ? "🌙 Chế độ Tối đang bật" : "☀️ Chế độ Sáng đang bật"}
        </h2>
        <button className="theme-button" onClick={this.toggleTheme}>
          Chuyển theme
        </button>
      </div>
    );
  }
}
