import { useTranslation } from "react-i18next";
import { DatasetSetupPanel } from "../components/controls/DatasetSetupPanel";
import { OperationChoice } from "../components/controls/OperationChoice";
import { ChipPanel, ChipPanels } from "../components/structures/ChipPanel";
import { TreeLessonView } from "../components/structures/TreeLessonView";
import { treeTraversalCode } from "../data/treeTraversalCode";
import { useTraversalVisualizer } from "../hooks/useTraversalVisualizer";
import { TREE_MAX_SIZE, TREE_MIN_SIZE, type TraversalOrder } from "../types/tree";

const ORDERS: readonly TraversalOrder[] = ["inorder", "preorder", "postorder", "level"];

export function TreeTraversalsPage() {
  const { t } = useTranslation("structures");
  const visualizer = useTraversalVisualizer();
  const { order, player, values } = visualizer;
  const step = player.currentStep;

  return (
    <TreeLessonView
      lessonKey="treeTraversals"
      player={player}
      code={treeTraversalCode[order]}
      timeComplexity="O(n)"
      spaceComplexity={order === "level" ? "O(n)" : "O(h)"}
      panels={
        <ChipPanels>
          <ChipPanel
            title={t(order === "level" ? "graph.structure.queue" : "graph.structure.callStack")}
            items={step?.structure ?? []}
            emptyLabel={t("graph.empty")}
          />
          <ChipPanel
            title={t("graph.output.visitOrder")}
            items={(step?.output ?? []).map((label) => ({ label, tone: "done" }))}
            emptyLabel={t("graph.emptyOutput")}
          />
        </ChipPanels>
      }
      setupPanel={
        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border-2 border-surface-variant bg-surface-container-lowest p-3">
            <OperationChoice
              label={t("tree.traversal.title")}
              value={order}
              options={ORDERS.map((id) => ({
                id,
                label: t(`tree.traversal.${id}`),
                note: t(`tree.traversal.rule.${id}`),
              }))}
              onChange={visualizer.setOrder}
            />
          </div>
          <DatasetSetupPanel
            embedded
            preserveArrayOrder
            sizeLabel={t("tree.size")}
            sizeMin={TREE_MIN_SIZE}
            sizeMax={TREE_MAX_SIZE}
            arraySize={values.length}
            array={values}
            customInputDescription={t("tree.customInputDescription")}
            arrayPlaceholder="50, 30, 70, 20, 40"
            onArraySizeChange={visualizer.setSize}
            onRandomize={visualizer.randomize}
            onApplyCustomDataset={({ array }) => visualizer.applyCustomDataset(array)}
          />
        </div>
      }
    />
  );
}
