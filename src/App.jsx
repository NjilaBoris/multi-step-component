import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import useMeasure from "react-use-measure";

const App = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState();
  const [ref, bounds] = useMeasure();

  const contents = useMemo(() => {
    switch (currentStep) {
      case 0:
        return (
          <>
            <h2 className="mb-2 font-semibold">This is step one</h2>
            <p>
              This is a multi-step component. It's a great way to guide users
              through a process.
            </p>
            <div className="mt-5 animate-pulse flex flex-col gap-2">
              <div className="h-6 w-64 bg-zinc-200" />
              <div className="h-6 w-48 bg-zinc-200" />
              <div className="h-6 w-24 bg-zinc-200" />
              <div className="h-6 w-96 bg-zinc-200" />
            </div>
          </>
        );
      case 1:
        return (
          <>
            <h2 className="mb-2 font-semibold">This is step two</h2>
            <p>
              In this step we could explain for example that this component is
              created using Framer Motion and uses 2 concepts of motion.
            </p>
            <div className="mt-5 animate-pulse flex flex-col gap-2">
              <div className="h-6 w-64 bg-zinc-200" />
              <div className="h-6 w-48 bg-zinc-200" />
              <div className="h-6 w-96 bg-zinc-200" />
            </div>
          </>
        );
      case 2:
        return (
          <>
            <h2 className="mb-2 font-semibold">This is step three</h2>
            <p>
              The concepts are: Height Animations and Direction Awareness
              motion. Have you noticed how them work?
            </p>
            <div className="mt-5 animate-pulse flex flex-col gap-2">
              <div className="h-6 w-64 bg-zinc-200" />
              <div className="h-6 w-48 bg-zinc-200" />
              <div className="h-6 w-32 bg-zinc-200" />
              <div className="h-6 w-64 bg-zinc-200" />
              <div className="h-6 w-96 bg-zinc-200" />
            </div>
          </>
        );
    }
  }, [currentStep]);

  const variants = {
    initial: (custom) => ({
      x: `${100 * custom}%`,
      filter: "blur(3px)",
      opacity: 0,
    }),
    animate: () => ({
      x: 0,
      filter: "blur(0)",
      opacity: 1,
    }),
    exit: (custom) => ({
      x: `${-100 * custom}%`,
      filter: "blur(3px)",
      opacity: 0,
    }),
  };
  return (
    <div className="flex min-h-[500px] w-full min-w-[300px] items-center justify-center p-6 ">
      <MotionConfig transition={{ type: "spring", bounce: 0, duration: 0.5 }}>
        <motion.div
          animate={{ height: bounds.height }}
          className="relative mx-auto w-[550px] overflow-hidden rounded-lg bg-neutral-300/15 shadow-sm"
        >
          <div className="h-fit p-6" ref={ref}>
            <AnimatePresence
              mode="popLayout"
              initial={false}
              custom={direction}
            >
              <motion.div
                key={currentStep}
                variants={variants}
                initial="initial"
                animate="animate"
                exit="exit"
                custom={direction}
              >
                {contents}
              </motion.div>
            </AnimatePresence>

            <motion.div layout className="mt-8 flex justify-between">
              <button
                className="h-8 w-fit rounded-full px-4 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium text-neutral-800 cursor-pointer shadow-sm"
                disabled={currentStep === 0}
                onClick={() => {
                  if (currentStep === 0) {
                    return;
                  }
                  setDirection(-1);
                  setCurrentStep((prev) => prev - 1);
                }}
              >
                Back
              </button>
              <button
                className="relative h-8 w-fit disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer rounded-full bg-gradient-to-b from-[#1994ff] to-[#157cff] px-5 text-sm font-medium text-white shadow-sm"
                disabled={currentStep === 2}
                onClick={() => {
                  if (currentStep === 2) {
                    return;
                  }
                  setDirection(1);
                  setCurrentStep((prev) => prev + 1);
                }}
              >
                Continue
              </button>
            </motion.div>
          </div>
        </motion.div>
      </MotionConfig>
    </div>
  );
};

export default App;
