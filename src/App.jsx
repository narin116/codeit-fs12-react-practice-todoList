import "./App.css";
import { useState } from "react"; //이거 import해줘야 함!!!
import styles from "./App.module.css";

function App() {
  const [todos, setTodos] = useState([
    {
      id: Date.now(), // 고유 식별자 (숫자)
      title: "화장실 가기", // 할일 제목 (문자열)
      completed: false, // 완료 여부 (불리언)
      createdAt: "2026-03-18T12:00:00.000Z", // 생성 시간
    },
  ]);

  const [title, setTitle] = useState();

  return (
    <>
      <h1>Todo List</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();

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
      <ul>
        {todos.map((todo) => {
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
                  //완료-취소 버튼 토글하기 -> 리렌더링 필요 -> todos가 변경되어야 함
                  //todos를, 클릭된 버튼의 completed값을 반대로 바꾼 todos로 업데이트
                  const updatedTodos = todos.map((ogTodo) => {
                    if (ogTodo.id === todo.id) {
                      return { ...todo, completed: !todo.completed };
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
                }}
              >
                {/*completed값에 따라, 완료 또는 취소 표시*/}
                {todo.completed ? "취소" : "완료"}
              </button>
              <button
                onClick={() => {
                  const updatedTodos = todos.filter((ogTodo) => {
                    if (ogTodo.id === todo.id) {
                      return false;
                    } else {
                      return true;
                    }
                  });
                  setTodos(updatedTodos);
                }}
              >
                삭제
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default App;
