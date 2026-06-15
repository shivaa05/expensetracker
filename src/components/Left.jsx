import { Box, List, ListItem, Paper, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";

const Left = ({ expenses,setExpenses }) => {
  const deleteHandler = (id) => {
    const newExpense = expenses.filter((exp) => exp.id != id)
    setExpenses(newExpense)
  }
  // const [total, setTotal] = useState(0);

  let newTotal = expenses.reduce((exp,newTotal) => {
    newTotal += parseInt(exp.amount);
  },0)
  // useEffect(() => {
  //   expenses.map(exp => newTotal += parseInt(exp.amount));
  //   // setTotal(newTotal);
  // },[expenses])
  return (
    <Paper elevation={1}>
      <List sx={{ width: "100%", maxWidth: 360, bgcolor: "background.paper" }}>
        <ListItem sx={{ width: "100%", bgcolor:"blue" }}>
          <Box sx={{ padding: 2, width: "100%", display:"flex", flexDirection:"column" }}>
            <Box>Total Expense</Box>
            <Box>Rs {newTotal}</Box>
          </Box>
        </ListItem>

        <Paper>
          <Typography variant="h5" gutterBottom>
            All Expenses
          </Typography>
          {expenses.map((exp, ind) => (
            <ListItem sx={{ width: "100%" }} key={ind}>
              <Box sx={{ padding: 2, width: "100%" }}>
                <Box>{exp.title}</Box>
                <Box>Rs. {exp.date}</Box>
              </Box>

              <Box sx={{
                display: "flex", gap:"5px"
              }}>
                <Box>{exp.amount}</Box>
                <Box onClick={()=>deleteHandler(exp.id)} >Delete</Box>
              </Box>
            </ListItem>
          ))}
        </Paper>
      </List>
    </Paper>
  );
};

export default Left;
