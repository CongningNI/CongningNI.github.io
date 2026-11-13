const activeSubmissions = [
  {
    title: "Online Peer Support Use Among Informal Caregivers of People Living With Alzheimer Disease or Related Dementias: National Cross-Sectional Web-Based Survey",
    authors: "Congning Ni, Lantian Xia, Lijun Song, Qingxia Chen, Sean S. Huang, Bradley Malin, Zhijun Yin",
    venue: "JMIR Aging",
    date: "Submitted May 5, 2026",
    status: "Under review",
    url: "https://www.medrxiv.org/content/10.64898/2026.09.02.26362079v1"
  },
  {
    title: "CoRA: Confidence–Rationale Alignment for Reliable Chain-of-Thought Reasoning",
    authors: "Juming Xiong, Weixin Liu, Kevin H. Guo, Congning Ni, Junchao Zhu, Chongyu Qu, Chao Yan, Katherine Brown, Avinash Baidya, Xiang Gao, Bradley A. Malin, Zhijun Yin",
    venue: "ACL ARR 2026 October",
    date: "Submitted October 2026",
    status: "Under review",
    url: "https://arxiv.org/abs/2606.14961"
  },
  {
    title: "Learning When to Sample: Confidence-Aware Selective Sampling for Efficient Chain-of-Thought Reasoning",
    authors: "Juming Xiong, Kevin H. Guo, Congning Ni, Weixin Liu, Chao Yan, Katherine Brown, Avinash Baidya, Xiang Gao, Bradley A. Malin, Zhijun Yin",
    venue: "ICLR 2027",
    date: "Submitted September 2026",
    status: "Under review",
    url: "https://arxiv.org/abs/2603.08999"
  },
  {
    title: "DRIFT: Direct-Recursive Intervention-Conditioned Forecasting of ICU Physiological Trajectories",
    authors: "Weixin Liu, Juming Xiong, Congning Ni, Yanfan Zhu, Xingtao Lin, Bradley A. Malin, Zhijun Yin",
    venue: "AAAI 2027",
    date: "Submitted July 2026",
    status: "Decision pending",
    url: "https://arxiv.org/abs/2607.25864"
  }
];

