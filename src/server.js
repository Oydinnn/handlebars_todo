import express from "express";
import { config } from "dotenv";
import { engine } from "express-handlebars";
import pool from "./db/config.js";
config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.engine("hbs", engine({ extname: "hbs", defaultLayout: false }));
app.set("view engine", "hbs");

// get
app.get("/todos", async (req, res) => {
  const result = await pool.query("SELECT * FROM todo");
  const todos = result.rows;

  res.render("home", { 
    title: "All todos", 
    todos                  
  });
});

// post
app.post("/todos", async (req, res) => {
  const { title } = req.body;
  console.log(title);
  await pool.query("INSERT INTO todo (title, completed) VALUES ($1, $2)", [
    title,
    false,
  ]);
  res.redirect("/todos");
});

// update
app.post('/todos/:id/edit', async(req, res) =>{
  const { id } = req.params
  const { title } = req.body

  await pool.query('update todo set title = $1 where id = $2', [title, id])
  res.redirect('/todos')
})


// delete
app.post('/todos/:id/delete', async(req, res) =>{
  const { id } = req.params
  await pool.query('DELETE from todo where id = $1',[id])
  res.redirect('/todos')
})

app.listen(process.env.PORT, () => console.log("Server is running"));
