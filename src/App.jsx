import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import { styled } from '@mui/material/styles';
import { Grid, Paper } from '@mui/material';
import './App.css'

const Square = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

  // content inside square should be dynamic, editable with click into square
  function BingoBoard({ dim }){
    return (
    <Grid container spacing={2} columns={dim}>
      {Array.from({ length: dim * dim }).map((_, index) => (
        <Grid key={index} size={1}>
          <Square>{index + 1}</Square>
        </Grid>
      ))}
    </Grid>
    
  )   
}

function App() {
  const [count, setCount] = useState(0)
  return (
    <>
      <section id="center">
        <BingoBoard dim={3}></BingoBoard>
        
      </section>

      <section id="spacer"></section>
    </>
  )
}

export default App
