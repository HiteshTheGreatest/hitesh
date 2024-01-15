import { useEffect } from 'react'

interface Props {
  active: "home" | "projects" | "skills";
}

export default function Navbar({ active }: Props) {
  useEffect(() => {
    const element = document.getElementById(active);
    element?.classList.add("text-white");
  }, [])
  

  return (
    <div className="absolute w-[98%]">
      <nav className="flex justify-between px-4 py-3 text-white/80 bg-black/30 items-center rounded-b-lg">
        <h1 className="font-thin text-3xl" id="home">
          <a href="/">hvlxh</a>
        </h1>
        <ul className="inline-flex">
          <li className="pr-5" id="projects">
            <a href="/projects">Projects</a>
          </li>
          <li>
            <a href="/skills" id="skills">
              Skills
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}
