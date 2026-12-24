import Experience from "@/components/Experience";


export default function Home({projectName}) {
  return (
    <main className="w-full">
      <Experience projectName={projectName}/>
    </main>
  );
}
