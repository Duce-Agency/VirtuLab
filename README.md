# VirtuLab --- Virtual Science Laboratory

> **Explore. Experiment. Discover.**

**Project status:** Initial development\
**Current focus:** Building and reviewing the reusable virtual laboratory apparatus before adding equipment actions or experiment behavior. Chemistry equipment is modelled from code-defined 3D geometry, with a vector-rendering fallback for browsers that disable WebGL. Dashboard and assignment values elsewhere are illustrative, not connected class data.\
**Target learners:** ZIMSEC O-Level and A-Level students\
**Subjects:** Chemistry, Physics and Biology\
**Platform direction:** Web-first application, designed to run in a
modern browser on school computers without requiring installation.
Optional Progressive Web App (PWA) and offline capabilities are planned.

## Quick start

Open the project in a browser by serving the repository locally:

```bash
cd /home/duce/Documents/Projects/VirtuLab
npm install
python3 -m http.server 8000
```

Then visit `http://localhost:8000` to open the VirtuLab development build. The apparatus workbench uses the Three.js package for code-defined geometry; it does not load experiment or apparatus definitions from JSON files. The current screen set includes the landing page, subject hub, experiment library and detail, apparatus workbench, assessment report, student dashboard, teacher dashboard, assignment list, and assignment setup.

The initial chemistry apparatus set includes a retort stand, boss head and clamp, burette, conical flask, beaker, volumetric pipette, three-valve pipette filler, filter funnel, wash bottle, reagent bottle, and white tile. The corresponding drawings in [`assets/apparatus/`](./assets/apparatus/) are library thumbnails and a no-WebGL fallback; the rotatable apparatus forms are built from geometry in `apparatus-scene.js`. Equipment proportions are representative, not instrument-specific manufacturing measurements.

------------------------------------------------------------------------

## 1. What is VirtuLab?

**VirtuLab is an interactive virtual science laboratory and learning
platform designed to help O-Level and A-Level students understand,
practise and improve their experimental science skills.**

It will recreate selected school laboratory experiments in a digital
environment. Students will be able to watch accurate, guided
demonstrations, carry out experiments themselves, record observations
and measurements, and receive feedback on their work.

VirtuLab is intended to support the learning of practical science, not
merely provide notes, videos or multiple-choice questions. Its central
feature is an experiment simulation system that models the behaviour of
laboratory apparatus, materials, procedures and scientific outcomes.

The platform will cover:

-   **Chemistry** --- chemical reactions, titrations, rates of reaction,
    qualitative analysis and other curriculum-relevant practicals.
-   **Physics** --- mechanics, electricity, optics, waves, thermal
    physics and other practical investigations.
-   **Biology** --- microscopy, cells, biological investigations,
    ecology and other practical activities.

Experiments and teaching content will be organised by subject, level,
topic and curriculum relevance. The initial focus is ZIMSEC O-Level and
A-Level, with the architecture intended to allow additional curricula to
be added later.

### 1.1 Main objectives

VirtuLab aims to:

1.  Make practical science learning more accessible where physical
    laboratory equipment, materials, time or supervision are limited.
2.  Help students understand **what** to do, **how** to do it and
    **why** each step is necessary.
3.  Allow students to learn by observing demonstrations and by
    performing experiments independently.
4.  Develop experimental technique, measurement, observation, analysis
    and scientific reasoning.
5.  Give students useful, consistent feedback on their practical work.
6.  Give teachers tools to assign experiments and review student
    progress.
7.  Provide a platform that can run on ordinary school computers through
    a web browser.

> **Educational and safety note:** VirtuLab is a learning simulation. It
> does not replace appropriate supervision, real laboratory practice,
> school safety rules or practical experience with physical equipment.
> Simulated outcomes must be clearly identified as simulated.

------------------------------------------------------------------------

## 2. Core learning modes

Each experiment can offer different modes. The modes share the same
underlying scientific experiment model, but they give control to
different users.

### 2.1 Demonstration Mode

Demonstration Mode is a teacher-led, automatically performed simulation.
The student watches the experiment while VirtuLab selects the required
apparatus, prepares the setup and carries out the procedure.

The demonstration must not be a simple animation with unrelated text.
Each visible action should correspond to the experiment's defined
procedure and scientific state.

#### Demonstration workflow

1.  The student opens a subject and chooses an experiment.
2.  The student selects **Demo**.
3.  VirtuLab offers two demonstration styles:
    -   **Guided Demonstration**
    -   **Automatic Demonstration**
4.  VirtuLab loads the experiment's apparatus, materials, initial
    conditions and procedure.
