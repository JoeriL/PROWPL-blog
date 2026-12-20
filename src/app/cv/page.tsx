import { Suspense } from "react";
import { connection } from "next/server";
import { getInternshipStats, getInternshipGoals } from "@/lib/actions";
import { getCvPrivateFields } from "@/lib/cv-private";
import { ResumeView } from "@/components/ResumeView";

export const metadata = {
  title: "Mijn CV & Stage Portfolio | Joeri Lommers - Aertssen NV",
  description:
    "Bekijk twee versies van het CV van Joeri Lommers: het Stage Portfolio CV en het gecombineerde Fusion CV.",
};

async function CvContent() {
  // Defer to request time so CV_INCLUDE_PRIVATE and private .env fields
  // are never baked into a static/cached build.
  await connection();

  const [stats, goals] = await Promise.all([
    getInternshipStats(),
    getInternshipGoals(),
  ]);

  const privateFields = getCvPrivateFields();

  return (
    <ResumeView
      stats={stats}
      goals={goals}
      privateFields={privateFields}
    />
  );
}

export default function CvPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-muted-foreground text-sm animate-pulse flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            Laden van CV en portfolio...
          </div>
        </div>
      }
    >
      <CvContent />
    </Suspense>
  );
}
