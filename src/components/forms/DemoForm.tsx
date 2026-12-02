"use client";
import { useState } from "react";
import { z } from "zod";
import { Locale, pick, typeLabels } from "@/lib/locale";
type Mode = "sell" | "view" | "contact";
type Field = {
  key: string;
  label: string;
  type?: string;
  options?: string[];
  optional?: boolean;
};
function today() {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
function maxDate() {
  const d = new Date();
  d.setFullYear(d.getFullYear() + 1);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export default function DemoForm({
  lang,
  mode,
  context,
}: {
  lang: Locale;
  mode: Mode;
  context?: string;
}) {
  const t = (h: string, e: string) => pick(lang, h, e);
  const [step, setStep] = useState(0),
    [data, setData] = useState<Record<string, string>>({}),
    [error, setError] = useState(""),
    [done, setDone] = useState(false);
  const contact: Field[] = [
    { key: "name", label: t("Név", "Name") },
    { key: "email", type: "email", label: "E-mail" },
    {
      key: "phone",
      type: "tel",
      label: t("Telefonszám", "Phone"),
      optional: mode === "contact",
    },
    {
      key: "note",
      type: "textarea",
      label: t("Megjegyzés", "Notes"),
      optional: true,
    },
  ];
  const steps: Field[][] =
    mode === "contact"
      ? [contact]
      : mode === "sell"
        ? [
            [
              {
                key: "type",
                label: t("Ingatlantípus", "Property type"),
                options: Object.values(typeLabels).map((l) => t(...l)),
              },
              { key: "location", label: t("Helyszín", "Location") },
              {
                key: "area",
                type: "number",
                label: t("Alapterület (m²)", "Floor area (m²)"),
              },
              {
                key: "value",
                type: "number",
                label: t("Becsült érték (Ft)", "Estimated value (HUF)"),
              },
              {
                key: "intent",
                label: t("Értékesítési szándék", "Selling timeline"),
                options: [
                  t("Három hónapon belül", "Within three months"),
                  t("Később", "Later"),
                  t("Tájékozódom", "Exploring options"),
                ],
              },
            ],
            contact,
          ]
        : [
            [
              {
                key: "date",
                label: t("Megtekintés napja", "Viewing date"),
                type: "date",
              },
              {
                key: "slot",
                label: t("Mintaidőpont", "Sample time"),
                options: ["09:30", "13:00", "16:30"],
              },
            ],
            contact,
          ];
  const review = step === steps.length;
  function validate(fields: Field[]) {
    for (const f of fields) {
      const value = (data[f.key] || "").trim();
      if (f.optional && !value) continue;
      const schema =
        f.type === "email"
          ? z.string().email()
          : f.type === "tel"
            ? z.string().regex(/^[+\d][\d\s()-]{5,19}$/)
            : f.type === "number"
              ? z.coerce.number().positive()
              : f.type === "date"
                ? z
                    .string()
                    .regex(/^\d{4}-\d{2}-\d{2}$/)
                    .refine((v) => v >= today() && v <= maxDate())
                : f.options
                  ? z.string().refine((v) => f.options!.includes(v))
                  : z.string().min(1);
      if (!schema.safeParse(value).success) {
        setError(
          t("Ellenőrizze ezt a mezőt", "Please check this field") +
            " — " +
            f.label,
        );
        return false;
      }
    }
    return true;
  }
  if (done)
    return (
      <section className="demo-form" role="status">
        <h3>{t("A bemutató lezárult.", "Demo completed.")}</h3>
        <p>
          {t(
            "Az adatok törlődtek. Valós megkeresés vagy foglalás nem történt.",
            "Your entries have been cleared. No enquiry or appointment was sent.",
          )}
        </p>
        <button
          className="text-link"
          onClick={() => {
            setStep(0);
            setDone(false);
          }}
        >
          {t("Újrakezdés", "Start again")} ↗
        </button>
      </section>
    );
  return (
    <form
      className="demo-form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setError("");
        if (review) {
          if (validate(steps.flat())) {
            setData({});
            setDone(true);
          }
          return;
        }
        if (validate(steps[step])) setStep(step + 1);
      }}
    >
      <small className="eyebrow">
        {t("Demonstráció", "Demonstration")} · {step + 1} / {steps.length + 1}
      </small>
      <h3>
        {review
          ? t("Összesítés", "Review")
          : mode === "view" && step === 0
            ? t("Megtekintés egyeztetése", "Arrange a viewing")
            : mode === "sell" && step === 0
              ? t("Az Ön ingatlana", "Your property")
              : t("Kapcsolattartási adatok", "Contact details")}
      </h3>
      {context && <p>{context}</p>}
      <p className="form-note">
        {t(
          "Használjon mintaadatokat. Az űrlap csak ebben a böngészőablakban működik.",
          "Use sample details. This form runs only in this browser window.",
        )}
      </p>
      {review ? (
        <dl>
          {steps
            .flat()
            .filter((f) => data[f.key])
            .map((f) => (
              <div key={f.key}>
                <dt>{f.label}</dt>
                <dd>{data[f.key]}</dd>
              </div>
            ))}
        </dl>
      ) : (
        <div className="fields">
          {steps[step].map((f) => (
            <label key={f.key}>
              {f.label}
              {f.optional ? " (" + t("opcionális", "optional") + ")" : ""}
              {f.options ? (
                <select
                  value={data[f.key] || ""}
                  onChange={(e) =>
                    setData({ ...data, [f.key]: e.target.value })
                  }
                >
                  <option value="">{t("Válasszon", "Select")}</option>
                  {f.options.map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              ) : f.type === "textarea" ? (
                <textarea
                  value={data[f.key] || ""}
                  onChange={(e) =>
                    setData({ ...data, [f.key]: e.target.value })
                  }
                />
              ) : (
                <input
                  type={f.type || "text"}
                  min={
                    f.type === "date"
                      ? today()
                      : f.type === "number"
                        ? 1
                        : undefined
                  }
                  max={f.type === "date" ? maxDate() : undefined}
                  autoComplete="off"
                  value={data[f.key] || ""}
                  onChange={(e) =>
                    setData({ ...data, [f.key]: e.target.value })
                  }
                />
              )}
            </label>
          ))}
        </div>
      )}
      {error && <p role="alert">{error}</p>}
      <div className="form-actions">
        {step > 0 && (
          <button
            type="button"
            className="btn outline"
            onClick={() => {
              setStep(step - 1);
              setError("");
            }}
          >
            {t("Vissza", "Back")}
          </button>
        )}
        <button className="btn dark">
          {review
            ? t("Demó lezárása", "Complete demo")
            : t("Tovább", "Continue")}{" "}
          →
        </button>
      </div>
    </form>
  );
}
