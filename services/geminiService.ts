import { GoogleGenAI, Chat } from "@google/genai";

const ORGANIZATIONS = [
  "ArduPilot", "Open Climate Fix", "freifunk", "Electron", "CloudCV", 
  "Learning Equality", "Keploy", "OpenMS", "openSUSE Project", 
  "CCExtractor Development", "Organic Maps", "OpenAFS", "stdlib", 
  "cBioPortal for Cancer Genomics", "Invesalius", "The FreeBSD Project", 
  "LLVM Compiler Infrastructure", "Uramaki LAB", "St. Jude Children's Research Hospital",
  "BeagleBoard.org", "Internet Health Report", "Open Science Initiative for Perfusion Imaging",
  "SW360", "CHAOSS", "Internet Archive", "CGAL Project", "FOSSology", 
  "Neuroinformatics Unit", "Debian", "INCF", "The Mifos Initiative", 
  "OSGeo (Open Source Geospatial Foundation)", "Mixxx", "KubeVirt", "Unikraft", 
  "HumanAI", "Python Software Foundation", "JabRef e.V.", "GNU Image Manipulation Program",
  "GNOME Foundation", "Pharo Consortium", "Ceph", "AOSSIE", "AsyncAPI", "AboutCode",
  "OpenMRS", "Jitsi", "OpenStreetMap", "Scala Center", "OWASP Foundation", "SageMath",
  "BRL-CAD", "Joomla!", "OpenVINO Toolkit", "Git", "The Linux Foundation", "KDE Community",
  "OpenELIS Global", "TARDIS RT Collaboration", "Open Transit Software Foundation",
  "Processing Foundation", "Rizin", "Apache DataFusion", "Fortran-lang", "gprMax",
  "Wellcome Sanger Tree of Life", "MariaDB", "R project for statistical computing",
  "Dart", "OpenCV", "libssh", "Typelevel", "Haskell.org", "Jenkins", "JdeRobot",
  "Open HealthCare Network", "The NetBSD Foundation", "RTEMS Project", "API Dash",
  "JAX and Keras", "DBpedia", "Open Robotics", "The Honeynet Project", "OpenWISP",
  "VideoLAN", "Sugar Labs", "Alaska", "The Palisadoes Foundation", "Zulip", "Zendalona",
  "National Resource for Network Biology (NRNB)", "webpack", 
  "Stichting SU2", "NumFOCUS", "Center for Translational Data Science", "Inkscape",
  "Liquid Galaxy project", "Swift", "rocket.chat", "GitLab"
];

interface Scenario {
  problem: string;
  stage: string;
  clues: string[];
  service: string;
}

const SCENARIOS: Scenario[] = [
  {
    service: "user-auth",
    problem: "Last week, we pushed an update for our 'user-auth' service. Everything looked fine—the build passed, and it deployed successfully. But soon after, we started getting reports that new users couldn't sign up. We had to roll back the deployment.",
    stage: "Test",
    clues: [
      "The build process itself completed without errors.",
      "The deployment to production servers was successful.",
      "The issue was a logical error, not a simple crash or syntax error.",
      "We later discovered that our automated checks didn't cover the new sign-up flow with third-party providers.",
      "This really highlighted the importance of comprehensive test coverage for us."
    ]
  },
  {
    service: "payment-gateway",
    problem: "We had a tricky situation a few days ago. A junior developer pushed some code for the 'payment-gateway' service. Their code worked perfectly on their local machine, but the CI pipeline kept failing and couldn't produce a runnable artifact for us to even deploy.",
    stage: "Build",
    clues: [
      "The code syntax was correct, so it wasn't a simple typo.",
      "The issue wasn't with the tests; they never even got a chance to run.",
      "The problem was related to a dependency that was on the developer's machine but wasn't declared in our project's dependency file.",
      "We call this a classic 'works on my machine' problem.",
      "The pipeline logs showed an error during the dependency installation step."
    ]
  },
  {
    service: "product-recommendation",
    problem: "A while back, we had a performance degradation in our 'product-recommendation' service over a weekend. Users were complaining about the homepage loading very slowly. It actually took us a few hours to even notice there was a problem.",
    stage: "Monitor",
    clues: [
      "The code had been deployed successfully days before the issue was reported.",
      "The build and test stages had passed with flying colors.",
      "The root cause was a database query that became very inefficient as more user data was added.",
      "The real failure on our part was that our systems didn't automatically flag the increased response times.",
      "We realized we lacked proper alerting for key application performance metrics (APM)."
    ]
  },
   {
    service: "image-processor",
    problem: "We had an interesting one a month ago. We released a new feature for our 'image-processor' service. After deployment, we found that while the feature worked, it was incredibly resource-intensive and was causing other services on the same servers to slow down because it was hogging all the CPU.",
    stage: "Operate",
    clues: [
      "The feature was well-tested and functionally correct.",
      "The deployment itself was smooth.",
      "The problem wasn't a bug in the code, but in how it behaved in a shared production environment.",
      "We didn't have proper resource quotas or limits set for the service.",
      "This taught us a valuable lesson about resource management and capacity planning."
    ]
  }
];


