import { use, useEffect, useRef, useState, useLayoutEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

function App() {
  const boxRef = useRef();
  const containerRef = useRef();
  gsap.registerPlugin(ScrollTrigger);
  const grayRef = useRef(null);
  const blackRef = useRef(null);
  const redRef = useRef(null);
  const cyanRef = useRef(null);
  const textRef = useRef(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=3100",
          scrub: 1.2,
          anticipatePin: 1,

          pin: true,
        },
      });
      tl.from(cyanRef.current, { xPercent: -100 })
        .from(grayRef.current, { xPercent: 100 })
        .from(blackRef.current, { yPercent: 100 })
        .from(textRef.current, { opacity: 0, x: -50 }, "<") // "<" starts at same time
        .from(boxRef.current, {
          x: window.innerWidth,
          rotation: 360,
          duration: 2,
        }) // box anim inside timeline
        .from(redRef.current, { yPercent: -100 });
    });
    return () => ctx.revert(); // IMPORTANT FIX
  }, []);

  return (
    <>
      <div className="h-[500vh] w-screen overflow-hidden">
        <div
          ref={containerRef}
          className=" w-screen h-screen overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-neutral-950 h-screen w-screen flex flex-col justify-center items-center">
            <h1 className="text-white font-mono text-6xl  ">hi this is rax</h1>
            <h1 className="text-white font-mono text-3xl  ">
              welcome to ma piece on internet
            </h1>
          </div>
          <div
            ref={cyanRef}
            className="absolute inset-0 bg-white h-screen w-screen flex items-center justify-center text-3xl"
          >
            assss smoooothhhhhh assssss ittt shoullldddd beeeeeeeee
          </div>

          <div
            ref={grayRef}
            className="absolute inset-0 bg-gray-900 flex flex-col items-center justify-center h-screen w-screen"
          >
            <h1 className="text-white font-mono text-6xl  ">
              keep scrollingggggg
            </h1>
            <h1 className="text-white font-mono text-3xl  ">
              you aint seen nothin yetttttttt
            </h1>
          </div>
          <div
            ref={blackRef}
            className="absolute inset-0 bg-black h-screen w-screen flex justify-center items-center"
          >
            <div
              ref={boxRef}
              className="bg-blue-500 w-22 h-22 rounded-3xl z-10"
            ></div>
            <div ref={textRef} className="text-white text-2xl opacity-100 z-20">
              Holaaa, I am fassttt asss faqq boiieeeeee
            </div>
          </div>
          <div
            ref={redRef}
            className="absolute inset-0 bg-white flex flex-col items-center justify-center h-screen w-screen"
          >
            <h1 className="text-black text-6xl">
              scrollllll uppppp forrrr moreeeeeee
            </h1>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
