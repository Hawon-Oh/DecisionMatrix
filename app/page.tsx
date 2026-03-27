import { mockMatrices, computeResults } from "@/data/mockData";

const CATEGORY_COLORS = [
  "bg-violet-100 text-violet-700",
  "bg-sky-100 text-sky-700",
  "bg-emerald-100 text-emerald-700",
  "bg-amber-100 text-amber-700",
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">의사결정 매트릭스</h1>
        <p className="text-slate-500 text-sm">복잡한 선택지를 기준별로 점수화해 최적의 결정을 내리세요.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        {[
          { label: "전체 매트릭스", value: mockMatrices.length },
          { label: "총 비교 항목", value: mockMatrices.reduce((s, m) => s + m.options.length, 0) },
          { label: "총 평가 기준", value: mockMatrices.reduce((s, m) => s + m.criteria.length, 0) },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Matrix list */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-slate-700">최근 매트릭스</h2>
        <span className="text-xs text-slate-400">{mockMatrices.length}개</span>
      </div>

      <div className="grid gap-4">
        {mockMatrices.map((matrix, idx) => {
          const results = computeResults(matrix);
          const winner = results[0];
          const colorClass = CATEGORY_COLORS[idx % CATEGORY_COLORS.length];

          return (
            <a
              key={matrix.id}
              href={`/matrix/${matrix.id}`}
              className="bg-white rounded-xl border border-slate-200 p-5 hover:border-indigo-300 hover:shadow-sm transition-all group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${colorClass}`}>
                      {matrix.options.length}개 선택지
                    </span>
                    <span className="text-xs text-slate-400">{matrix.criteria.length}개 기준</span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors truncate">
                    {matrix.title}
                  </h3>
                  {matrix.description && (
                    <p className="text-xs text-slate-500 mt-1 truncate">{matrix.description}</p>
                  )}
                </div>

                {/* Winner badge */}
                <div className="flex-shrink-0 text-right">
                  <div className="text-xs text-slate-400 mb-1">최고 점수</div>
                  <div className="flex items-center gap-2 justify-end">
                    <span className="text-sm font-bold text-slate-900">{winner.option.name}</span>
                    <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                      {winner.normalizedScore.toFixed(0)}점
                    </span>
                  </div>
                </div>
              </div>

              {/* Mini bar chart */}
              <div className="mt-4 space-y-1.5">
                {results.map((result, i) => (
                  <div key={result.option.id} className="flex items-center gap-2">
                    <span className="text-xs text-slate-500 w-24 truncate">{result.option.name}</span>
                    <div className="flex-1 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${i === 0 ? "bg-indigo-500" : "bg-slate-300"}`}
                        style={{ width: `${result.normalizedScore}%` }}
                      />
                    </div>
                    <span className="text-xs text-slate-400 w-10 text-right">
                      {result.normalizedScore.toFixed(0)}%
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                <span>수정: {matrix.updatedAt}</span>
                <span className="group-hover:text-indigo-500 transition-colors">자세히 보기 →</span>
              </div>
            </a>
          );
        })}
      </div>

      {/* Empty state CTA */}
      <a
        href="/matrix/new"
        className="mt-4 flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 rounded-xl p-6 text-slate-400 hover:border-indigo-300 hover:text-indigo-500 transition-colors group"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        <span className="text-sm font-medium">새 의사결정 매트릭스 만들기</span>
      </a>
    </div>
  );
}
