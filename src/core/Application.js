import EventEmitter from 'events';
import { LibraryFacade } from './LibraryFacade.js';

export class Application {
  constructor(config = {}) {
    this.config = config;
    this.eventEmitter = new EventEmitter();
    this.library = new LibraryFacade(this.eventEmitter);
  }

  getLibrary() {
    return this.library;
  }

  getEventEmitter() {
    return this.eventEmitter;
  }

  start() {
    console.log('Library Management System initialized');
    return this.library;
  }
}
