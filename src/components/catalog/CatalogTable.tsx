import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { APP_ROUTES } from "../../constants/routes";
import {
  ALGORITHM_COMPLEXITY,
  GRAPH_COMPLEXITY,
  GRAPH_REPRESENTATION_COMPLEXITY,
  STRUCTURE_COMPLEXITY,
  TECHNIQUE_COMPLEXITY,
  complexityTone,
} from "../../data/complexityTable";
import { isAlgorithmAvailable, type AlgorithmMeta } from "../../types/algorithm";
import { Badge } from "../ui/Badge";

interface CatalogTableProps {
  algorithms: AlgorithmMeta[];
}

const REPRESENTATION_COLUMNS = [
  "addNode",
  "removeNode",
  "addEdge",
  "removeEdge",
  "hasEdge",
  "neighbors",
  "space",
] as const;

const wrapperClass =
  "tactile-card overflow-x-auto rounded-2xl bg-surface-container-lowest";
const headCellClass =
  "px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-on-surface-variant whitespace-nowrap";
/** On a phone the names stay in sight while the costs scroll under them. */
const nameColumnClass =
  "max-md:sticky max-md:left-0 max-md:z-[1] max-md:border-r-2 max-md:border-surface-variant max-md:bg-inherit";
const rowClass = "bg-surface-container-lowest hover:bg-surface-container-low";
const cellClass = "px-4 py-3 whitespace-nowrap";

function ComplexityCell({ value }: { value: string }) {
  return (
    <td className={cellClass}>
      <Badge variant={complexityTone(value)}>{value}</Badge>
    </td>
  );
}

function NameCell({ algorithm }: { algorithm: AlgorithmMeta }) {
  const { t } = useTranslation("catalog");
  const title = t(`algorithms.${algorithm.id}.title`, {
    defaultValue: algorithm.title,
  });

  return (
    <th scope="row" className={`${cellClass} ${nameColumnClass} text-left font-bold`}>
      {isAlgorithmAvailable(algorithm) ? (
        <Link
          to={algorithm.route}
          className="text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {title}
        </Link>
      ) : (
        <span className="text-on-surface-variant">{title}</span>
      )}
    </th>
  );
}

