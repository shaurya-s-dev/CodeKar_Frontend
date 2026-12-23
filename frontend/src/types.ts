import type { Problem } from "./Practice";
export type Attempt = {
  slug: string;
  language?: string;
  seconds: number;
  at: number;
  verdict: string;
};
export type Stats = {
  name: string;
  sample?: boolean;
  ranking: { name: string; wins: number }[];
  wins: number;
  cups: number;
  attempts: Attempt[];
  custom?: { name?: string; icon?: string };
};
export type Match = {
  slug: string;
  players: string[];
  seat: number;
  scores: number[];
  tries: number[];
  tickets?: number[];
  pendingHint?: boolean[];
  winner?: string;
  end: number;
  finished: boolean;
  overtime?: boolean;
  messages: { from: string; help?: boolean; text: string }[];
};
export type RoomData = {
  title?: string;
  size: number;
  code: string;
  now: number;
  players: string[];
  finished?: boolean;
  champion?: string;
  sample?: boolean;
  rounds: Match[][];
};
export type RoomRequest = (
  payload: Record<string, unknown>,
) => Promise<RoomData>;
export type Overview = { stats: Stats; catalog: Problem[] };
export type Recent = Pick<
  RoomData,
  "code" | "title" | "size" | "champion" | "finished"
>;
export function remember(
  list: Recent[],
  { code, title, size, champion, finished }: Recent,
) {
  return [
    { code, title, size, champion, finished },
    ...list.filter((r) => r.code !== code),
  ].slice(0, 12);
}
