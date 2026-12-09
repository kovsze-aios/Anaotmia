"use client";

import { createContext, useContext } from "react";

export interface AuthUser {
  user_id: string;
  email: string;
  imie: string;
  rola: string;
  data_rejestracji: string;
}

export type AuthModalTab = "register" | "login";

export interface PendingCourseInterest {
  slug: string;
  title: string;
}

export interface AuthSuccessPayload {
  user: AuthUser;
  activeCourses: string[];
  interestedCourseSlugs: string[];
}

export interface OpenAuthModalOptions {
  tab?: AuthModalTab;
  pendingCourse?: PendingCourseInterest;
}

export interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  activeCourses: string[];
  interestedCourseSlugs: string[];
  interestCounts: Record<string, number>;
  discordInviteUrl: string | null;
  modalOpen: boolean;
  modalTab: AuthModalTab;
  pendingCourse: PendingCourseInterest | null;
  openAuthModal: (options?: OpenAuthModalOptions) => void;
  closeAuthModal: () => void;
  setModalTab: (tab: AuthModalTab) => void;
  logout: () => Promise<void>;
  toggleCourseInterest: (courseSlug: string, courseTitle: string) => Promise<void>;
  refreshInterestCounts: () => Promise<void>;
  refreshSession: () => Promise<AuthSuccessPayload | null>;
  showToast: (msg: string) => void;
  completeAuthSuccess: (payload: AuthSuccessPayload) => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return ctx;
}
