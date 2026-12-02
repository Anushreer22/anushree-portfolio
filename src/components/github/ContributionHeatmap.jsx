import { Calendar, Lock } from 'lucide-react';

function getCellColor(count) {
  if (!count || count <= 0) return '#090D12';
  if (count <= 2) return '#0e4434';
  if (count <= 5) return '#167054';
  if (count <= 9) return '#16A078';
  return '#5CE0AD';
}

export default function ContributionHeatmap({ calendar }) {
  if (!calendar || !calendar.available) {
    return (
      <div className="rounded-xl bg-[#111923] border border-[#26332F] p-5 flex items-start gap-3">
        <span className="h-9 w-9 rounded-lg bg-[#151E27] border border-[#26332F] flex items-center justify-center text-[#5CE0AD] shrink-0">
          <Lock size={16} />
        </span>
        <div className="space-y-1">
          <div className="font-heading text-sm font-semibold text-[#F2F5F4]">
            Contribution Calendar (Server GraphQL)
          </div>
          <p className="text-xs text-[#A6B6B0] leading-relaxed">
            {calendar?.reason ||
              'Contribution calendar requires a server-side GITHUB_TOKEN environment variable on the Express backend. No synthetic contribution counts are displayed.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-[#111923] border border-[#26332F] p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-[#5CE0AD] flex items-center gap-2">
          <Calendar size={14} />
          {calendar.totalContributions} CONTRIBUTIONS IN LAST YEAR
        </span>
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#6E7E78]">
          <span>Less</span>
          {[0, 2, 5, 9, 12].map((c) => (
            <span
              key={c}
              className="h-2.5 w-2.5 rounded-[2px] border border-[#26332F]"
              style={{ backgroundColor: getCellColor(c) }}
            />
          ))}
          <span>More</span>
        </div>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="inline-flex gap-1 min-w-max">
          {calendar.weeks.map((week, wIdx) => (
            <div key={wIdx} className="flex flex-col gap-1">
              {week.contributionDays.map((day) => (
                <div
                  key={day.date}
                  title={`${day.date}: ${day.contributionCount} contributions`}
                  className="h-2.5 w-2.5 rounded-[2px] border border-[#26332F]/60"
                  style={{ backgroundColor: getCellColor(day.contributionCount) }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
