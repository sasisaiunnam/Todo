import { Box, TextField, Grid, Button, Typography } from '@mui/material'
import React, { useState } from 'react'

function Edit({editData,updateList}) {
const [data,setData] = useState(editData)

const submit =(event) =>{
    event.preventDefault();
    updateList(data)
}

    return (
        <Box sx={{
            position: 'absolute',
            top:'0px',
            left:'0px',
            zIndex: '10',
            // opacity: '1.5',
            // backgroundColor: 'lightgrey',
            height: '100vh',
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            gap: '10px',
            border: '10px solid black',
            backdropFilter: 'blur(10px)'




        }}>


            <Grid component='form'
                container
                spacing={2}
                sx={{
                    border: '2px solid black', width: '500px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: 'white',
                    padding: '20px',
                    
                }}
                onSubmit={submit}
            >


                <Grid
                    size={12} >
                    <Typography
                        sx={{ textAlign: 'center',mb:'3px' }}
                        >
                        Enter the Edit
                    </Typography>

                    <TextField
                        variant="outlined"
                        sx={{width:'100%'}}
                        value={data}
                        onChange={(e) =>setData(e.target.value)}
                        
                    />
                </Grid>


                <Grid
                    size={12}
                    sx={{ alignContent: 'center', }} >

               
                    <Button variant="outlined"
                        type='submit'
                        
                        sx={{width:'100%'}} >
                   
                        Add
                    </Button></Grid>
            </Grid>
        </Box>
    )
}

export default Edit
