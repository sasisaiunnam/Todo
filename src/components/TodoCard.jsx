import { Box, Button, Stack, Typography } from '@mui/material'
import React from 'react'

function TodoCard({ item, ind, deleteFun,editFun }) {

    return (

        <Box sx={{ margin: "10px" }}>

            <Stack direction={'row'}
                sx={{ justifyContent: 'space-between' }}>

                <Typography 
                sx={{ display: 'flex', justifyContent: "space-between", padding: '5px' }}>
                    {item}
                </Typography>

                <Box sx={{ display: 'flex', gap: '20px' }}>
                    <Button onClick={() =>{editFun(ind)}}
                    sx={{ color: 'blue', border: '2px solid black' }}>
                        edit
                    </Button>

                    <Button onClick={() => { deleteFun(ind) }}
                        sx={{ color: 'red', border: '2px solid red' }}>
                        delete
                    </Button>
                </Box>
                
            </Stack>

        </Box>


    )
}

export default TodoCard
