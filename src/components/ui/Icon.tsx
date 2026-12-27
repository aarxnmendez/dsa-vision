import type { LucideIcon } from "lucide-react";
import {
  ArrowDownUp,
  ArrowRight,
  ArrowUpRight,
  BookText,
  ChevronLeft,
  ChevronRight,
  Check,
  CircleQuestionMark,
  Code,
  Copy,
  Crosshair,
  Cpu,
  Database,
  Eye,
  FilePenLine,
  Gauge,
  Globe,
  Lightbulb,
  ListTree,
  Maximize2,
  Menu,
  Minimize2,
  Minus,
  Moon,
  Network,
  Pause,
  Play,
  Plus,
  Puzzle,
  RotateCcw,
  Route,
  Search,
  Shuffle,
  Table2,
  SlidersHorizontal,
  Sun,
  Timer,
  X,
} from "lucide-react";

const iconMap = {
  arrow_forward: ArrowRight,
  arrow_outward: ArrowUpRight,
  chevron_left: ChevronLeft,
  chevron_right: ChevronRight,
  add: Plus,
  check: Check,
  close: X,
  code: Code,
  content_copy: Copy,
  dark_mode: Moon,
  database: Database,
  edit_note: FilePenLine,
  eye: Eye,
  fullscreen: Maximize2,
  fullscreen_exit: Minimize2,
  gauge: Gauge,
  globe: Globe,
  graph: Network,
  help: CircleQuestionMark,
  light_mode: Sun,
  lightbulb: Lightbulb,
  memory: Cpu,
  menu: Menu,
  my_location: Crosshair,
  pause: Pause,
  play_arrow: Play,
  remove: Minus,
  puzzle: Puzzle,
  refresh: RotateCcw,
  route: Route,
  search: Search,
  shuffle: Shuffle,
  sliders: SlidersHorizontal,
  sort: ArrowDownUp,
  table: Table2,
  theory: BookText,
  timer: Timer,
  tree: ListTree,
} as const satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconMap;

interface IconProps {
  name: IconName;
  className?: string;
  filled?: boolean;
}

export function Icon({ name, className = "", filled = true }: IconProps) {
  const Component = iconMap[name];

  return (
    <span
      className={["inline-flex shrink-0 items-center justify-center", className].join(
        " ",
      )}
      aria-hidden="true"
    >
      <Component
        className="size-[1em]"
        strokeWidth={filled ? 2.25 : 2}
        absoluteStrokeWidth
      />
    </span>
  );
}
