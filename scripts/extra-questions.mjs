// Original practice questions for CLF-C02 topics that the legacy question bank barely covers.
// d = exam domain (1-4), o = options, a = indexes of the correct options, e = explanation.
// Run: node scripts/extra-questions.mjs  -> writes data/extra.json
import fs from "node:fs";

const Q = [
  // --- AI / ML services (Domain 3) ---
  { d: 3, q: "Which AWS service is a fully managed platform for building, training, and deploying machine learning models?",
    o: ["Amazon Rekognition", "Amazon SageMaker", "Amazon Polly", "Amazon Textract"], a: [1],
    e: "Amazon SageMaker covers the whole ML workflow. Rekognition, Polly, and Textract are pre-trained AI services you call through an API." },
  { d: 3, q: "A company wants to add lifelike spoken audio to its app by converting written text into speech. Which service should it use?",
    o: ["Amazon Transcribe", "Amazon Lex", "Amazon Polly", "Amazon Translate"], a: [2],
    e: "Amazon Polly = text to speech. Amazon Transcribe is the opposite (speech to text)." },
  { d: 3, q: "Which AWS service automatically converts recorded customer calls into text?",
    o: ["Amazon Transcribe", "Amazon Polly", "Amazon Comprehend", "Amazon Kendra"], a: [0],
    e: "Amazon Transcribe does automatic speech recognition (speech to text)." },
  { d: 3, q: "A company needs to extract printed text and form data from thousands of scanned invoices. Which service is the MOST suitable?",
    o: ["Amazon Rekognition", "Amazon Comprehend", "Amazon Translate", "Amazon Textract"], a: [3],
    e: "Amazon Textract extracts text, forms, and tables from scanned documents. Rekognition analyzes images and video content (objects, faces)." },
  { d: 3, q: "Which AWS service uses natural language processing to find sentiment and key phrases in customer reviews?",
    o: ["Amazon Comprehend", "Amazon Polly", "Amazon Personalize", "Amazon Rekognition"], a: [0],
    e: "Amazon Comprehend is the NLP service (sentiment, entities, key phrases, language detection)." },
  { d: 3, q: "Which AWS service can be used to build conversational chatbots that support voice and text?",
    o: ["Amazon Lex", "Amazon Translate", "Amazon Textract", "AWS Glue"], a: [0],
    e: "Amazon Lex builds conversational interfaces (it uses the same technology as Alexa)." },
  { d: 3, q: "A company wants to translate its website content into several languages automatically. Which service should it use?",
    o: ["Amazon Polly", "Amazon Translate", "Amazon Lex", "Amazon Comprehend"], a: [1],
    e: "Amazon Translate is the neural machine translation service." },
  { d: 3, q: "Which AWS service provides intelligent enterprise search that returns answers from documents using machine learning?",
    o: ["Amazon Athena", "Amazon Macie", "Amazon Kendra", "AWS Glue"], a: [2],
    e: "Amazon Kendra is an ML-powered enterprise search service. Athena queries data in S3 with SQL, and Macie discovers sensitive data." },
  { d: 3, q: "Which AWS service helps a retail website show real-time product recommendations to each user?",
    o: ["Amazon Personalize", "Amazon Rekognition", "Amazon Kendra", "Amazon Textract"], a: [0],
    e: "Amazon Personalize builds personalized recommendations (the same technology used by Amazon.com)." },
  { d: 3, q: "A company wants to use machine learning without building or training its own models. Which are benefits of using AWS pre-trained AI services? (Choose TWO)",
    o: ["They remove the need for ML expertise to get started", "They require the customer to manage the GPU servers", "They are accessed through simple API calls", "They can only be used on-premises", "They require the customer to label all training data"], a: [0, 2],
    e: "Pre-trained AI services (Rekognition, Polly, Comprehend, and others) are fully managed and called through APIs, so no model training or infrastructure is needed." },
  { d: 3, q: "A data team trains a model using historical data where every example already has a known outcome label. Which type of machine learning is this?",
    o: ["Unsupervised learning", "Reinforcement learning", "Supervised learning", "Federated learning"], a: [2],
    e: "Supervised learning learns from labeled examples. Unsupervised learning finds patterns in unlabeled data." },

  // --- Generative AI (Domain 3) ---
  { d: 3, q: "Which AWS service gives access to foundation models from multiple providers through a single API?",
    o: ["Amazon Rekognition", "Amazon Bedrock", "Amazon Textract", "AWS Glue"], a: [1],
    e: "Amazon Bedrock is a fully managed service for building generative AI applications with foundation models from AWS and other model providers." },
  { d: 3, q: "What is a foundation model?",
    o: ["A small rule-based program that handles a single task", "A database that stores training data", "A large model pre-trained on broad data that can be adapted to many tasks", "A hardware chip used for training"], a: [2],
    e: "Foundation models are pre-trained on very large datasets and can be adapted (prompting, fine-tuning) to many different tasks." },
  { d: 3, q: "A generative AI chatbot confidently returns an answer that sounds correct but is factually wrong. What is this behavior called?",
    o: ["Overfitting", "Hallucination", "Throttling", "Data drift"], a: [1],
    e: "Hallucination is when a generative model produces plausible-sounding but incorrect or made-up information." },
  { d: 3, q: "What is the main benefit of Retrieval Augmented Generation (RAG)?",
    o: ["It lets the model use current or company-specific information at query time without retraining the model", "It makes the model train faster on GPUs", "It removes the need for any prompt", "It encrypts the training data"], a: [0],
    e: "RAG retrieves relevant documents and adds them to the prompt, so answers can use up-to-date or private data without retraining the foundation model." },
  { d: 3, q: "What is prompt engineering?",
    o: ["Designing the network that connects GPUs", "Writing and refining the input given to a generative AI model to get better output", "Encrypting prompts before they reach the model", "Labeling data for supervised learning"], a: [1],
    e: "Prompt engineering is crafting instructions, context, and examples in the input to guide the model's output." },
  { d: 3, q: "A developer wants an AI assistant inside the IDE that suggests code and helps with debugging. Which AWS service provides this?",
    o: ["AWS CodeDeploy", "AWS CodeBuild", "AWS X-Ray", "Amazon Q Developer"], a: [3],
    e: "Amazon Q Developer is the generative AI coding assistant (it replaced Amazon CodeWhisperer)." },
  { d: 3, q: "A company wants a generative AI assistant that answers employee questions using the company's own internal documents and systems. Which AWS service is designed for this?",
    o: ["Amazon Q Business", "Amazon Polly", "AWS Config", "Amazon Lightsail"], a: [0],
    e: "Amazon Q Business is a generative AI assistant that connects to company data sources to answer questions and take actions." },
  { d: 3, q: "Which are common use cases for generative AI? (Choose TWO)",
    o: ["Summarizing long documents", "Replacing the operating system on an EC2 instance", "Generating draft marketing text or code", "Increasing the number of Availability Zones in a Region", "Routing DNS queries"], a: [0, 2],
    e: "Generative AI creates new content such as text, code, images, and summaries. The other options are infrastructure tasks." },

  // --- Sustainability / Well-Architected / CAF / migration (Domain 1) ---
  { d: 1, q: "Which pillar was most recently added to the AWS Well-Architected Framework?",
    o: ["Cost Optimization", "Reliability", "Security", "Sustainability"], a: [3],
    e: "Sustainability became the sixth pillar in 2021: minimizing the environmental impact of running cloud workloads." },
  { d: 1, q: "Under the sustainability shared responsibility model, which task is the CUSTOMER's responsibility?",
    o: ["Sourcing renewable energy for AWS data centers", "Designing efficient cooling for AWS facilities", "Optimizing workloads so they use fewer resources", "Improving the efficiency of AWS server hardware"], a: [2],
    e: "AWS is responsible for the sustainability OF the cloud (facilities, power, hardware). Customers are responsible for sustainability IN the cloud, such as right-sizing and efficient workload design." },
  { d: 1, q: "Which AWS tool lets customers view the carbon emissions associated with their AWS usage?",
    o: ["AWS Customer Carbon Footprint Tool", "AWS Trusted Advisor", "AWS Health Dashboard", "AWS Cost Explorer"], a: [0],
    e: "The Customer Carbon Footprint Tool is in the Billing console and estimates emissions from your AWS usage." },
  { d: 1, q: "Which of the following are perspectives of the AWS Cloud Adoption Framework (AWS CAF)? (Choose TWO)",
    o: ["Governance", "Storage", "Platform", "Networking", "Database"], a: [0, 2],
    e: "The six CAF perspectives are Business, People, Governance, Platform, Security, and Operations." },
  { d: 1, q: "A company moves its servers to AWS with no changes to the applications or operating systems. Which migration strategy is this?",
    o: ["Refactor", "Rehost", "Repurchase", "Retire"], a: [1],
    e: "Rehost (\"lift and shift\") moves workloads as they are. Refactor re-architects the application to be cloud native." },
  { d: 1, q: "A company moves its self-managed database to Amazon RDS but keeps the application's core design the same. Which migration strategy is this?",
    o: ["Rehost", "Retain", "Replatform", "Refactor"], a: [2],
    e: "Replatform (\"lift, tinker, and shift\") makes small optimizations, such as using a managed database, without changing the core architecture." },
  { d: 1, q: "Which AWS service helps review a workload against architectural best practices and provides an improvement plan?",
    o: ["AWS Well-Architected Tool", "AWS Artifact", "AWS Service Catalog", "Amazon Inspector"], a: [0],
    e: "The AWS Well-Architected Tool is a free service to measure workloads against the Well-Architected pillars." },
  { d: 1, q: "A company chooses an AWS Region partly because that Region runs on a high share of renewable energy. Which Well-Architected pillar is the company mainly addressing?",
    o: ["Operational Excellence", "Performance Efficiency", "Reliability", "Sustainability"], a: [3],
    e: "Region selection for lower carbon impact is a sustainability practice." },
  { d: 3, q: "Which statement about AWS Graviton processors is correct?",
    o: ["They are x86 processors made by a third party", "They are custom Arm-based processors designed by AWS that offer good price performance and energy efficiency", "They are used only for storage services", "They are available only on-premises"], a: [1],
    e: "Graviton is AWS's own Arm-based chip family for EC2 and other services, often chosen to cut cost and energy use." },

  // --- Security and compliance (Domain 2) ---
  { d: 2, q: "Which AWS feature in AWS Organizations sets the maximum permissions that member accounts can have?",
    o: ["Service control policies (SCPs)", "IAM groups", "Security groups", "Network ACLs"], a: [0],
    e: "SCPs are guardrails: they limit what accounts in the organization can do, even for the root user of a member account." },
  { d: 2, q: "A company wants employees to use one set of credentials to sign in to multiple AWS accounts. Which service should it use?",
    o: ["Amazon Cognito", "AWS IAM Identity Center", "AWS KMS", "AWS Shield"], a: [1],
    e: "IAM Identity Center provides single sign-on to multiple AWS accounts and applications for the workforce. Cognito is for end users of your applications." },
  { d: 2, q: "Which AWS service aggregates security findings from several AWS services in one place and checks the environment against security standards?",
    o: ["AWS Security Hub", "Amazon Route 53", "AWS Artifact", "AWS Direct Connect"], a: [0],
    e: "AWS Security Hub gives a central view of security alerts and runs automated compliance checks." },
  { d: 2, q: "Which AWS service discovers sensitive data such as personally identifiable information (PII) stored in Amazon S3?",
    o: ["Amazon GuardDuty", "Amazon Macie", "AWS WAF", "AWS Shield"], a: [1],
    e: "Amazon Macie uses machine learning and pattern matching to find sensitive data in S3." },
  { d: 2, q: "A company wants to continuously collect evidence to simplify audits of its AWS usage against compliance frameworks. Which service helps?",
    o: ["AWS Audit Manager", "Amazon Lightsail", "Amazon SQS", "AWS Snowball"], a: [0],
    e: "AWS Audit Manager automates evidence collection for audit and compliance assessments." },
  { d: 2, q: "Which AWS service can automatically rotate database credentials?",
    o: ["AWS Secrets Manager", "AWS Artifact", "Amazon Inspector", "AWS Shield"], a: [0],
    e: "AWS Secrets Manager stores secrets and can rotate them on a schedule." },
  { d: 2, q: "Which AWS service sets up a secure, well-governed multi-account environment (landing zone) with guardrails?",
    o: ["AWS Control Tower", "AWS Config", "Amazon Macie", "AWS Snowball"], a: [0],
    e: "AWS Control Tower automates a multi-account landing zone using Organizations and applies preventive and detective guardrails." },
  { d: 2, q: "Which AWS service scans Amazon EC2 instances, container images, and Lambda functions for software vulnerabilities?",
    o: ["Amazon Inspector", "Amazon Macie", "AWS Shield", "Amazon Detective"], a: [0],
    e: "Amazon Inspector is automated vulnerability management for EC2, Amazon ECR images, and Lambda functions." },

  // --- Billing, pricing, support (Domain 4) ---
  { d: 4, q: "A company commits to a consistent amount of compute usage (measured in $/hour) for one or three years in exchange for a lower price. Which pricing option is this?",
    o: ["Spot Instances", "On-Demand Instances", "Savings Plans", "Dedicated Hosts only"], a: [2],
    e: "Savings Plans trade a 1- or 3-year spend commitment for discounted rates, with more flexibility than Reserved Instances." },
  { d: 4, q: "Which AWS service uses machine learning to recommend right-sized resources based on utilization?",
    o: ["AWS Compute Optimizer", "AWS Budgets", "AWS Artifact", "Amazon Macie"], a: [0],
    e: "AWS Compute Optimizer analyzes utilization metrics and recommends optimal EC2, EBS, Lambda, and other resource configurations." },
  { d: 4, q: "Which AWS Cost Management feature uses machine learning to detect unusual spending?",
    o: ["AWS Cost Anomaly Detection", "AWS Pricing Calculator", "AWS Support Center", "Amazon Detective"], a: [0],
    e: "Cost Anomaly Detection spots unexpected cost spikes and sends alerts." },
  { d: 4, q: "A company wants to estimate the monthly cost of a new architecture BEFORE deploying it. Which tool should it use?",
    o: ["AWS Cost Explorer", "AWS Pricing Calculator", "AWS Budgets", "AWS Cost and Usage Report"], a: [1],
    e: "AWS Pricing Calculator estimates costs for planned architectures. Cost Explorer and the Cost and Usage Report analyze costs that already happened." },

  // --- Operations / other services (Domain 3) ---
  { d: 3, q: "Which AWS service shows a personalized view of AWS service events that may affect the customer's own resources?",
    o: ["AWS Health Dashboard", "AWS Artifact", "AWS Cost Explorer", "Amazon Inspector"], a: [0],
    e: "AWS Health Dashboard (formerly Personal Health Dashboard) gives account-specific alerts and remediation guidance for events impacting your resources." },
  { d: 3, q: "Which AWS service can be used to lift and shift on-premises servers to Amazon EC2?",
    o: ["AWS Application Migration Service", "AWS Glue", "Amazon Macie", "AWS Config"], a: [0],
    e: "AWS Application Migration Service (MGN) replicates source servers to AWS and is the successor to AWS Server Migration Service." },
  { d: 3, q: "Which AWS service automates and accelerates moving large amounts of data between on-premises storage and Amazon S3 over the network?",
    o: ["AWS DataSync", "Amazon Athena", "AWS Shield", "Amazon Lex"], a: [0],
    e: "AWS DataSync is an online data transfer service. For offline transfer, use the AWS Snow Family." },
  { d: 3, q: "Where can a customer view and request increases for the limits on AWS resources in their account?",
    o: ["Service Quotas", "AWS Artifact", "Amazon Macie", "AWS Budgets"], a: [0],
    e: "Service Quotas lets you view and manage quotas (limits) for AWS services from a central location." },
  { d: 3, q: "Which AWS service is a serverless event bus that connects applications using events from AWS services and SaaS applications?",
    o: ["Amazon EventBridge", "Amazon Redshift", "AWS Snowball", "Amazon Lightsail"], a: [0],
    e: "Amazon EventBridge routes events between AWS services, your applications, and SaaS partners." },
];

const KEYS = "ABCDE";

// Seeded shuffle so correct answers are not clustered at A, and output is reproducible.
let seed = 20261027;
const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const shuffled = (arr) => {
  const a = arr.map((v, i) => [v, i]);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const pos = [0, 0, 0, 0, 0];
const out = Q.map((x, i) => {
  const order = shuffled(x.o);
  const answer = order.flatMap(([, orig], k) => (x.a.includes(orig) ? [KEYS[k]] : []));
  answer.forEach((k) => pos[KEYS.indexOf(k)]++);
  return {
    id: i + 1,
    question: x.q,
    options: order.map(([text], k) => ({ key: KEYS[k], text })),
    answer,
    explanation: x.e,
    domain: x.d,
  };
});
fs.writeFileSync("data/extra.json", JSON.stringify(out));
const byDomain = [1, 2, 3, 4].map((d) => `D${d}:${out.filter((q) => q.domain === d).length}`).join(" ");
console.log(out.length, "questions", byDomain, "| correct positions A-E:", pos.join(","));
