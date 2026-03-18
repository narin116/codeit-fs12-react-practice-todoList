import React from "react";

const TodoForm = ({ title, setTitle, onAdd }) => {
  //add가 되지 않던 문제가, setTitle을 prop으로 넘겨주니 해결됨.
  //이렇게 꼭 모든 state와 그 함수를 하나하나 모두 넘겨줘야 되나?
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onAdd();
      }}
    >
      <input
        type="text"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
        }}
      />
      <button type="submit">추가</button>
    </form>
  );
};

export default TodoForm;
