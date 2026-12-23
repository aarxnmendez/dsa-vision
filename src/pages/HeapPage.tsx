import { HeapSetupPanel } from "../components/controls/HeapSetupPanel";
import { HeapArrayPanel } from "../components/structures/HeapArrayPanel";
import { TreeLessonView } from "../components/structures/TreeLessonView";
import { getStepTransitionMs } from "../constants/player";
import { heapCode } from "../data/heapCode";
import { useHeapVisualizer } from "../hooks/useHeapVisualizer";

export function HeapPage() {
  const visualizer = useHeapVisualizer();
  const { player, kind, operation } = visualizer;

  return (
    <TreeLessonView
      lessonKey="heap"
      player={player}
      code={heapCode[kind][operation]}
      timeComplexity="O(log n)"
      spaceComplexity="O(n)"
      panels={
        <HeapArrayPanel
          key={player.sceneKey}
          cells={visualizer.cells}
          capacity={visualizer.capacity}
          comparisons={player.currentStep?.comparisons ?? 0}
          swaps={player.currentStep?.swaps ?? 0}
          stepTransitionMs={getStepTransitionMs(player.speed)}
        />
      }
      setupPanel={
        <HeapSetupPanel
          kind={kind}
          operation={operation}
          values={visualizer.values}
          value={visualizer.value}
          canApply={visualizer.canApply}
          onKindChange={visualizer.setKind}
          onOperationChange={visualizer.setOperation}
          onValueChange={visualizer.setValue}
          onApply={visualizer.applyResult}
          onSizeChange={visualizer.setSize}
          onRandomize={visualizer.randomize}
          onApplyCustomDataset={visualizer.applyCustomDataset}
        />
      }
    />
  );
}