const publications = [
  {
    year: 2027,
    title: "Vectors Are Not Neutral: Sensitive-Information Inference from Exported LLM Representations in Summarization",
    venue: "Findings of the ACL: EACL 2027, accepted",
    type: "conference",
    status: "accepted",
    links: [{label: "arXiv", url: "https://arxiv.org/abs/2605.26433"}]
  },
  {
    year: 2026,
    title: "CPT/HCPCS Code Recommendation from Clinical Notes: A Comparative Evaluation of AI Methods",
    venue: "IEEE BigData 2026 · 9th Special Session on Healthcare Data, accepted",
    type: "conference",
    status: "accepted",
    links: [{label: "medRxiv", url: "https://www.medrxiv.org/content/10.64898/2026.08.29.26361731v1"}]
  },
  {
    year: 2026,
    title: "From Clinical Free Text to Auditable Concepts: An Agentic Framework for Interpretable Prediction",
    venue: "WISE 2026 · 3rd International Workshop on AI-for-Good: AI for a Better Society, accepted",
    type: "conference",
    status: "accepted",
    links: [{label: "medRxiv", url: "https://www.medrxiv.org/content/10.64898/2026.09.02.26362086v1"}]
  },
  {
    year: 2026,
    title: "Characterizing Treatment-Context Medication Evidence Across Clinic Notes and Structured EHR Medication History",
    venue: "IEEE BIBM 2026 Workshop, accepted (revision requested)",
    type: "conference",
    status: "accepted",
    links: [{label: "arXiv", url: "https://arxiv.org/abs/2608.01570"}]
  },

  {
    year: 2026,
    title: "Disentangling Prompt Element Level Risk Factors for Hallucinations and Omissions in Mental Health LLM Responses",
    venue: "AMIA 2026 Annual Symposium · Oral presentation · Distinguished Paper Award",
    type: "conference",
    status: "accepted",
    links: [
      {label: "AMIA Program", url: "https://amia.secure-platform.com/symposium/gallery/rounds/82037/details/29233"},
      {label: "OpenReview", url: "https://openreview.net/forum?id=dgTh0MYNVP"},
      {label: "arXiv", url: "https://arxiv.org/abs/2604.00014"}
    ]
  },
  {
    year: 2026,
    title: "Coverage-Controlled Preference Mining from Noisy Claim Verification for Evidence-Grounded Generation",
    venue: "ACML 2026, accepted",
    type: "conference",
    status: "accepted",
    links: [{label: "arXiv", url: "https://arxiv.org/abs/2603.10494"}]
  },
  {
    year: 2026,
    title: "Making LLM Predictions Interpretable: Fine-Tuning GPT-4o for Early Discontinuation of Cancer Medication",
    venue: "Studies in Health Technology and Informatics, 336, 750–754",
    type: "conference",
    status: "accepted",
    links: [{label: "DOI", url: "https://doi.org/10.3233/SHTI260271"}]
  },
  {
    year: 2026,
    title: "One Question, Four Voices: How Advice for Alzheimer’s Caregiving Differs Between Caregivers, Clinicians, and Large Language Models",
    venue: "Proceedings of the ACM on Human-Computer Interaction, 10(6), CSCW 2026 · Impact Recognition",
    type: "conference",
    status: "accepted",
    links: [{label: "DOI", url: "https://doi.org/10.1145/3816980"}]
  },
  {
    year: 2026,
    title: "Beyond the Response: Examining Reasoning and Execution Fidelity in Large Language Models for Mental Health",
    venue: "The 2026 ACM Conference on Fairness, Accountability, and Transparency (FAccT 2026), 6702–6722",
    type: "conference",
    status: "accepted",
    links: [{label: "DOI", url: "https://doi.org/10.1145/3805689.3806456"}]
  },
  {
    year: 2026,
    title: "MHGraphBench: Knowledge Graph-Grounded Benchmarking of Mental Health Knowledge in Large Language Models",
    venue: "Proceedings of the Fifth Workshop on Generation, Evaluation and Metrics (GEM), 393–409",
    type: "conference",
    status: "accepted",
    links: [
      {label: "ACL Anthology", url: "https://aclanthology.org/2026.gem-main.38/"},
      {label: "DOI", url: "https://doi.org/10.18653/v1/2026.gem-main.38"}
    ]
  },
  {
    year: 2025,
    title: "Catalysts of Conversation: Examining Interaction Dynamics Between Topic Initiators and Commentors in Alzheimer’s Disease Online Communities",
    venue: "Proceedings of the ACM on Web Conference 2025, 4913–4924",
    type: "conference",
    status: "accepted",
    links: [
      {label: "DOI", url: "https://doi.org/10.1145/3696410.3714736"},
      {label: "arXiv", url: "https://arxiv.org/abs/2412.13388"}
    ]
  },
  {
    year: 2025,
    title: "Decoding Student Insights: Analyzing Response Change in NAEP Mathematics Constructed Response Items",
    venue: "International Electronic Journal of Elementary Education, 17(2), 237–252",
    type: "journal",
    status: "accepted",
    links: [{label: "Scholar", url: "https://scholar.google.com/scholar?q=Decoding+Student+Insights+Analyzing+Response+Change+in+NAEP+Mathematics+Constructed+Response+Items"}]
  },
  {
    year: 2025,
    title: "Examining Online Caregiving Discussions Across Racial Groups of Informal Alzheimer’s Disease Caregivers",
    venue: "Studies in Health Technology and Informatics, 329, 2094–2095",
    type: "conference",
    status: "accepted",
    links: [{label: "DOI", url: "https://doi.org/10.3233/SHTI251366"}]
  },
  {
    year: 2025,
    title: "Using Large Language Model for Efficient Extraction of Treatment Discontinuation Information: A Study of Online Breast Cancer Community Posts",
    venue: "Artificial Intelligence in Medicine 2025, 379–383",
    type: "conference",
    status: "accepted",
    links: [{label: "DOI", url: "https://doi.org/10.1007/978-3-031-95841-0_70"}]
  },
  {
    year: 2024,
    title: "Sentiment Dynamics Among Informal Caregivers in Web-Based Alzheimer Communities: Systematic Analysis of Emotional Support and Interaction Patterns",
    venue: "JMIR Aging, 7, e60050",
    type: "journal",
    status: "accepted",
    links: [{label: "DOI", url: "https://doi.org/10.2196/60050"}]
  },
  {
    year: 2024,
    title: "Applications and Concerns of ChatGPT and Other Conversational Large Language Models in Health Care: Systematic Review",
    venue: "Journal of Medical Internet Research, 26, e22769",
    type: "journal",
    status: "accepted",
    links: [{label: "DOI", url: "https://doi.org/10.2196/22769"}]
  },
  {
    year: 2024,
    title: "Perceptions and Utilization of Online Peer Support Among Informal Dementia Caregivers: Survey Study",
    venue: "JMIR Aging, 7, e55169",
    type: "journal",
    status: "accepted",
    links: [{label: "DOI", url: "https://doi.org/10.2196/55169"}]
  },
  {
    year: 2024,
    title: "Examining Oral Anti-Cancer Medication Continuation Using Questionnaires, Prescription Refills, and Structured Electronic Health Records",
    venue: "AMIA Annual Symposium Proceedings, 865–874",
    type: "conference",
    status: "accepted",
    links: [{label: "Scholar", url: "https://scholar.google.com/scholar?q=Examining+Oral+Anti-Cancer+Medication+Continuation+Using+Questionnaires+Prescription+Refills+and+Structured+Electronic+Health+Records"}]
  },
  {
    year: 2024,
    title: "Fatigue, Pain, and Medication: Mining Online Posts Regarding Rheumatoid Arthritis From Reddit",
    venue: "AMIA Annual Symposium Proceedings, 754–763",
    type: "conference",
    status: "accepted",
    links: [{label: "Scholar", url: "https://scholar.google.com/scholar?q=Fatigue+Pain+and+Medication+Mining+Online+Posts+Regarding+Rheumatoid+Arthritis+From+Reddit"}]
  },
  {
    year: 2024,
    title: "Optimizing Word Embeddings for Patient Portal Message Datasets with a Small Number of Samples",
    venue: "Research Square preprint",
    type: "preprint",
    status: "preprint",
    links: [{label: "Scholar", url: "https://scholar.google.com/scholar?q=Optimizing+Word+Embeddings+for+Patient+Portal+Message+Datasets+with+a+Small+Number+of+Samples"}]
  },
  {
    year: 2023,
    title: "Examining Online Behaviors of Adult-Child and Spousal Caregivers for People Living With Alzheimer Disease or Related Dementias: Comparative Study in an Open Online Community",
    venue: "Journal of Medical Internet Research, 25, e48193",
    type: "journal",
    status: "accepted",
    links: [{label: "DOI", url: "https://doi.org/10.2196/48193"}]
  },
  {
    year: 2023,
    title: "Examining Rural and Urban Sentiment Difference in COVID-19–Related Topics on Twitter: Word Embedding–Based Retrospective Study",
    venue: "Journal of Medical Internet Research, 25, e42985",
    type: "journal",
    status: "accepted",
    links: [{label: "DOI", url: "https://doi.org/10.2196/42985"}]
  },
  {
    year: 2023,
    title: "The Hidden Patient Connections: Predicting Hormonal Therapy Medication Discontinuation Using Hypergraph Neural Network on Clinical Communications",
    venue: "AMIA Summits on Translational Science Proceedings, 505–514",
    type: "conference",
    status: "accepted",
    links: [{label: "Scholar", url: "https://scholar.google.com/scholar?q=The+Hidden+Patient+Connections+Predicting+Hormonal+Therapy+Medication+Discontinuation+Using+Hypergraph+Neural+Network+on+Clinical+Communications"}]
  },
  {
    year: 2022,
    title: "The Public Perception of the #GeneEditedBabies Event Across Multiple Social Media Platforms: Observational Study",
    venue: "Journal of Medical Internet Research, 24(3), e31687",
    type: "journal",
    status: "accepted",
    links: [{label: "DOI", url: "https://doi.org/10.2196/31687"}]
  },
  {
    year: 2022,
    title: "Implicit Incentives Among Reddit Users to Prioritize Attention Over Privacy and Reveal Their Faces When Discussing Direct-to-Consumer Genetic Test Results: Topic and Attention Analysis",
    venue: "JMIR Infodemiology, 2(2), e35702",
    type: "journal",
    status: "accepted",
    links: [{label: "DOI", url: "https://doi.org/10.2196/35702"}]
  },
  {
    year: 2022,
    title: "“Rough Day... Need a Hug”: Learning Challenges and Experiences of the Alzheimer’s Disease and Related Dementia Caregivers on Reddit",
    venue: "Proceedings of the International AAAI Conference on Web and Social Media, 16(1), 711–722",
    type: "conference",
    status: "accepted",
    links: [{label: "Scholar", url: "https://scholar.google.com/scholar?q=Rough+Day+Need+a+Hug+Learning+Challenges+and+Experiences+of+the+Alzheimer%27s+Disease+and+Related+Dementia+Caregivers+on+Reddit"}]
  },
  {
    year: 2022,
    title: "Predicting Hormonal Therapy Medication Discontinuation for Breast Cancer Patients Using Structured Data in Electronic Medical Records",
    venue: "AMIA Summits on Translational Science Proceedings, 359–368",
    type: "conference",
    status: "accepted",
    links: [{label: "Scholar", url: "https://scholar.google.com/scholar?q=Predicting+Hormonal+Therapy+Medication+Discontinuation+for+Breast+Cancer+Patients+Using+Structured+Data+in+Electronic+Medical+Records"}]
  },
  {
    year: 2022,
    title: "Detecting Personal Health Mentions from Social Media Using Supervised Machine Learning",
    venue: "Personal Health Informatics: Patient Participation in Precision Health, Springer, 247–266",
    type: "chapter",
    status: "accepted",
    links: [{label: "Scholar", url: "https://scholar.google.com/scholar?q=Detecting+Personal+Health+Mentions+from+Social+Media+Using+Supervised+Machine+Learning"}]
  }
];

