import { TodoCard} from "./TodoCard"


export function TodoList(props) {
    const { todos } = props;

    const tab = "All"; // This can be dynamic based on user selection
    const filteredTodos =
      tab === "All"
        ? todos
        : tab === "Open"
        ? todos.filter(val => !val.complete)
        : todos.filter(val => val.complete);

    return(
        <>
           {filteredTodos.map((todo, index) => {
             return(
                 <TodoCard key = {index} 
                 todo = {todo} />

              )
            })}

        </>
    )
}