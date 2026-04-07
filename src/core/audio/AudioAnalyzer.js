class AudioAnalyzer {
  constructor(audioContext) {
    this.analyser = audioContext.createAnalyser();

    this.analyser.fftSize = 512; // resolution
    this.bufferLength = this.analyser.frequencyBinCount;

    this.dataArray = new Uint8Array(this.bufferLength);
  }

  connect(source) {
    source.connect(this.analyser);
  }

  getFrequencyData() {
    this.analyser.getByteFrequencyData(this.dataArray);
    return this.dataArray;
  }
}

export default AudioAnalyzer;