5.  The simulation automatically selects and arranges the required
    apparatus.
6.  It performs the experiment's steps in the correct sequence.
7.  The teaching panel updates in sync with each step.
8.  The student can review the experiment, replay it or move to
    Practical Mode.

#### A. Guided Demonstration

-   The simulation performs one step at a time.
-   The student reads or listens to the explanation for the current
    step.
-   The student chooses **Next** to continue.
-   The student can return to previous steps, pause and replay.
-   Important observations, definitions, precautions and tips are shown
    at the relevant moment.

This mode is intended for careful, step-by-step learning.

#### B. Automatic Demonstration

-   The experiment proceeds continuously without requiring the student
    to click Next at every step.
-   Apparatus actions and experiment events are animated.
-   Explanations appear alongside the actions taking place.
-   The student can pause, resume, replay, move through the timeline and
    adjust playback speed.
-   Optional voice narration may read the explanations aloud.

This mode is intended to feel like watching a teacher perform a complete
experiment.

#### Teaching information shown during demonstrations

Each procedure step may include:

  -----------------------------------------------------------------------
  Information                         Purpose
  ----------------------------------- -----------------------------------
  Step title                          Identifies the current action

  What is happening                   Describes the action being
                                      performed

  How it is done                      Explains the method

  Why it is done                      Explains the scientific reason

  Scientific explanation              Explains the underlying principle

  Definitions                         Defines important scientific terms

  Apparatus information               Explains the equipment and its use

  Expected observations               Identifies what the student should
                                      notice

  Precautions                         Explains relevant safety and
                                      accuracy precautions

  Practical tips                      Highlights useful technique and
                                      examination advice

  Check-your-understanding question   Provides an optional learning check
  -----------------------------------------------------------------------

The explanation must be relevant to the current step. For example, when
a liquid is transferred, the panel should explain what is being
transferred, why that transfer is required and what the student should
observe.

### 2.2 Practical Mode

Practical Mode gives the student control of the experiment. Unlike
Demonstration Mode, the system should not automatically perform the
procedure on the student's behalf.

#### Practical workflow

1.  The student chooses an experiment and selects **Practical**.
2.  VirtuLab opens the laboratory workspace.
3.  The student selects the apparatus and materials needed.
4.  The student places and arranges the apparatus.
5.  The student interacts with the equipment to perform the procedure.
6.  The simulation responds according to the experiment's scientific
    rules.
7.  The student records observations, readings and calculations.
8.  The system records the student's actions and final work.
9.  The assessment engine marks the work and generates feedback.

#### Practical learning options

**Free Experimentation** - The student explores the available apparatus
and performs the experiment with minimal prompting. - The system records
actions and provides feedback when appropriate. - The student can learn
through exploration and repeat the experiment.

**Exam Practice** - The student completes an experiment under defined
assessment conditions. - Hints and teaching prompts can be limited or
disabled. - The student submits the work for marking. - The system
produces a mark and feedback based on the experiment's rubric.

The exact rules for Exam Practice, including timing, hints and permitted
assistance, should be configurable per activity.

### 2.3 Moving from Demo to Practical

After completing a demonstration, the student should be offered the
opportunity to attempt the same experiment in Practical Mode.

This creates a learning sequence:

**Watch → Understand → Practise → Receive feedback → Improve → Try
again**

------------------------------------------------------------------------

## 3. Virtual laboratory workspace

The laboratory workspace is the interactive area where apparatus is
displayed and experiments take place.

### 3.1 Workspace areas

The interface should be organised into clear areas:

1.  **Laboratory bench / simulation canvas** --- displays apparatus,
    materials and experiment activity.
2.  **Apparatus library** --- allows students to find and select
    equipment.
3.  **Materials panel** --- displays the substances or materials
    available for the experiment.
4.  **Teaching panel** --- shows instructions, explanations,
    definitions, observations, tips and precautions.
5.  **Experiment controls** --- provides actions such as start, pause,
    resume, reset and replay.
6.  **Progress indicator** --- shows the current step and overall
    progress.
7.  **Observation and results panel** --- allows students to enter
    readings, observations and calculations.
8.  **Help and reference area** --- provides relevant guidance without
    replacing the student's own work.

The layout may adapt to different screen sizes. On ordinary desktop and
school computers, the main workspace should make good use of the
available screen area.

### 3.2 Apparatus interaction

Apparatus must be represented as functional objects, not merely
decorative images.

Depending on the experiment, students may be able to:

