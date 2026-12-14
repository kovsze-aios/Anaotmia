import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Topbar } from "@/components/Topbar";
import { Footer } from "@/components/Footer";
import { CourseDetailView } from "@/components/courses/CourseDetailView";
import { getCourseBySlug, SPORTNOTES_COURSES } from "@/data/courses";
import { getSidebarNavigation } from "@/server";

const REDIRECTED_LEGACY_COURSE_SLUGS = new Set([
  "matura-informatyka-rozszerzona",
  "biochemia-sportu-i-suplementacja-evidence-based",
]);

export function generateStaticParams() {
  return SPORTNOTES_COURSES.filter(
    (course) => course.availability === "available",
  ).flatMap((course) =>
    course.modules.flatMap((mod) =>
      mod.lessons.map((lesson) => ({
        slug: course.slug,
        lesson: lesson.id,
      })),
    ),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; lesson: string }>;
}): Promise<Metadata> {
  const { slug, lesson } = await params;
  if (REDIRECTED_LEGACY_COURSE_SLUGS.has(slug)) {
    return { title: "Kursy SportNotes" };
  }
  const course = getCourseBySlug(slug);
  if (!course) {
    return { title: "Kurs nie znaleziony" };
  }
  const matchedLesson = course.modules
    .flatMap((m) => m.lessons)
    .find((l) => l.id === lesson);
  if (!matchedLesson) {
    return { title: `${course.title} — Kurs SportNotes` };
  }
  return {
    title: `${matchedLesson.title} — ${course.title}`,
    description: matchedLesson.summary,
    openGraph: {
      siteName: "SportNotes",
    },
  };
}

export default async function KursLessonPage({
  params,
}: {
  params: Promise<{ slug: string; lesson: string }>;
}) {
  const { slug, lesson } = await params;
  if (REDIRECTED_LEGACY_COURSE_SLUGS.has(slug)) {
    redirect("/kursy");
  }
  const course = getCourseBySlug(slug);
  if (!course) {
    notFound();
  }
  if (course.availability === "coming_soon") {
    redirect(`/kursy/${course.slug}`);
  }

  const matchedLesson = course.modules
    .flatMap((m) => m.lessons)
    .find((l) => l.id === lesson);
  if (!matchedLesson) {
    notFound();
  }

  const navigation = getSidebarNavigation();

  return (
    <main className="overflow-x-clip">
      <Topbar navigation={navigation} />
      <CourseDetailView course={course} initialLessonId={matchedLesson.id} />
      <Footer />
    </main>
  );
}
