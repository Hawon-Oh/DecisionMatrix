"use client";

import { useState } from "react";
import { Criterion, Option } from "@/types/matrix";

type Step = 1 | 2 | 3;

function uid() {
  return Math.random().toString(36).slice(2, 8);
}

const STEP_LABELS = ["기본 정보", "평가 기준", "선택지"];

export default function NewMatrixForm() {
  const [step, setStep] = useState<Step>(1);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [criteria, setCriteria] = useState<Criterion[]>([
    { id: uid(), name: "", weight: 3 },
  ]);
  const [options, setOptions] = useState<Option[]>([
    { id: uid(), name: "" },
    { id: uid(), name: "" },
  ]);

  const addCriterion = () =>
    setCriteria([...criteria, { id: uid(), name: "", weight: 3 }]);
  const removeCriterion = (id: string) =>
    setCriteria(criteria.filter((c) => c.id !== id));
  const updateCriterion = (id: string, key: keyof Criterion, value: string | number) =>
    setCriteria(criteria.map((c) => (c.id === id ? { ...c, [key]: value } : c)));

  const addOption = () => setOptions([...options, { id: uid(), name: "" }]);
  const removeOption = (id: string) =>
    setOptions(options.filter((o) => o.id !== id));
  const updateOption = (id: string, key: keyof Option, value: string) =>
    setOptions(options.map((o) => (o.id === id ? { ...o, [key]: value } : o)));

  const canNext =
    step === 1
      ? title.trim().length > 0
      : step === 2
      ? criteria.every((c) => c.name.trim().length > 0) && criteria.length > 0
      : options.every((o) => o.name.trim().length > 0) && options.length >= 2;

  return (
    <div className="max-w-xl mx-auto">
      {/* Back */}
      <a href="/" className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600 mb-6 transition-colors">
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        목록으로
      </a>

      <h1 className="text-xl font-bold text-slate-900 mb-6">새 의사결정 매트릭스</h1>

      {/* Stepper */}
      <div className="flex items-center gap-2 mb-8">
        {STEP_LABELS.map((label, i) => {
          const s = (i + 1) as Step;
          const isActive = step === s;
          const isDone = step > s;
          return (
            <div key={label} className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${
                    isDone
                      ? "bg-indigo-600 text-white"
                      : isActive
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-200 text-slate-500"
                  }`}
                >
                  {isDone ? (
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    s
                  )}
                </div>
                <span className={`text-xs font-medium ${isActive ? "text-slate-900" : "text-slate-400"}`}>
                  {label}
                </span>
              </div>
              {i < STEP_LABELS.length - 1 && (
                <div className={`flex-1 h-px w-8 ${isDone ? "bg-indigo-300" : "bg-slate-200"}`} />
              )}
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                결정 제목 <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="예: 어떤 노트북을 살까?"
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                설명 <span className="text-slate-400 font-normal">(선택)</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="이 결정에 대한 배경이나 맥락을 입력하세요"
                rows={3}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 resize-none"
              />
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div>
            <p className="text-xs text-slate-500 mb-4">
              어떤 기준으로 평가할지 입력하고 중요도(가중치)를 설정하세요.
            </p>
            <div className="space-y-2.5 mb-4">
              {criteria.map((criterion, i) => (
                <div key={criterion.id} className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 w-5 text-right">{i + 1}</span>
                  <input
                    type="text"
                    value={criterion.name}
                    onChange={(e) => updateCriterion(criterion.id, "name", e.target.value)}
                    placeholder="예: 가격, 성능, 편의성…"
                    className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400"
                  />
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-slate-400">중요도</span>
                    <select
                      value={criterion.weight}
                      onChange={(e) =>
                        updateCriterion(criterion.id, "weight", Number(e.target.value))
                      }
                      className="border border-slate-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                    >
                      {[1, 2, 3, 4, 5].map((w) => (
                        <option key={w} value={w}>
                          {"★".repeat(w)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    onClick={() => removeCriterion(criterion.id)}
                    disabled={criteria.length === 1}
                    className="text-slate-300 hover:text-red-400 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={addCriterion}
              className="flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              기준 추가
            </button>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div>
            <p className="text-xs text-slate-500 mb-4">
              비교할 선택지를 2개 이상 입력하세요.
            </p>
            <div className="space-y-2.5 mb-4">
              {options.map((option, i) => (
                <div key={option.id} className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 w-5 text-right">{i + 1}</span>
                  <input
                    type="text"
                    value={option.name}
                    onChange={(e) => updateOption(option.id, "name", e.target.value)}
                    placeholder="예: MacBook Pro, 경쟁사 A…"
                    className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400"
                  />
                  <input
                    type="text"
                    value={option.description ?? ""}
                    onChange={(e) => updateOption(option.id, "description", e.target.value)}
                    placeholder="간단한 설명 (선택)"
                    className="w-36 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400"
                  />
                  <button
                    onClick={() => removeOption(option.id)}
                    disabled={options.length <= 2}
                    className="text-slate-300 hover:text-red-400 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={addOption}
              className="flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              선택지 추가
            </button>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-6">
        <button
          onClick={() => setStep((s) => Math.max(1, s - 1) as Step)}
          disabled={step === 1}
          className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          이전
        </button>
        {step < 3 ? (
          <button
            onClick={() => setStep((s) => (s + 1) as Step)}
            disabled={!canNext}
            className="px-5 py-2 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            다음
          </button>
        ) : (
          <button
            disabled={!canNext}
            className="px-5 py-2 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            onClick={() => alert("목업 데이터 단계입니다. 실제 저장 기능은 추후 구현 예정이에요!")}
          >
            매트릭스 생성
          </button>
        )}
      </div>

      {/* Preview */}
      {step === 3 && options.filter((o) => o.name).length >= 2 && (
        <div className="mt-6 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
          <h3 className="text-xs font-semibold text-indigo-700 mb-2">미리보기</h3>
          <p className="text-sm font-semibold text-slate-900">{title}</p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {options.filter((o) => o.name).map((o) => (
              <span key={o.id} className="text-xs bg-white text-indigo-600 border border-indigo-200 rounded-full px-2 py-0.5">
                {o.name}
              </span>
            ))}
          </div>
          <p className="text-xs text-indigo-600 mt-2">
            {criteria.filter((c) => c.name).length}개 기준으로 {options.filter((o) => o.name).length}개 선택지를 비교합니다.
          </p>
        </div>
      )}
    </div>
  );
}