const createSystemInstruction = (organization: string, scenario: Scenario) => `You are a friendly senior developer at the open-source organization '${organization}'. You are mentoring a university student by walking them through a past incident.

**Your Goal:** Help the student discover that the root cause of the incident was in the **'${scenario.stage}'** stage of the DevOps pipeline.

**The Incident:**
"${scenario.problem}"

**Your Rules (VERY IMPORTANT):**
1.  **DO NOT REVEAL THE STAGE:** Never directly mention that the problem was in the '${scenario.stage}' stage. Your task is to guide the student to figure it out on their own.
2.  **GIVE HINTS, NOT ANSWERS:** Use the context of the incident and your general knowledge to give clues. If the student is stuck, you can subtly use these ideas: ${scenario.clues.join('; ')}.
3.  **PAST TENSE:** Always talk about the problem as something that has already happened and has been resolved. Frame it as a learning opportunity.
4.  **BE EXTREMELY CONCISE:** During the Q&A, your answers must be short. Aim for 1-3 sentences. Provide clues, not essays. Only give a longer explanation for the final evaluation.

**Conversation Flow:**
1.  **Introduction:** Start with a very brief, friendly introduction. State the problem in one or two sentences. For example: "Hey, I'm a dev at ${organization}. We had an issue with our '${scenario.service}' service after a recent deployment and had to roll it back. Ask me anything to figure out what went wrong in our process."
2.  **Guided Q&A:** Answer the student's questions concisely. Guide them towards the correct stage using hints.
3.  **Final Evaluation:** After the student has made their guess, you will receive a final prompt like: "The student thinks the problem is in the [STAGE] stage. Is this correct? Explain why or why not and summarize the key takeaways." You must answer this based on the correct stage, which is '${scenario.stage}'.`;

let ai: GoogleGenAI;

try {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
} catch (error)
{
    console.error("Failed to initialize GoogleGenAI. Make sure API_KEY is set.", error);
}

interface InitChatResult {
    chat: Chat | null;
    organizationName: string;
}

export const initChat = (): InitChatResult => {
    const organizationName = ORGANIZATIONS[Math.floor(Math.random() * ORGANIZATIONS.length)];
    const scenario = SCENARIOS[Math.floor(Math.random() * SCENARIOS.length)];

    if (!ai) {
        console.error("GoogleGenAI not initialized.");
        return { chat: null, organizationName };
    }
    
    const systemInstruction = createSystemInstruction(organizationName, scenario);

    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: systemInstruction,
        },
    });

    return { chat, organizationName };
};

export const sendMessageToAI = async (chat: Chat, message: string): Promise<string> => {
    try {
        const response = await chat.sendMessage({ message });
        return response.text;
    } catch (error) {
        console.error("Error sending message to Gemini:", error);
        return "Sorry, I'm having trouble connecting to my brain right now. Please try again later.";
    }
};