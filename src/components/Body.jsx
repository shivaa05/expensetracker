import { Grid, Paper } from '@mui/material';
import React from 'react'
import Left from './Left';
import Right from './Right';

const Body = ({expenses,setExpenses}) => {
  return (
    <>
      <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
        <Grid size={6}>
          <Left expenses={expenses} setExpenses={setExpenses} />
        </Grid>
        <Grid size={6}>
          <Right expenses={expenses}  setExpenses={setExpenses} />
        </Grid>
      </Grid>
    </>
  );
}

export default Body