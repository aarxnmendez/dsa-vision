import { DatasetSetupPanel } from "../components/controls/DatasetSetupPanel";
import { HeapArrayPanel } from "../components/structures/HeapArrayPanel";
import { TreeLessonView } from "../components/structures/TreeLessonView";
import { getStepTransitionMs } from "../constants/player";
import { heapSortCode } from "../data/heapSortCode";
import { usePageMeta } from "../hooks/useAlgorithmExplanation";
import { useHeapSortVisualizer } from "../hooks/useHeapSortVisualizer";
import { TREE_MAX_SIZE, TREE_MIN_SIZE } from "../types/tree";

export function HeapSortPage() {
  const { customInputHint } = usePageMeta("heapSort");
  const visualizer = useHeapSortVisualizer();
  const { player, values } = visualizer;

  return (
    <TreeLessonView
      lessonKey="heapSort"
      player={player}
      code={heapSortCode}
      timeComplexity="O(n log n)"
      spaceComplexity="O(1)"
      panels={
        <HeapArrayPanel
          key={player.sceneKey}
          cells={visualizer.cells}
          capacity={values.length}
          comparisons={player.currentStep?.comparisons ?? 0}
          swaps={player.currentStep?.swaps ?? 0}
          stepTransitionMs={getStepTransitionMs(player.speed)}
        />
      }
      setupPanel={
        <DatasetSetupPanel
          preserveArrayOrder
          sizeMin={TREE_MIN_SIZE}
          sizeMax={TREE_MAX_SIZE}
          arraySize={values.length}
          array={values}
          customInputDescription={customInputHint}
          arrayPlaceholder="64, 25, 12, 22, 11"
          onArraySizeChange={visualizer.setSize}
          onRandomize={visualizer.randomize}
          onApplyCustomDataset={({ array }) => visualizer.applyCustomDataset(array)}
        />
      }
    />
  );
}
