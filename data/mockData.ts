import { Matrix } from "@/types/matrix";

export const mockMatrices: Matrix[] = [
  {
    id: "1",
    title: "노트북 구매 결정",
    description: "새 업무용 노트북을 선택하기 위한 비교 분석",
    createdAt: "2026-03-20",
    updatedAt: "2026-03-25",
    criteria: [
      { id: "c1", name: "가격", weight: 5, description: "총 구매 비용 (낮을수록 좋음)" },
      { id: "c2", name: "성능", weight: 4, description: "CPU, RAM, GPU 성능 종합" },
      { id: "c3", name: "배터리", weight: 3, description: "배터리 지속 시간" },
      { id: "c4", name: "디자인", weight: 2, description: "외관 및 휴대성" },
      { id: "c5", name: "A/S", weight: 3, description: "국내 서비스센터 접근성" },
    ],
    options: [
      { id: "o1", name: "MacBook Pro 14", description: "Apple M4 Pro, 512GB" },
      { id: "o2", name: "Dell XPS 15", description: "Intel i7, RTX 4060, 512GB" },
      { id: "o3", name: "LG 그램 16", description: "Intel i7, 16GB, 512GB" },
      { id: "o4", name: "Samsung Galaxy Book4", description: "Intel i7, OLED, 512GB" },
    ],
    scores: [
      // MacBook Pro
      { optionId: "o1", criterionId: "c1", value: 3 },
      { optionId: "o1", criterionId: "c2", value: 10 },
      { optionId: "o1", criterionId: "c3", value: 9 },
      { optionId: "o1", criterionId: "c4", value: 9 },
      { optionId: "o1", criterionId: "c5", value: 5 },
      // Dell XPS
      { optionId: "o2", criterionId: "c1", value: 5 },
      { optionId: "o2", criterionId: "c2", value: 9 },
      { optionId: "o2", criterionId: "c3", value: 6 },
      { optionId: "o2", criterionId: "c4", value: 7 },
      { optionId: "o2", criterionId: "c5", value: 7 },
      // LG 그램
      { optionId: "o3", criterionId: "c1", value: 7 },
      { optionId: "o3", criterionId: "c2", value: 7 },
      { optionId: "o3", criterionId: "c3", value: 9 },
      { optionId: "o3", criterionId: "c4", value: 8 },
      { optionId: "o3", criterionId: "c5", value: 9 },
      // Samsung
      { optionId: "o4", criterionId: "c1", value: 6 },
      { optionId: "o4", criterionId: "c2", value: 7 },
      { optionId: "o4", criterionId: "c3", value: 7 },
      { optionId: "o4", criterionId: "c4", value: 8 },
      { optionId: "o4", criterionId: "c5", value: 9 },
    ],
  },
  {
    id: "2",
    title: "이직 회사 선택",
    description: "3개 회사 오퍼 중 최적의 이직처 결정",
    createdAt: "2026-03-15",
    updatedAt: "2026-03-22",
    criteria: [
      { id: "c1", name: "연봉", weight: 5 },
      { id: "c2", name: "성장 가능성", weight: 4 },
      { id: "c3", name: "워라밸", weight: 4 },
      { id: "c4", name: "기술 스택", weight: 3 },
      { id: "c5", name: "위치/출퇴근", weight: 3 },
      { id: "c6", name: "팀 문화", weight: 2 },
    ],
    options: [
      { id: "o1", name: "네이버", description: "대기업 / 판교" },
      { id: "o2", name: "Series B 스타트업", description: "핀테크 / 강남" },
      { id: "o3", name: "외국계 IT", description: "글로벌 SaaS / 강남" },
    ],
    scores: [
      { optionId: "o1", criterionId: "c1", value: 8 },
      { optionId: "o1", criterionId: "c2", value: 6 },
      { optionId: "o1", criterionId: "c3", value: 7 },
      { optionId: "o1", criterionId: "c4", value: 7 },
      { optionId: "o1", criterionId: "c5", value: 8 },
      { optionId: "o1", criterionId: "c6", value: 6 },

      { optionId: "o2", criterionId: "c1", value: 9 },
      { optionId: "o2", criterionId: "c2", value: 9 },
      { optionId: "o2", criterionId: "c3", value: 5 },
      { optionId: "o2", criterionId: "c4", value: 9 },
      { optionId: "o2", criterionId: "c5", value: 6 },
      { optionId: "o2", criterionId: "c6", value: 8 },

      { optionId: "o3", criterionId: "c1", value: 10 },
      { optionId: "o3", criterionId: "c2", value: 7 },
      { optionId: "o3", criterionId: "c3", value: 8 },
      { optionId: "o3", criterionId: "c4", value: 8 },
      { optionId: "o3", criterionId: "c5", value: 7 },
      { optionId: "o3", criterionId: "c6", value: 7 },
    ],
  },
  {
    id: "3",
    title: "사무실 이전 장소 결정",
    description: "서울 내 새 사무실 후보지 3곳 비교",
    createdAt: "2026-03-10",
    updatedAt: "2026-03-18",
    criteria: [
      { id: "c1", name: "임대료", weight: 5 },
      { id: "c2", name: "교통 접근성", weight: 4 },
      { id: "c3", name: "면적/공간", weight: 3 },
      { id: "c4", name: "주변 인프라", weight: 2 },
    ],
    options: [
      { id: "o1", name: "강남구 역삼동" },
      { id: "o2", name: "성수동 공유오피스" },
      { id: "o3", name: "마포구 합정동" },
    ],
    scores: [
      { optionId: "o1", criterionId: "c1", value: 4 },
      { optionId: "o1", criterionId: "c2", value: 9 },
      { optionId: "o1", criterionId: "c3", value: 7 },
      { optionId: "o1", criterionId: "c4", value: 9 },

      { optionId: "o2", criterionId: "c1", value: 6 },
      { optionId: "o2", criterionId: "c2", value: 8 },
      { optionId: "o2", criterionId: "c3", value: 6 },
      { optionId: "o2", criterionId: "c4", value: 8 },

      { optionId: "o3", criterionId: "c1", value: 8 },
      { optionId: "o3", criterionId: "c2", value: 7 },
      { optionId: "o3", criterionId: "c3", value: 8 },
      { optionId: "o3", criterionId: "c4", value: 7 },
    ],
  },
];

export function getMatrix(id: string): Matrix | undefined {
  return mockMatrices.find((m) => m.id === id);
}

export function computeResults(matrix: Matrix) {
  const totalWeight = matrix.criteria.reduce((sum, c) => sum + c.weight, 0);

  return matrix.options
    .map((option) => {
      const scoreDetails = matrix.criteria.map((criterion) => {
        const score = matrix.scores.find(
          (s) => s.optionId === option.id && s.criterionId === criterion.id
        );
        const raw = score?.value ?? 0;
        const weighted = raw * criterion.weight;
        return { criterion, raw, weighted };
      });

      const totalScore = scoreDetails.reduce((sum, s) => sum + s.raw, 0);
      const weightedScore = scoreDetails.reduce((sum, s) => sum + s.weighted, 0);
      const normalizedScore = totalWeight > 0 ? (weightedScore / (totalWeight * 10)) * 100 : 0;

      return { option, totalScore, weightedScore, normalizedScore, scores: scoreDetails };
    })
    .sort((a, b) => b.weightedScore - a.weightedScore)
    .map((result, index) => ({ ...result, rank: index + 1 }));
}
