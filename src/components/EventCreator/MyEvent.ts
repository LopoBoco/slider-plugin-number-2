class MyEvent<T> {
  name: string;

  callbacks: Array<T>;

  constructor(name: string) {
    this.name = name;
    this.callbacks = [];
  }

  registerCallback(callback: T) {
    this.callbacks.push(callback);
  }
}

export default MyEvent;