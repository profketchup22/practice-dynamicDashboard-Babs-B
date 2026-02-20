import React from "react";

const DynamicDashboard = () => {
  const userName = "Babsy";
  const isPremiumUser = true;

    const tasks = [
    { taskName: "Pick up niece from school", completed: true },
    { taskName: "Take her to pick out her favorite candy", completed: true },
    { taskName: "Go to the park and play on the playground", completed: false }
  ];

     const completedTasks = tasks.filter(task => task.completed).length;
     const incompleteTasks = tasks.filter(task => !task.completed).length;

  return (
    <div>
            <h1>Hello, {userName}!</h1>

            <p>{new Date().toLocaleDateString()}</p>


            {isPremiumUser ? (
        <p>Thanks for your premium membership!</p>
      ) : (
        <p>Please upgrade to premium!</p>
      )}


      <ul>
        {tasks.map((task, index) => (
          <li
            key={index}
            style={{ color: task.completed ? "green" : "red" }}
          >
            {task.taskName} {task.completed ? "✅" : "❌"}
          </li>
        ))}
      </ul>
           
            <p>Completed Tasks: {completedTasks}</p>
            <p>Incompleted Tasks: {incompleteTasks}</p>

    </div>
  );
};

export default DynamicDashboard;