export function CatalogTable({ algorithms }: CatalogTableProps) {
  const { t } = useTranslation("catalog");

  const structures = algorithms.filter(
    (algorithm) => STRUCTURE_COMPLEXITY[algorithm.id] !== undefined,
  );
  const procedures = algorithms.filter(
    (algorithm) => ALGORITHM_COMPLEXITY[algorithm.id] !== undefined,
  );

  const graphAlgorithms = algorithms.filter(
    (algorithm) => GRAPH_COMPLEXITY[algorithm.id] !== undefined,
  );

  const techniques = algorithms.filter(
    (algorithm) => TECHNIQUE_COMPLEXITY[algorithm.id] !== undefined,
  );

  const showsGraphStructure = algorithms.some((algorithm) => algorithm.id === "graph");

  if (
    !showsGraphStructure &&
    structures.length === 0 &&
    procedures.length === 0 &&
    graphAlgorithms.length === 0 &&
    techniques.length === 0
  ) {
    return (
      <div className="mb-12 py-stack-lg text-center">
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          {t("emptyResults")}
        </p>
      </div>
    );
  }

  return (
    <div className="mb-12 flex flex-col gap-8">
      {structures.length > 0 && (
        <section aria-labelledby="table-structures">
          <h2
            id="table-structures"
            className="mb-4 border-l-4 border-primary pl-3 text-xl font-black tracking-tight text-on-surface sm:text-2xl"
          >
            {t("table.structuresTitle")}
          </h2>
          <div className={wrapperClass}>
            <table className="w-full border-collapse text-sm">
              <thead className="border-b-2 border-surface-variant bg-surface-container-low">
                <tr className="bg-surface-container-low">
                  <th scope="col" className={`${headCellClass} ${nameColumnClass}`}>{t("table.name")}</th>
                  <th scope="col" className={headCellClass}>{t("table.access")}</th>
                  <th scope="col" className={headCellClass}>{t("table.search")}</th>
                  <th scope="col" className={headCellClass}>{t("table.insert")}</th>
                  <th scope="col" className={headCellClass}>{t("table.remove")}</th>
                  <th scope="col" className={headCellClass}>{t("table.space")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-variant">
                {structures.map((algorithm) => {
                  const row = STRUCTURE_COMPLEXITY[algorithm.id]!;
                  return (
                    <tr key={algorithm.id} className={rowClass}>
                      <NameCell algorithm={algorithm} />
                      <ComplexityCell value={row.access} />
                      <ComplexityCell value={row.search} />
                      <ComplexityCell value={row.insert} />
                      <ComplexityCell value={row.remove} />
                      <ComplexityCell value={row.space} />
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-on-surface-variant">
            <li>{t("table.notes.array")}</li>
            <li>{t("table.notes.linkedList")}</li>
            <li>{t("table.notes.stackQueue")}</li>
            <li>{t("table.notes.hashTables")}</li>
            <li>{t("table.notes.searchTrees")}</li>
            <li>{t("table.notes.heap")}</li>
          </ul>
        </section>
      )}

      {procedures.length > 0 && (
        <section aria-labelledby="table-algorithms">
          <h2
            id="table-algorithms"
            className="mb-4 border-l-4 border-primary pl-3 text-xl font-black tracking-tight text-on-surface sm:text-2xl"
          >
            {t("table.algorithmsTitle")}
          </h2>
          <div className={wrapperClass}>
            <table className="w-full border-collapse text-sm">
              <thead className="border-b-2 border-surface-variant bg-surface-container-low">
                <tr className="bg-surface-container-low">
                  <th scope="col" className={`${headCellClass} ${nameColumnClass}`}>{t("table.name")}</th>
                  <th scope="col" className={headCellClass}>{t("table.best")}</th>
                  <th scope="col" className={headCellClass}>{t("table.average")}</th>
                  <th scope="col" className={headCellClass}>{t("table.worst")}</th>
                  <th scope="col" className={headCellClass}>{t("table.space")}</th>
                  <th scope="col" className={headCellClass}>{t("table.stable")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-variant">
                {procedures.map((algorithm) => {
                  const row = ALGORITHM_COMPLEXITY[algorithm.id]!;
                  return (
                    <tr key={algorithm.id} className={rowClass}>
                      <NameCell algorithm={algorithm} />
                      <ComplexityCell value={row.best} />
                      <ComplexityCell value={row.average} />
                      <ComplexityCell value={row.worst} />
                      <ComplexityCell value={row.space} />
                      <td className={[cellClass, "font-semibold"].join(" ")}>
                        {row.stable === null
                          ? t("table.notApplicable")
                          : row.stable
                            ? t("table.yes")
                            : t("table.no")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {showsGraphStructure && (
        <section aria-labelledby="table-graph-representations">
          <h2
            id="table-graph-representations"
            className="mb-4 border-l-4 border-primary pl-3 text-xl font-black tracking-tight text-on-surface sm:text-2xl"
          >
            <Link to={APP_ROUTES.graph} className="text-primary hover:underline">
              {t("table.representationsTitle")}
            </Link>
          </h2>
          <div className={wrapperClass}>
            <table className="w-full border-collapse text-sm">
              <thead className="border-b-2 border-surface-variant bg-surface-container-low">
                <tr className="bg-surface-container-low">
                  <th scope="col" className={`${headCellClass} ${nameColumnClass}`}>{t("table.name")}</th>
                  {REPRESENTATION_COLUMNS.map((column) => (
                    <th key={column} scope="col" className={headCellClass}>
                      {t(`table.representations.${column}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-variant">
                {(["list", "matrix"] as const).map((representation) => (
                  <tr key={representation} className={rowClass}>
                    <th
                      scope="row"
                      className={`${cellClass} ${nameColumnClass} text-left font-bold`}
                    >
                      {t(`table.representations.${representation}`)}
                    </th>
                    {REPRESENTATION_COLUMNS.map((column) => (
                      <ComplexityCell
                        key={column}
                        value={GRAPH_REPRESENTATION_COMPLEXITY[representation][column]}
                      />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {graphAlgorithms.length > 0 && (
        <section aria-labelledby="table-graphs">
          <h2
            id="table-graphs"
            className="mb-4 border-l-4 border-primary pl-3 text-xl font-black tracking-tight text-on-surface sm:text-2xl"
          >
            {t("table.graphsTitle")}
          </h2>
          <div className={wrapperClass}>
            <table className="w-full border-collapse text-sm">
              <thead className="border-b-2 border-surface-variant bg-surface-container-low">
                <tr className="bg-surface-container-low">
                  <th scope="col" className={`${headCellClass} ${nameColumnClass}`}>{t("table.name")}</th>
                  <th scope="col" className={headCellClass}>{t("table.time")}</th>
                  <th scope="col" className={headCellClass}>{t("table.space")}</th>
                  <th scope="col" className={headCellClass}>{t("table.graph")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-variant">
                {graphAlgorithms.map((algorithm) => {
                  const row = GRAPH_COMPLEXITY[algorithm.id]!;
                  return (
                    <tr key={algorithm.id} className={rowClass}>
                      <NameCell algorithm={algorithm} />
                      <ComplexityCell value={row.time} />
                      <ComplexityCell value={row.space} />
                      <td className={[cellClass, "font-semibold"].join(" ")}>
                        {t(`table.graphKinds.${row.graph}`)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {techniques.length > 0 && (
        <section aria-labelledby="table-techniques">
          <h2
            id="table-techniques"
            className="mb-4 border-l-4 border-primary pl-3 text-xl font-black tracking-tight text-on-surface sm:text-2xl"
          >
            {t("table.techniquesTitle")}
          </h2>
          <div className={wrapperClass}>
            <table className="w-full border-collapse text-sm">
              <thead className="border-b-2 border-surface-variant bg-surface-container-low">
                <tr className="bg-surface-container-low">
                  <th scope="col" className={`${headCellClass} ${nameColumnClass}`}>{t("table.name")}</th>
                  <th scope="col" className={headCellClass}>{t("table.time")}</th>
                  <th scope="col" className={headCellClass}>{t("table.space")}</th>
                  <th scope="col" className={headCellClass}>{t("table.approach")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-variant">
                {techniques.map((algorithm) => {
                  const row = TECHNIQUE_COMPLEXITY[algorithm.id]!;
                  return (
                    <tr key={algorithm.id} className={rowClass}>
                      <NameCell algorithm={algorithm} />
                      <ComplexityCell value={row.time} />
                      <ComplexityCell value={row.space} />
                      <td className={[cellClass, "font-semibold"].join(" ")}>
                        {t(`table.approaches.${row.approach}`)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-on-surface-variant">{t("table.notes.techniques")}</p>
        </section>
      )}
    </div>
  );
}
