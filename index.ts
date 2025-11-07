import express, { Request, Response } from 'express';
const app = express();
app.use(express.json());

interface Task {
  id: number;
  title: string;
  status: string;
}

let tasks: Task[] = [];
let id = 1;

app.get("/tasks", (_: Request, res: Response) => res.json(tasks));

app.post("/tasks", (req: Request, res: Response) => {
  const { title } = req.body;
  const task: Task = { id: id++, title, status: "pending" };
  tasks.push(task);
  res.status(201).json(task);
});

app.put("/tasks/:id", (req: Request, res: Response) => {
  const task = tasks.find(t => t.id == parseInt(req.params.id));
  if (!task) return res.status(404).json({ error: "Not found" });
  task.status = req.body.status || task.status;
  res.json(task);
});

const port = 3000;
app.listen(port, () => console.log(`Running on http://localhost:${port}`));