-   Select apparatus from a library.
-   Drag and place apparatus on the bench.
-   Rotate or reposition equipment where appropriate.
-   Connect compatible equipment.
-   Add or transfer materials.
-   Operate controls such as taps, switches and adjustment mechanisms.
-   Take readings from measuring instruments.
-   Reset or remove equipment.

Each apparatus item should define its properties, available actions,
valid connections, constraints and visual representation.

### 3.3 Initial apparatus catalogue

The catalogue will expand as experiments are added. Possible items
include:

**Chemistry** - Beakers - Conical flasks - Test tubes and test-tube
racks - Measuring cylinders - Pipettes - Burettes - Funnels - Retort
stands and clamps - Thermometers - Balances - Spatulas - Watch glasses -
Bunsen burners and suitable heating equipment - Wash bottles

**Physics** - Metre rules - Stopwatches - Balances - Springs and
masses - Retort stands - Thermometers - Ammeters and voltmeters - Power
supplies and circuit components - Lenses, mirrors and optical benches -
Light sources - Measuring instruments

**Biology** - Microscopes - Microscope slides and cover slips -
Droppers - Forceps - Petri dishes - Specimen containers - Dissection and
observation tools where appropriate - Biological models and prepared
specimens

Only equipment relevant to a selected experiment should be made
available in its normal activity, unless the activity is explicitly an
open exploration exercise.

------------------------------------------------------------------------

## 4. Simulation engine

The simulation engine is the scientific core of VirtuLab. It determines
how apparatus and materials behave and how the experiment changes in
response to actions.

It must be separate from the visual interface so that the same
scientific model can be used by Demonstration Mode and Practical Mode.

### 4.1 Main responsibilities

-   Maintain the current state of an experiment.
-   Define the initial conditions and required materials.
-   Validate apparatus selection and setup.
-   Accept and validate actions.
-   Apply scientific rules and calculations.
-   Update apparatus and material states.
-   Generate readings and observations.
-   Determine experiment events and outcomes.
-   Record an ordered history of actions and results.
-   Provide state information to the interface and assessment system.

### 4.2 Shared engine, separate controllers

The proposed design is:

``` text
                  EXPERIMENT DEFINITION
                           |
                    SIMULATION ENGINE
                           |
             +-------------+-------------+
             |                           |
       DEMO CONTROLLER             PRACTICAL CONTROLLER
       Automatic actions           Student actions
             |                           |
       Guided / Automatic          Free / Exam Practice
             |                           |
             +-------------+-------------+
                           |
                 EXPERIMENT STATE
                           |
          +----------------+----------------+
          |                |                |
      Visualisation    Teaching panel   Activity log
          |                |                |
          +----------------+----------------+
                           |
                    ASSESSMENT ENGINE
```

**Demo Controller:** Reads the experiment's predefined procedure and
executes the steps automatically.

**Practical Controller:** Waits for student actions, checks whether they
are valid and passes accepted actions to the simulation engine.

**Experiment State:** Holds the current state of apparatus, materials,
measurements, procedure progress and results.

### 4.3 Scientific accuracy

Scientific behaviour should be implemented using explicit, testable
rules and calculations. The AI should not invent experimental results or
decide the laws of the simulation.

For example, a titration simulation should use defined solution
concentrations, volumes, reaction stoichiometry and an appropriate
endpoint model. It should not simply display a predetermined colour
change regardless of what the student does.

Where a simulation simplifies a real experiment, the simplification and
its limitations should be documented.

### 4.4 Visualisation

The first implementation should prioritise clear, lightweight 2D
simulations suitable for school computers. More advanced 2D and 3D
visualisations can be introduced when they add educational value and can
run acceptably on the target hardware.

The visual layer should show meaningful actions such as pouring,
heating, movement, readings and changes in materials. Visual effects
must reflect the simulation state.

------------------------------------------------------------------------

## 5. AI assessment and feedback

VirtuLab will include an AI-supported examiner to evaluate student work
and help students improve.

The assessment system must assess the student's process as well as the
final answer. It should use recorded evidence from the simulation and a
predefined marking rubric.

### 5.1 What is assessed?

Depending on the experiment, assessment may include:

-   Apparatus selection
-   Apparatus arrangement and setup
-   Choice and sequence of procedure
-   Experimental technique
-   Measurements and readings
-   Recording of observations
-   Data presentation
-   Calculations
-   Graphs, where relevant
-   Interpretation of results
-   Scientific explanation
-   Conclusion
-   Relevant precautions and evaluation of limitations

Not every experiment will use every criterion. Each experiment must have
its own appropriate rubric.