const news = [
  {
    date: "Nov 2026",
    type: "Award",
    title: "AMIA 2026 Distinguished Paper Award",
    description: "Our paper “Disentangling Prompt Element Level Risk Factors for Hallucinations and Omissions in Mental Health LLM Responses” received a Distinguished Paper Award at the AMIA Annual Symposium.",
    links: [
      {label: "AMIA Award", url: "https://amia.org/about-amia/amia-awards/research-awards/distinguished-paper-awards"},
      {label: "Paper", url: "https://arxiv.org/abs/2604.00014"}
    ]
  },
  {
    date: "Nov 2026",
    type: "Paper acceptance",
    title: "Weixin Liu’s paper accepted to EACL 2027 Findings",
    description: "“Vectors Are Not Neutral: Sensitive-Information Inference from Exported LLM Representations in Summarization,” led by Weixin Liu, was accepted to Findings of the ACL at EACL 2027.",
    links: [{label: "arXiv", url: "https://arxiv.org/abs/2605.26433"}]
  },
  {
    date: "Oct 2026",
    type: "Paper acceptance",
    title: "Paper accepted to IEEE BigData 2026",
    description: "“CPT/HCPCS Code Recommendation from Clinical Notes: A Comparative Evaluation of AI Methods” was accepted for presentation at the 9th Special Session on Healthcare Data, held as part of IEEE BigData 2026.",
    links: [{label: "medRxiv", url: "https://www.medrxiv.org/content/10.64898/2026.08.29.26361731v1"}]
  },
  {
    date: "Sep 2026",
    type: "Award",
    title: "Gary Marsden Travel Award",
    description: "Received a Gary Marsden Travel Award in recognition of contributions to the SIGCHI research community.",
    links: []
  },
  {
    date: "Sep 2026",
    type: "Paper acceptance",
    title: "Paper accepted to ACML 2026",
    description: "“Coverage-Controlled Preference Mining from Noisy Claim Verification for Evidence-Grounded Generation” was accepted to ACML 2026, held in December in Melbourne, Australia.",
    links: [{label: "Conference", url: "https://www.acml-conf.org/2026/"}]
  },
  {
    date: "Sep 2026",
    type: "Recognition · Publication",
    title: "CSCW 2026 Impact Recognition",
    description: "“One Question, Four Voices” received an Impact Recognition and is now formally published in Proceedings of the ACM on Human-Computer Interaction.",
    links: [{label: "ACM DOI", url: "https://doi.org/10.1145/3816980"}]
  },
  {
    date: "Sep 2026",
    type: "Paper acceptance",
    title: "Paper accepted to the WISE 2026 AI-for-Good Workshop",
    description: "“From Clinical Free Text to Auditable Concepts: An Agentic Framework for Interpretable Prediction” was accepted to the WISE 2026 AI-for-Good Workshop.",
    links: []
  },

  {
    date: "Jul 2026",
    type: "Research highlight",
    title: "Featured in Vanderbilt Health’s Aliquots research briefs",
    description: "Vanderbilt Health News highlighted the study comparing interpretable GPT-4o and traditional machine learning for cancer medication discontinuation prediction.",
    links: [{label: "Vanderbilt Health News", url: "https://news.vumc.org/2026/07/02/teams-prediction-task-compares-gpt-4o-with-classic-machine-learning/"}]
  },
  {
    date: "2026",
    type: "Invited presentation",
    title: "Vanderbilt Interdisciplinary Alzheimer’s Disease Journal Club",
    description: "Invited presenter and discussion leader on early Alzheimer’s disease prediction using longitudinal EHR data, hosted by VMAC and VADRC.",
    links: [{label: "Article", url: "https://www.nature.com/articles/s43856-025-01206-w"}]
  },
  {
    date: "Nov 2025",
    type: "Scientific presentation",
    title: "AMIA 2025 Annual Symposium",
    description: "Presented performance evaluation of GPT-4o and traditional machine learning for cancer medication discontinuation prediction.",
    links: [{label: "Paper", url: "https://doi.org/10.3233/SHTI260271"}]
  },
  {
    date: "Aug 2025",
    type: "Scientific presentation",
    title: "IMIA MedInfo 2025",
    description: "Presented research on online caregiving discussions across racial groups of informal Alzheimer’s disease caregivers.",
    links: [{label: "Paper", url: "https://doi.org/10.3233/SHTI251366"}]
  },
  {
    date: "Apr–May 2025",
    type: "Scientific presentation",
    title: "The ACM Web Conference 2025",
    description: "Presented Catalysts of Conversation, a study of interaction dynamics in Alzheimer’s disease online communities.",
    links: [{label: "Paper", url: "https://doi.org/10.1145/3696410.3714736"}]
  }
];
