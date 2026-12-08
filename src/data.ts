export type Tone = "Joking" | "Showing off" | "Sarcastic" | "Serious" | "Annoyed" | "Unsure";

export interface ToneLine {
  speaker: string;
  text: string;
  tone: Tone;
  conf: number; // 0 to 100, simulated
  cues: string;
}

// SIMULATED examples for the preview section. Not real model output.
export const SAMPLE: ToneLine[] = [
  { speaker: "Friend", text: "Nice haircut. Did you lose a bet?", tone: "Joking", conf: 82, cues: "Smile, light playful pitch, teasing words." },
  { speaker: "Manager", text: "Sure, take your time.", tone: "Unsure", conf: 41, cues: "Words sound relaxed but the voice is flat. The signals disagree, so we do not guess." },
  { speaker: "Classmate", text: "Oh, I only topped the whole class.", tone: "Showing off", conf: 68, cues: "Stress on the word 'only', proud pace, pause before the end." },
  { speaker: "Colleague", text: "Great plan. Really.", tone: "Sarcastic", conf: 74, cues: "Flat pitch and slow pace. The words say yes, the voice says no." },
  { speaker: "Senior", text: "We need this report by tonight.", tone: "Serious", conf: 88, cues: "Steady voice, direct gaze, no smile." },
];