### 5.2 Assessment workflow

1.  Collect the student's experiment definition and attempt.
2.  Retrieve the ordered action history and apparatus setup.
3.  Retrieve measurements, observations, calculations and written
    responses.
4.  Apply objective marking rules and rubric criteria.
5.  Calculate the score from the awarded marks.
6.  Use AI to explain mistakes and provide useful recommendations.
7.  Save the assessment and present the report to the student.

### 5.3 Deterministic marking and AI feedback

The marking engine and AI feedback engine should have separate
responsibilities.

**Marking engine** - Applies explicit marking criteria. - Checks
objective values and accepted answers. - Awards marks consistently. -
Records evidence for each awarded or withheld mark. - Calculates totals
and percentages.

**AI feedback engine** - Explains why an action or answer was
incorrect. - Identifies misconceptions and weak areas. - Gives relevant
tips and recommendations. - Suggests what to review or practise. -
Explains how the student can improve on another attempt.

AI-generated feedback should be grounded in the actual experiment record
and rubric. It should not independently invent marks or claim that an
action occurred when the activity log does not show it.

### 5.4 Example assessment report

An assessment report could contain:

-   Experiment name and subject
-   Student and attempt information
-   Total marks and percentage
-   Marks for each criterion
-   Correctly completed parts
-   Mistakes identified
-   Explanations of mistakes
-   Recommended improvements
-   Relevant definitions and learning resources
-   Option to repeat the experiment

Marks and feedback should be traceable to the student's recorded work.
Teachers should be able to review AI-supported assessments, especially
where an answer requires interpretation.

------------------------------------------------------------------------

## 6. Teaching and learning content

VirtuLab should teach throughout the experiment, not only after it.

### 6.1 Contextual teaching

Teaching content should be attached to the relevant experiment and,
where appropriate, to individual procedure steps.

It should explain:

-   What the student or simulation is doing.
-   How the operation is performed.
-   Why the operation is necessary.
-   The scientific principle involved.
-   What observations are expected.
-   What precautions are relevant.
-   Which scientific terms the student should understand.

### 6.2 Learning resources

The platform may include:

-   Definitions and terminology
-   Short topic explanations
-   Apparatus descriptions
-   Scientific principles
-   Worked calculations
-   Diagrams
-   Practical tips
-   Safety information
-   Knowledge-check questions
-   Links between experiments and syllabus topics

### 6.3 Voice narration

An optional narration feature is planned. It may read demonstration
explanations aloud and synchronise the narration with the demonstration
steps.

The student should be able to turn narration on or off and control
playback independently of the simulation where practical.

------------------------------------------------------------------------

## 7. Subject and experiment library

The experiment library organises practical activities so students can
find work relevant to their course.

### 7.1 Subject organisation

``` text
VirtuLab
|
+-- Chemistry
|   +-- O-Level
|   |   +-- Topics
|   |   +-- Experiments
|   |
|   +-- A-Level
|       +-- Topics
|       +-- Experiments
|
+-- Physics
|   +-- O-Level
|   |   +-- Topics
|   |   +-- Experiments
|   |
|   +-- A-Level
|       +-- Topics
|       +-- Experiments
|
+-- Biology
    +-- O-Level
    |   +-- Topics
    |   +-- Experiments
    |
    +-- A-Level
        +-- Topics
        +-- Experiments
```

### 7.2 Experiment information

Each experiment should have a structured definition containing:

-   Unique experiment identifier
-   Name and description
-   Subject and level
-   Topic and syllabus references
-   Learning objectives
-   Required apparatus
-   Required materials and initial quantities
-   Initial conditions
-   Procedure and step sequence
-   Scientific rules and calculations
-   Expected observations and results
-   Relevant precautions
-   Teaching explanations and definitions
-   Assessment rubric
-   Simulation limitations
-   Supported modes

This structure will allow new experiments to be added without rewriting
the whole application.

------------------------------------------------------------------------

## 8. Student accounts and learning progress

The platform is intended to support individual students and school use.

### 8.1 Student features

-   Access assigned or available experiments.
-   Choose a subject, level and topic.
-   Complete demonstrations and practical activities.
-   Save experiment progress.
-   Review previous attempts.
-   View marks and feedback.
-   Track strengths and areas for improvement.
-   Revisit learning explanations.

### 8.2 Teacher features

A teacher area is planned to support:

-   Class and student management
-   Experiment assignment
-   Assignment deadlines and attempt settings
-   Review of student submissions
-   Review and moderation of AI-supported marks
-   Class performance summaries
-   Identification of topics where students need support

