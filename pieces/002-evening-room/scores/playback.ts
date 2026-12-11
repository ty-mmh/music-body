// pieces/002-evening-room/scores/playback.ts
// Working copy on Rin's VM (not the owner's repository).
// Mirrors the shape of 001-two-tones/scores/playback.ts.

import type { Piece } from "../../../../engine/types";

export const playback: Piece = {
  id: "002-evening-room",
  title: "Evening Room",
  bpm: 60,
  meter: "4/4",
  description:
    "A minimal piece: a low tone stays put like a room while three tones pass through it, and the second ending note arrives slightly late.",
  concept: [
    "低い音が部屋として置かれる",
    "三音が通り過ぎる",
    "解決しないまま保留される",
    "2回目だけ終端が少し遅れる",
  ],
  loop: {
    enabled: true,
    start: "0:0:0",
    end: "2:0:0",
  },
  tracks: [
    {
      id: "room",
      name: "Room anchor",
      instrument: "basic-synth",
      volume: -12,
      pan: -0.3,
      events: [
        {
          type: "note",
          time: "0:0:0",
          note: "C3",
          dur: "2n",
          velocity: 0.6,
        },
        {
          type: "note",
          time: "1:0:0",
          note: "C3",
          dur: "2n",
          velocity: 0.6,
        },
      ],
    },
    {
      id: "main",
      name: "Main motif",
      instrument: "basic-synth",
      volume: -6,
      pan: 0.2,
      events: [
        {
          type: "note",
          time: "0:0:0",
          note: "C4",
          dur: "8n",
          velocity: 0.85,
        },
        {
          type: "note",
          time: "0:1:0",
          note: "E4",
          dur: "8n",
          velocity: 0.8,
        },
        {
          type: "note",
          time: "0:2:0",
          note: "G4",
          dur: "4n",
          velocity: 0.72,
        },
        {
          type: "rest",
          time: "0:3:0",
          dur: "2n",
        },
        {
          type: "note",
          time: "1:0:0",
          note: "C4",
          dur: "8n",
          velocity: 0.85,
        },
        {
          type: "note",
          time: "1:1:0",
          note: "E4",
          dur: "8n",
          velocity: 0.8,
        },
        {
          type: "note",
          time: "1:2:2",
          note: "G4",
          dur: "4n",
          velocity: 0.72,
        },
        {
          type: "rest",
          time: "1:3:2",
          dur: "2n",
        },
      ],
    },
  ],
};

export default playback;
