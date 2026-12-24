/**
 * Repository port + in-memory adapter.
 * Swap this adapter for PostgreSQL / SQLite without touching services.
 * Values are deep-cloned in and out so callers cannot mutate stored state.
 */
export interface Repository<T extends { readonly id: string }> {
  save(item: T): T;
  getById(id: string): T | undefined;
  list(): T[];
  delete(id: string): boolean;
}

export class InMemoryRepository<T extends { readonly id: string }> implements Repository<T> {
  readonly #items = new Map<string, T>();

  save(item: T): T {
    this.#items.set(item.id, structuredClone(item));
    return structuredClone(item);
  }

  getById(id: string): T | undefined {
    const item = this.#items.get(id);
    return item ? structuredClone(item) : undefined;
  }

  list(): T[] {
    return [...this.#items.values()].map((item) => structuredClone(item));
  }

  delete(id: string): boolean {
    return this.#items.delete(id);
  }
}
