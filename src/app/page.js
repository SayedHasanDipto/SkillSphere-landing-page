import Image from "next/image";
import Hero from "./component/Hero";
import Popularcourses from "./component/Popularcourses";

export default function Home() {
  return (
    <main className="bg-white text-black">
      <Hero></Hero>
      <Popularcourses></Popularcourses>
    </main>
  );
}
