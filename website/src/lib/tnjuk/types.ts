export type Mode = "bm25" | "hybrid";
export type Citation = {
  id: string; chunkId: string; title: string; source: string; section: string;
  text: string; urls: string[]; sourceStatus: string; checkedOn: string | null;
  sparseRank: number | null; denseRank: number | null; score: number;
};
export type Claim = { text: string; citationId: string; quote: string };
export type RankedItem = { title: string; section: string; chunkId: string; rank: number; score: number };
export type ChatResult = {
  status: "answer" | "insufficient" | "out_of_scope" | "unavailable";
  claims: Claim[]; citations: Citation[]; provider: string | null; model: string | null;
  mode: Mode; retrievalMs: number; generationMs: number | null;
  attempts: { provider: string; result: string }[];
  comparison: { sparse: RankedItem[]; dense: RankedItem[]; fused: RankedItem[] };
  reason?: string;
};
