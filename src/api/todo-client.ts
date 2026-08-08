import type { APIRequestContext, APIResponse } from '@playwright/test';

export interface Todo { id: string; title: string; completed: boolean }

export class TodoClient {
  constructor(private readonly request: APIRequestContext) {}

  async list(): Promise<Todo[]> {
    const response = await this.request.get('/api/todos');
    if (!response.ok()) throw new Error(`Unexpected status ${response.status()} while listing todos.`);
    return response.json() as Promise<Todo[]>;
  }

  create(title: string): Promise<APIResponse> { return this.request.post('/api/todos', { data: { title } }); }
  delete(id: string): Promise<APIResponse> { return this.request.delete(`/api/todos/${id}`); }
}
