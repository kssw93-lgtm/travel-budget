declare module 'virtual:cost-ranks' {
  /** 도시 id → 1인 1일 경비(USD 환산) 순위와 순위를 매긴 도시 수(vite.config.ts 가 빌드 때 계산) */
  export const costRanks: Record<string, { rank: number; count: number }>;
}