### 8.3 Administrator features

A future administrator area may support:

-   User and role management
-   Subject and topic management
-   Experiment publication and revision
-   Apparatus catalogue management
-   Rubric management
-   System configuration
-   Audit and operational monitoring

------------------------------------------------------------------------

## 9. Proposed technical architecture

The following is the proposed technology stack. It is a design
recommendation, not a claim that all components have already been
installed or implemented.

  -----------------------------------------------------------------------
  Layer                   Proposed technology     Responsibility
  ----------------------- ----------------------- -----------------------
  Frontend                React                   User interface and
                                                  application screens

  Language                TypeScript              Safer, structured
                                                  frontend development

  Styling                 CSS                     Layout, appearance and
                                                  responsive design

  2D simulation           HTML Canvas, with a     Interactive 2D
                          suitable library such   laboratory scenes
                          as Phaser where useful  

  3D simulation           Three.js, if needed     Optional advanced 3D
                          later                   scenes

  Backend                 Python                  Server-side application
                                                  logic

  API framework           FastAPI                 Communication between
                                                  frontend and backend

  Database                PostgreSQL              Persistent application
                                                  data

  Local browser storage   IndexedDB               Offline experiment data
                                                  and progress

  Offline support         PWA service worker      Caching and offline
                                                  application shell

  AI integration          Server-side AI API      Feedback and
                          integration             explanation generation

  Version control         Git                     Source history and
                                                  collaboration
  -----------------------------------------------------------------------

### 9.1 Frontend

The frontend is responsible for:

-   Navigation and page layouts
-   Subject and experiment selection
-   Laboratory workspace
-   Apparatus library
-   Simulation visualisation
-   Demonstration controls
-   Practical interaction controls
-   Teaching panel
-   Student and teacher dashboards
-   Assessment reports

The frontend should not be the only authority for marks, user
permissions or important saved records. These must be validated by the
backend.

### 9.2 Backend

The backend will be responsible for:

-   Authentication and authorisation
-   User and class management
-   Experiment definitions
-   Experiment session management
-   Saving student activity and results
-   Assessment processing
-   AI service integration
-   Progress reporting
-   Data validation

### 9.3 API

The frontend and backend will communicate through documented API
endpoints. The API will allow the frontend to request experiment
information, create sessions, save results and retrieve assessments.

### 9.4 Database

The initial logical database design may include:

  Table                  Purpose
  ---------------------- -------------------------------------------------
  Users                  Student, teacher and administrator accounts
  Roles                  User permission categories
  Classes                School classes and groups
  Class_Members          Links students and teachers to classes
  Subjects               Chemistry, Physics and Biology
  Levels                 O-Level and A-Level
  Topics                 Subject topic organisation
  Experiments            Experiment definitions
  Apparatus              Equipment catalogue
  Materials              Chemicals, specimens and other materials
  Experiment_Apparatus   Apparatus required by each experiment
  Experiment_Materials   Materials and quantities required
  Procedure_Steps        Ordered experimental steps
  Step_Content           Explanations, definitions, precautions and tips
  Rubrics                Experiment assessment schemes
  Rubric_Criteria        Individual marking criteria
  Experiment_Sessions    Student attempts and session state
  Student_Actions        Ordered record of student interactions
  Measurements           Recorded readings and observations
  Submissions            Submitted student work
  Assessments            Marks and assessment summaries
  Assessment_Feedback    Explanations and recommendations
  Assignments            Teacher-created activities
  Progress               Student progress summaries

The final schema should be normalised and reviewed before
implementation. Some records may be stored as structured JSON where
appropriate, but important relationships and records should remain
queryable.

------------------------------------------------------------------------

## 10. Web-first delivery and school computer compatibility

VirtuLab should open in a modern web browser. Students should not need
to install a desktop application to use the core platform.

### 10.1 Progressive Web Application

The application should be designed so that it can become a Progressive
Web App (PWA). This can provide:

-   An installable shortcut, if the user chooses
-   Caching of application files
-   A more app-like experience
-   Offline access to supported content

Installation must remain optional.

### 10.2 Offline strategy

The offline design should distinguish between features that can run
locally and features that need a server or internet connection.

  -----------------------------------------------------------------------
  Feature                             Offline possibility
  ----------------------------------- -----------------------------------
  Open cached application screens     Yes

  Run downloaded experiment           Yes, if designed for offline use
  simulations                         

  Save local progress                 Yes

  Perform local rubric-based checks   Yes, where rules are available
                                      locally

  Access uncached content             No

  Cloud account synchronisation       No

  Cloud AI assessment                 Normally requires internet

  Teacher live dashboard updates      Requires connection
  -----------------------------------------------------------------------

