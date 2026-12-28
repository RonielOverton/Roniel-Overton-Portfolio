import { site } from "@/lib/site";

export default function Home() {
  return (
    <div className="wrap py-16">
      <h1 className="text-5xl">{site.name}</h1>
    </div>
  );
}
