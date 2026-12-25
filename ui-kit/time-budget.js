"use strict";
// Minute estimates are positive integers. Only the host app knows what completing a task means.
class RelayBudget {
  constructor(tasks, minutes = 5) {
    if (
      !tasks.every((task) => Number.isSafeInteger(task.minutes) && task.minutes > 0) ||
      new Set(tasks.map((task) => task.id)).size !== tasks.length
    ) {
      throw new TypeError("Use unique task IDs and positive whole minutes.");
    }
    this.tasks = tasks;
    this.reset(minutes);
  }
  reset(minutes) {
    if (!Number.isSafeInteger(minutes) || minutes < 0) throw new RangeError("Invalid time window");
    this.minutes = minutes;
    this.done = [];
  }
  get remaining() {
    return this.minutes - this.done.reduce((sum, item) => sum + item.minutes, 0);
  }
  get available() {
    const left = this.remaining;
    return this.tasks.filter((task) => task.minutes <= left && !this.done.includes(task));
  }
  complete(id) {
    const task = this.available.find((item) => item.id === id);
    if (!task) return false;
    this.done.push(task);
    return true;
  }
  undo() {
    return this.done.pop();
  }
}
