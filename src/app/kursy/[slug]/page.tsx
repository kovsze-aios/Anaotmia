import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Topbar } from "@/components/Topbar";
import { Footer } from "@/components/Footer";
import { CourseDetailView } from "@/components/courses/CourseDetailView";
import { CourseComingSoonView } from "@/components/courses/CourseComingSoonView";
import { getCourseBySlug, SPORTNOTES_COURSES } from "@/data/courses";
import { getSidebarNavigation } from "@/server";

const REDIRECTED_LEGACY_COURSE_SLUGS = new Set([
  "matura-informatyka-rozszerzona",
  "biochemia-sportu-i-suplementacja-evidence-based",
]);

export function generateStaticParams() {
  return SPORTNOTES_COURSES.map((course) => ({
    slug: course.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (REDIRECTED_LEGACY_COURSE_SLUGS.has(slug)) {
    return { title: "Kursy SportNotes" };
  }
  const course = getCourseBySlug(slug);
  if (!course) {
    return { title: "Kurs nie znaleziony" };
  }
  return {
    title: `${course.title} — Kurs SportNotes`,
    description: course.subtitle,
    openGraph: {
      siteName: "SportNotes",
    },
  };
}

export default async function KursDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (REDIRECTED_LEGACY_COURSE_SLUGS.has(slug)) {
    redirect("/kursy");
  }
  const course = getCourseBySlug(slug);
  if (!course) {
    notFound();
  }

  const navigation = getSidebarNavigation();

  if (course.availability === "coming_soon") {
    return <CourseComingSoonView course={course} navigation={navigation} />;
  }

  return (
    <main className="overflow-x-clip">
      <Topbar navigation={navigation} />
      <CourseDetailView course={course} />
      <Footer />
    </main>
  );
}
