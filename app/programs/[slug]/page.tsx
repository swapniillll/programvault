import { notFound } from "next/navigation";
import ProgramVault from "@/components/program-vault";
import { getProgramBySlug, programs } from "@/lib/programs";

export function generateStaticParams() {
  return programs.map((program) => ({ slug: program.slug }));
}

type ProgramPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProgramPage({ params }: ProgramPageProps) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) notFound();
  return <ProgramVault initialProgramSlug={program.slug} />;
}
