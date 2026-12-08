import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, Scale, Ruler, RotateCcw } from "lucide-react";
import SectionHeading from "./SectionHeading";

// BMI scale shown under the result: 15 to 35 mapped onto the bar.
const SCALE_MIN = 15;
const SCALE_MAX = 35;
const ranges = [
  { label: "Under", from: 15, to: 18.5, color: "#7CC4F0" },
  { label: "Healthy", from: 18.5, to: 25, color: "#5CC98A" },
  { label: "Over", from: 25, to: 30, color: "#F5B451" },
  { label: "Obese", from: 30, to: 35, color: "#EF6A6A" },
];

function getCategory(bmi) {
  if (bmi < 18.5)
    return { category: "Underweight", color: "#3B9AD6", message: "Focus on balanced nutrition and strength training." };
  if (bmi < 25)
    return { category: "Healthy range", color: "#2E9E5E", message: "Great! Keep building healthy habits and staying active." };
  if (bmi < 30)
    return { category: "Overweight", color: "#D98A12", message: "Regular activity and balanced nutrition can help." };
  return { category: "Obesity range", color: "#D64545", message: "Consider talking to a healthcare professional about your goals." };
}

const inputClass =
  "w-full rounded-xl border border-[var(--line)] bg-[var(--page-alt)] px-4 py-3 text-[var(--heading)] outline-none transition placeholder:text-[var(--placeholder)] focus:border-[#EC4899] focus:bg-[var(--card)] focus:ring-4 focus:ring-[#EC4899]/10";

function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);

  const calculateBMI = (e) => {
    e.preventDefault();
    const h = Number(height);
    const w = Number(weight);

    if (!h || !w || h < 50 || h > 250 || w < 10 || w > 350) {
      setResult({ error: "Please enter a valid height (50–250 cm) and weight (10–350 kg)." });
      return;
    }

    const bmi = w / (h / 100) ** 2;
    setResult({ bmi: bmi.toFixed(1), ...getCategory(bmi) });
  };

  const resetCalculator = () => {
    setHeight("");
    setWeight("");
    setResult(null);
  };

  const markerLeft = result?.bmi
    ? Math.min(100, Math.max(0, ((result.bmi - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100))
    : 0;

  return (
    <section id="bmi" className="bg-[var(--page)] py-16 sm:py-20">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="KNOW YOUR NUMBERS"
          icon={Activity}
          title="Understand Your Body"
          accent="Better."
          description="Calculate your Body Mass Index for a quick look at your weight category, a simple first step in your fitness journey."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-10 grid max-w-[900px] overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--card)] shadow-[0_15px_45px_rgba(236,72,153,0.10)] md:grid-cols-2"
        >
          {/* Form */}
          <form onSubmit={calculateBMI} className="p-6 sm:p-8">
            <h3 className="text-xl font-extrabold text-[var(--heading)]">BMI Calculator</h3>
            <p className="mt-1 text-sm text-[var(--muted)]">Enter your details below</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 flex items-center gap-2 text-sm font-bold text-[var(--heading)]">
                  <Ruler size={16} className="text-[#EC4899]" /> Height (cm)
                </span>
                <input
                  type="number"
                  inputMode="decimal"
                  min="50"
                  max="250"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="e.g. 160"
                  className={inputClass}
                />
              </label>

              <label className="block">
                <span className="mb-1.5 flex items-center gap-2 text-sm font-bold text-[var(--heading)]">
                  <Scale size={16} className="text-[#EC4899]" /> Weight (kg)
                </span>
                <input
                  type="number"
                  inputMode="decimal"
                  min="10"
                  max="350"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="e.g. 58"
                  className={inputClass}
                />
              </label>
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-[#EC4899] py-3.5 font-bold text-white shadow-[0_10px_25px_rgba(236,72,153,0.22)] transition-colors hover:bg-[#DB2777]"
            >
              Calculate My BMI
            </button>

            <p className="mt-4 text-xs leading-5 text-[var(--muted)]">
              BMI is a general screening measure, not a diagnosis. It does not
              account for muscle mass, age or other health factors.
            </p>
          </form>

          {/* Result */}
          <div className="flex flex-col justify-center bg-[var(--page-alt)] p-6 sm:p-8">
            {!result && (
              <div className="text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--card)] text-[#EC4899] shadow-sm">
                  <Activity size={26} />
                </span>
                <p className="mt-4 font-bold text-[var(--heading)]">Your result will appear here</p>
                <p className="mt-1 text-sm text-[var(--muted)]">Fill in your height and weight to begin.</p>
              </div>
            )}

            {result?.error && (
              <p className="text-center font-semibold text-[var(--eyebrow)]">{result.error}</p>
            )}

            {result?.bmi && (
              <div className="text-center">
                <p className="text-sm font-semibold text-[var(--muted)]">Your BMI</p>
                <p className="mt-1 text-5xl font-extrabold text-[var(--heading)]">{result.bmi}</p>
                <p className="mt-2 font-bold" style={{ color: result.color }}>
                  {result.category}
                </p>

                {/* Scale */}
                <div className="relative mt-6">
                  <div className="flex h-2.5 overflow-hidden rounded-full">
                    {ranges.map((r) => (
                      <div
                        key={r.label}
                        style={{ backgroundColor: r.color, width: `${((r.to - r.from) / (SCALE_MAX - SCALE_MIN)) * 100}%` }}
                      />
                    ))}
                  </div>
                  <span
                    className="absolute -top-1.5 h-5 w-5 -translate-x-1/2 rounded-full border-4 border-[var(--card)] bg-[var(--btn-dark)] shadow transition-all duration-500"
                    style={{ left: `${markerLeft}%` }}
                  />
                  <div className="mt-2 flex text-[11px] font-semibold text-[var(--muted)]">
                    {ranges.map((r) => (
                      <span key={r.label} style={{ width: `${((r.to - r.from) / (SCALE_MAX - SCALE_MIN)) * 100}%` }}>
                        {r.label}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-5 text-sm leading-6 text-[var(--body)]">{result.message}</p>
              </div>
            )}

            {result && (
              <button
                type="button"
                onClick={resetCalculator}
                className="mx-auto mt-5 flex items-center gap-2 text-sm font-bold text-[var(--body)] hover:text-[#EC4899]"
              >
                <RotateCcw size={15} /> Reset
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default BMICalculator;
