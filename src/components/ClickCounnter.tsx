import React, { Component } from 'react'

type StateTypes = {
    count: number
}
export default class ClickCounnter extends Component<object, StateTypes> {
    constructor(props: object){
        super(props)
        this.state = {
            count: 0, 
        }
    }
  render() {
    const handleClick  = () =>{
        this.setState((prevState) => ({
            count: prevState.count +1
        }))
    }
    return (
      <div>
        <h3>ClickCounter: {this.state.count} </h3>
        <button onClick={handleClick}>CLICK MEE!!!</button>
      </div>
        
    )
  }
}
