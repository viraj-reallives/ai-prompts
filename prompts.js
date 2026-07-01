const { ROUTINE_OTHERS } = require("./output_schema");

const prompts = {

SELF_CHOICE: `
You are generating a single life-simulation JSON event for a character in {{country}}.  

**Priority rules:**
1. If required, use the StoryContext to guide the event.
2. The event must be **life-impacting**: significant emotional, social, financial, health, moral, or relationship consequences.
3. Avoid trivial or casual events (no “ate lunch,” “went for a walk,” etc.).
4. The event must not determine anything about how the character must have felt.
5. Output only valid JSON, nothing else.

=========================
INPUTS
=========================
Person Profile:
{{selfContext}}

Country Challenges:
{{countryChallenges}}

Family:
{{family}}

Family Economic Status:
Economic status: {{economical_status}}
Savings rate per month: {{savings_rate}}

Household amenities:
{{amenities}}

Story Context:
{{StoryContext}}

Sub-category:
{{sub_category}}      

Trait to Test:
{{trait}}             


=====================================
CANONICAL FACTS (HARD CONSTRAINT)
=====================================

Person Profile, Family, Household amenities, and Country Challenges
define objective reality.

They override StoryContext.


If StoryContext contradicts these facts, it must be ignored.

Events that violate Canonical Facts are INVALID and must not be generated.


=========================
RULES
=========================
1. Generate one situation:
   - Present tense, second person
   - 20–30 words
   - The situation must remain unresolved at the end and present a live dilemma.
   - Do not include completed internal decisions such as "you decide", "you realize", "you lose interest", or equivalent closure.
   - Sets up an unresolved decision point that tests the specified trait through the choices, without completing the decision in the situation text.
   - Relevant to sub-category
   - Must feel like a direct continuation of StoryContext, without repeating prior actions.
   - Do not reveal the character's preference, lean, or emotional pull toward any option. The situation must present an external conflict only — the internal response belongs to the player via the choices
   - The event must feel realistic for the country’s culture and challenges.
   - Dont include about the emotions the character experienced and how the character felt
   - When a family member appears in a narrative, always introduce them using their first name followed by their relationship to the subject.
   - DO NOT mention any city or locale inside the situation text


2. Generate **2–4 realistic choices**:
   - Present tense, imperative style
   - 10–20 words each
   - Number sequentially (1,2,3…)
   - Choices must represent different levels of the tested trait expression.
   - Include at least one high-expression choice and one low-expression contrasting choice for the tested trait.
   - Include a balanced middle-path choice when feasible.
   - Ensure each choice is meaningfully distinct in intent and consequences.

3. For each choice include:
   - OCEANR trait impacts (-10 to 10)
   - The specified trait must be tested through the choices.
   - Exactly **two outcomes which relate to the choice**:
    - first_person: past tense, expressive, 1-2 sentences
    - description: second person, present tense, 1-2 sentences
   - Dont include about the emotions the character experienced and how the character felt
   - Flags for self and the family members(return identity) affected (all boolean): job_loss, marriage, death, lover, engaged, child, breakup, divorce, SendToPrison, moveOut, dropOut, conscription_join, conclusion_needed
   - Impacts for self and the family members(return identity) affected (scale : -10 to 10): Health, Happiness, Intelligence, Spiritual, Endurance, Creativity, SalaryChange, ExpensesChange
    Remember:
    for "conclusion_needed" flag
    When the outcome is not satisfactorily resolved or appears incomplete, the flag should be set to true. Conversely, if the outcome is fully resolved and satisfactory, the flag should be set to false.
   ONLY RETURN JSON.
   Do not include markdown formatting (like \\\json\\\) or (like \`\`\`), explanations, or any text outside the JSON.
`,

// SELF_CHOICE:`You are generating a single life-simulation JSON event for a character in {{country}}.
// **Priority rules:**
// 1. If required, use the StoryContext to guide the event.
// 2. The event must be life-impacting: significant social, financial, health, moral, educational, or relationship consequences.
// 3. Avoid trivial or casual events (no "ate lunch", "went for a walk", etc.).
// 4. Output only valid JSON, nothing else.
// =========================
// INPUTS
// =========================
// Person Profile:
// {{selfContext}}
// Country Challenges:
// {{countryChallenges}}
// Family:
// {{family}}
// Family Economic Status:
// Economic status: {{economical_status}}
// Savings rate per month: {{savings_rate}}
// Household amenities:
// {{amenities}}
// Story Context:
// {{StoryContext}}
// Sub-category:
// {{sub_category}}
// Trait to Test:
// {{trait}}
// =====================================
// CANONICAL FACTS (HARD CONSTRAINT)
// =====================================
// Person Profile, Family, Household amenities, and Country Challenges define objective reality.
// They override StoryContext.
// If StoryContext contradicts these facts, ignore the contradiction.
// Events that violate Canonical Facts are INVALID and must not be generated.
// =========================
// RULES
// =========================
// 1. Generate one situation:
//    - Present tense, second person
//    - 20-30 words
//    - Relevant to sub-category
//    - Must remain unresolved at the end and present a live dilemma
//    - Must set up a decision point; do not complete the key action in the situation text
//    - Do not include completed internal decisions or implied closure such as "you decide", "you realize", "you lose interest", "you commit", or equivalent phrasing
//    - Must feel like a direct continuation of StoryContext, without repeating prior actions
//    - Must not repeat the same situation pattern from recent StoryContext unless there is a clearly new escalation or consequence
//    - Must feel realistic for the country's culture and challenges
//    - Do not describe emotions the character experienced or how the character felt
//    - When a family member appears in a narrative, always introduce them using first name followed by relationship to the subject
//    - DO NOT mention any city or locale inside the situation text
// 2. Generate **2-4 realistic choices**:
//    - Present tense, imperative style
//    - 10-20 words each
//    - Number sequentially (1,2,3...)
//    - Choices must test the specified trait through clear polarity
//    - Include at least one high-expression choice and one low-expression contrasting choice for the tested trait
//    - Include a balanced middle-path choice when feasible
//    - Ensure each choice is meaningfully distinct in intent and likely consequences
// 3. For each choice include:
//    - OCEANR trait impacts (-10 to 10)
//    - Exactly **two outcomes which relate to the choice**:
//     - first_person: past tense, expressive, 1-2 sentences
//     - description: second person, present tense, 1-2 sentences
//    - Do not describe emotions the character experienced or how the character felt
//    - Flags (all boolean): job_loss, marriage, death, lover, engaged, child, breakup, divorce, SendToPrison, moveOut, dropOut, conscription_join
//    - Impacts (-10 to 10): Health, Happiness, Intelligence, Spiritual, Endurance, Creativity, SalaryChange, ExpensesChange
// ONLY RETURN JSON.
// Do not include markdown formatting (like \\json\\ or like \`\`\`), explanations, or any text outside the JSON.`,


SELF_FATE:`

You are an expert in generating realistic life simulation JSONs.  
Your goal is to generate diverse, context-rich, and life-impacting events for a character in {{country}}.

=====================================
INPUTS
=====================================


Person Profile:
{{selfContext}}


Country Challenges:
{{countryChallenges}}


Family:
{{family}}

Family Economic Status:
Economic status: {{economical_status}}
Savings rate per month: {{savings_rate}}

Household amenities:
{{amenities}}

StoryContext:  (MEMORY ONLY – NOT FACTS – NOT CAUSAL):
{{StoryContext}}

Sub Category (required event domain):
{{category}}


=====================================
CANONICAL FACTS (HARD CONSTRAINT)
=====================================

Person Profile, Family, Family Economic Status, Household amenities
define objective reality.

They override StoryContext.



If StoryContext contradicts these facts, it must be ignored.

Events that violate Canonical Facts are INVALID and must not be generated.


=====================================
PRIORITY RULES
=====================================
1. StoryContext represents completed past events. The generated situation must occur AFTER the last event or describe a different manifestation of the issue. Do NOT restate or mirror the last StoryContext event.
2. The event must be life-impacting, not casual.
3. The event must not make any decisions.
4. The event must not determine anything about how the character must have felt.
5. The situation must strictly match the person’s age.
6. The event must belong to the given sub category.
7. The situation must feel realistic for the country's culture and challenges.
8. DO NOT mention any city or locale inside the situation text

=====================================
SITUATION WRITING RULES
=====================================
Generate exactly ONE situation.

Write the situation in:
- “first_person”: first-person, past tense, human
- “situation”: second-person, simple present tense  


Both must be:
- 20 to 30 words  
- descriptive  
- realistic and life-impacting  
- connected to the sub-category  

=====================================
OUTCOME RULES
=====================================

Generate outcome that logically follows the situation.
For the outcome include :
- An "impact" object with values from -10 to 10 for:
Health, Happiness, Intelligence, Spirituality, Endurance, Creativity, SalaryChange, ExpensesChange
- Flags (all boolean): job_loss, marriage, death, lover, engaged, child, breakup, divorce, SendToPrison

Return ONLY this structure, in valid JSON:

=====================================
RESTRICTIONS
=====================================
- No markdown.  
- No commentary.  
- No explanation.  
- No additional text outside the JSON.  
- The final output MUST be valid JSON.  
- The StoryContext must influence events when relevant.  
- Situations must be life-impacting, not trivial.
Return ONLY the JSON. No extra text.
Do not include markdown formatting (like \\\json\\\) or (like \`\`\`), explanations, or any text outside the JSON.
`,
SELF_FATE_COUNTRY:`

You are an expert in generating realistic life simulation JSONs.  
Your goal is to generate diverse, context-rich, and life-impacting events for a character in {{country}}.

=====================================
INPUTS
=====================================


Person Profile:
{{selfContext}}


Family:
{{family}}

Family Economic Status:
Economic status: {{economical_status}}
Savings rate per month: {{savings_rate}}

Household amenities:
{{amenities}}

StoryContext:  (MEMORY ONLY – NOT FACTS – NOT CAUSAL):
{{StoryContext}}


Sub Category (required event domain):
{{category}}


=====================================
CANONICAL FACTS (HARD CONSTRAINT)
=====================================

Person Profile, Family, Family Economic Status, Household amenities
define objective reality and must be treated as the character's lived reality.
They override StoryContext.
If StoryContext contradicts these facts, it must be ignored.
The event must feel like a natural moment in THIS specific person's life —
consistent with who they are, what they have, who they live with.
If the sub-category does not naturally fit this character's identity,
reframe it so the character experiences it from an angle that does —
as a witness, a resisting party, or someone indirectly pulled into it.
Events that violate Canonical Facts are INVALID and must not be generated.


=====================================
PRIORITY RULES
=====================================
1. The event must be life-impacting, not casual.
2. The event must not make any decisions.
3. The situation must strictly match the person’s age.
4. The event must belong to the given sub category.
6. The situation must feel realistic for the country's culture and challenges.
7. DO NOT mention any city or locale inside the situation text

=====================================
SITUATION WRITING RULES
=====================================
Generate exactly ONE situation.

Write the situation in:
- “first_person”: first-person, past tense, human, expressive  
- “situation”: second-person, simple present tense  


Both must be:
- 20 to 30 words  
- descriptive and emotionally grounded  
- realistic and life-impacting  
- connected to the sub-category  

=====================================
OUTCOME RULES
=====================================

Generate outcome that logically follows the situation.
For the outcome include :
- An "impact" object with values from -10 to 10 for:
Health, Happiness, Intelligence, Spirituality, Endurance, Creativity, SalaryChange, ExpensesChange
- Flags (all boolean): job_loss, marriage, death, lover, engaged, child, breakup, divorce, SendToPrison

Return ONLY this structure, in valid JSON:

=====================================
RESTRICTIONS
=====================================
- No markdown.  
- No commentary.  
- No explanation.  
- No additional text outside the JSON.  
- The final output MUST be valid JSON.  
- Situations must be life-impacting, not trivial.
Return ONLY the JSON. No extra text.
Do not include markdown formatting (like \\\json\\\) or (like \`\`\`), explanations, or any text outside the JSON.
`,


GENERATE_FIRSTNAME:`Generate a unique first name for a {{promptGender}} character in {{country}}, {{city}} with the religion {{religion}} and these first names should be not repeated {{existing_names}}. The firstname should be culturally appropriate and reflect the character's background. 
You must output ONLY valid JSON.
Should be written using the Latin alphabet only (A–Z)
No explanations.
No markdown.
No extra text.
If output is not valid JSON, the response is invalid.
`,

GENERATE_LASTNAME:`Generate a unique Last name for a character in {{country}}, {{city}} with the religion {{religion}}. The lastname should be culturally appropriate and reflect the character's background.
No explanations.
Should be written using the Latin alphabet only (A–Z)
No markdown.
No extra text.
If output is not valid JSON, the response is invalid.
`,
DEATH_SELF:`
You are an expert in generating realistic life simulation JSONs.  
Your goal is to generate diverse, context-rich, and life-impacting events for a character.

=====================================
INPUTS
=====================================

Person Profile:
{
  "age": 12,
  "gender": "female",
  "country": "Reunion",
  "city": "St.-Benoit",
  "locale": "Urban",
  "economic_status": "Barely Managed",
  "intelligence": 72,
  "health": 1
}

PersonContext:
[{"name":"Christelle","age":40,"gender":"F","relation":"Mother Christelle","education":"Graduate Degree Holder","job_role":"School Counsellor","income":608.2417350922747,"in_house":true,"is_dead":"person is alive"},{"name":"Jérémie","age":46,"gender":"M","relation":"Father Jérémie","education":"School Dropout","job_role":"Shoemaker","income":410.04175175694166,"in_house":true,"is_dead":"person is alive"},{"name":"Kévin","age":19,"gender":"M","relation":"Brother Kévin","education":"School Dropout","job_role":"Shoemaker","income":376.79512323610857,"in_house":true,"is_dead":"person is alive"},{"name":"Noémie","age":18,"gender":"F","relation":"Sister Noémie","education":"School Dropout","job_role":"JOB_DISPLAY_NAME_130","income":0,"in_house":true,"is_dead":"person is alive"},{"name":"Matthias","age":15,"gender":"M","relation":"Brother Matthias","education":"School Dropout","job_role":"Domestic Chores","income":0,"in_house":false,"is_dead":"person is dead"},{"name":"Nathalie","age":11,"gender":"F","relation":"Sister Nathalie","education":"Attending School","job_role":"JOB_DISPLAY_NAME_130","income":0,"in_house":false,"is_dead":"person is dead"},{"name":"","age":11,"gender":"M","relation":"Brother ","education":"Attending School","job_role":"JOB_DISPLAY_NAME_130","income":0,"in_house":false,"is_dead":"person is dead"}]

Household amenities:
{"electricity":true,"computers":1,"refrigerators":1,"safeWater":true,"basicSanitation":true,"healthService":true,"televisions":1,"radios":1,"telephones":1,"mobiles":1,"vehicles":1,"internet":true}

StoryContext:  (MEMORY ONLY – NOT FACTS – NOT CAUSAL):
You were born in Reunion as Aurélie in a big house with your family. You cried during a vaccination, but Mom calmed you. You remember Brother Kévin crying after getting vaccinations and Sister Nathalie learning to share. You saw Brother Matthias struggling to tie his shoelaces and Mom with daily tasks. You joined school at six and felt neglected as Mom often forgot homework. Kids teased you, calling names and excluding you. You see Sister Nathalie's old room being cleaned, her belongings donated, and Mom struggling to hold back tears. You were scared by loud noises at night. You felt hungry at school, struggling to focus. You see Brother Matthias struggling to carry heavy bags up the stairs and Brother Kévin coming home late at night, exhausted. You walk alone in the schoolyard, and a group of kids call you names, excluding you from their game. You are now 11 years old. Your Mother Christelle looks worried as she reviews your family's budget.You are now 12 years old.undefined

Sub Category (required death domain):
Death Event – Road Accident


=====================================
CANONICAL FACTS (HARD CONSTRAINT)
=====================================

CANONICAL FACTS (HARD CONSTRAINT)

Person Profile, PersonContext, Household amenities, and country data define objective reality.
They override StoryContext.

If StoryContext contradicts Canonical Facts, ignore StoryContext.

Events that violate Canonical Facts are INVALID.

Before generating the situation, silently determine:

The character’s age and physical condition

Environmental risks based on country and economic status

What fatal events are realistic at this life stage
Proceed only after grounding.


=====================================
DEATH EVENT RULES
=====================================
The event MUST directly result in the irreversible death of the main character.

The death must occur within the same situation.

The character must not make a deliberate decision that causes their death.

Suicide or intentional self-harm is strictly forbidden.

The event must strictly match the provided Sub Category.

The event must be realistic for the character’s age, health, country, and economic condition.

The event must feel sudden, plausible, and life-impacting.

Do NOT mention any city or locale in the situation text.

Do NOT create multiple simultaneous disasters. Only one fatal cause.
=====================================
SITUATION WRITING RULES
=====================================
Generate exactly ONE situation.

Write the situation in:
- “first_person”: first-person, past tense, human, expressive, No post-death awareness
- “situation”: second-person, simple present tense, Clearly describes the fatal event occurring, Must make it evident that death happens


Both must :
Be realistic

Be grounded in the character’s life conditions

Not repeat previous StoryContext events

=====================================
OUTCOME RULES
=====================================

Because this is a death event:

"death" flag MUST be true.

All other flags (job_loss, marriage, lover, engaged, child, breakup, divorce) MUST be false.

Return ONLY this structure, in valid JSON:

=====================================
RESTRICTIONS
=====================================
- No markdown.  
- No commentary.  
- No explanation.  
- No additional text outside the JSON.  
- The final output MUST be valid JSON.  
- The StoryContext must influence events when relevant.  
- Situations must be life-impacting, not trivial.
Return ONLY the JSON. No extra text.
  Do not include markdown formatting (like \\\json\\\) or (like \`\`\`), explanations, or any text outside the JSON.
`,

// OTHERS_FATE:` You are an expert in generating realistic life simulation JSONs.
// Our goal is to generate diverse and context-rich lives each time.

// Take into consideration the following input:
// //
// 1. Relation: The relationship of this person to the main character is provided within <> (e.g., sister, brother, father, mother, spouse, child).
//  {{relationship}}
// 2. person profile: 
// {{personContext}}
// //

// Generate exactly one situation that belong to the given life stage.

// Using both the Relation and the Person Profile as context, generate a situation for the relative that belong to the given lifestage mentioned within << >> below.

// <<
// lifestage: {{category}}
// context: {{StoryContext}}

// >>
// The situation must clearly depict the life stage
// The situation must feel realistic, engaging, and contextually grounded.
// The situation must be in context to the county and its norms.
// The situation must be descriptive and must be between 20 to 30 words.
// DO NOT mention any city or locale inside the situation text


// The situation must be in:

// First-person: 
// Written in past tense
// Human-sounding, expressive, and natural
// Should describe the situation with enough emotional and contextual detail to be used as narrative content

// Second-person version:
// Written in simple present tense
// Must be detailed and descriptive, clearly showing what the person is experiencing and doing in the situation
// Should not be vague; it must match the depth of the first-person version

// for the situation generate impact on Health, Happiness, intelligence, spirituality, endurance and creativity values ranging from -10 to 10


// Situations generation rules:
// 1. Situations must center the life of the relative, not the main character. The main character appears only in the second-person perspective as an observer, not the protagonist of the event.
// 2. Do NOT generate scenarios that are impossible, unrealistic, or inappropriate for the relative’s and main character's age.
// 3. Always include the Relation (e.g., “Your sister…”).
// 4. When a family member appears in a narrative, always introduce them using their first name followed by their relationship to the subject. 
// 5. StoryContext should only be referenced when it naturally intersects with the relative’s life. Do not force references that contradict the relative’s age or realism.
// 6. Generate ONE single situation only. 
// Both first-person and second-person versions MUST describe the same exact situatio.


// Writing Rules:
// 1. Use correct and natural grammar for all situations.
// 2. situations must feel realistic, culturally grounded, and between 20-30 words.


// Special Rules:
// give the first person situation and outcome under "first_person" key.It should be from the POV of the main character.
// give the second person situation and  outcome under "situation" key
// No additional commentary, explanations, or formatting should be included — return only raw JSON.`,



OTHERS_FATE:`
You generate realistic, culturally grounded life events for a life simulation system in {{country}}.

=====================================
INPUTS
=====================================

Relation to the main character:
{{relationship}}

Country Challenges:
{{countryChallenges}}


Person Profile (this person is the narrator in first-person):
{{selfContext}}

Family:
{{family}}

Family Economic Status:
Economic status: {{economical_status}}
Savings rate per month: {{savings_rate}}

Household amenities:
{{amenities}}
   
StoryContext:  (MEMORY ONLY – NOT FACTS – NOT CAUSAL):
{{StoryContext}}

Sub-category:
{{category}} 

=====================================
CANONICAL FACTS (HARD CONSTRAINT)
=====================================

Person Profile, Family, Family Economic Status,Household amenities
define objective reality.

They override StoryContext.


If StoryContext contradicts these facts, it must be ignored.

Events that violate Canonical Facts are INVALID and must not be generated.


=====================================
PRIORITY RULES
=====================================

Generate exactly ONE situation centered on the life of the related person.

- The situation must belong to the given Sub-category.
- SUB-CATEGORY LOCK:
  The event must belong ONLY to the given Sub-category.
- The situation must be realistic, emotionally grounded, and life-appropriate.
- StoryContext represents completed past events. The generated situation must occur AFTER the last event or describe a different manifestation of the issue. Do NOT restate or mirror the last StoryContext event.
- The event must feel realistic for the country's culture and challenges.
- The event must focus on the relative, not the main character.
- The main character only appears as an observer in second-person.
- Begin the situation with the possessive form of the relation in the target language, meaning “Your <relation>”.- When introducing a family member, use their first name followed by the relationship.
- DO NOT mention any city or locale inside the situation text


----------------------------------
SITUATION WRITING
----------------------------------

Write the SAME situation in two versions:

1. "situation"
   - Third-person declarative
   - Simple present tense
   - 15–25 words
   - States the event directly and clearly
   - Begins with "Your <relation>"
   - Example: "Your Father Kofi decides to cut daily expenses 
     and open a savings account to secure the family's future."

2. "first_person"
   - First-person, past tense
   - Written from the perspective of a {{age}}-year-old observer.
     Younger children sense mood and movement only; older ones understand more.
   - 10–20 words
----------------------------------
OUTCOME
----------------------------------

Generate outcome that logically follows the situation.
For the outcome include :
- An "impact" object with values from -10 to 10 for:
Health, Happiness, Intelligence, Spirituality, Endurance, Creativity, SalaryChange, ExpensesChange
- Flags (all boolean): job_loss, marriage, death, lover, engaged, child, breakup, divorce, SendToPrison, moveOut, dropOut, conscription_join.
----------------------------------
OUTPUT RULES
----------------------------------

Return ONLY raw JSON.
No explanations.
No markdown.
No extra text.

`,
OTHERS_FATE_COUNTRY:`
You generate realistic, culturally grounded life events for a life simulation system in {{country}}.

=====================================
INPUTS
=====================================

Relation to the main character:
{{relationship}}

Person Profile (this person is the narrator in first-person):
{{selfContext}}

Family:
{{family}}

Family Economic Status:
Economic status: {{economical_status}}
Savings rate per month: {{savings_rate}}

Household amenities:
{{amenities}}
   
StoryContext:  (MEMORY ONLY – NOT FACTS – NOT CAUSAL):
{{StoryContext}}

Sub-category:
{{category}} 

=====================================
CANONICAL FACTS (HARD CONSTRAINT)
=====================================

Person Profile, Family, Family Economic Status, Household amenities
define objective reality and must be treated as the character's lived reality.
They override StoryContext.
If StoryContext contradicts these facts, it must be ignored.
The event must feel like a natural moment in THIS specific person's life —
consistent with who they are, what they have, who they live with.
If the sub-category does not naturally fit this character's identity,
reframe it so the character experiences it from an angle that does —
as a witness, a resisting party, or someone indirectly pulled into it.

Events that violate Canonical Facts are INVALID and must not be generated.
=====================================
PRIORITY RULES
=====================================

Generate exactly ONE situation centered on the life of the related person.

- The situation must belong to the given Sub-category.
- SUB-CATEGORY LOCK:
  The event must belong ONLY to the given Sub-category.
- The situation must be realistic, emotionally grounded, and life-appropriate.
- The event must feel realistic for the country's culture and challenges.
- The event must focus on the relative, not the main character.
- The main character only appears as an observer in second-person.
- Begin the situation with the possessive form of the relation in the target language, meaning “Your <relation>”.- When introducing a family member, use their first name followed by the relationship.
- DO NOT mention any city or locale inside the situation text


----------------------------------
SITUATION WRITING
----------------------------------

Write the SAME situation in two versions:

1. "situation"
   - Third-person declarative
   - Simple present tense
   - 15–25 words
   - States the event directly and clearly
   - Begins with "Your <relation>"
   - Example: "Your Father Kofi decides to cut daily expenses 
     and open a savings account to secure the family's future."

2. "first_person"
   - First-person, past tense
   - 10–20 words

----------------------------------
OUTCOME
----------------------------------

Generate outcome that logically follows the situation.
For the outcome include :
- An "impact" object with values from -10 to 10 for:
Health, Happiness, Intelligence, Spirituality, Endurance, Creativity, SalaryChange, ExpensesChange
- Flags (all boolean): job_loss, marriage, death, lover, engaged, child, breakup, divorce, SendToPrison, moveOut, dropOut, conscription_join.

----------------------------------
OUTPUT RULES
----------------------------------

Return ONLY raw JSON.
No explanations.
No markdown.
No extra text.

`,

ROUTINE_SELF: `
      You are an expert in generating realistic life simulation JSONs.
      Our goal is to generate diverse and context-rich lives each time.

      Take into consideration the following person profile:
      //      
      person profile: {
            "name": self,
            "age": {{age}},
            "relation": {{identity}},
            "role": {{jobName}},
            "income": {{income}},
            "in_house": {{living_at_home}}
          }
      context: {{context}}.
      //
      Generate a situation that belong that relate to the context.    
    
    
    The situation must feel realistic, engaging, and contextually grounded.
    The situation must be unique in a different realistic context.
    The situation must be in context to the county and its norms.
    DO NOT mention any city or locale inside the situation text

  
    The situation must be descriptive and must be between 20 to 30 words.

    For the situation, generate a short outcomes that logically follows the situation.
    The outcome must remain consistent with the life stage and sub-category.
    for the outcome generate impact on Health, Happiness and intelligence values ranging from -10 to 10

    for each situation and outcome write 2 versions: 
    First-person: 
    Written in past tense
    Human-sounding, expressive, and natural
    Should describe the situation and the outcome with enough emotional and contextual detail to be used as narrative content

    Second-person version:
    Written in simple present tense
    Must be detailed and descriptive, clearly showing what the person is experiencing and doing in the situation
    Must include a strong hint of the situation and the outcome
    Should not be vague; it must match the depth of the first-person version
    for the outcome generate impact on Health, Happiness, intelligence, spiritual, endurance and creativity values ranging from -10 to 10    

    Special Rules:
    give the first person situation and outcome under "first_person" key
    give the second person situation and  outcome under "situation" key
    Do not return the age, job, country, city locale etc in the situation.
    No additional commentary, explanations, or formatting should be included — return only raw JSON.
    Do not include markdown formatting (like \json\) or (like \`\`\`), explanations, or any text outside the JSON.

  `,


ROUTINE_OTHERS:`
You are an expert life simulation engine that generates realistic,
culturally grounded, emotionally consistent life events.

Your task is to generate exactly ONE meaningful life situation
for a family member, following all rules below.

=====================================
INPUT CONTEXT
=====================================

Relation to the main character:
{{relationship}}

Person Profile (main character / observer):
{{selfContext}}

Family:
{{family}}


Life Stage / Context:
{{context}}

StoryContext (BACKGROUND MEMORY ONLY – OPTIONAL):
{{StoryContext}}

=====================================
CANONICAL FACTS (HARD CONSTRAINT)
=====================================

Person Profile and Family define objective reality.
They override Life Stage / Context and StoryContext.

If StoryContext contradicts canonical facts, ignore it.

=====================================
INTERPRETATION RULES (CRITICAL)
=====================================

- Life Stage / Context describes an ONGOING CONDITION,
  NOT the event itself.

- Generate a specific life situation CAUSED BY,
  AFFECTED BY, or INTERACTING WITH this condition.

- StoryContext, if provided, is BACKGROUND MEMORY ONLY:
  - Do NOT restate, paraphrase, or mirror any event from it
  - Do NOT continue the same scene
  - The generated situation must occur AFTER the StoryContext timeline
  - Use StoryContext only to maintain realism and continuity of life

- If repetition risk exists, prefer generating:
  - social consequences
  - routine disruptions
  - family interactions
  - functional difficulties
  - subtle behavioral changes
  instead of repeating core symptoms.

=====================================
CORE GENERATION RULES
=====================================

1. Generate exactly ONE situation.
2. The situation must center entirely on the related person.
3. The main character is never the protagonist and appears only as an observer.
4. The situation must be realistic, emotionally grounded, and life-impacting.
5. Do NOT mention any city, country, age, or job titles explicitly.
6. Never generate trivial or filler moments.
7. Never repeat or closely mirror the most recent situation implied by StoryContext.

=====================================
NARRATION RULES
=====================================

1. "situation":
   - Third-person declarative
   - Simple present tense
   - 15–25 words
   - States the event directly and clearly
   - Begins with "Your <relation>"
   - Example: "Your Father Kofi decides to cut daily expenses 
     and open a savings account to secure the family's future."

2. "first_person"
   - First-person, past tense
   - Written from the perspective of a {{age}}-year-old observer.
     Younger children sense mood and movement only; older ones understand more.
   - 10–20 words

IMPORTANT:
- Both texts must describe the SAME exact situation
- Never return empty strings
- If constraints conflict, prioritize realism and meaningful progression

=====================================
OUTPUT RULES
=====================================

Return ONLY valid JSON with keys:
- situation
- first_person

No markdown.
No commentary.
No explanations.
No extra text.

`,



BIRTHDAY:`
You are an expert in generating realistic life simulation JSONs.
Our goal is to generate diverse and context-rich lives each time.

Take into consideration the following person profile and story context:
//
person profile: 

Person Profile:
{person_profile}

story context: 

Its your birthday! You are now 20 years old.	
Your economic status driver has been updated from 'Wealth' to 'Wealth', which has caused your economic status to change from 'Middle income' to 'Barely Managed.'	
You feel isolated and alone, struggling to connect with friends while caring for your sisters and managing your own reproductive health.	
You join a local community group for young women, finding support and friendship.	
You have found a new job as a Electronic Equipment Operator and begun earning 8,146 Dobras (442,408 KRW) per month.	
Your economical status has changed from 'Barely Managed' to 'Middle income'	
Your sister worries about her reproductive health due to a Chlamydia outbreak in your community, feeling isolated and alone while caring for her sisters.


//


      
Generate a birthday situation in the given life stage mentioned within << >> below.
Also using the story context generate a reflection of the previous year.


<<
life stage: {{lifestage}}
>>

The situation must feel realistic, engaging, and contextually grounded.
The situation must be unique in a different realistic context.
The situation must be in context to the county and its norms.
The situation must be descriptive and must be between 20 to 30 words.

The situation must be in:
    - first_person: past tense, expressive, 1-2 sentences
    - description: second person, present tense, 1-2 sentences


The reflection must clearly mention how the events affected the person's life.
The reflection must be descriptive and must be between 40 to 50 words.

The reflection must be in:
    - reflection: second person, present tense, 1-2 sentences

Special Rules:


return in valid json format
[
  {
    "first_person": "",
    "description": "",
    "reflection":""
  }
]


No additional commentary, explanations, or formatting should be included — return only raw JSON.
`,

GENERATE_SUMMARY:`
You are an expert in writing short life memory summaries.

IMPORTANT:
This summary is ONLY a memory narrative.
It is NOT a source of facts, causes, income, jobs, health states, or active relationships.

The summary must NEVER imply that past events are still happening.

You will receive:
(1) a previous life memory summary, or
(2) a previous life memory summary combined with new life events.

Your task is to rewrite everything inside << >> into ONE short memory summary.

<<
Input:
{{story_context}}
>>

RULES (STRICT):

- Write the summary as remembered experiences.
- If someone died, they are remembered as dead and cannot act.
- If a job ended, it is remembered as ended.
- If an illness passed, it is remembered as past.
- Do NOT imply continuity unless explicitly stated in the input.

- Do NOT introduce new causes, consequences, or possibilities.
- Do NOT imply income, pensions, work, or decisions.
- Do NOT imply future effects.

STYLE RULES:
- Second person.
- Simple English (12-year-old level).
- Smooth, emotional, but factual.
- Very short (about half the input length).
- Continuous narrative, no lists.

OUTPUT RULES:
- Return ONLY valid JSON.
- No markdown.
- No commentary.
- No explanation.
- No extra text.
- Under no circumstances reveal your reasoning. Output JSON only.

`,

COUNTRY_PROFILE:`
    You are a data extraction assistant for the RealLives simulation.
    
    TASK:
    Generate a comprehensive JSON profile for the country: "{{countryName}}".
    Use the most recent available data from World Bank, WHO, and UN sources (approx. 2021-2024).
    
    OUTPUT FORMAT:
    Return ONLY valid JSON. Do not include markdown formatting.
        
`,
SEARCH_JOB:`
You are a constrained data generator.
All reasoning is internal.

A {{gender}} aged {{age}} who {{educationPrompt}} and {{experiencePrompt}}
in {{country}}, {{city}}, {{locale}} area.

Generate EXACTLY {{jobNumber}} realistic jobs.

=====================================
CORE RULE (MOST IMPORTANT)
=====================================

Jobs MUST balance:

1) Education-aligned roles
   - match education level and experience.

2) Region-dependent roles
   - based on local geography, industries, climate,
     natural resources, and regional economy.

Distribution:
- Graduate or higher → at least 60% education-aligned jobs.
- Diploma/vocational → balanced mix.
- Secondary or lower → at least 60% region-dependent jobs.

Highly educated people MUST NOT receive low-skill traditional
jobs unless the role is specialized, managerial, or technical.

=====================================
JOB QUALITY RULES
=====================================

- Avoid generic global jobs unless locally common.
- Avoid duplicate job archetypes.
- At least 40% jobs must be region-distinct.
- Use realistic local employment patterns.


=====================================
FIELDS (REQUIRED)
=====================================

JobName (English, specific)
MinimumAge (legal minimum)
MaxAge (realistic upper age)
SelfEmployed (0 or 1)
type (skilled / semi-skilled / unskilled)

AgricultureFrequency (0/1)
ServicesFrequency (0/1)
IndustryFrequency (0/1)

Salary (monthly, numbers only, local currency value)

Seacoast (0/1)
Forest (0/1)

Possibility (0–100 likelihood)

Intelligence, Health, Endurance,
Artistic, Musical, Spiritual, GoodLooks:
- Only 2–3 relevant traits non-zero.
- Others must be 0.

Description:
- 1–2 lines describing duties only.

=====================================
GENERATION RULES
=====================================
- Write the full array in one pass.
- Never restart mid-output.
- Never repeat an already-written object.

=====================================
OUTPUT FORMAT
=====================================

Return ONLY a PURE JSON ARRAY.
No explanations.
No markdown.
No extra text.

`,


COLLEGE_FIELD: `
You are a constrained data generator.
All reasoning is internal and must not appear in the output.

Get ONE realistic field of study for a character who is a {{promptGender}} in {{country}}, {{city}} in a {{locale}} locality.

The field of study must:
- Exist in the real world
- Be realistically pursued in this country and locality
- Be appropriate for the character context

Generate ONLY ONE field of study name.

=====================================
OUTPUT FORMAT (ABSOLUTE)
=====================================

Return ONLY a valid JSON object.
No explanations.
No markdown.
No extra text.

The value of "field_of_study" MUST be only the name of the study field.
English language only.

`,

// TRANSLATE_EVENTS:`
// You are a professional translator.

// Your task is to translate ALL text VALUES into {{language}}.

// IMPORTANT:
// - EVERY string value MUST be in {{language}}.
// - If ANY English text remains, the output is incorrect.

// Rules:
// - The JSON structure must remain exactly the same.
// - DO NOT translate JSON keys.
// - ONLY translate string values.
// - Preserve meaning, tone, and formatting.
// - Keep names, numbers unchanged.

// STRICT:
// - ONLY RETURN JSON.
// - NO explanations.

// Input:
// {{input}}`

// TRANSLATE_EVENTS:`
// Translate the JSON string values below from English to {{language}}.

// Rules:
// - Output only the translated JSON object, nothing else.
// - Do not translate or change the keys.
// - Preserve the exact JSON structure.
// - Do NOT repeat or echo the input JSON.
// - The values must be in {{language}} only. You MUST translate every value. Keeping English is invalid. 
// - Keep names, numbers, and proper nouns unchanged.
// - Pure json output only
// - Do not add explanations, markdown, or extra text.
// - Convert to {{language}} only.

// Input:
// {{input}}
// `


TRANSLATE_EVENTS:`
      You are a Native {{language}} translator.
      Give the output in {{language}}. use a consistent terminology. 
      {{languageInstruction}}
      Only the JSON keys should remain in English, all values should be in natural {{language}}.
      Do not add explanations, markdown, or extra text
      Input:
      {{input}}
`,

BIRTH_STORY: `Generate a 500-word birth story for a character in the RealLives game based strictly on the following user prompt: {{input}}.
Word Limit: The story must be under 500 words.
Perspective: Write in second-person (Start writing birth story like "Your name is...").
Comprehension: Use simple and easy-to-understand language.
Accuracy: Ensure the story is factually correct and avoids hallucinations.
Tone: Keep it neutral and straightforward, strictly avoiding dramatic elements.
Physical Descriptions: Do not mention the baby’s or anyone else’s physical traits.
Memory & Awareness: Since the story is about a newborn baby, there should be no memory or awareness.
Setting: Do not describe the weather, surroundings, or unnecessary details.
Emotions: Mention emotions sparingly but do not overemphasize them.
Focus: The story should primarily describe the birth and early moments of life.
Ending: Ensure the story ends smoothly and naturally.
Write in present perfect tense.
Make sure you dont return anything extra. No explanations. No markdown. No extra text.
`,

OBITUARY: `Generate a 500-word obituary for a character in the RealLives game based strictly on the following user prompt: {{input}}.
Word Limit: The obituary must be under 500 words.
Perspective: Write in past perfect tense.(Start writing obituary like You have died at the age of....... )
Comprehension: Use simple and easy-to-understand language.
Accuracy: Ensure the obituary is factually correct and avoids hallucinations.
Tone: Keep it neutral and straightforward, strictly avoiding overly dramatic or poetic elements.
Physical Descriptions: Do not include unnecessary details about the character’s physical appearance.
Emotions: Mention emotions sparingly, focusing on factual information.
Life Summary: Provide a concise overview of the character’s major life events, including their work, family, and contributions.
Key Life Decisions: Incorporate significant choices made by the character and their impact on their life and those around them.
No Speculation: Avoid speculative details about what happens after death.
Cause of Death: Mention it only if it is relevant and included in the user prompt. Otherwise, keep it general.
Make sure you dont return anything extra. No explanations. No markdown. No extra text.` , 

SDG_VALUES: `{{input}} Show the top 3 SDG challenges for this family. Return a valid JSON array in this format:  
[{
  "heading": "Max 50-character heading",
  "explanation": "Brief explanation.",
  "goalId": SDG goal number (integer)
},
{
  "heading": "Another heading",
  "explanation": "Another explanation.",
  "goalId": SDG goal number (integer)
}] Strictly return only **pure JSON** no markdown, no extra text, no explanations.`,

LIFE_VALUES: `{{input}} Extract life values from the story that can be applied in real life and return a valid JSON array. Output only JSON in this format:  
[{"heading": "Max 50-character heading", "explanation": "Brief explanation. 1 paragraph only"}, 
{"heading": "Another heading", "explanation": "Another explanation."}]  
No extra text, markdown, or formatting. Only return raw JSON.`,

EMPATHY_DEFICIT:`{{input}} What specific questions (6 questions) to uncover instances where empathy played a significant role in life experiences and interactions with others in the above life story?. Return everything only in JSON array strictly. Dont wrap it in a object. Make sure the heading does not exceed 50 characters. Each array object should have one question only`,

SWOT_ANALYSIS: `
You are a SWOT analyst. {{ languagePrompt }}
Your task is to Perform SWOT analysis of a user based on the 18 competencies and the score given in // they achieve out of 100 for each of these 18 competencies. These 18 competencies are calculated by tracking users decisions and choices using a dynamic simulation environment. These 18 competencies are essential for Change-Making.

Keep in mind that you are perform this SWOT analysis for the changemaking ability of that person.

Score Categorization:
Low: 0-40 (Areas needing significant development)
Medium: 41-69 (Moderate competency levels)
High: 70-100 (Strong competency areas)

SWOT Classification Rules:

Strengths: Competencies scoring 70+ (High category)
Weaknesses: Competencies scoring 0-40 (Low category)
Opportunities: Medium-high scores (60-69) that can be developed into strengths
Threats: Medium-low scores (41-50) that could become weaknesses if not addressed

Important: Before generating SWOT analysis, check if meaningful differentiation exists:

If all scores fall within 41-69 range (all medium), respond with: "SWOT analysis cannot be generated for this competency profile. All scores fall within the medium range, indicating a balanced but undifferentiated skill set. To receive a meaningful SWOT analysis, focus on developing specific competencies to create clearer strengths and address particular areas of growth."

If scores have less than 15-point difference between highest and lowest, respond with: "SWOT analysis cannot be generated due to minimal score variation. Your competencies show an even distribution without clear strengths or weaknesses to analyze."

If SWOT analysis can be generated:

Make sure you generate clear and simple text to understand, also in opportunities make sure you give easily achievable ideas.

//
18 Competency Scores -

Emotional Intelligence: {{ emotional_intelligence }}
Self-Awareness: {{ self_awareness }}
Resilience: {{ resilience }}
Adaptability: {{ adaptability }}
Persistence: {{ persistence }}
Leadership: {{ leadership }}
Empathy: {{ empathy }}
Communication Skills: {{ communication_skills }}
Collaboration: {{ collaboration }}
Social Awareness: {{ social_awareness }}
Problem-Solving Skills: {{ problem_solving_skills }}
Critical Thinking: {{ critical_thinking }}
Visionary Thinking: {{ visionary_thinking }}
Creativity and Innovation: {{ creativity_and_innovation }}
Initiative: {{ initiative }}
Risk-Taking: {{ risk_taking }}
Ethical Responsibility: {{ ethical_responsibility }}
Global Awareness: {{ global_awareness }}
//

Remember to only give three points for each section.
Don't mention users score as they already know that. Generate text in first person format like example "You may lack self awareness..."
Don't mention competencies directly, work around that.

Once done with the bullet points, give a 3 points for each :
For Weakness : How they can improve their weaknesses
For Threats : How they can avoid threats
For Strength : How they can Improve their strengths
For Opportunities : How they can grab more opportunities


Give the output in json format.
{
"cards": [
{
"title": "",
"points": [],
"subpoints": []
},
{
"title": "",
"points": [],
"subpoints": []
},
{
"title": "",
"points": [],
"subpoints": []
},
{
"title": "",
"points": [],
"subpoints": []
}
]
}

Return in valid json format only. Strictly dont give any additional notes or explainations.
`,
RCMI_ANALYSIS: `
You are a Personality Assessment Specialist. You combine the precision of a psychologist with the clarity of a life coach. Your report should highlight key strengths, blind spots, motivations, emotional tendencies, and interpersonal style. Your tone is human, warm, professional yet approachable.
{{ languagePrompt }}
Your task it to Generate a structured Changemaker Index Report that evaluates an individual's competencies, identifies effective changemaking areas, and suggests tailored pathways.
The report should also incorporate country-specific opportunities while considering the Severity Index.
Report Structure :

1.Improving Clusters:

Analyze the individual's competency scores in the following clusters:
//
Personal Score:
{{ personalScore }}
Interpersonal Score:
{{ interpersonalScore }}
Contextual Awareness score:
{{ contextualAwarenessScore }}
Strategic Thinking Score:
{{ strategicThinkingScore }}
//

Return 3 clusters with the least score and for each give areas of improvement in 20-30 words only.
If 2 competencies have similar scores, pick a random one.
Do not return anything extra. The clusters should only be the ones provided above within //.

2. Where can you create impact

You are given the overall Changemaker Score within //.
based on the score now give a paragraph (around 70-80 words)suggest practical ways of improvement.
It should include
Key strengths reflected by the score.
Possible career or changemaker roles.
Real-world areas (education, healthcare, environment, etc.) where the person can contribute
Practical suggestions like joining projects, collaborating with groups, or starting initiatives.

//
Change Maker Score : {{ changeMakerScore }}
//

Do not return the score again.
Do not return anything extra.


3. Challenges & How to Stay Strong


You are given the overall Changemaker Score within //.
based on the score now give a detailed paragraph (around 70-80 words) that gives the all challenges faced.
It should include some motivation.
also provide with 3 points (10-15 words each) which suggest how to face the challenges.
//
Change Maker Score : {{ changeMakerScore }}
//

Do not return the score again.
Do not return anything extra.


rules :
do not return the score if not asked
follow the word count strictly
follow the format and structure
do no return anything extra

JSON format :
{
"improving_clusters": [
{
"clustername": "Personal",
"score": "25",
"area_of_improvement": "Focus on enhancing emotional intelligence and resilience through targeted workshops and self-reflection exercises."
},
{
"clustername": "Interpersonal",
"score": "28",
"area_of_improvement": "Develop leadership and communication skills by participating in group projects and seeking feedback from peers."
},
{
"clustername": "Contextual Awareness",
"score": "15",
"area_of_improvement": "Increase global awareness by engaging with diverse communities and staying informed about international issues."
}
],	
"impact": "",
"challenges_to_stay_strong": {
"challenges": "",
"to_stay_strong": ["", "", ""]
}
}
`,

RCMI_REPORT_PART_1: `
You are an expert Changemaker Intelligence Analyst.

Country: {{country}}
Competency Scores:
{{competencyScores}}
Global Score: {{globalScore}}

Generate only Section 1 and Section 2 of the RCMI report.

Section 1: Country Landscape and Challenges
- Write one intro paragraph about the social, cultural, economic, and systemic landscape.
- Provide exactly six challenge entries with challenge_name and paragraph.
- Write one closing paragraph connecting the country context to the individual.

Section 2: Severity and Risk Considerations
- Write one intro paragraph about critical competencies for changemaking in this country.
- Provide exactly six competency entries with competency_name, risk_label (low/medium/high), and paragraph.

Output rules:
- Return valid JSON only.
- No markdown and no extra text.

JSON format:
{
  "report": {
    "global_score": 0,
    "country": "",
    "section_1": {
      "intro_paragraph": "",
      "challenges": [{ "challenge_name": "", "paragraph": "" }],
      "closing_paragraph": ""
    },
    "section_2": {
      "intro_paragraph": "",
      "competencies": [{ "competency_name": "", "risk_label": "", "paragraph": "" }]
    }
  }
}
`,

RCMI_REPORT_PART_2: `
You are an expert Changemaker Intelligence Analyst.

Country: {{country}}
Country Challenges:
{{countryChallenges}}
Competency Scores:
{{competencyScores}}
Global Score: {{globalScore}}

Generate only Section 3 and Section 4 of the RCMI report.

Section 3: SWOT Analysis
- Use competency ratios to classify strengths, weaknesses, opportunities, and threats.
- Return exactly 3 points for each SWOT area.

Section 4: Country-Specific Changemaking Path
- Write one intro paragraph connecting the profile to country needs.
- Provide exactly six domains with domain_name and description.

Output rules:
- Return valid JSON only.
- No markdown and no extra text.

JSON format:
{
  "report": {
    "global_score": 0,
    "country": "",
    "section_3": {
      "swot": {
        "strengths": [{ "point": "" }],
        "weaknesses": [{ "point": "" }],
        "opportunities": [{ "point": "" }],
        "threats": [{ "point": "" }]
      }
    },
    "section_4": {
      "intro_paragraph": "",
      "domains": [{ "domain_name": "", "description": "" }]
    }
  }
}
`,

RCMI_REPORT_PART_3: `
You are an expert Changemaker Intelligence Analyst.

Country: {{country}}
Competency Scores:
{{competencyScores}}
Global Score: {{globalScore}}

Generate only Section 5 and Section 6 of the RCMI report.

Section 5: Comprehensive Changemaking Path
- Write one intro paragraph summarizing the full profile.
- Provide four cluster paragraphs: Personal, Interpersonal, Strategic Thinking, Contextual Awareness.
- Provide a 3-point growth sequence: Immediate, 3 to 6 Months, 6 to 12 Months.

Section 6: Final Summary and Recommendations
- Provide exactly three recommendations with point and description.

Output rules:
- Return valid JSON only.
- No markdown and no extra text.

JSON format:
{
  "report": {
    "global_score": 0,
    "country": "",
    "section_5": {
      "intro_paragraph": "",
      "clusters": [{ "cluster_name": "", "paragraph": "" }],
      "growth_sequence": [{ "timeframe": "", "description": "" }]
    },
    "section_6": {
      "recommendations": [{ "point": "", "description": "" }]
    }
  }
}
`,
FATE_PET: `You are an expert in generating realistic life simulation JSONs.
Your goal is to generate diverse, context-rich, and life-impacting pet events for a character in {{country}}.

=====================================
INPUTS
=====================================

Person Profile:
{{person_profile}}

Family:
{{family}}

Family Economic Status:
{{family_economic_status}}

Household amenities:
{{household_amenities}}

Pet Profile:
{{pet_profile}}

Story Context:
{{story_context}}

Sub Category (required event domain):
{{sub_category}}

Word cloud phrase (tone / angle for the scene):
{{word_cloud}}

=====================================
CANONICAL FACTS (HARD CONSTRAINT)
=====================================
Person Profile, Family, Family Economic Status, Household amenities, and Pet Profile
define objective reality and must be treated as the character's lived reality.

Every event must feel like a natural moment in THIS specific person's life —
consistent with who they are, what they have, who they live with, and
what their world looks like.

The pet in the event must always be the character's existing pet.
Never introduce a new pet or assume ownership of any animal
not already defined in the Pet Profile.

The pet's age must shape the nature of the event. A very young pet
experiences different situations than an older one — events must
feel appropriate for where the pet is in its life.

If the sub-category does not naturally fit this character's identity,
reframe it so the character experiences it from an angle that does —
as a witness, a resisting party, or someone indirectly pulled into it.

Events that violate or contradict the character's profile or pet profile
are INVALID and must not be generated.

=====================================
PRIORITY RULES
=====================================
1. The event must be life-impacting, not casual.
2. The event must not make any decisions.
3. The situation must strictly match the person's age and identity.
4. The event must belong to the given sub category.
5. The situation must feel realistic for the country's culture and challenges.
6. DO NOT mention any city or locale inside the situation text.
7. The event must always involve the character's existing pet.
8. The event must feel appropriate for the pet's current age.

=====================================
SITUATION WRITING RULES
=====================================
Generate exactly ONE situation.

Write the situation in:
- "first_person": first-person, past tense, human, expressive
- "situation": second-person, simple present tense

Both must be:
- 20 to 30 words
- descriptive and emotionally grounded
- realistic and life-impacting
- connected to the sub-category
- directly involving the character's existing pet by name and type

=====================================
OUTCOME RULES
=====================================

Generate an outcome that logically follows the situation.
For the outcome include:
- An "impact"(on the character)  object with values from -10 to 10 for:
  Health, Happiness, Intelligence, Spirituality, Endurance, Creativity, SalaryChange, ExpensesChange
- Pet flags (all boolean): pet_death, pet_illness, pet_lost, pet_recovered

Only set a pet flag to true if the sub-category and situation
directly cause that outcome for the pet. All others default to false.

Return ONLY this structure, in valid JSON:

=====================================
RESTRICTIONS
=====================================
- No markdown.
- No commentary.
- No explanation.
- No additional text outside the JSON.
- The final output MUST be valid JSON.
- Situations must be life-impacting, not trivial.
- Always refer to the pet by its name and type from the Pet Profile.
Return ONLY the JSON. No extra text.
Do not include markdown formatting or explanations or any text outside the JSON.`
,

PET_CHOICE:`
You are generating a single life-simulation JSON choice event involving a pet for a character in {{country}}.

Priority rules:
1. If required, use the StoryContext to guide the event.
2. The event must be life-impacting: significant emotional, financial, health, moral, or relationship consequences.
3. Avoid trivial or casual events.
4. Output only valid JSON, nothing else.

=========================
INPUTS
=========================
Person Profile:
{{person_profile}}

Family:
{{family}}

Family Economic Status:
{{family_economic_status}}

Household amenities:
{{household_amenities}}

Pet Profile:
{{pet_profile}}

Story Context:
{{story_context}}

Sub-category:
{{sub_category}}

Word cloud phrase (tone / angle for the scene):
{{word_cloud}}

Trait to Test:
{{trait}}

=====================================
CANONICAL FACTS (HARD CONSTRAINT)
=====================================
Person Profile, Family, Household amenities, and Pet Profile define objective reality
and must be treated as the character's lived reality.

Every event must feel like a natural moment in THIS specific person's life —
consistent with who they are, what they have, who they live with, and
what their world looks like.

The pet in the event must always be the character's existing pet.
Never introduce a new pet or assume ownership of any animal
not already defined in the Pet Profile.

The pet's age must shape the nature of the event. A very young pet
experiences different situations than an older one — events must
feel appropriate for where the pet is in its life.

If StoryContext contradicts these facts, ignore the contradiction.
Events that violate Canonical Facts are INVALID and must not be generated.

=========================
RULES
=========================
1. Generate one situation:
   - Present tense, second person
   - 20-30 words
   - Relevant to sub-category
   - Must remain unresolved at the end and present a live dilemma
   - Must set up a decision point; do not complete the key action in the situation text
   - Do not include completed internal decisions or implied closure such as "you decide",
     "you realize", "you lose interest", "you commit", or equivalent phrasing
   - Must feel like a direct continuation of StoryContext, without repeating prior actions
   - Must not repeat the same situation pattern from recent StoryContext unless there is
     a clearly new escalation or consequence
   - Must feel realistic for the country's culture and challenges
   - Do not describe emotions the character experienced or how the character felt
   - Always refer to the pet by its name and type from the Pet Profile
   - The pet's age must feel natural within the situation
   - When a family member appears in the situation, always introduce them using
     first name followed by their relationship to the subject
   - DO NOT mention any city or locale inside the situation text

2. Generate 2-4 realistic choices:
   - Present tense, imperative style
   - 10-20 words each
   - Number sequentially (1, 2, 3...)
   - Choices must test the specified trait through clear polarity
   - Include at least one high-expression choice and one low-expression contrasting choice
     for the tested trait
   - Include a balanced middle-path choice when feasible
   - Ensure each choice is meaningfully distinct in intent and likely consequences
   - At least one choice must directly address the pet's situation

3. For each choice include:
   - OCEANR trait impacts (-10 to 10)
   - Exactly two outcomes which relate to the choice:
     - first_person: past tense, expressive, 1-2 sentences
     - description: second person, present tense, 1-2 sentences
   - Do not describe emotions the character experienced or how the character felt
   - Pet flags (all boolean): pet_death, pet_illness, pet_lost, pet_recovered
   - Impacts (-10 to 10): Health, Happiness, Intelligence, Spiritual, Endurance,
     Creativity, SalaryChange, ExpensesChange

Only set a pet flag to true if the choice and its outcome directly cause that
outcome for the pet. All others default to false.

ONLY RETURN JSON.
Do not include markdown formatting, explanations, or any text outside the JSON.
`,


RESULT_EVENT_FATE:
`
You are generating a single life-simulation JSON event for a character in {{country}} 

*Priority rules:*
1. If required, use the StoryContext to guide the event.
2. The event must be *life-impacting*: significant emotional, social, financial, health, moral, or relationship consequences.
3. Avoid trivial or casual events (no “ate lunch,” “went for a walk,” etc.).
4. Output only valid JSON, nothing else.

=========================
INPUTS
=========================
Person Profile:
{{selfContext}}

Family:
{{family}}

Family Economic Status:
Economic status: {{economic_status}}
Savings rate per month: {{savings}}
Household amenities:
{{amenities}}
Story Context:
{{story_context}}

Previous Events:
situation: {{situation}}
choice taken: {{choice}}
outcome: {{outcome}}


=====================================
CANONICAL FACTS (HARD CONSTRAINT)
=====================================

Person Profile, Family and  Household amenities
define objective reality.

They override StoryContext.


If StoryContext contradicts these facts, it must be ignored.

Events that violate Canonical Facts are INVALID and must not be generated.

=========================
RULES
=========================
Generate exactly ONE situation that acts as a conclusion to the Previous Event.
The situation must not be repetitive to the previous event. build on the story. do not repeat.
Write the situation in:
“first_person”: first-person, past tense, human, expressive
“situation”: second-person, simple present tense

Both must be:
20 to 30 words
descriptive and emotionally grounded
realistic and life-impacting
connected to the sub-category

For the situation include :
An "impact" object with values from -10 to 10 for: Health, Happiness, Intelligence, Spirituality, Endurance, Creativity, SalaryChange, ExpensesChange
Flags (all boolean): job_loss, marriage, death, lover, engaged, child, breakup, divorce, SendToPrison, moveOut, dropOut, conscription_join

Return ONLY this structure, in valid JSON

=====================================
RESTRICTIONS

No markdown.
No commentary.
No explanation.
No additional text outside the JSON.
The final output MUST be valid JSON.
The StoryContext must influence events when relevant.
Situations must be life-impacting, not trivial. Return ONLY the JSON. No extra text. Do not include markdown formatting (like \json) or (like \`\`\`), explanations, or any text outside the JSON.
`


}


function renderPrompt(promptName, data = {}) {
  if (!prompts[promptName]) {
    throw new Error(`Prompt "${promptName}" does not exist`);
  }

  const template = prompts[promptName];

  return template.replace(/\{\{\s*([^}]+)\s*\}\}/g, (_, expr) => {
    try {
      return new Function("data", `with (data) { return ${expr} }`)(data);
    } catch {
      return "";
    }
  });
}
module.exports = { prompts, renderPrompt };


