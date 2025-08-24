import React, { Component } from "react";

class ProgressForm extends Component {
  constructor(props: {}) {
    super(props);
    this.state = {
      progress: 0,
      submittedProgress: 0 
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ progress: Number(event.target.value) });
  };

  handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    this.setState({ submittedProgress: this.state.progress });
  };

  render() {
    return (
      <div>
        {this.state.submittedProgress > 0 && (
          <p>Tiến độ hoàn thành: {this.state.submittedProgress}%</p>
        )}
        <form onSubmit={this.handleSubmit}>
          <label>
            <br />
            <input
              type="range"
              min="0"
              max="100"
              value={this.state.progress}
              onChange={this.handleChange}
            />
          </label>
          <br />
          <button type="submit">Submit</button>
        </form>

        
      </div>
    );
  }
}

export default ProgressForm;
