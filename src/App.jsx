import "./App.css";
import HelloWorld from "./HelloWorld.jsx";
import Counter from "./Counter.jsx";
import FilteredList from "./FilteredList.jsx";

const produce = [
  { name: "Apple", type: "Fruit" },
  { name: "Banana", type: "Fruit" },
  { name: "Orange", type: "Fruit" },
  { name: "Pear", type: "Fruit" },
  { name: "Cucumber", type: "Vegetable" },
  { name: "Lettuce", type: "Vegetable" },
  { name: "Onion", type: "Vegetable" },
  { name: "Pepper", type: "Vegetable" },
];

function App() {
  return (
    <div className="App">
      <HelloWorld name="Adnan" />
      <Counter />
      <FilteredList items={produce} />
    </div>
  );
}

export default App;
