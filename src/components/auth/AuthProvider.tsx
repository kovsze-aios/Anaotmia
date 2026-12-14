"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CheckCircle2 } from "lucide-react";
import {
  AuthContext,
  type AuthModalTab,
  type AuthSuccessPayload,
  type AuthUser,
  type OpenAuthModalOptions,
  type PendingCourseInterest,
} from "./auth-context";
import { AuthModal } from "./AuthModal";
import { DEFAULT_DISCORD_INVITE_URL } from "@/lib/social";

export { useAuth } from "./auth-context";
export type {
  AuthContextValue,
  AuthModalTab,
  AuthSuccessPayload,
  AuthUser,
  OpenAuthModalOptions,
  PendingCourseInterest,
} from "./auth-context";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeCourses, setActiveCourses] = useState<string[]>([]);
  const [interestedCourseSlugs, setInterestedCourseSlugs] = useState<string[]>(
    [],
  );
  const [interestCounts, setInterestCounts] = useState<Record<string, number>>(
    {},
  );
  const [discordInviteUrl, setDiscordInviteUrl] = useState<string | null>(
    DEFAULT_DISCORD_INVITE_URL,
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<AuthModalTab>("register");
  const [pendingCourse, setPendingCourse] =
    useState<PendingCourseInterest | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 4500);
  }, []);

  const refreshInterestCounts = useCallback(async () => {
    try {
      const res = await fetch("/api/courses/interest", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as {
        counts?: Record<string, number>;
        interestedCourseSlugs?: string[];
      };
      if (data.counts && typeof data.counts === "object") {
        setInterestCounts(data.counts);
      }
      if (Array.isArray(data.interestedCourseSlugs)) {
        setInterestedCourseSlugs(data.interestedCourseSlugs);
      }
    } catch {
      // Non-fatal background refresh failure
    }
  }, []);

  const refreshSession = useCallback(async (): Promise<AuthSuccessPayload | null> => {
    try {
      const meRes = await fetch("/api/auth/me", { cache: "no-store" });
      if (!meRes.ok) return null;
      const meData = (await meRes.json()) as {
        user?: AuthUser | null;
        activeCourses?: string[];
        interestedCourseSlugs?: string[];
        discordInviteUrl?: string | null;
      };
      setUser(meData.user ?? null);
      setActiveCourses(meData.activeCourses ?? []);
      setInterestedCourseSlugs(meData.interestedCourseSlugs ?? []);
      if (meData.discordInviteUrl !== undefined) {
        setDiscordInviteUrl(
          meData.discordInviteUrl?.trim() || DEFAULT_DISCORD_INVITE_URL,
        );
      }
      if (!meData.user) return null;
      return {
        user: meData.user,
        activeCourses: meData.activeCourses ?? [],
        interestedCourseSlugs: meData.interestedCourseSlugs ?? [],
      };
    } catch {
      return null;
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function hydrateSession() {
      try {
        const [meRes, interestRes] = await Promise.all([
          fetch("/api/auth/me", { cache: "no-store" }),
          fetch("/api/courses/interest", { cache: "no-store" }),
        ]);

        if (!active) return;

        if (meRes.ok) {
          const meData = (await meRes.json()) as {
            user?: AuthUser | null;
            activeCourses?: string[];
            interestedCourseSlugs?: string[];
            discordInviteUrl?: string | null;
          };
          setUser(meData.user ?? null);
          setActiveCourses(meData.activeCourses ?? []);
          setInterestedCourseSlugs(meData.interestedCourseSlugs ?? []);
          setDiscordInviteUrl(
            meData.discordInviteUrl?.trim() || DEFAULT_DISCORD_INVITE_URL,
          );
        }

        if (interestRes.ok) {
          const intData = (await interestRes.json()) as {
            counts?: Record<string, number>;
            interestedCourseSlugs?: string[];
          };
          if (intData.counts) {
            setInterestCounts(intData.counts);
          }
          if (Array.isArray(intData.interestedCourseSlugs)) {
            setInterestedCourseSlugs(intData.interestedCourseSlugs);
          }
        }
      } catch {
        // Ignore transient offline errors on mount
      } finally {
        if (active) setLoading(false);
      }
    }

    void hydrateSession();
    return () => {
      active = false;
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const openAuthModal = useCallback((options?: OpenAuthModalOptions) => {
    setModalTab(options?.tab ?? "register");
    setPendingCourse(options?.pendingCourse ?? null);
    setModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setModalOpen(false);
    setPendingCourse(null);
  }, []);

  const logout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Proceed resetting client state
    }
    setUser(null);
    setActiveCourses([]);
    setInterestedCourseSlugs([]);
    showToast("Wylogowano z konta.");
  }, [showToast]);

  const toggleCourseInterest = useCallback(
    async (courseSlug: string, courseTitle: string) => {
      if (!user) {
        openAuthModal({
          tab: "register",
          pendingCourse: { slug: courseSlug, title: courseTitle },
        });
        return;
      }

      const res = await fetch("/api/courses/interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseSlug,
          courseTitle,
          mode: "toggle",
        }),
      });

      if (res.status === 401) {
        setUser(null);
        setInterestedCourseSlugs([]);
        openAuthModal({
          tab: "login",
          pendingCourse: { slug: courseSlug, title: courseTitle },
        });
        return;
      }

      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        showToast(err.error || "Nie udało się zapisać zainteresowania kursem.");
        return;
      }

      const data = (await res.json()) as {
        interested: boolean;
        counts: Record<string, number>;
        interestedCourseSlugs: string[];
      };

      setInterestCounts(data.counts ?? {});
      setInterestedCourseSlugs(data.interestedCourseSlugs ?? []);
      showToast(
        data.interested
          ? `Zainteresowanie kursem ${courseTitle} zostało zapisane!`
          : `Usunięto powiadomienie dla kursu ${courseTitle}.`,
      );
    },
    [user, openAuthModal, showToast],
  );

  const completeAuthSuccess = useCallback(
    async (payload: AuthSuccessPayload) => {
      setUser(payload.user);
      setActiveCourses(payload.activeCourses ?? []);
      setInterestedCourseSlugs(payload.interestedCourseSlugs ?? []);

      const pending = pendingCourse;
      setModalOpen(false);
      setPendingCourse(null);

      if (pending) {
        try {
          const res = await fetch("/api/courses/interest", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              courseSlug: pending.slug,
              courseTitle: pending.title,
              mode: "ensure",
            }),
          });
          if (res.ok) {
            const data = (await res.json()) as {
              counts?: Record<string, number>;
              interestedCourseSlugs?: string[];
            };
            if (data.counts) setInterestCounts(data.counts);
            if (Array.isArray(data.interestedCourseSlugs)) {
              setInterestedCourseSlugs(data.interestedCourseSlugs);
            }
            showToast(
              `Zainteresowanie kursem ${pending.title} zostało zapisane!`,
            );
            return;
          }
        } catch {
          // Fall through to welcome toast
        }
      }

      showToast(`Witaj, ${payload.user.imie}!`);
    },
    [pendingCourse, showToast],
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        activeCourses,
        interestedCourseSlugs,
        interestCounts,
        discordInviteUrl,
        modalOpen,
        modalTab,
        pendingCourse,
        openAuthModal,
        closeAuthModal,
        setModalTab,
        logout,
        toggleCourseInterest,
        refreshInterestCounts,
        refreshSession,
        showToast,
        completeAuthSuccess,
      }}
    >
      {children}
      <AuthModal />
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          data-testid="auth-toast"
          className="fixed bottom-4 left-1/2 z-[95] flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-2 rounded-full border border-emerald-500/40 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-xl dark:border-emerald-500/40 dark:bg-zinc-900 dark:text-zinc-100"
        >
          <CheckCircle2
            className="size-4 shrink-0 text-emerald-400"
            aria-hidden="true"
          />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </AuthContext.Provider>
  );
}
