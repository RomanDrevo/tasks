import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import type { Task, TaskStatus } from './types'

export const app = express()

app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

let tasks: Task[] = [
    { id: '1', title: 'First', description: 'demo', status: 'pending', createdAt: new Date().toISOString() },
    { id: '2', title: 'Second', status: 'done', createdAt: new Date(Date.now() - 864e5).toISOString() },
]

const TOKEN = 'mock-token'

app.post('/api/login', (req, res) => {
    const { email } = req.body || {}
    res.json({ token: TOKEN, user: { id: 'u1', email: email || 'test@example.com' } })
})

function authRequired(req: express.Request, res: express.Response, next: express.NextFunction) {
    const header = req.header('Authorization') ?? ''
    if (header === `Bearer ${TOKEN}`) return next()
    return res.status(401).json({ error: 'Unauthorized' })
}

app.get('/api/tasks', authRequired, (_req, res) => res.json(tasks))

app.get('/api/tasks/:id', authRequired, (req, res) => {
    const t = tasks.find(x => x.id === req.params.id)
    if (!t) return res.status(404).json({ error: 'Not found' })
    res.json(t)
})

app.post('/api/tasks', authRequired, (req, res) => {
    const { title, description, status } = req.body as { title?: string; description?: string; status?: TaskStatus }
    if (!title?.trim()) return res.status(400).json({ error: 'Title is required' })
    const t: Task = {
        id: String(Date.now()),
        title: title.trim(),
        description: description?.trim() || undefined,
        status: status === 'done' ? 'done' : 'pending',
        createdAt: new Date().toISOString(),
    }
    tasks = [t, ...tasks]
    res.status(201).json(t)
})

app.put('/api/tasks/:id', authRequired, (req, res) => {
    const { id } = req.params
    let found = false
    tasks = tasks.map(t => {
        if (t.id !== id) return t
        found = true
        return {
            ...t,
            title: typeof req.body.title === 'string' && req.body.title.trim() ? req.body.title.trim() : t.title,
            description: typeof req.body.description === 'string' ? (req.body.description.trim() || undefined) : t.description,
            status: req.body.status === 'done' ? 'done' : req.body.status === 'pending' ? 'pending' : t.status,
        }
    })
    if (!found) return res.status(404).json({ error: 'Not found' })
    res.json(tasks.find(t => t.id === id))
})

app.delete('/api/tasks/:id', authRequired, (req, res) => {
    const before = tasks.length
    tasks = tasks.filter(t => t.id !== req.params.id)
    if (tasks.length === before) return res.status(404).json({ error: 'Not found' })
    res.status(204).end()
})
