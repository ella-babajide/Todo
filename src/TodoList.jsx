import { useState } from "react";

function TodoList({todo, setTodo}) { 
    const [ menuOpen, setMenuOpen ] = useState(false);

	function checkItem(index) {
		setTodo(text => text.map((t, i) =>
			i === index ? { ...t, completed: !t.completed } : t
		))
	};

		function deleteTask(index) {
			const clear = todo.filter((_, i) => i !== index);
			setTodo(clear);
		}

	return (
		<div className="mt-[20px]">
			<ol className="p-0 max-w-[500px mx-auto list-none max-h-[200px] overflow-y-scroll [&::-webkit-scrollbar]:hidden">
				{todo.map((item, index) => (
					<li
						className="py-[10px] mb-[5px] border-b border-[#badfebec] text-left bg-[#f1f3f4] rounded-bl-[20px] rounded-tr-[20px] flex justify-between"
						key={index}
					>
						<label>
							<input
								type="checkbox"
								className="mx-[10px] cursor-pointer shadow-[2px_2px_2px_#00000034] accent-[#0000ffba] bg-[#7b7a7a]"
								onChange={() => {
									checkItem(index);
								}}
								checked={item.completed}
							/>
							<span
								className={`${item.completed ? "line-through text-[grey]" : ""} text-[20px] font-medium`}
							>
								{item.text}
							</span>
						</label>

						{menuOpen !== false && (
							<button
								className="border-none text-[13px] py-[2px] px-[7px] rounded-[20px] mr-5 hover:bg-[#e7e9ea]"
								onClick={() => {
									deleteTask(index);
								}}
							>
								x
							</button>
						)}
					</li>
				))}
			</ol>

			<div className="text-right pb-[30px] pt-[50px]">
				<button
					className="border-none bg-[#0000ffa1] text-white py-[10px] px-[20px] rounded-[7px] hover:bg-[#0000ffba]"
					onClick={() => setMenuOpen((open) => (open === false ? true : false))}
				>
					{menuOpen === false ? "Clear" : "Done"}
				</button>
			</div>
		</div>
	);
		
	}

export default TodoList;
