import React from 'react'

const ListItem = ({todo, removeTodo, editTodo}) => {
  return (
    <li className='list-group-item rounded-0 my-2'>
     {todo.text}
      <span className='float-end'>
        <button className='btn btn-danger rounded-0 btn-sm'
        onClick={()=>removeTodo(todo.id)}>Delete</button>
         <button className='btn btn-warning rounded-0 btn-sm mx-2'onClick={()=>editTodo(todo)}>Edit</button>
      </span>
    </li>
  )
}

export default ListItem
