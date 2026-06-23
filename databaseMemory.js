import { randomUUID } from "crypto";

export class DatabaseMemory {
  #videos = new Map(); // Map - como um objeto , Set - sem valores duplicados

  Create(video) {
    // gera um id unico universal aleatorio
    const videoID = randomUUID();
    // Universal unique id
    this.#videos.set(videoID, video);
  }
  Update(id, video) {
    this.#videos.set(id, video);
  }
  Delete(id) {
    this.#videos.delete(id);
  }
  List() {
    return Array.from(this.#videos.entries()).map((videoArray) => {
      const id = videoArray[0];
      const data = videoArray[1];

      return {
        id,
        ...data,
      };
    });
  }
}
