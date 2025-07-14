import React, { useEffect, useState } from 'react'

const Form = ({addTodo, edit, updateTodo}) => {

   const[text, setText] = useState("")
    
   const handleSubmit = (e) =>{
    e.preventDefault()
  !edit.isEdit? addTodo(text) : updateTodo({id : edit.todo.id, text})
    setText("")
   }

    useEffect(()=>{
   setText(edit.todo.text)
    },[edit])

  return (
    <form className='form-control rounded-0 p-5' onSubmit={(e)=>handleSubmit(e)}>
    <input type="text" placeholder='Enter Text Here'onChange={(e)=>setText(e.target.value)}
    value={text}
    className='form-control rounded-0'/>
    <button className='btn btn-success rounded-0 btn-sm w-100 my-2'>Save</button>
  </form>
  )
}

export default Form
