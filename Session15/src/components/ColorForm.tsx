import React, { Component } from 'react'

export default class ColorForm extends Component {
    constructor(props: {}) {
        super(props);
        this.state = {
            color: "",
            submittedColor: ""
        }
    }
    handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({color: event.target.value})
    }
    handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        this.setState({SubmitEventedColor: this.state.color})
    }
  render() {
    return (
        <div><form onSubmit={this.handleSubmit}>
            <label htmlFor="">nhap mau sac</label>
            <input type="text" value={this.state.color} onChange={this.handleChange} placeholder='VD:ered,blue,#000' />
            <button type='submit'>Submit</button>
        </form>
        {this.state.SubmitEventedColor && (
          <p>Mau sac ban da nhap: {this.state.SubmitEventedColor}</p>
        )}
        </div>
    )
  }
}
