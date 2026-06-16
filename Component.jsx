import { Facebook, Instagram, LinkedIn, Twitter, WhatsApp, YouTube } from '@mui/icons-material'
import { Autocomplete, Container, Grid, IconButton, Stack, TextField } from '@mui/material'
import React, { useEffect, useState } from 'react'


export default function Component() {
    const formdata=[
      {id:1,name:"ramesh",age:"30",country:"india",state:"tamil nadu",city:"coimbatore"},
      {id:2,name:"suresh",age:"25",country:"india",state:"Kerala ",city:"Palakad"},
      {id:3,name:"gopal",age:"29",country:"india",state:"tamil nadu",city:"Chennai"},
      {id:1,name:"ravi",age:"32",country:"india",state:"tamil nadu",city:"Madurai"}
    ]
      
   
  return (
    
    <Container sx={{bgcolor:"gray"}}>
        <h2 style={{color:"white", padding:"20px"}}>Fill the Form</h2>
        
    <Grid container rowSpacing={1} columnSpacing={{xs:1,sm:2,md:3}}
        sx={{bgcolor:"lightskyblue", padding:"20px", gap:"20px"}}>
     
     <Grid item size={6} xs={12} sm={6}>
     <Autocomplete disablePortal
     options={formdata}
     getOptionLabel={(option)=>option.name}
    renderInput={(params)=>(<TextField {...params} label="Select Name"/>)}
    />
    </Grid>
    <Grid item size={3} xs={12} sm={6}>
     <Autocomplete disablePortal 
     options={formdata}
    getOptionLabel={(option)=>option.age} 
    renderInput={(params)=>(<TextField {...params} label="select age"/>)}
    /></Grid>
    <Grid item size={6} xs={12} sm={6}>
    <Autocomplete disablePortal options={formdata}
    getOptionLabel={(option)=>option.country}
    renderInput={(params)=>(<TextField {...params} label="country"/>)}
      />
      </Grid>
    <Grid item size={6} xs={12} sm={6}>
      <Autocomplete disablePortal options={formdata}
    getOptionLabel={(option)=>option.state}
        renderInput={(params)=>(<TextField {...params} label="state"/>)}
      />
    </Grid>

    <Grid item size={6} xs={12} sm={6}>
      <Autocomplete disablePortal options={formdata}
    getOptionLabel={(option)=>option.city}
   
    renderInput={(params)=>(<TextField {...params} label="city"/>)}
      />
    </Grid>
      <Stack spacing={2} direction={'row'} 
      sx={{ justifyContent:"center",alignItems:"center"}}> 
        <IconButton href="https://facebook.com">
          <Facebook color="primary"/>
        </IconButton>
         <IconButton href='https://www.instagram.com/'>
          <Instagram color="primary"/>
        </IconButton>
         <IconButton href='https://www.linkedin.com/'>
          <LinkedIn color='info'/>
        </IconButton>
         <IconButton href='https://www.linkedin.com/'>
          <Twitter color="primary"/>
        </IconButton>
         <IconButton href='https://www.youtube.com/'>
          <YouTube color='error'/>
        </IconButton>
         <IconButton href='https://web.whatsapp.com/'> 
          <WhatsApp color="primary"/>
        </IconButton>
      </Stack>
      </Grid >
    </Container>
    
  )
}
