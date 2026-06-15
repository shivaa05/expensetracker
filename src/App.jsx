import { Paper, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react'
import Body from './components/Body';

const App = () => {
  const [expenses, setExpenses] = useState([]);
  // useEffect(() => {
  //   console.log(expenses);
  // },[expenses])
  return (
    <Paper sx={{padding:10}}>
      <Typography variant="h2" gutterBottom sx={{textAlign:"center",paddingBottom:5}}>
        Expense tracker
      </Typography>

      <Body expenses={expenses} setExpenses={setExpenses} />
    </Paper>
  );
}

export default App