import AudioAnalyzer from "./AudioAnalyzer";

class AudioEngine {
  constructor() {
    this.audioContext =
      new (window.AudioContext || window.webkitAudioContext)();

    this.analyzer = new AudioAnalyzer(this.audioContext);
  }

  connectSource(source) {
    if (!source) return;

    this.analyzer.connect(source);

    source.connect(this.audioContext.destination);
  }

  getFrequencyData() {
    return this.analyzer.getFrequencyData();
  }
}

export default new AudioEngine();