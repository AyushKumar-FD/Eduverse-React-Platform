import Lottie from 'lottie-react';
import check from '../../assets/lottie/check.json';
import confetti from '../../assets/lottie/confetti.json';
import pulse from '../../assets/lottie/pulse.json';

const ANIMATIONS = { check, confetti, pulse };

/** Thin wrapper around lottie-react with the three EduVerse micro-animations. */
export default function LottieIcon({ name, size = 40, loop = false, className = '' }) {
  return (
    <Lottie
      animationData={ANIMATIONS[name]}
      loop={loop}
      autoplay
      aria-hidden="true"
      className={className}
      style={{ width: size, height: size }}
      rendererSettings={{ preserveAspectRatio: 'xMidYMid slice' }}
    />
  );
}
