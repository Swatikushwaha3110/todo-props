import React, { useState } from 'react'
import Navbar from './Components/Navbar'
import Form from './Components/Form'
import ListGroup from './Components/ListGroup'

const App = () => {

  const[todos, setTodos] = useState([
    {id : 1 , text : "Exercise Daily"},
    {id : 2 , text : "Work Daily"},
    {id : 3 , text : "Meditation Daily"},
    {id : 4 , text : "Study Daily"},
  ])

  const[edit, setEdit] = useState({
    todo: {},
    isEdit : false
  })

  // Delete Todo 
  const removeTodo = (id) =>{
   setTodos(todos.filter((todo)=>{
    if(todo.id !== id){
      return true
    }
   }))
  }
  // Add Todo
  const addTodo = (text) =>{
   setTodos([{text : text, id : crypto.randomUUID()}, ...todos])
  }

  // Edit Todo
  const editTodo = (todo) =>{
    setEdit({
      todo : todo,
      isEdit : true
    })
  }

  // Update Todo

  const updateTodo = (updated) =>{
     setTodos(todos.map((todo)=>todo.id===updated.id ? updated : todo))
     setEdit({todo : {}, isEdit : false})
  } 
  
  return (
    <>
<Navbar/>
<div className="container p-5">
 <Form addTodo={addTodo} edit={edit} updateTodo={updateTodo} />
 <ListGroup todos={todos}  removeTodo={removeTodo} editTodo={editTodo} />
</div>
    </>
  )
}

export default App
