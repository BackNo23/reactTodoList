import "./Todoitem.css";
import deleteIcon from "../../asset/delete.svg";
import editIcon from "../../asset/edit.svg";
import { useState } from "react";

function TodoItem({ text, id, done, editText, doneCheck, deletItem }) {
  const [edit, setEdit] = useState(false);
  const [editTextData, setEditTextData] = useState(""); // 수정

  const openEdit = () => {
    setEditTextData(text);
    setEdit(true);
  };

  const cancelEdit = () => {
    setEdit(false);
  };
  const onChangeTest = (e) => {
    setEditTextData(e.target.value);
  };

  const saveEdit = (id) => {
    // .trim() 빈문자열이 있는지 확인하는 메소드 검색 해야됨
    if (editTextData.trim() === "") return; //빈문자열 막는법
    editText(editTextData, id);
    setEdit(false);
  };

  return (
    <div className="itemWrapper">
      {!edit ? (
        <>
          <div className="itemTextBox">
            <input
              type="checkbox"
              checked={done}
              onChange={() => doneCheck(id)}
            />
            <p className={done ? "done" : undefined}>{text}</p>
          </div>
          <div className="iconSet">
            {!done && (
              <img
                src={editIcon}
                alt="edit"
                className="editIcon"
                onClick={openEdit}
              />
            )}
            <img
              src={deleteIcon}
              alt="delete"
              className="deleteIcon"
              onClick={() => deletItem(id)}
            />
          </div>
        </>
      ) : (
        <form
          className="inputContainer"
          onSubmit={(e) => {
            e.preventDefault();
            saveEdit(id);
          }}
        >
          <input
            type="text"
            className="editInput"
            value={editTextData ?? ""}
            onChange={onChangeTest}
          />
          <div className="editBtnBox">
            <button type="submit">수정</button>
            <button type="button" onClick={cancelEdit}>
              취소
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default TodoItem;
