type Task = () => Promise<void>

class ImageQueue {
  private queue: Task[] = []
  private running = false

  add(task: Task) {
    this.queue.push(task)
    this.run()
  }

  private async run() {
    if (this.running) return
    this.running = true

    while (this.queue.length) {
      const task = this.queue.shift()
      if (!task) continue

      try {
        await task()
      } catch (e) {
        console.error('Queue task failed', e)
      }
    }

    this.running = false
  }
}

export const imageQueue = new ImageQueue()
