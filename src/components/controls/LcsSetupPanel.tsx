import { useTranslation } from "react-i18next";
import { LCS_MAX_LETTERS, LCS_MIN_LETTERS, type LcsInput } from "../../types/techniques";
import { parseLetters } from "../../utils/customInput";
import { CustomInputDialog, type CustomInputError } from "./CustomInputDialog";
import { DatasetControls } from "./DatasetControls";

interface LcsSetupPanelProps extends LcsInput {
  onSizeChange: (length: number) => void;
  onRandomize: () => void;
  onApplyCustomInput: (input: LcsInput) => void;
}

export function LcsSetupPanel({
  first,
  second,
  onSizeChange,
  onRandomize,
  onApplyCustomInput,
}: LcsSetupPanelProps) {
  const { t } = useTranslation("structures");
  const hint = t("techniques.lcs.hint", { min: LCS_MIN_LETTERS, max: LCS_MAX_LETTERS });

  const applyTexts = (texts: string[]): CustomInputError | null => {
    const words: string[] = [];
    for (const [field, text] of texts.entries()) {
      const parsed = parseLetters(text);
      if ("error" in parsed) {
        return { field, message: parsed.error };
      }
      words.push(parsed.text);
    }
    onApplyCustomInput({ first: words[0]!, second: words[1]! });
    return null;
  };

  return (
    <DatasetControls
      sizeLabel={t("techniques.lcs.size")}
      size={first.length}
      sizeMin={LCS_MIN_LETTERS}
      sizeMax={LCS_MAX_LETTERS}
      onSizeChange={onSizeChange}
      onRandomize={onRandomize}
      renderDialog={(close) => (
        <CustomInputDialog
          description={t("techniques.lcs.description")}
          fields={[
            { label: t("techniques.lcs.first"), hint, initial: first },
            { label: t("techniques.lcs.second"), hint, initial: second },
          ]}
          onClose={close}
          onSubmit={applyTexts}
        />
      )}
    />
  );
}
