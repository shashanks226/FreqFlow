class BeatDetector {
  constructor() {
    this.threshold = 140; // sensitivity
    this.decay = 0.95;
    this.lastBeat = 0;
  }

  detect(data) {
    let sum = 0;

    for (let i = 0; i < data.length; i++) {
      sum += data[i];
    }

    const avg = sum / data.length;

    // beat condition
    if (avg > this.threshold && Date.now() - this.lastBeat > 200) {
      this.lastBeat = Date.now();
      return true;
    }

    return false;
  }
}

export default new BeatDetector();