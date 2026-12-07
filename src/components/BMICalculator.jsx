
import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, Scale, Ruler, RotateCcw } from "lucide-react";

function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);

  const calculateBMI = () => {
    const h = Number(height);
    const w = Number(weight);

    if (!h || !w || h < 50 || h > 250 || w < 10 || w > 350) {
      setResult({ error: "Please enter valid height and weight." });
      return;
    }

    const bmi = w / ((h / 100) * (h / 100));

    let category = "";
    let message = "";

    if (bmi < 18.5) {
      category = "Underweight";
      message = "Focus on balanced nutrition and strength training.";
    } else if (bmi < 25) {
      category = "Healthy range";
      message = "Keep building healthy habits and staying active!";
    } else if (bmi < 30) {
      category = "Overweight";
      message = "Regular activity and balanced nutrition can help.";
    } else {
      category = "Obesity range";
      message = "Consider discussing your fitness goals with a healthcare professional.";
    }

    setResult({
      bmi: bmi.toFixed(1),
      category,
      message,
    });
  };

  const resetCalculator = () => {
    setHeight("");
    setWeight("");
    setResult(null);
  };

  return (
    <section
      id="bmi"
      className="bg-[#F9DCE4] px-5 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-[#D94F7B]">
            KNOW YOUR NUMBERS
          </p>

          <h2 className="text-4xl font-extrabold leading-tight text-[#56334A] md:text-6xl">
            Understand your
            <br />
            <span className="text-[#EC668F]">fitness better.</span>
          </h2>

          <p className="mt-6 max-w-lg leading-8 text-[#856B78]">
            Calculate your Body Mass Index and get a simple overview
            of your weight category. Every fitness journey starts
            with understanding your body.
          </p>

          <div className="mt-9 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#EC668F]">
              <Activity size={24} />
            </div>
            <p className="text-sm font-semibold text-[#56334A]">
              A simple starting point for your fitness journey.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-[30px] bg-white p-7 shadow-[0_20px_60px_rgba(86,51,74,0.10)] md:p-10"
        >
          <h3 className="text-2xl font-extrabold text-[#56334A]">
            BMI Calculator
          </h3>

          <p className="mt-2 text-sm text-[#A18A96]">
            Enter your details below
          </p>

          <div className="mt-8 space-y-6">

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#56334A]">
                <Ruler size={17} className="text-[#EC668F]" />
                Height (cm)
              </label>

              <input
                type="number"
                min="50"
                max="250"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="e.g. 165"
                className="w-full rounded-xl border border-[#F1DDE5] bg-[#FFF8F5] px-5 py-4 text-[#56334A] outline-none transition focus:border-[#EC668F]"
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#56334A]">
                <Scale size={17} className="text-[#EC668F]" />
                Weight (kg)
              </label>

              <input
                type="number"
                min="10"
                max="350"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="e.g. 60"
                className="w-full rounded-xl border border-[#F1DDE5] bg-[#FFF8F5] px-5 py-4 text-[#56334A] outline-none transition focus:border-[#EC668F]"
              />
            </div>

            <button
              onClick={calculateBMI}
              className="w-full rounded-full bg-[#EC668F] py-4 font-bold text-white transition hover:bg-[#D94F7B]"
            >
              Calculate My BMI
            </button>

            {result && (
              <div className="rounded-2xl bg-[#FFF3EA] p-6">
                {result.error ? (
                  <p className="font-semibold text-[#D94F7B]">
                    {result.error}
                  </p>
                ) : (
                  <>
                    <p className="text-sm font-semibold text-[#856B78]">
                      Your BMI
                    </p>

                    <p className="mt-1 text-5xl font-extrabold text-[#56334A]">
                      {result.bmi}
                    </p>

                    <p className="mt-3 font-bold text-[#D94F7B]">
                      {result.category}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-[#856B78]">
                      {result.message}
                    </p>
                  </>
                )}

                <button
                  onClick={resetCalculator}
                  className="mt-5 flex items-center gap-2 text-sm font-bold text-[#56334A]"
                >
                  <RotateCcw size={15} />
                  Reset calculator
                </button>
              </div>
            )}

          </div>

          <p className="mt-6 text-xs leading-5 text-[#A18A96]">
            BMI is a general screening measure, not a diagnosis. It does
            not account for muscle mass, age or individual health factors.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default BMICalculator;
