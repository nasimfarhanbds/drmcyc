import { Compass, HeartPulse, Leaf, Trophy, Users } from "lucide-react";

const ICONS = {
  heart: HeartPulse,
  leaf: Leaf,
  compass: Compass,
  trophy: Trophy,
  users: Users,
};

export function ActivityIcon({ name }: { name: keyof typeof ICONS }) {
  const Icon = ICONS[name];
  return (
    <span className="gradient-action grid h-12 w-12 place-items-center rounded-2xl text-white shadow-[var(--shadow-card)]">
      <Icon size={22} strokeWidth={1.9} />
    </span>
  );
}
