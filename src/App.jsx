import "./App.css";
import { useState } from "react"; //이거 import해줘야 함!!!
import styles from "./App.module.css";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([
    {
      id: Date.now(), // 고유 식별자 (숫자)
      title: "화장실 가기", // 할일 제목 (문자열)
      completed: false, // 완료 여부 (불리언)
      createdAt: "2026-03-18T12:00:00.000Z", // 생성 시간
    },
  ]);

  const [title, setTitle] = useState("");

  const handleAdd = () => {
    //빈 문자열이라면, 안내 메세지를 띄운 뒤 함수를 끝냄.
    if (title.trim() === "") {
      //trim으로 공백을 모두 제거함. (공백만 있으면 할 일 등록 불가)
      //trim: 문자열 양 끝의 공백을 제거하는 함수
      setTitle("");
      alert("할 일을 작성해주세요");
      return;
    }
    const newTodo = {
      id: Date.now(),
      title,
      completed: false,
      createdAt: new Date().toLocaleString(),
    };
    setTodos([...todos, newTodo]);

    //입력창 비우기
    setTitle("");
  };
  const handleToggle = (toggledTodo) => {
    //완료-취소 버튼 토글하기 -> 리렌더링 필요 -> todos가 변경되어야 함
    //todos를, 클릭된 버튼의 completed값을 반대로 바꾼 todos로 업데이트
    const updatedTodos = todos.map((ogTodo) => {
      if (ogTodo.id === toggledTodo.id) {
        return { ...toggledTodo, completed: !toggledTodo.completed };
        //여기선 ...todo이던, ...ogTodo이던 상관없음. 같은 값일 테니까.
        //근데 현재 선택된 값으로 새로운 값을 만들어낸다는 의미에선 todo가 낫지 않을까?
      } else {
        return ogTodo;
        //여기선 무조건 ogTodo여야 함.
        //왜 ogTodo가 아니라, todo로 하면 이상해질까????
        //todo로 하면~~~~ 모든 목록을 다 현재 todo로 만들어버림!!!!그렇네!!!!
      }
    });
    setTodos(updatedTodos);
  };
  const handleDelete = (deletedTodo) => {
    const updatedTodos = todos.filter((ogTodo) => {
      if (ogTodo.id === deletedTodo.id) {
        return false;
      } else {
        return true;
      }
    });
    setTodos(updatedTodos);
  };

  return (
    <>
      <h1>Todo List</h1>
      <TodoForm onAdd={handleAdd} title={title} setTitle={setTitle} />
      <TodoList
        completedList={false}
        todos={todos}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
      <TodoList
        completedList={true}
        todos={todos}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </>
  );
}

export default App;
