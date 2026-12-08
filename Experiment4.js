
import React, { Component } from "react";

class City extends Component {

    constructor() {
        super();
        this.state = { city: "Mysore" };
    }

    componentDidMount() {
        setTimeout(() => {
            this.setState({ city: "Bangalore" });
        }, 2000);
    }

    componentDidUpdate() {
        console.log("City Updated - Experiment4.js:18");
    }

    render() {
        return <h1>City: {this.state.city}</h1>;
    }
}

export default City;