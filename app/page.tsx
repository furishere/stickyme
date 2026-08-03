import Navbar from "@/components/Navbar";
import Stickynote from "@/components/stickynote";

export default function Home() {
  return <div>
  <Navbar />
  <div className="flex justify-center">
  <Stickynote />
  </div>
  </div>
}
