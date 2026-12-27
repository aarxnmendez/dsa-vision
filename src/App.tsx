import { lazy, Suspense } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { DocumentMeta } from "./components/i18n/DocumentMeta";
import { APP_ROUTES } from "./constants/routes";
import { CommandPaletteProvider } from "./components/search/CommandPaletteProvider";
import { ErrorBoundary } from "./components/layout/ErrorBoundary";
import { LessonFrame } from "./components/layout/LessonFrame";
import { ScrollManager } from "./components/layout/ScrollManager";
import { RouteLoadingFallback } from "./components/layout/RouteLoadingFallback";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { canonicalPath } from "./utils/canonicalPath";

const ArrayPage = lazy(() =>
  import("./pages/ArrayPage").then((module) => ({ default: module.ArrayPage })),
);
const BigONotationPage = lazy(() =>
  import("./pages/BigONotationPage").then((module) => ({
    default: module.BigONotationPage,
  })),
);
const CheatSheetPage = lazy(() =>
  import("./pages/CheatSheetPage").then((module) => ({
    default: module.CheatSheetPage,
  })),
);
const BinarySearchPage = lazy(() =>
  import("./pages/BinarySearchPage").then((module) => ({
    default: module.BinarySearchPage,
  })),
);
const SequentialSearchPage = lazy(() =>
  import("./pages/SequentialSearchPage").then((module) => ({
    default: module.SequentialSearchPage,
  })),
);
const LinkedListPage = lazy(() =>
  import("./pages/LinkedListPage").then((module) => ({
    default: module.LinkedListPage,
  })),
);
const StackPage = lazy(() =>
  import("./pages/StackPage").then((module) => ({ default: module.StackPage })),
);
const QueuePage = lazy(() =>
  import("./pages/QueuePage").then((module) => ({ default: module.QueuePage })),
);
const GraphPage = lazy(() =>
  import("./pages/GraphPage").then((module) => ({ default: module.GraphPage })),
);
const GraphAlgorithmPage = lazy(() =>
  import("./pages/GraphAlgorithmPage").then((module) => ({
    default: module.GraphAlgorithmPage,
  })),
);
const HashTablePage = lazy(() =>
  import("./pages/HashTablePage").then((module) => ({
    default: module.HashTablePage,
  })),
);
const OpenAddressingPage = lazy(() =>
  import("./pages/OpenAddressingPage").then((module) => ({
    default: module.OpenAddressingPage,
  })),
);
const SetPage = lazy(() =>
  import("./pages/SetPage").then((module) => ({
    default: module.SetPage,
  })),
);
const SearchTreePage = lazy(() =>
  import("./pages/SearchTreePage").then((module) => ({
    default: module.SearchTreePage,
  })),
);
const TreeTraversalsPage = lazy(() =>
  import("./pages/TreeTraversalsPage").then((module) => ({
    default: module.TreeTraversalsPage,
  })),
);
const HeapPage = lazy(() =>
  import("./pages/HeapPage").then((module) => ({ default: module.HeapPage })),
);
const HeapSortPage = lazy(() =>
  import("./pages/HeapSortPage").then((module) => ({
    default: module.HeapSortPage,
  })),
);
const ActivitySelectionPage = lazy(() =>
  import("./pages/ActivitySelectionPage").then((module) => ({
    default: module.ActivitySelectionPage,
  })),
);
const FibonacciPage = lazy(() =>
  import("./pages/FibonacciPage").then((module) => ({
    default: module.FibonacciPage,
  })),
);
const CoinChangePage = lazy(() =>
  import("./pages/CoinChangePage").then((module) => ({
    default: module.CoinChangePage,
  })),
);
const KnapsackPage = lazy(() =>
  import("./pages/KnapsackPage").then((module) => ({
    default: module.KnapsackPage,
  })),
);
const LcsPage = lazy(() =>
  import("./pages/LcsPage").then((module) => ({
    default: module.LcsPage,
  })),
);
const InsertionSortPage = lazy(() =>
  import("./pages/InsertionSortPage").then((module) => ({
    default: module.InsertionSortPage,
  })),
);
const MergeSortPage = lazy(() =>
  import("./pages/MergeSortPage").then((module) => ({
    default: module.MergeSortPage,
  })),
);
const QuickSortPage = lazy(() =>
  import("./pages/QuickSortPage").then((module) => ({
    default: module.QuickSortPage,
  })),
);
const SelectionSortPage = lazy(() =>
  import("./pages/SelectionSortPage").then((module) => ({
    default: module.SelectionSortPage,
  })),
);

