export interface EventBus {
  publish<T>(event: T): void;
}


type Handler<T> = (event: T) => void;

export class SimpleEventBus implements EventBus {
  private handlers: Map<string, Handler<any>[]> = new Map();

  on<T>(eventName: string, handler: Handler<T>) {
    if (!this.handlers.has(eventName)) this.handlers.set(eventName, []);
    this.handlers.get(eventName)!.push(handler);
  }

  publish<T>(event: T) {
    const eventName = (event as any).constructor.name;
    const handlers = this.handlers.get(eventName) || [];
    handlers.forEach(h => h(event));
  }

}
