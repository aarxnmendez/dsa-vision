interface VisualizerIdleStatusProps {
  message: string;
}

/** Narration before the first step: how to start the lesson. */
export function VisualizerIdleStatus({ message }: VisualizerIdleStatusProps) {
  return (
    <p className="text-sm leading-relaxed sm:mt-2.5 short:mt-2.5 text-on-surface-variant">{message}</p>
  );
}
