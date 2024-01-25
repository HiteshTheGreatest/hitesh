import { useEffect } from 'preact/hooks'
import '../styles/about.css'

export default function About() {
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("own-show");
            } else {
              entry.target.classList.remove("own-show");
            }
          }
        });

        const hiddenElements = document.querySelectorAll(".own-hidden");
        hiddenElements.forEach((el) => observer.observe(el));
    }, [])

    return (
      <div id="title" className="center text-center">
        <div>
          <h1 className="anime sm:pl-10 font-bold sm:text-5xl text-3xl text-white own-hidden">
            Hello, I'm <span className="text-yellow-300">Hitesh</span>!
          </h1>
          <p className="anime sm:pl-11 font-light text-sm text-white/70 own-hidden">
            Full Stack, Software Developer
          </p>

          <p className="anime mt-5 sm:pl-11 font-light text-md text-white/50 own-hidden">
            I'm an full stack developer located in Tamil Nadu, India. I make
            websites and Command User Interface or CLI stuffs
          </p>
        </div>

        <div id="socials" className="inline-flex sm:pl-11 mt-5">
          <a
            className="logo own-hidden mr-4"
            href="https://github.com/hitesh-can-code"
          >
            <img
              src={"/github.svg"}
              className="w-7 h-7 text-white/80 hover:text-white"
            />
          </a>
          <a
            className="logo own-hidden mr-4"
            href="https://discord.com/users/879776205660880926"
          >
            <img
              src={"/discord.svg"}
              className="w-9 h-9 text-white/80 hover:text-white"
            />
          </a>

          <a
            className="logo own-hidden"
            href="mailto:monsta22019@gmail.com"
          >
            <img
              src={"/gmail.svg"}
              className="w-7 h-7 text-white/80 hover:text-white"
            />
          </a>
        </div>
      </div>
    );
}