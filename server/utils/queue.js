export class AsyncQueue {
  constructor() {
    this.queue = [];
    this.isProcessing = false;
  }

  async add(taskFn) {
    return new Promise((resolve, reject) => {
      this.queue.push(async () => {
        try {
          const result = await taskFn();
          resolve(result);
        } catch (error) {
          reject(error);
        }
      });

      console.log(`[Queue] Task added. Queue length: ${this.queue.length}`);
      this.process();
    });
  }

  async process() {
    if (this.isProcessing || this.queue.length === 0) {
      return;
    }

    this.isProcessing = true;
    
    while (this.queue.length > 0) {
      const task = this.queue.shift();
      console.log(`[Queue] Processing task. Remaining: ${this.queue.length}`);
      
      try {
        await task();
      } catch (error) {
        console.error(`[Queue] Task execution error:`, error);
      }
    }

    this.isProcessing = false;
    console.log('[Queue] All tasks processed. Queue is empty.');
  }
}

// Export a singleton instance to be used across the application
export const analysisQueue = new AsyncQueue();
