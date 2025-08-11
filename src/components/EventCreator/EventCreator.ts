import MyEvent from './MyEvent';

class EventCreator<T, R extends (eventArgs: T) => void> {
  events: {
    [key: string]: MyEvent<R>;
  };

  constructor() {
    this.events = {};
  }

  registerEvent(eventName: string) {
    const event = new MyEvent<R>(eventName);
    this.events[eventName] = event;
  }

  dispatchEvent(eventName: string, eventArgs: T) {
    const event = this.events[eventName];
    if (event) {
      event.callbacks.forEach((callback) => {
        callback(eventArgs);
      });
    }
  }

  addEventListener(eventName: string, callback: R) {
    const event = this.events[eventName];
    if (event) {
      event.registerCallback(callback);
    }
  }
}

export default EventCreator;