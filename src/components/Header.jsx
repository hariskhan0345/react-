export function Header(props) {
  const { todos } = props;
  const total = todos.length;
  const plural = todos.length != 1  ;
  const taskortasks = plural ? "tasks" : "task";


  return (


    <header>
      <h1 className="text-gradient">You have {total} {taskortasks}</h1>
    </header>
  );
} 