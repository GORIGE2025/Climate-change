// Web Speech API Narrator for Telugu & English

class SpeechNarrator {
  public enabled: boolean = true;
  private synth: SpeechSynthesis | null = null;
  private voices: SpeechSynthesisVoice[] = [];

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
      this.loadVoices();
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  private loadVoices() {
    if (this.synth) {
      this.voices = this.synth.getVoices();
    }
  }

  speak(text: string, isTelugu: boolean = true) {
    if (!this.enabled || !this.synth) return;

    try {
      this.synth.cancel(); // Stop ongoing speech

      const utterance = new SpeechSynthesisUtterance(text);
      this.loadVoices();

      if (isTelugu) {
        const teVoice = this.voices.find(v => v.lang.toLowerCase().includes('te') || v.lang.toLowerCase().includes('telugu'));
        if (teVoice) {
          utterance.voice = teVoice;
        } else {
          const inVoice = this.voices.find(v => v.lang.toLowerCase().includes('en-in') || v.lang.toLowerCase().includes('hi'));
          if (inVoice) utterance.voice = inVoice;
        }
        utterance.lang = teVoice ? teVoice.lang : 'te-IN';
      } else {
        const enVoice = this.voices.find(v => v.lang.toLowerCase().startsWith('en'));
        if (enVoice) utterance.voice = enVoice;
        utterance.lang = 'en-US';
      }

      utterance.rate = 0.95;
      utterance.pitch = 1.0;

      this.synth.speak(utterance);
    } catch {
      // Speech not supported or blocked
    }
  }

  cancel() {
    if (this.synth) {
      this.synth.cancel();
    }
  }
}

export const speechNarrator = new SpeechNarrator();
