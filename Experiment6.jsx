
import React, { useState, useEffect } from "react";

function Age(props) {

    const [age, setAge] = useState(props.age);
    const [input, setInput] = useState("");

    useEffect(() => {
        console.log("Age Updated:", age);
    }, [age]);

    return (
        <>
            <h1>Age: {age}</h1>

            <input
                type="number"
                value={input}
                onChange={e => setInput(e.target.value)}
            />

            <button onClick={() => {
                if (input !== "" && Number(input) >= 0)
                    setAge(Number(input));
            }}>
                Update Age
            </button>
        </>
    );
}

export default function App() {
    return <Age age={20} />;
}