function App() {
  const location = useLocation();
  const canonicalPathname = canonicalPath(location.pathname);

  if (canonicalPathname !== location.pathname) {
    return (
      <Navigate
        replace
        to={{ ...location, pathname: canonicalPathname }}
        state={location.state}
      />
    );
  }

  return (
    <CommandPaletteProvider>
      <DocumentMeta />
      <ErrorBoundary resetKey={location.pathname}>
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route path={APP_ROUTES.catalog} element={<HomePage />} />
            <Route path={APP_ROUTES.cheatSheet} element={<CheatSheetPage />} />
            <Route element={<LessonFrame />}>
              <Route path={APP_ROUTES.array} element={<ArrayPage />} />
              <Route path={APP_ROUTES.linkedList} element={<LinkedListPage />} />
              <Route path={APP_ROUTES.stack} element={<StackPage />} />
              <Route path={APP_ROUTES.queue} element={<QueuePage />} />
              <Route path={APP_ROUTES.graph} element={<GraphPage />} />
              <Route
                path={APP_ROUTES.bfs}
                element={<GraphAlgorithmPage key="bfs" algorithmId="bfs" />}
              />
              <Route
                path={APP_ROUTES.dfs}
                element={<GraphAlgorithmPage key="dfs" algorithmId="dfs" />}
              />
              <Route
                path={APP_ROUTES.topologicalSort}
                element={
                  <GraphAlgorithmPage
                    key="topological-sort"
                    algorithmId="topological-sort"
                  />
                }
              />
              <Route
                path={APP_ROUTES.kruskal}
                element={<GraphAlgorithmPage key="kruskal" algorithmId="kruskal" />}
              />
              <Route
                path={APP_ROUTES.prim}
                element={<GraphAlgorithmPage key="prim" algorithmId="prim" />}
              />
              <Route
                path={APP_ROUTES.dijkstra}
                element={<GraphAlgorithmPage key="dijkstra" algorithmId="dijkstra" />}
              />
              <Route path={APP_ROUTES.binarySearch} element={<BinarySearchPage />} />
              <Route
                path={APP_ROUTES.sequentialSearch}
                element={<SequentialSearchPage />}
              />
              <Route path={APP_ROUTES.selectionSort} element={<SelectionSortPage />} />
              <Route path={APP_ROUTES.insertionSort} element={<InsertionSortPage />} />
              <Route path={APP_ROUTES.mergeSort} element={<MergeSortPage />} />
              <Route path={APP_ROUTES.quickSort} element={<QuickSortPage />} />
              <Route path={APP_ROUTES.hashTable} element={<HashTablePage />} />
              <Route path={APP_ROUTES.openAddressing} element={<OpenAddressingPage />} />
              <Route path={APP_ROUTES.set} element={<SetPage />} />
              <Route
                path={APP_ROUTES.binarySearchTree}
                element={<SearchTreePage key="bst" kind="bst" />}
              />
              <Route path={APP_ROUTES.treeTraversals} element={<TreeTraversalsPage />} />
              <Route
                path={APP_ROUTES.avlTree}
                element={<SearchTreePage key="avl" kind="avl" />}
              />
              <Route path={APP_ROUTES.heap} element={<HeapPage />} />
              <Route path={APP_ROUTES.heapSort} element={<HeapSortPage />} />
              <Route
                path={APP_ROUTES.activitySelection}
                element={<ActivitySelectionPage />}
              />
              <Route path={APP_ROUTES.fibonacci} element={<FibonacciPage />} />
              <Route path={APP_ROUTES.coinChange} element={<CoinChangePage />} />
              <Route path={APP_ROUTES.knapsack} element={<KnapsackPage />} />
              <Route
                path={APP_ROUTES.longestCommonSubsequence}
                element={<LcsPage />}
              />
              <Route path={APP_ROUTES.bigONotation} element={<BigONotationPage />} />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <ScrollManager />
        </Suspense>
      </ErrorBoundary>
      <Analytics />
      <SpeedInsights />
    </CommandPaletteProvider>
  );
}

export default App;
