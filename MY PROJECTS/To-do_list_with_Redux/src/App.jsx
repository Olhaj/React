import "./App.css";
import TodoForm from "./components/todoForm/index";
import TodoList from "./components/todoList/index";

function App() {
  return (
    <main className="app">
      <h1 className="title">TO DO LIST</h1>
      <TodoForm />
      <TodoList />
    </main>
  );
}

export default App;
