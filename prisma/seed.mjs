import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * Questionnaire content, one question per step, taken from the Figma screens.
 *
 * `field` is the stable machine key answers are exported under — keep it
 * unchanged once responses exist, the labels can be reworded freely.
 */
const QUESTIONNAIRE = {
  slug: "menuplan-umfrage",
  title: null,
  description: null,
  isActive: true,
  questions: [
    {
      step: 1,
      field: "work_setup",
      type: "SINGLE",
      required: true,
      label: "Wie sieht dein Arbeitsalltag aktuell aus?",
      options: [
        { value: "homeoffice", label: "Ich arbeite überwiegend im Homeoffice." },
        {
          value: "onsite",
          label: "Ich arbeite überwiegend im Büro oder an einem festen Arbeitsort.",
        },
        { value: "hybrid", label: "Ich arbeite teilweise im Homeoffice und teilweise vor Ort." },
        {
          value: "parttime",
          label: "Ich arbeite Teilzeit mit wechselnden oder unregelmässigen Zeiten.",
        },
        { value: "shift", label: "Ich arbeite im Schichtdienst." },
        {
          value: "selfemployed",
          label: "Ich bin selbstständig und meine Arbeitszeiten wechseln stark.",
        },
      ],
    },
    {
      step: 2,
      field: "cooking_for",
      type: "SINGLE",
      required: true,
      label: "Für wen kochst du im Alltag am häufigsten?",
      options: [
        { value: "myself", label: "Für mich selbst." },
        {
          value: "partner",
          label: "Für mich und meinen Partner / meine Partnerin.",
        },
        { value: "family", label: "Für meine Familie." },
        {
          value: "childcare",
          label: "Im Rahmen der Kinderbetreuung (z. B. Tagesmutter/-vater).",
        },
        { value: "varies", label: "Unterschiedlich." },
      ],
    },
    {
      step: 3,
      field: "time_energy_gap",
      type: "SINGLE",
      required: true,
      label:
        "Wie oft hast du das Gefühl, dass dein Alltag dir zu wenig Zeit oder Energie fürs Kochen lässt?",
      options: [
        { value: "almost_never", label: "Fast nie." },
        { value: "sometimes", label: "Manchmal." },
        { value: "regularly", label: "Regelmässig." },
        { value: "very_often", label: "Sehr häufig." },
        { value: "almost_daily", label: "Fast jeden Tag." },
      ],
    },
    {
      step: 4,
      field: "cooking_pain",
      type: "MULTIPLE",
      required: true,
      maxSelect: 2,
      label: "Was belastet dich am Kochen am meisten? (Maximal zwei Antworten)",
      options: [
        { value: "what_to_cook", label: "Ich weiss oft nicht, was ich kochen soll." },
        { value: "planning_time", label: "Die Planung kostet Zeit." },
        { value: "shopping", label: "Einkaufen ist mühsam." },
        { value: "cooking_time", label: "Das Kochen dauert zu lange." },
        { value: "dishes", label: "Der Abwasch nervt." },
        { value: "missing_ingredients", label: "Oft fehlen Zutaten." },
        { value: "no_energy", label: "Nach der Arbeit fehlt mir die Energie." },
        {
          value: "different_tastes",
          label: "Verschiedene Personen möchten unterschiedliche Dinge essen.",
        },
        { value: "no_experience", label: "Ich habe zu wenig Kocherfahrung." },
        {
          value: "other",
          label: "Sonstiges",
          hasTextInput: true,
          textPlaceholder: "Bitte beschreiben",
        },
      ],
    },
  ],
};

async function main() {
  const existing = await prisma.questionnaire.findUnique({
    where: { slug: QUESTIONNAIRE.slug },
    include: { _count: { select: { responses: true } } },
  });

  if (existing?._count.responses) {
    // Rewriting the questions would orphan the answers pointing at them, so the
    // old version is archived under a dated slug and switched off instead.
    const archivedSlug = `${QUESTIONNAIRE.slug}-archived-${existing.createdAt
      .toISOString()
      .slice(0, 10)}-${existing.id.slice(-6)}`;

    await prisma.questionnaire.update({
      where: { id: existing.id },
      data: { slug: archivedSlug, isActive: false },
    });

    console.log(
      `archived previous version as "${archivedSlug}" (${existing._count.responses} response(s) kept)`
    );
  } else {
    await prisma.questionnaire.deleteMany({ where: { slug: QUESTIONNAIRE.slug } });
  }

  await prisma.questionnaire.create({
    data: {
      slug: QUESTIONNAIRE.slug,
      title: QUESTIONNAIRE.title,
      description: QUESTIONNAIRE.description,
      isActive: QUESTIONNAIRE.isActive,
      questions: {
        create: QUESTIONNAIRE.questions.map((question) => ({
          step: question.step,
          sortOrder: question.sortOrder ?? 0,
          field: question.field,
          type: question.type,
          label: question.label,
          hint: question.hint ?? null,
          required: question.required ?? true,
          maxSelect: question.maxSelect ?? null,
          options: {
            create: question.options.map((option, optionIndex) => ({
              sortOrder: optionIndex,
              value: option.value,
              label: option.label,
              hasTextInput: option.hasTextInput ?? false,
              textPlaceholder: option.textPlaceholder ?? null,
            })),
          },
        })),
      },
    },
  });

  console.log(
    `seeded questionnaire "${QUESTIONNAIRE.slug}" with ${QUESTIONNAIRE.questions.length} questions`
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
