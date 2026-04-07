import AudioEngine from "../core/audio/AudioEngine";

export function useAudio() {
  return {
    connectSource: AudioEngine.connectSource.bind(AudioEngine),
    getFrequencyData: AudioEngine.getFrequencyData.bind(AudioEngine),
  };
}