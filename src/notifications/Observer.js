class Observer {
  update() {
    throw new Error('update method must be implemented');
  }
}

module.exports = Observer;
