'use client'
import { usePathname } from "next/navigation";

function About() {
  const pathname = usePathname();
  console.log(pathname);

  return (
    <div>About</div>
  )
}

export default About;