//practice 1
const heading = React.createElement("h1", { id: "heading" }, "Hello React!");
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);

// practice 2

const practice2 = React.createElement("div", { id: "Parent" }, [
  React.createElement("div", { id: "child1" }, [
    React.createElement("h1", {}, "Largest Heading using h1..."),
    React.createElement("h2",{},"Second largest Heading using h2..."),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h3", {}, "Third largest Heading using h3..."),
    React.createElement("h4",{},"Fourth largest Heading using h4..."),
  ]),
  React.createElement("div", { id: "child3" }, [
    React.createElement("h5", {}, "Fifth largest Heading using h5..."),
    React.createElement("h6",{},"Sixth largest Heading using h6..."),
  ]),
]);

const r1 = ReactDOM.createRoot(document.getElementById("R1"));
r1.render(practice2);
