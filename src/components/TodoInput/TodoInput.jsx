import { useState } from "react";
import TodoList from "../TodoList/TodoList";
import "./TodoInput.css";

function TodoInput() {
  const [todoText, setTodoText] = useState("");
  const [listData, setListData] = useState([
    { id: 1, text: "투투아이템", done: false },
    { id: 2, text: "코드치기", done: true },
    { id: 3, text: "유즈이펙트공부하기", done: false },
  ]);
  const [nextId, setNextId] = useState(4);

  const todoTextChange = (e) => setTodoText(e.target.value);
  const todoItemCreate = (e) => {
    e.preventDefault(); // 페이지 새로고침 방지

    if (todoText.trim() === "") return; // 빈 값 체크

    setListData((prev) => [
      ...prev,
      {
        id: nextId,
        text: todoText,
        done: false,
      },
    ]);
    setNextId((prev) => prev + 1);
    setTodoText("");
  };

  const editText = (text, id) => {
    setListData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, text: text } : item))
    );
  };

  const doneCheck = (id) => {
    setListData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  const deletItem = (id) => {
    setListData((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <>
      <form className="inputWrapper" onSubmit={todoItemCreate}>
        <input
          type="text"
          className="TodoInputText"
          placeholder="Create new Task"
          value={todoText}
          onChange={todoTextChange}
        />
        <button type="submit" className="createBtn">
          입력
        </button>
      </form>
      <TodoList
        listData={listData}
        editText={editText}
        doneCheck={doneCheck}
        deletItem={deletItem}
      />
    </>
  );
}

export default TodoInput;
