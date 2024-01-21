import { useEffect } from "preact/hooks"

interface Props {
  active: "home" | "projects" | "skills";
}

export default function Navbar({ active }: Props) {
  useEffect(() => {
    const element = document.getElementById(active);
    element?.classList.add("text-white");
  }, []);

  return (
    <div className="fixed w-full">
      <nav className="flex justify-between px-4 py-2 text-white/80 bg-black/80 items-center border-b-2 border-white/20">
        <h1 className="font-thin text-3xl" id="home">
          <a href="/">hvlxh</a>
        </h1>
        <ul className="inline-flex">
          <li className="pr-8" id="projects">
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