When the connection returns, locally saved work should synchronise
safely with the server. The system must handle duplicate submissions,
interrupted uploads and conflicts.

### 10.3 Performance

The platform should be designed for ordinary school computers and
variable internet connections.

Priorities include:

-   Lightweight initial page loading
-   Efficient 2D simulations
-   Limited unnecessary animations
-   Lazy loading of large resources
-   Sensible memory use
-   Clear handling of weak or lost connections
-   Testing on the actual computers used by target schools

Advanced 3D scenes should be optional and introduced only after
performance testing.

------------------------------------------------------------------------

## 11. Proposed source-code structure

The following is the intended structure as the project grows. It is a
target structure, not a list of files that must all be created on day
one.

``` text
VirtuLab/
|
+-- README.md
+-- .gitignore
+-- .env.example
|
+-- frontend/
|   +-- package.json
|   +-- tsconfig.json
|   +-- public/
|   |   +-- icons/
|   |   +-- images/
|   |   +-- manifest.webmanifest
|   |
|   +-- src/
|       +-- main.tsx
|       +-- App.tsx
|       |
|       +-- assets/
|       |
|       +-- components/
|       |   +-- common/
|       |   +-- navigation/
|       |   +-- apparatus/
|       |   +-- teaching/
|       |   +-- simulation/
|       |   +-- assessment/
|       |
|       +-- pages/
|       |   +-- Home/
|       |   +-- Subjects/
|       |   +-- Experiments/
|       |   +-- Laboratory/
|       |   +-- StudentDashboard/
|       |   +-- TeacherDashboard/
|       |   +-- Assessment/
|       |
|       +-- features/
|       |   +-- authentication/
|       |   +-- experiment-library/
|       |   +-- demonstration/
|       |   +-- practical/
|       |   +-- progress/
|       |
|       +-- simulation/
|       |   +-- core/
|       |   +-- state/
|       |   +-- actions/
|       |   +-- apparatus/
|       |   +-- materials/
|       |   +-- calculations/
|       |   +-- visualisation/
|       |
|       +-- services/
|       |   +-- api/
|       |   +-- storage/
|       |   +-- sync/
|       |
|       +-- hooks/
|       +-- types/
|       +-- utils/
|       +-- styles/
|       |
|       +-- data/
|           +-- experiments/
|           +-- apparatus/
|
+-- backend/
|   +-- requirements.txt
|   +-- app/
|       +-- main.py
|       +-- api/
|       |   +-- routes/
|       |   +-- dependencies/
|       |
|       +-- core/
|       |   +-- config.py
|       |   +-- security.py
|       |
|       +-- models/
|       +-- schemas/
|       +-- services/
|       |   +-- experiments/
|       |   +-- assessment/
|       |   +-- ai/
|       |   +-- progress/
|       |
|       +-- database/
|       +-- repositories/
|       +-- tests/
|
+-- experiment-content/
|   +-- chemistry/
|   |   +-- o-level/
|   |   +-- a-level/
|   |
|   +-- physics/
|   |   +-- o-level/
|   |   +-- a-level/
|   |
|   +-- biology/
|       +-- o-level/
|       +-- a-level/
|
+-- docs/
|   +-- architecture/
|   +-- database/
|   +-- simulation-design/
|   +-- assessment-rubrics/
|   +-- user-guides/
|
+-- tests/
|   +-- integration/
|   +-- end-to-end/
|
+-- scripts/
```

### 11.1 Structure responsibilities

-   `frontend/` --- all browser-facing application code.
-   `components/` --- reusable interface elements.
-   `pages/` --- complete application screens.
-   `features/` --- grouped functionality such as demonstrations and
    practical activities.
-   `simulation/` --- reusable scientific simulation logic.
-   `services/` --- communication with the backend and local storage.
-   `backend/` --- Python server application.
-   `experiment-content/` --- structured experiment definitions and
    learning content.
-   `docs/` --- technical and educational documentation.
-   `tests/` --- automated tests.
-   `scripts/` --- development and maintenance utilities.

The separation between `simulation/` and `experiment-content/` is
especially important. The simulation engine should provide reusable
behaviour, while experiment definitions describe how that behaviour is
used in a particular practical.

------------------------------------------------------------------------

## 12. Experiment definition design

Every experiment should be described using structured data rather than
being hard-coded into an individual screen.

A simplified conceptual example:

