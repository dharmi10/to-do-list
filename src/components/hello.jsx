import React from "react";

const Hello = ({ name = "World" }) => {
    return <div>Hello, {name}!</div>;
};

export default Hello;