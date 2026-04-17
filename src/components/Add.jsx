import { Button, Grid, TextField, Box } from '@mui/material'
import React, { useState } from 'react';


function Add({addFun}) {
  const [add, setAdd] = useState('')

  const addToList= (event) =>{
    event.preventDefault();
    console.log(add)
    if(add.trim() === '')return alert('please enter text');
   setAdd('')
   return addFun(add)
  


  }

  return (
    <Box>
      <Grid component='form'
      container
      onSubmit={addToList}

      spacing={2}
      >

        <Grid 
        size={10} > 

          <TextField
          variant="outlined"
          value={add} 
          fullWidth
          sx={{border:'2px solid blue'}}
          onChange={(e)=>setAdd(e.target.value)}/>
        </Grid>

        <Grid
        size={2}
        sx={{alignContent:'center'}}
        >
          <Button variant="outlined"
          type='submit'
          fullWidth
          sx={{border:'2px solid blue'}}
          >
            Add
          </Button></Grid>
      </Grid>
    </Box>
  )
}

export default Add
