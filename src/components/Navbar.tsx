import { useState, useEffect } from "react";

export default function ThemeToggle() {
  return (
    <nav className="flex justify-between px-4 py-3 text-white bg-black/30 items-center mx-3 rounded-b-lg">
        <h1 className="font-thin text-3xl">
          <a href="/">hvlxh</a>
        </h1>
        <ul className="inline-flex">
            <li className="pr-5">
              <a href="/projects">Projects</a>
            </li>
            <li>
              <a href="/skills">Skills</a>
            </li>
        </ul>
    </nav>
  );
}