import { getMatrix } from "@/data/mockData";
import MatrixDetail from "@/components/MatrixDetail";
import { notFound } from "next/navigation";

export default async function MatrixPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const matrix = getMatrix(id);

  if (!matrix) notFound();

  return <MatrixDetail matrix={matrix} />;
}
