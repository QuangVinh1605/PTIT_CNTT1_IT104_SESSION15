import React, { Component } from "react";

class ColorForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      color: "", 
      submittedColor: ""
    };
  }

  handleChange = (event) => {
    this.setState({ color: event.target.value });
  };

  handleSubmit = (event) => {
    event.preventDefault();
    this.setState({ submittedColor: this.state.color });
  };

  render() {
    return (
      <div style={{ fontFamily: "Arial", margin: "20px" }}>
        <h2>
          Color:{" "}
          <span style={{ color: this.state.submittedColor }}>
            {this.state.submittedColor}
          </span>
        </h2>

        <form onSubmit={this.handleSubmit}>
          <label>
            Màu sắc:
            <input
              type="color"
              value={this.state.color}
              onChange={this.handleChange}
              style={{ marginLeft: "10px" }}
            />
          </label>
          <br />
          <button type="submit" style={{ marginTop: "10px" }}>
            Submit
          </button>
        </form>
      </div>
    );
  }
}

export default ColorForm;
