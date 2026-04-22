export type UserRole = "coach" | "player" | "parent";

export interface AppUser {
  uid: string;
  email: string;
  role: UserRole;
  displayName: string;
}

export interface PlayerStat {
  id: string;
  playerId: string;
  date: string;
  runs: number;
  wickets: number;
  attendance: "present" | "absent";
}

export interface AcademyPlayer {
  id: string;
  name: string;
  age: number;
  role: "batsman" | "bowler" | "all-rounder" | "wicket-keeper";
  guardianName?: string;
  coachFeedback?: string;
}
