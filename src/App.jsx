import "./App.css";
import TodoInput from "./components/TodoInput/TodoInput";

function App() {
  return (
    <div className="mainWrapper">
      <main>
        <h1>ToDoList</h1>
        <TodoInput />
      </main>
    </div>
  );
}

export default App;
