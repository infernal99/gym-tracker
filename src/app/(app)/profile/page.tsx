import Link from "next/link";
import { BarChart3, ChevronRight, Dumbbell, Flame, Settings, Trophy, Weight } from "lucide-react";
import { requireProfile, getProfileStats } from "@/lib/services/profile";
import { listWorkoutActivity } from "@/lib/services/training";
import { ProfileForm } from "@/components/profile/profile-form";
import { WorkoutHeatmap } from "@/components/profile/workout-heatmap";
import { StatTile } from "@/components/ui/stat-tile";
import { AnimatedNumber } from "@/components/motion/animated-number";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function ProfilePage() {
  const profile = await requireProfile();
  const [activity, stats] = await Promise.all([
    listWorkoutActivity(profile.id),
    getProfileStats(profile.id),
  ]);

  const initials = profile.display_name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="max-w-2xl space-y-6">
      <div className="rounded-2xl border bg-card p-5">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16 ring-2 ring-primary/30">
            {profile.avatar_url && (
              <AvatarImage src={profile.avatar_url} alt={profile.display_name} />
            )}
            <AvatarFallback className="text-lg">{initials}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-2xl font-bold tracking-tight">{profile.display_name}</h1>
            <p className="text-muted-foreground">@{profile.username}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <StatTile icon={Dumbbell} label="Entrenamientos" value={stats.totalWorkouts} />
        <StatTile
          icon={Weight}
          label="Volumen"
          value={<AnimatedNumber value={Math.round(stats.totalVolumeKg)} suffix=" kg" />}
        />
        <StatTile icon={Flame} label="Racha" value={<AnimatedNumber value={stats.currentStreak} suffix="d" />} />
        <StatTile icon={Trophy} label="PRs" value={stats.totalPrs} />
      </div>

      <div className="grid gap-3">
        <Link
          href="/stats"
          className="card-interactive flex items-center justify-between rounded-xl border bg-card p-4"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muscle-legs/10 text-muscle-legs">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <p className="stat-label">Estadísticas</p>
              <p className="font-semibold">Volumen y exportar</p>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
        </Link>

        <Link
          href="/settings"
          className="card-interactive flex items-center justify-between rounded-xl border bg-card p-4"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-muted-foreground">
              <Settings className="h-5 w-5" />
            </div>
            <div>
              <p className="stat-label">Ajustes</p>
              <p className="font-semibold">Cuenta, privacidad y más</p>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Actividad</CardTitle>
        </CardHeader>
        <CardContent>
          <WorkoutHeatmap sessions={activity} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Editar perfil</CardTitle>
        </CardHeader>
        <CardContent>
          <ProfileForm profile={profile} />
        </CardContent>
      </Card>

      <p className="text-center text-xs text-muted-foreground">
        Datos e imágenes de ejercicios por{" "}
        <a
          href="https://repdb.co"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          RepDB
        </a>
      </p>
    </div>
  );
}
