const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');

let mongo;
beforeAll(async () => { mongo = await MongoMemoryServer.create(); await mongoose.connect(mongo.getUri()); });
afterAll(async () => { await mongoose.disconnect(); await mongo.stop(); });

describe('Tasks API', () => {
  let id;
  it('creates a task', async () => {
    const r = await request(app).post('/api/tasks').send({ assignedTo: 'User 1', status: 'Not Started', priority: 'Low', description: 'Hello' });
    expect(r.status).toBe(201);
    id = r.body._id;
  });
  it('rejects task without assignedTo', async () => {
    const r = await request(app).post('/api/tasks').send({ status: 'Not Started', priority: 'Low' });
    expect(r.status).toBe(400);
  });
  it('lists and searches tasks', async () => {
    const r = await request(app).get('/api/tasks?search=hello');
    expect(r.body.total).toBe(1);
  });
  it('updates a task', async () => {
    const r = await request(app).put('/api/tasks/' + id).send({ status: 'Completed' });
    expect(r.body.status).toBe('Completed');
  });
  it('deletes a task', async () => {
    expect((await request(app).delete('/api/tasks/' + id)).status).toBe(200);
    expect((await request(app).delete('/api/tasks/' + id)).status).toBe(404);
  });
});
