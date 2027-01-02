import FatwaList from "@/app/components/FatwaList";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  console.log("id", params);

  const { id } = await params;
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/fatwa/basecategory?${new URLSearchParams(
      {
        id: id.toString(),
      },
    )}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch fatwas");
  }

  const data = await response.json();

  return (
    <div className="min-w-screen my-5">
      <FatwaList fatwas={data} />
    </div>
  );
}
