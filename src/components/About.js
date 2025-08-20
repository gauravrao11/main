// // import React from 'react'

// // const about = () => {
// //   return (
// //     <div>
// //       <div>
// //         <h1>Shop</h1>

        
// //       </div>
// //     </div>
// //   )
// // }

// // export default about


// import React, { useState } from "react";

// function SimpleTodo() {
//   const [input, setInput] = useState("");
//   const [todos, setTodos] = useState([]);

//   const handleAdd = () => {
//     if (input.trim() === "") return;
//     setTodos([...todos, input]);
//     setInput("");
//   };

//   return (
//     <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
//       <h2>📝 Todo List</h2>

//       <input
//         type="text"
//         placeholder="Enter a task"
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//         style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
//       />

//       <button onClick={handleAdd} style={{ padding: "8px", width: "100%" }}>
//         ➕ Add
//       </button>

//       <ul style={{ marginTop: "20px", paddingLeft: "20px" }}>
//         {todos.map((todo, index) => (
//           <li key={index} style={{ marginBottom: "8px" }}>
//             {todo}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default SimpleTodo;




// import React, { useState } from "react";

// function SimpleTodo() {
//   const [input, setInput] = useState("");
//   const [todos, setTodos] = useState([]);

//   const handleAdd = () => {
//     if (input.trim() === "") return;
//     setTodos([...todos, input]);
//     setInput("");
//   };

//   return (
//     <div style={{ padding: "20px", maxWidth: "400px", margin: "auto", backgroundColor:'red',color:'white'}}>
//       <h2>todo list</h2>

//       <input
//         type="text"
//         placeholder="clik  work"
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//         style={{ padding: "12px", width: "350px", marginBottom: "11px" }}
//       />

//       <button onClick={handleAdd} style={{ padding: "9n px", width: "350px" }}>
//          click sum
//       </button>

//       <ol style={{ marginTop: "40px", paddingLeft: "30px" }}>
//         {todos.map((todo, index) => (
//           <li key={index} style={{ marginBottom: "142px" }}>
//             {todo}
//           </li>
//         ))}
//       </ol>
//     </div>
//   );
// }

// export default SimpleTodo;


import React, { useEffect, useState } from "react";

const Apis = () => {
  const [datas, setdata] = useState([]);

  const getdata = () => {
    try {
      fetch("https://jsonplaceholder.typicode.com/todos")
        .then((response) => response.json())
        .then((data) => setdata(data))
        .catch(() => {
          console.log("sdf");
        });
    } catch (error) {
      console.log("error in this code", error);
    }
  };

  console.log(datas);

  useEffect(() => {
    getdata();
  }, []);

  return (
    <div>
      {datas?.map((d) => {
        return (
          <>
            <h1>{d.userId}</h1>
            <h1>{d.title}</h1>
            <h1>{d.completed}</h1>
          </>
        );
      })}
    </div>
  );
};

export default Apis;