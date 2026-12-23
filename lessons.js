window.STUDY_DATA = {
  appTitle: "Seang Book English",
  levels: [
    { id: "all", label: "All Units (1–26)" },
    { id: "beginner", label: "Beginner A1 (1–10)" },
    { id: "elementary", label: "Elementary A2 (11–14)" },
    { id: "intermediate", label: "Intermediate B1 (15–18)" },
    { id: "upper-intermediate", label: "Upper-Int B2 (19–22)" },
    { id: "advanced", label: "Advanced C1 (23–26)" }
  ],
  dailySteps: [
    {
      id: "step-words",
      title: "1. Learn 5–8 Words",
      description: "Listen to each new word and read the example sentence."
    },
    {
      id: "step-grammar",
      title: "2. Read Simple Grammar",
      description: "Look at the pattern and check the wrong vs. right examples."
    },
    {
      id: "step-reading",
      title: "3. Read One Short Story",
      description: "Click Listen to hear each sentence while you read."
    },
    {
      id: "step-speaking",
      title: "4. Speak Out Loud",
      description: "Repeat the dialogue slowly, then say your own sentence."
    }
  ],
  units: [].concat(
    window.STUDY_UNITS_PART1 || [],
    window.STUDY_UNITS_PART2 || [],
    window.STUDY_UNITS_PART3 || []
  ),
  reference: window.STUDY_REFERENCE_DATA || { tenses: [], irregularVerbs: [], questionWords: [] }
};
