"use client";

import { useState } from "react";
import { Matrix } from "@/types/matrix";
import { computeResults } from "@/data/mockData";

type Tab = "matrix" | "results";

function WeightDots({ weight }: { weight: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className={`w-1.5 h-1.5 rounded-full ${i < weight ? "bg-indigo-500" : "bg-slate-200"}`}
        />
      ))}
    </div>
  );
}

function ScoreCell({ value }: { value: number }) {
  const color =
    value >= 8
      ? "bg-emerald-50 text-emerald-700"
      : value >= 6
      ? "bg-sky-50 text-sky-700"
      : value >= 4
      ? "bg-amber-50 text-amber-700"
      : "bg-red-50 text-red-600";
  return (
    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-semibold ${color}`}>
      {value}
    </span>
  );
}

function ResultsTab({ matrix }: { matrix: Matrix }) {
  const results = computeResults(matrix);
  const maxScore = results[0]?.weightedScore ?? 1;

  const rankColors = ["text-amber-500", "text-slate-400", "text-amber-700"];
  const rankBg = ["bg-amber-50 border-amber-200", "bg-slate-50 border-slate-200", "bg-orange-50 border-orange-200"];

  return (
    <div className="space-y-6">
      {/* Podium ranking */}
      <div className="grid gap-3">
        {results.map((result, i) => (
          <div
            key={result.option.id}
            className={`border rounded-xl p-4 ${i < 3 ? rankBg[i] : "bg-white border-slate-200"}`}
          >
            <div className="flex items-center gap-3">
              <div className={`text-lg font-bold w-8 text-center ${i < 3 ? rankColors[i] : "text-slate-400"}`}>
                {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-slate-900">{result.option.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">가중 점수 {result.weightedScore}</span>
                    <span className="text-sm font-bold text-indigo-600">
                      {result.normalizedScore.toFixed(1)}%
                    </span>
                  </div>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${i === 0 ? "bg-indigo-500" : "bg-slate-400"}`}
                    style={{ width: `${(result.weightedScore / maxScore) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Criterion breakdown */}
            <div className="mt-3 pl-11 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {result.scores.map((s) => (
                <div key={s.criterion.id} className="flex items-center justify-between bg-white/60 rounded-lg px-2.5 py-1.5">
                  <span className="text-xs text-slate-500 truncate mr-2">{s.criterion.name}</span>
                  <span className="text-xs font-semibold text-slate-700">{s.raw}/10</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Criteria weight breakdown */}
      <div>
        <h3 className="text-sm font-semibold text-slate-700 mb-3">기준 가중치</h3>
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          {matrix.criteria.map((criterion, i) => (
            <div
              key={criterion.id}
              className={`flex items-center justify-between px-4 py-3 ${
                i !== matrix.criteria.length - 1 ? "border-b border-slate-100" : ""
              }`}
            >
              <div>
                <span className="text-sm font-medium text-slate-900">{criterion.name}</span>
                {criterion.description && (
                  <p className="text-xs text-slate-400 mt-0.5">{criterion.description}</p>
                )}
              </div>
              <div className="flex items-center gap-3">
                <WeightDots weight={criterion.weight} />
                <span className="text-xs font-semibold text-slate-600 w-8 text-right">
                  {criterion.weight}x
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MatrixTab({ matrix }: { matrix: Matrix }) {
  const getScore = (optionId: string, criterionId: string) =>
    matrix.scores.find((s) => s.optionId === optionId && s.criterionId === criterionId)?.value ?? 0;

  const optionTotals = matrix.options.map((option) => ({
    option,
    weighted: matrix.criteria.reduce((sum, c) => {
      return sum + getScore(option.id, c.id) * c.weight;
    }, 0),
  }));
  const maxWeighted = Math.max(...optionTotals.map((o) => o.weighted));

  return (
    <div className="overflow-x-auto -mx-6 px-6">
      <table className="w-full min-w-[600px] border-collapse">
        <thead>
          <tr>
            <th className="text-left text-xs font-semibold text-slate-500 pb-3 pr-4 w-36">기준 \ 선택지</th>
            {matrix.options.map((option) => (
              <th key={option.id} className="text-center pb-3 px-2">
                <div className="text-sm font-semibold text-slate-900">{option.name}</div>
                {option.description && (
                  <div className="text-xs text-slate-400 font-normal mt-0.5">{option.description}</div>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {matrix.criteria.map((criterion, ci) => (
            <tr key={criterion.id} className={ci % 2 === 0 ? "bg-slate-50/50" : ""}>
              <td className="py-2.5 pr-4">
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-slate-800">{criterion.name}</span>
                  <WeightDots weight={criterion.weight} />
                </div>
              </td>
              {matrix.options.map((option) => (
                <td key={option.id} className="py-2.5 px-2 text-center">
                  <ScoreCell value={getScore(option.id, criterion.id)} />
                </td>
              ))}
            </tr>
          ))}

          {/* Weighted total row */}
          <tr className="border-t-2 border-slate-200">
            <td className="pt-3 pr-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">
              가중 합계
            </td>
            {optionTotals.map(({ option, weighted }) => (
              <td key={option.id} className="pt-3 px-2 text-center">
                <div className="flex flex-col items-center gap-1.5">
                  <span
                    className={`text-sm font-bold ${
                      weighted === maxWeighted ? "text-indigo-600" : "text-slate-600"
                    }`}
                  >
                    {weighted}
                  </span>
                  <div className="w-full max-w-[60px] bg-slate-200 rounded-full h-1 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        weighted === maxWeighted ? "bg-indigo-500" : "bg-slate-400"
                      }`}
                      style={{ width: `${(weighted / maxWeighted) * 100}%` }}
                    />
                  </div>
                </div>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default function MatrixDetail({ matrix }: { matrix: Matrix }) {
  const [tab, setTab] = useState<Tab>("results");

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <a href="/" className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600 mb-3 transition-colors">
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          목록으로
        </a>
        <h1 className="text-xl font-bold text-slate-900">{matrix.title}</h1>
        {matrix.description && (
          <p className="text-sm text-slate-500 mt-1">{matrix.description}</p>
        )}
        <div className="flex gap-3 mt-3">
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            {matrix.options.length}개 선택지
          </span>
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
            {matrix.criteria.length}개 기준
          </span>
          <span className="text-xs text-slate-400">수정: {matrix.updatedAt}</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-lg w-fit mb-6">
        {(["results", "matrix"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
              tab === t
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {t === "results" ? "결과 분석" : "점수 매트릭스"}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        {tab === "results" ? <ResultsTab matrix={matrix} /> : <MatrixTab matrix={matrix} />}
      </div>
    </div>
  );
}
