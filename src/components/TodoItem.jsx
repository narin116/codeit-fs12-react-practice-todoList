import React from "react";
import { useState } from "react";
import styles from "../App.module.css";

const TodoItem = ({ todo, onToggle, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title); //원래 제목을 기본적으로 띄우도록 함.

  return (
    <li key={todo.id}>
      {!isEditing ? (
        //editing상태가 아니라면
        /* completed값이 참이라면 취소선 표시 */
        <p className={todo.completed ? styles.completed : ""}>
          {/* completed가 참이 아닐 때 값으로 null 넣었었는데, 보통 걍 빈 문자열이 관례래 */}
          {todo.title}
        </p>
      ) : (
        //editing 상태라면
        <form
          onSubmit={(e) => {
            e.preventDefault(); //submit 제출 시 화면 새로고침 방지
            setIsEditing(false); //제출 //버튼 클릭 시 isEditing상태 false로 변경
            //todos상태 변경 필요
          }}
        >
          <input
            type="text"
            value={editTitle}
            onChange={(e) => {
              setEditTitle(e.target.value);
            }}
          />
          <button type="submit">저장</button>
        </form>
      )}
      <p>{todo.createdAt}</p>
      <button
        onClick={() => {
          onToggle(todo); //바보같긴 하지만..여기에 e.target.value하면 작동 안함
        }}
      >
        {/*completed값에 따라, 완료 또는 취소 표시*/}
        {todo.completed ? "취소" : "완료"}
      </button>
      <button
        onClick={() => {
          setIsEditing(true); //버튼 클릭 시 isEditing상태 true로 변경
        }}
      >
        수정
      </button>
      <button onClick={() => onDelete(todo)}>삭제</button>
    </li>
  );
};

export default TodoItem;
