import { motion } from 'framer-motion';
import { PencilRuler, Ruler, Scissors, Sparkles } from 'lucide-react';

const draftMeasurements = [
  {
    label: 'Upper chest guide',
    formula: 'Chest / 4 - 1"',
    value: '9"',
  },
  {
    label: 'Bust line width',
    formula: 'Chest / 4 + 1"',
    value: '11"',
  },
  {
    label: 'Neck width',
    formula: 'Chest / 12 + 0.5"',
    value: '3 3/4" to 4"',
  },
  {
    label: 'Front neck depth',
    formula: 'Chest / 6',
    value: '6 1/2" to 6 3/4"',
  },
  {
    label: 'Princess shaping guide',
    formula: 'Chest / 4 + 1.5"',
    value: '11 1/2"',
  },
];

const draftingSteps = [
  'Draw a vertical center line and mark the full blouse length from shoulder to hem.',
  'Square out the chest line, waist line, and hip line if the blouse extends below the natural waist.',
  'Mark the neck width as 3 3/4" to 4" and use 6 1/2" to 6 3/4" for the front neck depth unless you want a higher neckline.',
  'On the bust line, mark 11" from center front for the body width and shape the armhole using the 9" upper-chest guide.',
  'Place the bust point according to the wearer, then draw the princess line from shoulder or armhole through the bust point to the waist.',
  'Shape the side panel and center panel so the total waist equals the actual waist measurement plus ease and seam allowance.',
];

const supportingMeasurements = [
  'Waist circumference',
  'Shoulder width',
  'Front blouse length',
  'Back blouse length',
  'Bust point to bust point',
  'Arm round and sleeve length',
];

function App() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(248,193,131,0.35),_transparent_38%),linear-gradient(180deg,_#fff8fc_0%,_#fff3ef_45%,_#fffaf7_100%)] text-plum-700">
      <section className="px-4 pb-12 pt-6 sm:px-5">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="overflow-hidden rounded-[28px] bg-gradient-to-br from-blush-600 via-blush-500 to-rosegold-400 px-5 py-6 text-white shadow-bloom sm:px-7 sm:py-8"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/80">
                  Princess Blouse Draft
                </p>
                <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
                  Chest size 40 drafting sheet
                </h1>
              </div>
            </div>

            <p className="mt-5 max-w-2xl text-base leading-7 text-white/90">
              This draft gives you the base working points for a princess-cut blouse using a 40-inch
              chest. Use it as a drafting guide, then refine the waist, bust point, and neckline to
              the wearer&apos;s exact body measurements.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-white/16 p-4 backdrop-blur">
                <p className="text-sm text-white/75">Base chest</p>
                <p className="mt-2 text-2xl font-bold">40"</p>
              </div>
              <div className="rounded-2xl bg-white/16 p-4 backdrop-blur">
                <p className="text-sm text-white/75">Recommended ease</p>
                <p className="mt-2 text-2xl font-bold">1" to 2"</p>
              </div>
              <div className="rounded-2xl bg-white/16 p-4 backdrop-blur">
                <p className="text-sm text-white/75">Seam style</p>
                <p className="mt-2 text-2xl font-bold">Princess line</p>
              </div>
            </div>
          </motion.div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.45 }}
              className="rounded-[28px] bg-white/90 p-5 shadow-bloom backdrop-blur sm:p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blush-100 text-blush-600">
                  <Ruler className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-plum-700">Working measurements</h2>
                  <p className="mt-1 text-base leading-7 text-plum-500">
                    Calculated directly from a 40-inch chest.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-4">
                {draftMeasurements.map((item, index) => (
                  <motion.article
                    key={item.label}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + index * 0.06, duration: 0.35 }}
                    className="rounded-3xl bg-gradient-to-r from-blush-50 to-rosegold-50 p-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-lg font-semibold text-plum-700">{item.label}</p>
                        <p className="mt-1 text-base text-plum-500">{item.formula}</p>
                      </div>
                      <p className="shrink-0 rounded-full bg-white px-4 py-2 text-base font-semibold text-blush-600 shadow-sm">
                        {item.value}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.section>

            <div className="grid gap-6">
              <motion.section
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.45 }}
                className="rounded-[28px] bg-plum-700 p-5 text-white shadow-bloom sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
                    <PencilRuler className="h-5 w-5" />
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight">Draft order</h2>
                </div>

                <ol className="mt-5 space-y-3">
                  {draftingSteps.map((step, index) => (
                    <li key={step} className="flex gap-3 rounded-2xl bg-white/10 p-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-plum-700">
                        {index + 1}
                      </span>
                      <p className="text-base leading-7 text-white/88">{step}</p>
                    </li>
                  ))}
                </ol>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.45 }}
                className="rounded-[28px] bg-white/90 p-5 shadow-bloom backdrop-blur sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rosegold-100 text-rosegold-600">
                    <Scissors className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight text-plum-700">Still needed</h2>
                    <p className="mt-1 text-base leading-7 text-plum-500">
                      Chest size sets the frame, but these measurements control the final fit.
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid gap-3">
                  {supportingMeasurements.map((item, index) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.28 + index * 0.05, duration: 0.35 }}
                      className="rounded-2xl border border-white bg-gradient-to-r from-white to-blush-50 px-4 py-3 text-base text-plum-600 shadow-sm"
                    >
                      {item}
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
