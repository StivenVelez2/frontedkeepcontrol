import { cn } from "../lib/utils"

export default function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  subtitle,
  color = "violet",
  loading = false,
}) {
  const colorClasses = {
    violet: "from-violet-600/20 to-indigo-600/5 border-violet-600/20",
    emerald: "from-emerald-600/20 to-teal-600/5 border-emerald-600/20",
    amber: "from-amber-600/20 to-orange-600/5 border-amber-600/20",
    rose: "from-rose-600/20 to-pink-600/5 border-rose-600/20",
    blue: "from-blue-600/20 to-cyan-600/5 border-blue-600/20",
  }

  const iconColors = {
    violet: "text-violet-400 bg-violet-600/15",
    emerald: "text-emerald-400 bg-emerald-600/15",
    amber: "text-amber-400 bg-amber-600/15",
    rose: "text-rose-400 bg-rose-600/15",
    blue: "text-blue-400 bg-blue-600/15",
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border bg-gradient-to-br p-5 transition-all duration-200 hover:brightness-110",
        colorClasses[color]
      )}
    >
      {loading ? (
        <div className="space-y-3 animate-pulse">
          <div className="h-4 w-24 bg-white/5 rounded" />
          <div className="h-8 w-32 bg-white/5 rounded" />
          <div className="h-3 w-20 bg-white/5 rounded" />
        </div>
      ) : (
        <>
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                {title}
              </p>
              <p className="text-2xl font-bold tracking-tight">{value}</p>
              {(trend || subtitle) && (
                <div className="flex items-center gap-2">
                  {trend && (
                    <span
                      className={cn(
                        "text-xs font-medium",
                        trend > 0 ? "text-emerald-400" : "text-rose-400"
                      )}
                    >
                      {trend > 0 ? "+" : ""}
                      {trend}%
                    </span>
                  )}
                  {subtitle && (
                    <span className="text-xs text-gray-500">{subtitle}</span>
                  )}
                </div>
              )}
            </div>
            {Icon && (
              <div
                className={cn(
                  "p-2.5 rounded-lg",
                  iconColors[color]
                )}
              >
                <Icon className="w-5 h-5" />
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