``` json
{
  "id": "chem-titration-001",
  "name": "Acid-base titration",
  "subject": "Chemistry",
  "level": "A-Level",
  "modes": [
    "guided_demo",
    "automatic_demo",
    "practical",
    "exam_practice"
  ],
  "apparatus": [],
  "materials": [],
  "initial_conditions": {},
  "procedure": [],
  "scientific_model": {},
  "expected_observations": [],
  "precautions": [],
  "teaching_content": {},
  "assessment_rubric": {},
  "limitations": []
}
```

This is an illustrative format. The final schema will be designed to
support validation, versioning and the needs of each science subject.

An experiment should be testable independently of its user interface.
This will make it easier to verify the scientific model and reuse it in
both demonstration and practical modes.

------------------------------------------------------------------------

## 13. Security, privacy and reliability

Because VirtuLab may store student accounts, work and assessment
records, security and privacy must be considered from the beginning.

Planned requirements include:

-   Secure authentication and password handling
-   Role-based access control
-   Server-side permission checks
-   Validation of all submitted data
-   Secure handling of API keys and environment variables
-   Protection against unauthorised access to student records
-   Backups and recovery procedures
-   Appropriate retention and deletion policies
-   Minimal collection of personal information
-   Protection of student information sent to external AI services

AI requests should be sent through the backend. Secret API keys must
never be embedded in frontend code.

The application should also record relevant assessment and
administrative changes so that marks and results can be reviewed.

------------------------------------------------------------------------

## 14. Testing and quality assurance

VirtuLab must be tested for both software correctness and scientific
correctness.

### 14.1 Software testing

-   Unit tests for calculations and simulation rules
-   Tests for apparatus interactions
-   Tests for experiment state changes
-   API tests
-   Database tests
-   Frontend interaction tests
-   Offline and synchronisation tests
-   Performance tests on school computers
-   Browser compatibility tests

### 14.2 Scientific validation

Each experiment should be reviewed against reliable scientific
references and the relevant curriculum.

Tests should check:

-   Correct initial conditions
-   Correct apparatus requirements
-   Correct procedure sequence
-   Correct scientific calculations
-   Plausible observations and outcomes
-   Appropriate measurement precision
-   Correct explanations and definitions
-   Appropriate precautions
-   Valid marking criteria

A simulation should not be published as a reliable learning activity
until its scientific behaviour and teaching content have been reviewed.

### 14.3 Assessment validation

Marking rubrics should be tested using sample student attempts,
including correct work, common mistakes, incomplete work and unusual but
scientifically valid approaches.

The assessment engine should produce consistent marks for equivalent
work.

------------------------------------------------------------------------

## 15. Development roadmap

Development should proceed in stages. Each stage should produce a
working, testable result.

### Phase 1 --- Project foundation

-   Set up the development environment.
-   Create the frontend project.
-   Establish the code structure.
-   Create the initial design system and navigation.
-   Configure version control.

### Phase 2 --- Initial interface

-   Build the VirtuLab homepage.
-   Add subject and level selection.
-   Build the experiment library.
-   Create the experiment information screen.
-   Add Demo and Practical mode selection.

### Phase 3 --- Simulation foundation

-   Create the laboratory workspace.
-   Build the apparatus catalogue.
-   Implement apparatus placement and interaction.
-   Create experiment state management.
-   Implement the first reusable simulation actions.

### Phase 4 --- Demonstration Mode

-   Implement Guided Demonstration.
-   Implement Automatic Demonstration.
-   Synchronise animations and teaching explanations.
-   Add definitions, observations, tips and precautions.
-   Add pause, resume, replay and playback speed controls.
-   Investigate optional narration.

### Phase 5 --- Practical Mode

-   Implement student-controlled apparatus selection.
-   Implement setup validation.
-   Implement experiment actions and measurements.
-   Record the student's activity.
-   Add Free Experimentation and Exam Practice.

### Phase 6 --- Assessment

-   Design experiment-specific rubrics.
-   Implement objective marking.
-   Generate detailed assessment reports.
-   Integrate AI-supported feedback.
-   Add repeat-attempt comparisons.

### Phase 7 --- Backend and student management

-   Implement authentication.
-   Add the database.
-   Add student and teacher accounts.
-   Implement classes and assignments.
-   Save experiment attempts and results.
-   Build progress reporting.

### Phase 8 --- Offline support and optimisation

-   Add PWA support.
-   Cache the application shell and selected experiment content.
-   Implement local progress storage.
-   Add synchronisation and conflict handling.
-   Test performance on school computers.

### Phase 9 --- Expansion

