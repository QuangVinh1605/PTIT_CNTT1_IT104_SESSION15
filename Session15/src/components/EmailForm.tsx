import React, { Component } from 'react'

export default class EmailForm extends Component {
    constructor(props: {}) {
        super(props);
        this.state = {
            email: "",
            submittedEmail:""
        }
}
    handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ email:event.target.value})
    }
    handleSubmit = (event: React.FormEvent)=>{
        event.preventDefault();
            this.setState({submittedEmail:this.state.email})
    }
  render() {
    return (
        <div><form action="" onSubmit={this.handleSubmit}>
            <label htmlFor="">Nhap Email:</label>
            <input type="email" value={this.state.email} onChange={this.handleChange} placeholder='abc@gmail.com' required />
            <button type='submit'>Submit</button>
        </form>
        {this.state.submittedEmail && (
          <p>Email bạn đã nhập: {this.state.submittedEmail}</p>
        )}</div>
    )
  }
}
