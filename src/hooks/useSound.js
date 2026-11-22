import { useEffect, useState } from "react";
import { isSoundOn, onSoundChange, setSoundOn } from "../lib/sound";

export default function useSound() {
  const [on, setOn] = useState(isSoundOn);
  useEffect(() => onSoundChange(setOn), []);
  return { on, toggle: () => setSoundOn(!on) };
}
