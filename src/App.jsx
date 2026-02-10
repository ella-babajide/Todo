import { useEffect, useState } from 'react';
import './App.css';
import TodoItem from "./TodoItem"
import TodoList from "./TodoList"

function App() {
  const [todo, setTodo] = useState(
    () => JSON.parse(localStorage.getItem("task")) || [ { text: "eat garri", completed: false}],
	);

	useEffect(() => {
		localStorage.setItem("task", JSON.stringify(todo));
	}, [todo]);

	const [darkMode, setDarkMode] = useState(false)


	const appbg = darkMode ? "bg-stone-600" : "bg-blue-500";
	const cardbg = darkMode ? "bg-[#333]" : "bg-white"

  return (
		<div
		  className={ `${appbg} p-10 text-center min-h-[100vh] flex justify-center items-center`}
		>
			<div
				className={`${cardbg} rounded-[10px] w-[100%] max-w-[600px] max-h-[570px] mt-[40px] mb-[30px] px-[50px] shadow-[10px_20px_30px_#0000004d]`}
			>
				<TodoItem
					darkMode={darkMode}
					setDarkMode={setDarkMode}
					setTodo={setTodo}
				/>
				<TodoList
					todo={todo}
					setTodo={setTodo}
				/>
			</div>
		</div>
	);

}

export default App;
