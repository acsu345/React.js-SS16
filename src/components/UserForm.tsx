import React, { Component } from "react";
import "../style/userform.css"

type UserInfo = {
  name: string;
  email: string;
  age: string;
};

type State = {
  formData: UserInfo;
  error: string;
  submitted: boolean;
};

export default class UserForm extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      formData: { name: "", email: "", age: "" },
      error: "",
      submitted: false,
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState((prev) => ({
      formData: { ...prev.formData, [name]: value },
    }));
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { email, age } = this.state.formData;

    this.setState({ error: "", submitted: false });

    if (!email.includes("@")) {
      this.setState({ error: "⚠️ Email không hợp lệ" });
      return;
    }

    if (Number(age) < 0) {
      this.setState({ error: "⚠️ Tuổi không được âm" });
      return;
    }

    this.setState({ submitted: true });
  };

  handleReset = () => {
    this.setState({
      formData: { name: "", email: "", age: "" },
      error: "",
      submitted: false,
    });
  };

  render() {
    const { formData, error, submitted } = this.state;

    return (
      <div className="form-container">
        <h2>📝 Nhập thông tin người dùng</h2>
        <form onSubmit={this.handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Họ tên"
            value={formData.name}
            onChange={this.handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={this.handleChange}
          />
          <input
            type="number"
            name="age"
            placeholder="Tuổi"
            value={formData.age}
            onChange={this.handleChange}
          />

          <div className="buttons">
            <button type="submit" className="btn submit">
              Gửi
            </button>
            <button
              type="button"
              onClick={this.handleReset}
              className="btn reset"
            >
              Xóa tất cả
            </button>
          </div>
        </form>

        {error && <p className="error">{error}</p>}

        {submitted && !error && (
          <div className="result">
            <h3>✅ Thông tin đã nhập:</h3>
            <p>Họ tên: {formData.name}</p>
            <p>Email: {formData.email}</p>
            <p>Tuổi: {formData.age}</p>
          </div>
        )}
      </div>
    );
  }
}
