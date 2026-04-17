import { Box } from '@mui/material'
import React, { useState } from 'react'
import TodoCard from './TodoCard';
import Add from './Add';
import Edit from './Edit';

function Todos() {
    const data =[
        'i eat breakfast at 8am',
        'i should go to class at 10am',
        'i eat lunch at 12pm',
        'i should meet friend at 5pm',
        'i go to bed at 10pm'
    ];

    const [todo,setTodo] = useState(data)
    const [editind,setEditInd] =useState(-1)

     const deleteFun =(i) =>{
            const filteredData =todo.filter((item,index) =>{
                if(index===i) return false;

                return true
            })
            setTodo(filteredData)

        };

    const addFun =(add) =>{
        // let arr = [...data]
        // arr.push(add)
        // setTodo(arr)

        setTodo(prev =>[ ...prev,add])

    };

    const editFun =(ind) =>{
       setEditInd(ind)
        };

    const updateList =(value) =>{
            let arr= todo.map((item,index)=>{
                if(index === editind){
                    return value 
                }
                return item
            })
            setTodo(arr)
            setEditInd(-1)
        }
    

    const display =
        todo.map((item,index)=>{
            return<TodoCard key={index} item={item} deleteFun={deleteFun}  ind={index} editFun={editFun}/>

        })
       
    

  return (
    <Box sx={{width:'100%'}}>
        <Box sx={{mb:'10px'}}> <Add addFun={addFun}/></Box>
        
      <Box sx={{border:'2px solid black'}}>
       
       {display}
      </Box>
        {todo.length ===0? alert ("no Data available") : ''}

      {editind !== -1?
        <Edit  editData={todo[editind]} updateList={updateList} /> : ''}
    </Box>
   
  )
}

export default Todos
