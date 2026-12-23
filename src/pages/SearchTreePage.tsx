import { SearchTreeSetupPanel } from "../components/controls/SearchTreeSetupPanel";
import { TreeLessonView } from "../components/structures/TreeLessonView";
import { TreeStats } from "../components/structures/TreeStats";
import { avlTreeCode } from "../data/avlTreeCode";
import type { CodeBundle } from "../data/codeBundle";
import { searchTreeCode } from "../data/searchTreeCode";
import { useSearchTreeVisualizer } from "../hooks/useSearchTreeVisualizer";
import type { SearchTreeKind, SearchTreeOperationId } from "../types/tree";

interface SearchTreePageConfig {
  lessonKey: "binarySearchTree" | "avlTree";
  timeComplexity: string;
  code: Partial<Record<SearchTreeOperationId, CodeBundle>>;
}

const PAGES: Record<SearchTreeKind, SearchTreePageConfig> = {
  bst: {
    lessonKey: "binarySearchTree",
    timeComplexity: "O(log n)–O(n)",
    code: searchTreeCode,
  },
  avl: {
    lessonKey: "avlTree",
    timeComplexity: "O(log n)",
    code: avlTreeCode,
  },
};

/** The lesson about a search tree, plain or balanced: both have the same operations. */
export function SearchTreePage({ kind }: { kind: SearchTreeKind }) {
  const { lessonKey, timeComplexity, code } = PAGES[kind];
  const visualizer = useSearchTreeVisualizer(kind);
  const { lesson, player, operation } = visualizer;

  return (
    <TreeLessonView
      lessonKey={lessonKey}
      player={player}
      code={code[operation]!}
      timeComplexity={timeComplexity}
      spaceComplexity="O(n)"
      panels={
        <TreeStats
          step={player.currentStep}
          idle={visualizer.idle}
          counter={kind === "avl" && operation !== "search" ? "rotations" : "comparisons"}
        />
      }
      setupPanel={
        <SearchTreeSetupPanel
          kind={kind}
          operations={lesson.operations}
          cost={lesson.cost}
          operation={operation}
          values={visualizer.values}
          value={visualizer.value}
          order={visualizer.order}
          canApply={visualizer.canApply}
          onOperationChange={visualizer.setOperation}
          onValueChange={visualizer.setValue}
          onOrderChange={visualizer.setOrder}
          onApply={visualizer.applyResult}
          onSizeChange={visualizer.setSize}
          onRandomize={visualizer.randomize}
          onApplyCustomDataset={visualizer.applyCustomDataset}
        />
      }
    />
  );
}
