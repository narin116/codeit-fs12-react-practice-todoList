import React from "react";
import TodoItem from "./TodoItem";

const TodoList = ({ completedList, todos, onToggle, onDelete }) => {
  return (
    <>
      <h2>{completedList ? "── 완료 목록 ──" : "── 할 일 목록 ──"}</h2>
      <ul>
        {todos.map((todo) => {
          if (todo.completed === completedList) {
            return (
              <TodoItem todo={todo} onToggle={onToggle} onDelete={onDelete} />
            );
          }
        })}
      </ul>
    </>
  );
};

export default TodoList;
