import express from "express"
import postgres from "pg"
import dotenv from 'dotenv';

const { Pool } = postgres
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
})

dotenv.config();

const app = express()
app.use(express.json())
app.use((req, res, next) => {
  const time = new Date().toLocaleString()
  console.log(`[${time}] ${req.method} - ${req.url}`)

  next()
})

app.get("/tasks", async (req, res) => {
  try {
    const result = await pool.query("select * from tasks order by id asc")
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

app.get("/tasks/:id", async (req, res) => {
  const { id } = req.params

  try {
    const result = await pool.query("select * from tasks where id = $1", [id])

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Can not get Task because the data does not exist" })
    }

    res.json(result.rows[0])
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

app.post("/tasks", async (req, res) => {
  const { title, description } = req.body

  if (!title || title.trim().length === 0) {
    return res.status(400).json({ message: "Title is required" })
  }

  try {
    const result = await pool.query(
      "insert into tasks (title, description) values ($1, $2) returning *",
      [title, description]
    )

    res.status(201).json(result.rows[0])
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

app.put("/tasks/:id", async (req, res) => {
  const { id } = req.params
  const { title, description, is_completed } = req.body

  if (!title || title.trim().length === 0) {
    return res.status(400).json({ message: "Title is required" })
  }

  try {
    const result = await pool.query(
      `update tasks set 
        title = $1,
        description = $2,
        is_completed = $3
       where id = $4
       returning *`,
      [title, description, is_completed, id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Can not edit Task because the data does not exist" })
    }

    res.json(result.rows[0])
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

app.delete("/tasks/:id", async (req, res) => {
  const { id } = req.params

  try {
    const result = await pool.query(
      "delete from tasks where id = $1 returning *",
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Can not delete Task because the data does not exist" })
    }

    res.json({ message: "Task deleted successfully", task: result.rows[0] })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
