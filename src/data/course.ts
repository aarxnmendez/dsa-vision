import { APP_ROUTES, type AppRoute } from "../constants/routes";

export type CourseModuleId =
  | "fundamentals"
  | "linearStructures"
  | "searching"
  | "sorting"
  | "hashing"
  | "trees"
  | "graphs"
  | "techniques";

export interface CourseLesson {
  /** Catalog id, used for titles, visit history and saved snapshots. */
  id: string;
  route: AppRoute;
}

export interface CourseModule {
  id: CourseModuleId;
  lessons: readonly CourseLesson[];
}

export interface LessonPosition {
  lesson: CourseLesson;
  module: CourseModule;
  /** 1-based module number, as shown in the route ("02"). */
  moduleNumber: number;
  /** 1-based position inside its module. */
  lessonNumber: number;
  previous: CourseLesson | null;
  next: CourseLesson | null;
}

export const BIG_O_LESSON_ID = "big-o";

/** The learning route, in the order a newcomer should follow it. */
export const COURSE_MODULES: readonly CourseModule[] = [
  {
    id: "fundamentals",
    lessons: [{ id: BIG_O_LESSON_ID, route: APP_ROUTES.bigONotation }],
  },
  {
    id: "linearStructures",
    lessons: [
      { id: "array", route: APP_ROUTES.array },
      { id: "linked-list", route: APP_ROUTES.linkedList },
      { id: "stack", route: APP_ROUTES.stack },
      { id: "queue", route: APP_ROUTES.queue },
    ],
  },
  {
    id: "searching",
    lessons: [
      { id: "sequential-search", route: APP_ROUTES.sequentialSearch },
      { id: "binary-search", route: APP_ROUTES.binarySearch },
    ],
  },
  {
    id: "sorting",
    lessons: [
      { id: "selection-sort", route: APP_ROUTES.selectionSort },
      { id: "insertion-sort", route: APP_ROUTES.insertionSort },
      { id: "merge-sort", route: APP_ROUTES.mergeSort },
      { id: "quick-sort", route: APP_ROUTES.quickSort },
    ],
  },
  {
    id: "hashing",
    lessons: [
      { id: "hash-table", route: APP_ROUTES.hashTable },
      { id: "open-addressing", route: APP_ROUTES.openAddressing },
      { id: "set", route: APP_ROUTES.set },
    ],
  },
  {
    id: "trees",
    lessons: [
      { id: "binary-search-tree", route: APP_ROUTES.binarySearchTree },
      { id: "tree-traversals", route: APP_ROUTES.treeTraversals },
      { id: "avl-tree", route: APP_ROUTES.avlTree },
      { id: "heap", route: APP_ROUTES.heap },
      { id: "heap-sort", route: APP_ROUTES.heapSort },
    ],
  },
  {
    id: "graphs",
    lessons: [
      { id: "graph", route: APP_ROUTES.graph },
      { id: "bfs", route: APP_ROUTES.bfs },
      { id: "dfs", route: APP_ROUTES.dfs },
      { id: "topological-sort", route: APP_ROUTES.topologicalSort },
      { id: "kruskal", route: APP_ROUTES.kruskal },
      { id: "prim", route: APP_ROUTES.prim },
      { id: "dijkstra", route: APP_ROUTES.dijkstra },
    ],
  },
  {
    id: "techniques",
    lessons: [
      { id: "activity-selection", route: APP_ROUTES.activitySelection },
      { id: "fibonacci", route: APP_ROUTES.fibonacci },
      { id: "coin-change", route: APP_ROUTES.coinChange },
      { id: "knapsack", route: APP_ROUTES.knapsack },
      { id: "longest-common-subsequence", route: APP_ROUTES.longestCommonSubsequence },
    ],
  },
];

export const COURSE_LESSONS: readonly CourseLesson[] = COURSE_MODULES.flatMap(
  (module) => module.lessons,
);

export const FIRST_LESSON = COURSE_LESSONS[0];

export function formatModuleNumber(moduleNumber: number): string {
  return String(moduleNumber).padStart(2, "0");
}

export function findLessonPosition(pathname: string): LessonPosition | null {
  const flatIndex = COURSE_LESSONS.findIndex((lesson) => lesson.route === pathname);
  if (flatIndex === -1) {
    return null;
  }

  const lesson = COURSE_LESSONS[flatIndex];
  const moduleIndex = COURSE_MODULES.findIndex((module) =>
    module.lessons.includes(lesson),
  );
  const module = COURSE_MODULES[moduleIndex];

  return {
    lesson,
    module,
    moduleNumber: moduleIndex + 1,
    lessonNumber: module.lessons.indexOf(lesson) + 1,
    previous: COURSE_LESSONS[flatIndex - 1] ?? null,
    next: COURSE_LESSONS[flatIndex + 1] ?? null,
  };
}
