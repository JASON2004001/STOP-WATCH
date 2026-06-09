import { useRef, useState } from "react";

const StopWatch = () => {
  const [time, setTime] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
    miliseconds: 0,
  });

  const timerRef = useRef(null);

  function startTimer() {
    if (timerRef.current !== null) return;

    timerRef.current = setInterval(() => {
      setTime((prevTime) => {
        let { hours, minutes, seconds, miliseconds } = prevTime;

        miliseconds += 1;

        if (miliseconds === 100) {
          seconds += 1;
          miliseconds = 0;
        }

        if (seconds === 60) {
          minutes += 1;
          seconds = 0;
        }

        if (minutes === 60) {
          hours += 1;
          minutes = 0;
        }

        return { hours, minutes, seconds, miliseconds };
      });
    }, 10);
  }

  function stopTimer() {
    if (timerRef.current === null) return;

    clearInterval(timerRef.current);
    timerRef.current = null;
  }

  function resetTimer() {
    stopTimer();
    setTime({ hours: 0, minutes: 0, seconds: 0, miliseconds: 0 });
  }

  const includeZero = (value) => (value < 10 ? `0${value}` : value);

  return (
    <div className="bg-blue-500 min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold text-white mb-6">
        {includeZero(time.hours)}:{includeZero(time.minutes)}:
        {includeZero(time.seconds)}:{includeZero(time.miliseconds)}
      </h1>
      <div>
        <button
          className="bg-yellow-500 text-white px-4 py-2 rounded mr-2"
          onClick={startTimer}
        >
          Start
        </button>
        <button
          className="bg-blue-900 text-white px-4 py-2 rounded mr-2"
          onClick={stopTimer}
        >
          Stop
        </button>
        <button
          className="bg-orange-500 text-white px-4 py-2 rounded"
          onClick={resetTimer}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default StopWatch;
