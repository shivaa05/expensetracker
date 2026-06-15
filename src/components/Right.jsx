import { Button, FormControl, FormHelperText, Input, InputLabel, Paper, Typography } from '@mui/material';
import React, { useState } from 'react'

const Right = ({expenses , setExpenses}) => {

  const [amount, setAmount] = useState();
  const [title, seTitle] = useState();
  const [date, seDate] = useState();

  const submitHandler = () => {
    if (!amount || !title || !date) return;
    const expense = { amount, title, date }
    setExpenses([...expenses,expense])
  }
  return (
    <Paper
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      <Typography variant="h2" gutterBottom>
        Add new Expense
      </Typography>
      <FormControl>
        <InputLabel htmlFor="title">Title</InputLabel>
        <Input id="title" aria-describedby="my-helper-text" color="primary" value={title} onChange={(e) => seTitle(e.target.value)}  />
      </FormControl>

      <FormControl>
        <InputLabel htmlFor="Amount">Amount</InputLabel>
        <Input id="Amount" aria-describedby="my-helper-text" color="primary" value={amount} onChange={(e)=>setAmount(e.target.value)}/>
      </FormControl>

      <FormControl>
        <InputLabel htmlFor="Date">Amount</InputLabel>
        <Input
          id="Date"
          type="date"
          aria-describedby="my-helper-text"
          color="primary"
          value={date}
          onChange={(e)=>seDate(e.target.value)}
        />
      </FormControl>

      <Button onClick={submitHandler} variant="contained">Add Expense</Button>
    </Paper>
  );
}

export default Right