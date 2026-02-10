import { useState } from 'react'

function TodoItem({setTodo, darkMode, setDarkMode}) {
	const [task, setTask] = useState("");


	function changeTheme() {
		setDarkMode((prev) => !prev);
	}


    function addTask() {
        if (task.trim() !== "") {
            setTodo((t) => [ ...t,
                { text: task, completed: false }
                
            ]);
            setTask("");
        }
    }

	const mode = darkMode ? "text-white" : "text-black";

	return (
		<div className="mt-[50px]">
			<h2 className={`${mode} text-[25px] font-medium mb-[10px] `}>
				TODO LIST
			</h2>

			<div className="flex align-center">
				<input
					className=" max-sm:mr-[10px] max-sm:mb-[10px] max-sm:rounded-[15px] border border-[#0051ff70] p-[7px] w-[100%] max-w-[20rem] mr-[10px] rounded-[5px]"
					type="text"
					placeholder="Add a task"
					value={task}
					onChange={(e) => {
						setTask(e.target.value);
					}}
				/>

				<div className="flex justify-center align-center max-sm:bg-[#0000ffba] max-sm:rounded-[11px] max-sm:hover:bg-[#0000ffca]">
					<button
						className=" max-sm:bg-transparent max-sm:rounded-l-[15px] max-sm:mx-[0] max-sm:px-[10px] text-white outline-none border-none  mx-[10px] py-[7px] pl-[10px] pr-[70px]  rounded-[5px] w-[100%] hover:bg-[#0000ffba] cursor-pointer  bg-[#0000ffa1]"
						onClick={addTask}
					>
						Add
					</button>

					<button
						className={`${mode} max-sm:border-l-[1px] max-sm:border-[black] max-sm:p-[0] max-sm:rounded-r-[25px] max-sm:bg-transparent outline-none border-none py-[1px] px-[5px] rounded-[6px] bg-[#0000ffa1] text-[1.3rem] hover:bg-[#0000ffba] `}
						onClick={changeTheme}
					>
						{darkMode ? "☀︎" : "☾"}
					</button>
				</div>
			</div>
		</div>
	);
}




// ☀️ 🌙
// ☾ ☀︎

//  "
						// "
// 
						// 
export default TodoItem