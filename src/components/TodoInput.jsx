export function TodoInput(props) {
    const { addTodo } = props;
    return(

        <div className="todo-input">
            <input type="text" placeholder="Add Task" />
            <button className="add-btn" onClick={addTodo}> 
                <i className="fa-solid fa-plus"></i>

            </button>
        </div>
    )
}