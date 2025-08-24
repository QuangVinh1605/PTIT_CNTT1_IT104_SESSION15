import React, { Component } from "react";

class BirthdayForm extends Component {
  constructor(props: {}) {
    super(props);
    this.state = {
      birthday: "",          
      submittedBirthday: ""
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ birthday: event.target.value });
  };

  handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    this.setState({ submittedBirthday: this.state.birthday });
  };

  render() {
    return (
      <div>
        <form onSubmit={this.handleSubmit}>
          <label>
            Ngày sinh:{" "}
            <input
              type="date"
              value={this.state.birthday}
              onChange={this.handleChange}
              required
            />
          </label>
          <button type="submit">Submit</button>
        </form>

        {this.state.submittedBirthday && (
          <p>Ngày sinh bạn đã nhập: {this.state.submittedBirthday}</p>
        )}
      </div>
    );
  }
}

export default BirthdayForm;
