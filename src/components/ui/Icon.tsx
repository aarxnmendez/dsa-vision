import type { LucideIcon } from "lucide-react";
import {
  ArrowDownUp,
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  ArrowLeftRight,
  BookOpen,
  BookText,
  ChevronLeft,
  ChevronRight,
  Check,
  ChevronDown,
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
  Keyboard,
  Laptop,
  Lightbulb,
  Maximize2,
  Menu,
  Minimize2,
  Minus,
  Moon,
  Network,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Route,
  Search,
  Shuffle,
  Table2,
  SlidersHorizontal,
  SkipBack,
  SkipForward,
  Smartphone,
  Sun,
  Timer,
  X,
} from "lucide-react";

const iconMap = {
  arrow_back: ArrowLeft,
  arrow_forward: ArrowRight,
  arrow_outward: ArrowUpRight,
  chevron_left: ChevronLeft,
  chevron_right: ChevronRight,
  chevron_down: ChevronDown,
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
  keyboard: Keyboard,
  laptop_mac: Laptop,
  light_mode: Sun,
  lightbulb: Lightbulb,
  memory: Cpu,
  menu: Menu,
  menu_book: BookOpen,
  my_location: Crosshair,
  pause: Pause,
  play_arrow: Play,
  remove: Minus,
  refresh: RotateCcw,
  route: Route,
  search: Search,
  shuffle: Shuffle,
  sliders: SlidersHorizontal,
  skip_next: SkipForward,
  skip_previous: SkipBack,
  smartphone: Smartphone,
  sort: ArrowDownUp,
  sync_alt: ArrowLeftRight,
  table: Table2,
  theory: BookText,
  timer: Timer,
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
