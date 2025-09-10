
import { Header } from "./components/Header"
import { TodoList } from "./components/TodoList"
import { Tabs } from "./components/Tabs"
import { TodoInput } from "./components/TodoInput"
import React from "react"
import './fanta.css'

function App() {
// const todos = [ 
//   {input: 'hello this is todo no 1', complete : true },
//   {input: 'hello this is todo no 3', complete : true },
//   {input: 'hello this is todo no 2', complete : false },
//   {input: 'hello this is todo no 4', complete : true }
// ]

const [todos, setTodos] = React.useState([
  {input: 'hello this is todo no 1', complete : true },
]);

function addTodo(newTodo) {
  setTodos([...todos, {input: newTodo, complete: false}])
}
  return (
    <>

      <Header todos = {todos}/>
      <Tabs  todos = {todos} />
      <TodoList todos = {todos} />
     <TodoInput   addTodo = { addTodo }/>


    </>
  
  )
}

export default App
