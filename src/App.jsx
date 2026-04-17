import React from 'react'
import Todos from './components/Todos'
import { Box, Typography,Link } from '@mui/material'

function App() {
  return (
    <Box sx={{display:'flex',flexDirection:'column',alignItems:'center',gap:'20px'}}>
      <Link  underline="always">
      <Typography 
      variant='h1'
     component='h1'> 
      Todo App</Typography>
       </Link>
      
      

      


      <Todos/>
      
      
    </Box>
  )
}

export default App
