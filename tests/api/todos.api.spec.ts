import { test, expect } from '../../src/fixtures/test-fixtures.js';

test.describe('Todo API @api @intermediate', () => {
  test('create, list, and delete isolated test data', async ({ todoClient }) => {
    const title = `learn-agentic-playwright-${Date.now()}`;
    const createResponse = await todoClient.create(title);
    expect(createResponse.status()).toBe(201);
    const created = await createResponse.json() as { id: string; title: string };

    try {
      const todos = await todoClient.list();
      expect(todos).toContainEqual(expect.objectContaining({ id: created.id, title }));
    } finally {
      const deleteResponse = await todoClient.delete(created.id);
      expect(deleteResponse.status()).toBe(204);
    }
  });

  test('rejects an empty title', async ({ todoClient }) => {
    const response = await todoClient.create('');
    expect(response.status()).toBe(400);
    expect(await response.json()).toEqual({ error: 'title is required' });
  });
});
