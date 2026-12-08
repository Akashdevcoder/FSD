
import React, { Component } from "react";

class ErrorBoundary extends Component {

    state = { error: false };

    static getDerivedStateFromError() {
        return { error: true };
    }

    render() {
        if (this.state.error)
            return <h2>Error Occurred!</h2>;

        return this.props.children;
    }
}

function Division() {
    let a = 10, b = 0;

    if (b === 0)
        throw new Error("Division by zero");

    return <h2>{a / b}</h2>;
}

function ArrayError() {
    let arr = [10, 20, 30];
    let i = 5;

    if (i >= arr.length)
        throw new Error("Array index out of bound");

    return <h2>{arr[i]}</h2>;
}

export default function App() {
    return (
        <>
            <ErrorBoundary><Division /></ErrorBoundary>
            <ErrorBoundary><ArrayError /></ErrorBoundary>
        </>
    );
}