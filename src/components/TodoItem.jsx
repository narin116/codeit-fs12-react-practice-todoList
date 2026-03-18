import React from "react";
import styles from "../App.module.css";

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <li key={todo.id}>
      {/* completed값이 참이라면 취소선 표시 */}
      <p className={todo.completed ? styles.completed : ""}>
        {/* completed가 참이 아닐 때 값으로 null 넣었었는데, 보통 걍 빈 문자열이 관례래 */}
        {todo.title}
      </p>
      <p>{todo.createdAt}</p>
      <button
        onClick={() => {
          onToggle(todo); //바보같긴 하지만..여기에 e.target.value하면 작동 안함
        }}
      >
        {/*completed값에 따라, 완료 또는 취소 표시*/}
        {todo.completed ? "취소" : "완료"}
      </button>
      <button onClick={() => onDelete(todo)}>삭제</button>
    </li>
  );
};

export default TodoItem;
