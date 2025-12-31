import TodoItem from "../TodoItem/TodoItem";
import "./TodoList.css";

function TodoList({ listData, editText, doneCheck, deletItem }) {
  return (
    <div className="TodoListWrapper">
      {listData.map((item) => (
        <TodoItem
          text={item.text}
          id={item.id}
          key={item.id}
          done={item.done}
          editText={editText}
          doneCheck={doneCheck}
          deletItem={deletItem}
        />
      ))}
    </div>
  );
}

export default TodoList;
