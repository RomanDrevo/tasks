import request from 'supertest'
import { app } from '../../app'
import { describe, it, expect } from 'vitest'

async function loginAndGetToken() {
    const res = await request(app).post('/api/login').send({ email: 'me@example.com', password: '123' })
    expect(res.status).toBe(200)
    expect(res.body.token).toBeTruthy()
    return res.body.token as string
}

describe('API basics', () => {
    it('returns 401 for /tasks without auth', async () => {
        const res = await request(app).get('/api/tasks')
        expect(res.status).toBe(401)
        expect(res.body).toEqual({ error: 'Unauthorized' })
    })

    it('login -> list -> create -> get -> update -> delete', async () => {
        const token = await loginAndGetToken()
        const auth = { Authorization: `Bearer ${token}` }

        // LIST
        const list1 = await request(app).get('/api/tasks').set(auth)
        expect(list1.status).toBe(200)
        const initialCount = (list1.body as any[]).length

        // CREATE
        const create = await request(app).post('/api/tasks').set(auth).send({ title: 'New Task', description: 'demo' })
        expect(create.status).toBe(201)
        expect(create.body).toMatchObject({ title: 'New Task', status: 'pending' })
        const id = create.body.id as string

        // GET
        const get = await request(app).get(`/api/tasks/${id}`).set(auth)
        expect(get.status).toBe(200)
        expect(get.body.id).toBe(id)

        // UPDATE
        const update = await request(app).put(`/api/tasks/${id}`).set(auth).send({ status: 'done', title: 'Updated' })
        expect(update.status).toBe(200)
        expect(update.body).toMatchObject({ id, status: 'done', title: 'Updated' })

        // DELETE
        const del = await request(app).delete(`/api/tasks/${id}`).set(auth)
        expect(del.status).toBe(204)

        // LIST again
        const list2 = await request(app).get('/api/tasks').set(auth)
        expect((list2.body as any[]).length).toBe(initialCount)
    })

    it('create validation: requires title', async () => {
        const token = await loginAndGetToken()
        const res = await request(app).post('/api/tasks').set({ Authorization: `Bearer ${token}` }).send({ title: '   ' })
        expect(res.status).toBe(400)
        expect(res.body).toEqual({ error: 'Title is required' })
    })
})
