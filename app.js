
//require("dotenv").config();
const expr = require('express');
const app = expr();

app.use(expr.json());    //body parsing

let todos = [
    {id: 1, task: 'Learn Node.js', completed: false},
    {id: 2, task: 'Build Crud api', completed: false}
];

//to list
app.get('/todos/list', (req, res) => {
    res.status(200).json(todos);        //send array(tableau) as a json
}
);

// //create a todo
// app.post('/todos/list', (req, res) =>{
//     const newTodo = {id: todos.length + 1, ...req.body}; // auto id
//     todos.push(newTodo);
//     res.status(201).json(newTodo);
// });

// POST /todos → creation pf todo (task required)
app.post("/todos/list", (req, res) => {
  const { task, completed } = req.body;     //extraire ce qui est dans body

  // Validation
  if (!task) {
    return res.status(400).json({
      error: 'This field "task" is required'
    });
  }

  const newTodo = {
    id: todos.length + 1,
    task,
    completed
  };

  todos.push(newTodo);

  res.status(201).json(newTodo);
});

// patch update
app.patch('/todos/list/:id', (req, res) =>{
    const todo = todos.find((t) => t.id === parseInt(req.params.id)) ;   //array find()
    if(!todo) return res.status(404).json({ message: 'Todo not found'});
    Object.assign(todo, req.body);
    res.status(200).json(todo);
});

// delete remove
app.delete('/todos/list/:id', (req, res) =>{
    const id = parseInt(req.params.id);
    const initiallength = todos.length;
    todos = todos.filter((t) => t.id !== id) ;   //array filter()
    if(todos.length === initiallength) 
        return res.status(404).json({ error: ' Not found'});
    res.status(204).json();
});

// diplay one todo
app.get('/todos/list/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const onetodo = todos.find(t => t.id === id);

    if (!onetodo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.status(200).json(onetodo);        //send array(tableau) as a json
}
);

//filter of only actives
app.get('/todos/active', (req, res) => {
    const activetodo = todos.filter(t => t.completed === true);

    
    if (activetodo.length === 0) {
        res.json({ message: "The list is empty" });
    }  
    else{
        res.status(200).json(activetodo);        //send array(tableau) as a json
}
}
);


// app.use((err, req, res, next) =>{
//     res.status(500).json({error: 'Server error!'});
// });

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`App is listening on port ${port}`);
});

console.log('SERVER STILL RUNNING');