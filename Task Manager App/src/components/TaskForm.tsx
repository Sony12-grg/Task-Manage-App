import { Input, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { TextField } from "@mui/material";
import { Button } from "@mui/material";
import React from "react";

function TaskForm() {
  const [inputvalue, setInputValue] = React.useState("");
  const [taskList, setTaskList] = React.useState([]);
  const InputHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };
  //For store:
  const addTask = () => {
    const newTask = {
      id: Date.now(),
      title: inputvalue,
      completed: false,
    };
    setTaskList([...taskList, newTask]);
    setInputValue("");
  };
  const deleteTask = (id: any) => {
    setTaskList(taskList.filter((task) => task.id !== id));
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          width: "100%",
          maxWidth: "300px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "20px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          margin: " 100px auto",
        }}
      >
        <Typography
          variant="h1"
          sx={{
            fontSize: "20px",
            fontWeight: "bold",
            textAlign: "center",
            color: "#1114d1",
            marginTop: "20px",
            marginBottom: "20px",
          }}
        >
          DAILY TASK MANAGEMENT
        </Typography>
        <Typography variant="body1" sx={{ textAlign: "center" }}>
          Add Daily Routine Task:{" "}
        </Typography>
        <TextField
          id="outline-basic"
          label="task"
          variant="outlined"
          value={inputvalue}
          onChange={InputHandler}
        />
        <Button variant="contained" sx={{ width: "100%" }} onClick={addTask}>
          ADD TASK
        </Button>
      </Box>

      {taskList.map((task) => (
        <div key={task.id}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
              justifyContent: "center",
              marginBottom: "20px",
            }}
          >
            <Typography>{task.title}</Typography>
            <Input type="checkbox" />
            <Button
              variant="contained"
              color="error"
              onClick={() => deleteTask(task.id)}
              sx={{ marginBottom: "20px" }}
            >
              DELETE
            </Button>
          </Box>
        </div>
      ))}
    </>
  );
}
export default TaskForm;