-   Add more Chemistry experiments.
-   Develop Physics simulations.
-   Develop Biology simulations.
-   Expand the apparatus catalogue.
-   Add more teacher and administrator features.

The phases may overlap where appropriate, but each should have clear
acceptance tests.

------------------------------------------------------------------------

## 16. First prototype: Acid-base titration

The first complete prototype is proposed to be an acid-base titration
experiment.

It will be used to test the most important parts of VirtuLab before
expanding to more experiments.

### Demonstration Mode

-   Automatically selects the required apparatus.
-   Arranges the apparatus.
-   Prepares the experiment.
-   Performs the procedure step by step.
-   Shows synchronised teaching explanations.
-   Displays relevant definitions, observations, tips and precautions.
-   Supports both Guided and Automatic Demonstration.

### Practical Mode

-   Provides the student with a laboratory workspace.
-   Allows the student to select and arrange apparatus.
-   Allows the student to perform the experiment.
-   Simulates liquid transfer and measurements.
-   Records readings and observations.
-   Assesses the student's work using a defined rubric.
-   Produces an AI-supported feedback report.

### Prototype success criteria

The prototype will be considered successful when:

1.  The same experiment definition works in both modes.
2.  Demonstration Mode performs the defined procedure correctly.
3.  Explanations appear at the appropriate points in the demonstration.
4.  Practical Mode responds to student actions rather than automatically
    completing the experiment.
5.  The simulation produces scientifically consistent results.
6.  Student actions and measurements are recorded.
7.  The marking engine produces reproducible marks.
8.  AI feedback explains mistakes using evidence from the student's
    attempt.
9.  The core experience runs acceptably in a modern browser on a school
    computer.

------------------------------------------------------------------------

## 17. Important design principles

The following principles should guide all future development.

1.  **Scientific accuracy first:** A visually impressive simulation is
    not useful if its science is wrong.
2.  **One experiment model, multiple learning modes:** Demonstration and
    Practical modes should share the same scientific model.
3.  **Teach throughout the experiment:** Explanations should be
    synchronised with actions, not added as unrelated notes.
4.  **Student independence:** Practical Mode must genuinely allow
    students to make decisions and perform the experiment.
5.  **Evidence-based assessment:** Marks must be based on recorded work
    and defined criteria.
6.  **AI supports learning:** AI should explain and guide; it should not
    replace reliable scientific calculations or marking rules.
7.  **School-friendly performance:** The application should work on
    modest computers and ordinary internet connections.
8.  **Modular development:** New experiments and subjects should be
    added without rebuilding existing systems.
9.  **Accessible design:** Interface text, controls and explanations
    should be clear and usable by students with different learning
    needs.
10. **Curriculum alignment:** Content should be mapped to the relevant
    syllabus and clearly distinguish required syllabus material from
    additional enrichment.

------------------------------------------------------------------------

## 18. Current project decisions and items to confirm

### Decisions established

-   Project name: **VirtuLab**
-   Project purpose: Virtual practical science learning.
-   Target levels: ZIMSEC O-Level and A-Level.
-   Subjects: Chemistry, Physics and Biology.
-   Platform direction: Web application accessible through a browser
    without installation.
-   Demonstration Mode: Required.
-   Guided Demonstration: Required.
-   Automatic Demonstration: Required.
-   Practical Mode: Required.
-   Student-controlled apparatus selection and experiment setup:
    Required.
-   AI-supported assessment: Required.
-   Feedback should identify mistakes, explain them and recommend
    improvements.
-   Demonstration teaching content should include explanations,
    definitions, precautions, tips and observations.
-   Students should be able to move from a demonstration to attempting
    the experiment themselves.

### Proposed but not yet finalised

-   Final frontend and backend technology versions
-   Whether 2D will be the initial visual approach and when 3D will be
    introduced
-   Final hosting and deployment arrangement
-   Whether a school-local server will be supported
-   Exact database schema
-   AI provider and model
-   User account and school administration requirements
-   First experiment's final scientific specification and marking rubric

These decisions should be made deliberately as development progresses.

------------------------------------------------------------------------

## 19. Project vision

VirtuLab is intended to make practical science more understandable,
accessible and engaging.

A student should be able to watch a teacher-quality demonstration,
understand the purpose of each step, enter the laboratory independently,
select apparatus, perform an experiment, make observations and receive
meaningful feedback.

The long-term vision is a complete digital science laboratory in which
students can **observe, understand, experiment, make mistakes, learn and
improve**.

**VirtuLab --- Explore. Experiment. Discover.**
