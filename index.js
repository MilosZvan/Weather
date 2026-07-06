import React from "react";
import {createRoot} from "react-dom/client";

const App = () => {

	const container = document.getElementById("app");
	const root = createRoot(container);
    return <h1>Hello Weather</h1>
}

const container = document.getElementById("app");
const root = createRoot(container);
root.render(<App />);

