document.addEventListener('DOMContentLoaded', function () {
    const html = document.documentElement;
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const searchInput = document.getElementById('search-input');
    const clearSearchBtn = document.getElementById('clear-search-btn');
    const tabButtons = document.querySelectorAll('.tab-btn');
    const resultsList = document.getElementById('results-list');
    const resultsCount = document.getElementById('results-count');
    const shareBtn = document.getElementById('share-btn');
    const resultsView = document.getElementById('results-view');
    const detailView = document.getElementById('detail-view');
    const profileSidebar = document.getElementById('profile-sidebar');
    const summaryCard = document.getElementById('summary-card');
    const brandHomeLink = document.getElementById('brand-home-link');
    const yearEl = document.getElementById('year');

    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------------------------------------------------------
       1. THEME: Light mode first. Dark blue mode only on click.
    --------------------------------------------------------- */
    function initTheme() {
        const savedTheme = localStorage.getItem('theme');
        const currentTheme = savedTheme === 'dark' ? 'dark' : 'light';
        html.setAttribute('data-theme', currentTheme);
        updateThemeIcon(currentTheme);
    }

    function updateThemeIcon(theme) {
        if (!themeToggleBtn) return;
        const moonIcon = themeToggleBtn.querySelector('.fa-moon');
        const sunIcon = themeToggleBtn.querySelector('.fa-sun');

        if (theme === 'dark') {
            moonIcon.style.display = 'none';
            sunIcon.style.display = 'inline-block';
            themeToggleBtn.setAttribute('aria-label', 'Switch to light mode');
        } else {
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'inline-block';
            themeToggleBtn.setAttribute('aria-label', 'Switch to dark mode');
        }
    }

    function toggleTheme() {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    }

    initTheme();
    if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);

    /* ---------------------------------------------------------
       2. DATA: All portfolio results + detailed content
    --------------------------------------------------------- */
    const PORTFOLIO_DATA = [
        {
            id: 'zensar-associate',
            category: 'experience',
            title: 'Junior Associate – AI / Prompt Engineering & Data Operations',
            company: 'Zensar Technologies Ltd. · Mumbai, India · Sep 2025 – Present · Client: Confidential',
            url: 'vrushabhjadkar.netlify.app › experience › zensar › junior-associate',
            snippet: 'Working on autonomous vehicle perception datasets, computer vision annotation, RAG/GenAI workflows, Python automation, and QC validation for ML teams.',
            tags: ['Python', 'OpenCV', 'YOLOv8', 'LangChain', 'RAG', 'FAISS', 'PySpark', 'Kafka', 'MLflow', 'Azure ML', 'QC & Validation'],
            thumb: { img: 'zs-project-1.jpg', fallbackClass: 'thumb-blue', icon: 'fas fa-car-side' },
            detail: {
                objective: 'Worked as a Junior Associate supporting AI/ML development initiatives, primarily focused on autonomous vehicle data annotation, computer vision, prompt engineering, Generative AI, and data quality operations. Contributed to preparing structured datasets, processing video-based information, developing Python automation workflows, and validating annotated data for machine learning applications.',
                sections: [
                    {
                        heading: 'Project 1: Autonomous Vehicle (AV) Data Annotation & Computer Vision',
                        subheading: 'orcaminds.in',
                        bullets: [
                            'Worked on large-scale autonomous vehicle datasets containing images, video clips, and sensor-related visual information.',
                            'Performed data annotation by identifying vehicles, pedestrians, road elements, and other relevant objects required for autonomous vehicle ML training.',
                            'Used prompt-engineering techniques and predefined instructions to interpret annotation requirements and maintain consistent outputs.',
                            'Supported the preparation of structured datasets for machine learning teams working on autonomous vehicle perception systems.',
                            'Worked with Python-based data processing and automation workflows using libraries such as Pandas, NumPy, and OpenCV.',
                            'Supported computer vision pipelines involving YOLO-based object detection and visual data processing.',
                            'Achieved 95% object-detection accuracy across 10,000+ video frames per batch and 99.5% precision across 15,000+ labelled records.'
                        ],
                        image: 'zs-project-1.jpg',
                        imageAlt: 'Autonomous Vehicle Data Annotation & Computer Vision'
                    },
                    {
                        heading: 'Project 2: Generative AI, RAG & Autonomous Simulation Data',
                        subheading: 'psitrontech.com',
                        bullets: [
                            'Prepared and organized annotated datasets for use in Retrieval-Augmented Generation (RAG) applications.',
                            'Worked with structured information and contextual data used by language-model-based systems.',
                            'Supported GPT-assisted workflows for processing video clips and associating visual content with relevant contextual information.',
                            'Contributed to Python-based Generative AI automation workflows using LangChain and GPT-based integrations.',
                            'Worked with embeddings and vector database concepts for semantic search and contextual information retrieval using FAISS.',
                            'Assisted in preparing and organizing data for AI-driven retrieval and response-generation applications.'
                        ],
                        image: 'rag-diagram.png',
                        imageAlt: 'Retrieval-Augmented Generation (RAG) Architecture Diagram'
                    },
                    {
                        heading: 'Project 3: EGM – Object Detection & Boundary Identification',
                        subheading: 'fr.fiverr.com',
                        bullets: [
                            'Identified objects in visual datasets according to project-specific requirements.',
                            'Performed object detection annotation by marking the location and extent of objects.',
                            'Identified and marked object boundaries to support accurate visual recognition and segmentation.',
                            'Reviewed annotated outputs to identify incorrect object labels, incomplete boundaries, and inconsistencies.',
                            'Prepared structured visual datasets for downstream ML training and validation.'
                        ],
                        image: 'zs-project-3.jpg',
                        imageAlt: 'EGM Object Detection & Boundary Identification'
                    },
                    {
                        heading: 'Python, Data Engineering, ML Ops & Quality Control',
                        bullets: [
                            'Worked with Python-based data processing and automation scripts using Pandas, NumPy, and OpenCV.',
                            'Supported data ingestion and transformation workflows involving Apache Kafka, PySpark, Delta Lake, and Apache Airflow.',
                            'Contributed to processing large-scale autonomous vehicle sensor datasets.',
                            'Worked with model experimentation, tracking, and version management using MLflow and Azure-hosted ML workflows.',
                            'Gained exposure to model optimization and ONNX-based inference deployment workflows.',
                            'Conducted quality checks on datasets completed by Labeling Associates (LAs), reviewed outputs before next processing stages, and validated against project-specific guidelines.',
                            'Maintained consistency across annotation batches and collaborated with cross-functional teams within Agile sprint cycles.'
                        ],
                        image: 'zs-project-4.jpg',
                        imageAlt: 'Retrieval-Augmented Generation (RAG) Architecture Diagram'
                    }
                ]
            }
        },
        {
            id: 'novanector-intern',
            category: 'experience',
            title: 'Data Analyst Intern at Novanector Service Pvt. Ltd.',
            company: 'Novanector Service Pvt. Ltd. · May 2024 – August 2024',
            url: 'vrushabhjadkar.netlify.app › experience › novanector › data-analyst',
            snippet: 'Built an interactive Power BI dashboard analyzing market trends across 20+ cryptocurrencies, improving insight delivery by 35%. Wrote optimized SQL queries reducing manual query time by 40%.',
            tags: ['Power BI', 'SQL', 'Python', 'BeautifulSoup', 'Data Visualization'],
            thumb: { img: '', fallbackClass: 'thumb-indigo', icon: 'fas fa-chart-line' },
            detail: {
                objective: 'Analyzed cryptocurrency market trends and built interactive dashboards for data-driven insights.',
                sections: [
                    {
                        heading: 'Key Contributions',
                        bullets: [
                            'Built an interactive Power BI dashboard analyzing market trends across 20+ cryptocurrencies, improving insight delivery by 35%.',
                            'Wrote optimized SQL queries to extract patterns from large datasets, reducing manual query time by 40%.',
                            'Developed a dashboard using Power BI for cryptocurrency analysis by scraping real-time market data from the CoinGecko website using Python and BeautifulSoup.'
                        ]
                    }
                ]
            }
        },
        {
            id: 'smarttech-intern',
            category: 'experience',
            title: 'Web Development Intern at SmartTech Solutions',
            company: 'SmartTech Solutions · Maharashtra, India · May 2023 – August 2023',
            url: 'vrushabhjadkar.netlify.app › experience › smarttech › intern',
            snippet: 'Developed a complete inventory management system for a retail shop and restaurant, reducing manual stock errors by 25% and improving load time by 20%.',
            tags: ['HTML5', 'CSS3', 'JavaScript', 'Inventory System'],
            thumb: { img: '', fallbackClass: 'thumb-slate', icon: 'fas fa-code' },
            detail: {
                objective: 'Built a complete inventory management system and responsive web interfaces for retail and restaurant operations.',
                sections: [
                    {
                        heading: 'Key Contributions',
                        bullets: [
                            'Developed a complete inventory management system for a retail shop and restaurant, reducing manual stock errors by 25%.',
                            'Created responsive web interfaces using HTML, CSS, and JavaScript, improving load time by 20%.',
                            'Collaborated with cross-functional teams to implement order handling, billing, and stock tracking features.'
                        ]
                    }
                ]
            }
        },
        {
            id: 'stammer-recognition',
            category: 'work',
            title: 'Stammer Recognition System',
            company: 'AI / Audio Processing Project',
            url: 'vrushabhjadkar.netlify.app › work › stammer-recognition',
            snippet: 'ConvLSTM-based model for detecting stammer patterns from audio inputs using Google Speech APIs with 88% accuracy. Integrated into a Flask application.',
            tags: ['Python', 'ConvLSTM', 'TensorFlow', 'Flask', 'Audio Processing'],
            thumb: { img: '', fallbackClass: 'thumb-code', icon: 'fas fa-waveform-lines' },
            detail: {
                objective: 'Engineered a ConvLSTM-based model for detecting stammer patterns from audio inputs.',
                sections: [
                    {
                        heading: 'Key Contributions & Results',
                        bullets: [
                            'Engineered a ConvLSTM-based model for detecting stammer patterns from audio inputs using Google Speech APIs with 88% accuracy.',
                            'Integrated speech preprocessing, real-time stammer detection, and transcription functionalities in a Flask-based application.',
                            'Designed the application architecture with future deployment readiness, ensuring scalability and real-time processing capability for speech input.',
                            'Received a Letter of Recommendation from D Y Patil International University for this project.'
                        ],
                        links: [
                            { label: 'View on GitHub', url: 'https://github.com/VEHEMENT2003/-audio-classification', icon: 'fab fa-github' },
                            { label: 'Read Published Paper (TechRxiv)', url: 'https://www.techrxiv.org/users/939912/articles/1310004-stammering-detection-using-cnn-lstm-architecture-a-speech-disfluency-recognition-approach-with-mfcc-audio-features', icon: 'fas fa-external-link-alt' }
                        ]
                    }
                ]
            }
        },
        {
            id: 'plant-disease-cnn',
            category: 'work',
            title: 'Plant Disease Prediction System',
            company: 'Deep Learning / CNN Project',
            url: 'vrushabhjadkar.netlify.app › work › plant-disease-cnn',
            snippet: 'CNN model using TensorFlow and Keras to classify 38 plant diseases from 54,000+ images with 84% accuracy. Containerized with Docker.',
            tags: ['Python', 'CNN', 'TensorFlow', 'Keras', 'Streamlit', 'Docker'],
            thumb: { img: '', fallbackClass: 'thumb-green', icon: 'fas fa-leaf' },
            detail: {
                objective: 'Built a deep learning classifier for plant diseases and deployed it as a real-time web app.',
                sections: [
                    {
                        heading: 'Key Contributions & Results',
                        bullets: [
                            'Built a CNN model using TensorFlow and Keras to classify 38 plant diseases from 54,000+ images with 84% accuracy.',
                            'Built a real-time disease detection web application using Streamlit, containerized with Docker for platform-independent scalability.',
                            'Applied image augmentation and preprocessing to improve model generalization across varied plant data.',
                            'Published a comparative research paper on model performance.'
                        ],
                        links: [
                            { label: 'View on GitHub', url: 'https://github.com/VEHEMENT2003/Machinelearnig/tree/main/plant-disease-prediction-cnn-deep-leanring-project-main', icon: 'fab fa-github' },
                            { label: 'Read Published Paper (OSF)', url: 'https://osf.io/68daj_v1/', icon: 'fas fa-external-link-alt' }
                        ]
                    }
                ]
            }
        },
        {
            id: 'insurance-fraud',
            category: 'work',
            title: 'Insurance Fraud Detection',
            company: 'Machine Learning Project',
            url: 'vrushabhjadkar.netlify.app › work › insurance-fraud-detection',
            snippet: 'Built ML models to detect fraudulent insurance claims using data visualization and anomaly detection techniques.',
            tags: ['Python', 'Machine Learning', 'Data Visualization'],
            thumb: { img: '', fallbackClass: 'thumb-dark', icon: 'fas fa-shield-halved' },
            detail: {
                objective: 'Detect fraudulent insurance claims through ML classification and anomaly detection.',
                sections: [
                    {
                        heading: 'Key Contributions',
                        bullets: [
                            'Built ML models to detect fraudulent insurance claims using data visualization and anomaly detection techniques on large claim datasets.',
                            'Evaluated model performance and feature importance for claim fraud patterns.'
                        ],
                        links: [
                            { label: 'View Notebook on GitHub', url: 'https://github.com/VEHEMENT2003/Machinelearnig/blob/main/Insurance_Fraud_Detection.ipynb', icon: 'fab fa-github' }
                        ]
                    }
                ]
            }
        },
        {
            id: 'youtube-sentiment',
            category: 'work',
            title: 'YouTube Comment Sentiment Analysis',
            company: 'NLP Project',
            url: 'vrushabhjadkar.netlify.app › work › youtube-sentiment',
            snippet: 'Sentiment analysis on YouTube comments to classify viewer feedback and extract insights using NLP.',
            tags: ['Python', 'NLP', 'Sentiment Analysis'],
            thumb: { img: '', fallbackClass: 'thumb-code', icon: 'fas fa-comments' },
            detail: {
                objective: 'Classify viewer sentiment from YouTube comments using NLP techniques.',
                sections: [
                    {
                        heading: 'Key Contributions',
                        bullets: [
                            'Collected and preprocessed YouTube comments for sentiment classification.',
                            'Applied NLP models to classify positive, negative, and neutral feedback and extract viewer insights.'
                        ],
                        links: [
                            { label: 'View on GitHub', url: 'https://github.com/VEHEMENT2003/Python_projects/tree/main/YouTube-Comment-Sentiment-Analysis', icon: 'fab fa-github' }
                        ]
                    }
                ]
            }
        },
        {
            id: 'weather-app',
            category: 'work',
            title: 'Weather Web App',
            company: 'Python / API Project',
            url: 'vrushabhjadkar.netlify.app › work › weather-web-app',
            snippet: 'Web application that fetches and displays real-time weather data for cities via API integration.',
            tags: ['Python', 'Flask', 'API Integration'],
            thumb: { img: '', fallbackClass: 'thumb-blue', icon: 'fas fa-cloud-sun' },
            detail: {
                objective: 'Real-time weather web application powered by public weather APIs.',
                sections: [
                    {
                        heading: 'Key Contributions',
                        bullets: [
                            'Built a web app using Python/Flask to fetch and display live weather data for queried cities.',
                            'Integrated external weather APIs and handled real-time query responses cleanly.'
                        ],
                        links: [
                            { label: 'View on GitHub', url: 'https://github.com/VEHEMENT2003/Python_projects/tree/main/WeatherApp', icon: 'fab fa-github' }
                        ]
                    }
                ]
            }
        },
        {
            id: 'organic-farming',
            category: 'work',
            title: 'Impact of Organic Farming',
            company: 'Outreach & Web Project',
            url: 'vrushabhjadkar.netlify.app › work › organic-farming',
            snippet: 'Internship project promoting organic farming; includes outreach and informational website.',
            tags: ['Web Development', 'Outreach'],
            thumb: { img: '', fallbackClass: 'thumb-green', icon: 'fas fa-seedling' },
            detail: {
                objective: 'Promote organic farming awareness through a dedicated informational website and outreach.',
                sections: [
                    {
                        heading: 'Key Contributions',
                        bullets: [
                            'Designed and published an informational website highlighting the impact and benefits of organic farming.',
                            'Conducted outreach to share findings and resources.'
                        ],
                        links: [
                            { label: 'Visit Website', url: 'https://vehement2003.github.io/Impactorganicfarminggithub.io/', icon: 'fas fa-external-link-alt' }
                        ]
                    }
                ]
            }
        },
        {
            id: 'stammer-research',
            category: 'research',
            title: 'Stammering Detection Using CNN-LSTM Architecture',
            company: 'Published Research Paper · TechRxiv',
            url: 'vrushabhjadkar.netlify.app › research › stammering-cnn-lstm',
            snippet: 'Speech disfluency recognition approach with MFCC audio features and model training optimization. Published on TechRxiv.',
            tags: ['CNN-LSTM', 'MFCC', 'Speech Disfluency', 'Research'],
            thumb: { img: '', fallbackClass: 'thumb-indigo', icon: 'fas fa-microphone' },
            detail: {
                objective: 'Research on speech disfluency recognition using CNN-LSTM and MFCC features.',
                sections: [
                    {
                        heading: 'Research Summary',
                        bullets: [
                            'Proposed a speech disfluency recognition approach using CNN-LSTM architecture and MFCC audio features.',
                            'Optimized model training for improved stammer detection accuracy.',
                            'Published on TechRxiv.'
                        ],
                        links: [
                            { label: 'Read Paper on TechRxiv', url: 'https://www.techrxiv.org/users/939912/articles/1310004-stammering-detection-using-cnn-lstm-architecture-a-speech-disfluency-recognition-approach-with-mfcc-audio-features', icon: 'fas fa-external-link-alt' }
                        ]
                    }
                ]
            }
        },
        {
            id: 'plant-research',
            category: 'research',
            title: 'Plant Disease Prediction Model Comparisons',
            company: 'Published Research Paper · OSF',
            url: 'vrushabhjadkar.netlify.app › research › plant-disease-comparisons',
            snippet: 'Comparative analysis of machine learning models for plant disease detection and classification. Published on OSF.',
            tags: ['Deep Learning', 'CNN', 'Plant Disease', 'Research'],
            thumb: { img: '', fallbackClass: 'thumb-green', icon: 'fas fa-flask' },
            detail: {
                objective: 'Comparative analysis of ML models for plant disease detection.',
                sections: [
                    {
                        heading: 'Research Summary',
                        bullets: [
                            'Analyzed and compared multiple machine learning models for plant disease detection and classification.',
                            'Evaluated accuracy, generalization, and image preprocessing impact.',
                            'Published on OSF.'
                        ],
                        links: [
                            { label: 'Read Paper on OSF', url: 'https://osf.io/68daj_v1/', icon: 'fas fa-external-link-alt' }
                        ]
                    }
                ]
            }
        },
        {
            id: 'aws-cert',
            category: 'research',
            title: 'AWS Certified Cloud Practitioner',
            company: 'Professional Certification & Credentials',
            url: 'vrushabhjadkar.netlify.app › certifications › aws-cloud-practitioner',
            snippet: 'Official AWS certification demonstrating cloud computing fundamentals. Also holds Scaler Python certification and Letter of Recommendation.',
            tags: ['AWS', 'Cloud', 'Python'],
            thumb: { img: '', fallbackClass: 'thumb-blue', icon: 'fab fa-aws' },
            detail: {
                objective: 'Professional cloud computing certification and validated technical credentials.',
                sections: [
                    {
                        heading: 'Certifications & Letters',
                        bullets: [
                            'AWS Certified Cloud Practitioner — official AWS cloud fundamentals certification.',
                            'Scaler Complete Python Course certification.',
                            'Letter of Recommendation from industry experts / D Y Patil International University.'
                        ],
                        links: [
                            { label: 'View AWS Certificate', url: 'https://drive.google.com/file/d/1TFtbF3RCs8JDsD_D4puuAR8WGoiT2T5m/view?usp=sharing', icon: 'fas fa-external-link-alt' },
                            { label: 'View Python Certificate', url: 'https://drive.google.com/file/d/1iRL-Hyw9blOtiI2iEqg3rX9Vqhg8pfvY/view?usp=drive_link', icon: 'fas fa-external-link-alt' },
                            { label: 'View Letter of Recommendation', url: 'https://drive.google.com/file/d/1ismdY_5ABoDlSEewgCTJQ8cA2uEs5nOT/view?usp=drive_link', icon: 'fas fa-external-link-alt' }
                        ]
                    }
                ]
            }
        },
        {
            id: 'skills-overview',
            category: 'skills',
            title: 'Technical Skills & Toolkit',
            company: 'AI, Computer Vision, Data Engineering & MLOps',
            url: 'vrushabhjadkar.netlify.app › skills',
            snippet: 'Python, OpenCV, YOLOv8, LangChain, RAG, FAISS, Kafka, PySpark, Delta Lake, Airflow, MLflow, Azure ML, Docker, AWS, Power BI, Tableau.',
            tags: ['Python', 'OpenCV', 'YOLOv8', 'LangChain', 'RAG', 'FAISS', 'Kafka', 'PySpark', 'MLflow', 'Docker', 'AWS'],
            thumb: { img: '', fallbackClass: 'thumb-slate', icon: 'fas fa-layer-group' },
            detail: {
                objective: 'Comprehensive technical toolkit across AI, computer vision, data engineering, and cloud/DevOps.',
                sections: [
                    {
                        heading: 'Programming',
                        bullets: ['Python, JavaScript, HTML5, CSS3, SQL, Linux, Shell Scripting, Pandas, NumPy']
                    },
                    {
                        heading: 'Computer Vision & Data Operations',
                        bullets: ['OpenCV, YOLOv8, Object Detection, Boundary Annotation, Data Validation, QC']
                    },
                    {
                        heading: 'AI / ML / GenAI',
                        bullets: ['TensorFlow, Keras, ConvLSTM, CNN, Machine Learning, Deep Learning, GPT integrations, LangChain, RAG, Embeddings, FAISS, Vector Databases']
                    },
                    {
                        heading: 'Data Engineering & ML Ops',
                        bullets: ['Apache Kafka, PySpark, Delta Lake, Apache Airflow, MLflow, Azure ML, ONNX inference']
                    },
                    {
                        heading: 'DevOps, Cloud & Visualization',
                        bullets: ['Docker, AWS, CI/CD, Git/GitHub, Flask, Django, Streamlit, Power BI, Tableau, Selenium, BeautifulSoup']
                    }
                ]
            }
        },
        {
            id: 'contact-info',
            category: 'contact',
            title: 'Contact Vrushabh Jadkar',
            company: 'Get In Touch',
            url: 'vrushabhjadkar.netlify.app › contact',
            snippet: 'Email: jadkarvrushabh@gmail.com · Phone: +91 7370032003 · LinkedIn · GitHub · Mumbai / Pune, India.',
            tags: ['Email', 'Phone', 'LinkedIn', 'GitHub'],
            thumb: { img: '', fallbackClass: 'thumb-blue', icon: 'fas fa-envelope-open-text' },
            detail: {
                objective: 'Reach out for collaborations, full-time roles, or project inquiries.',
                sections: [
                    {
                        heading: 'Direct Contact Channels',
                        bullets: [
                            'Email: jadkarvrushabh@gmail.com',
                            'Phone: +91 7370032003',
                            'Location: Mumbai / Pune, Maharashtra, India'
                        ],
                        links: [
                            { label: 'Send Email', url: 'mailto:jadkarvrushabh@gmail.com?subject=Contact%20from%20Portfolio&body=Hi%20Vrushabh%2C%0A%0AI%20would%20like%20to%20get%20in%20touch%20with%20you%20regarding...', icon: 'fas fa-envelope' },
                            { label: 'LinkedIn Profile', url: 'https://www.linkedin.com/in/vrushabh-jadkar-9249ba250', icon: 'fab fa-linkedin' },
                            { label: 'GitHub Profile', url: 'https://github.com/VEHEMENT2003', icon: 'fab fa-github' }
                        ]
                    }
                ]
            }
        }
    ];

    /* ---------------------------------------------------------
       3. STATE & RENDERING
    --------------------------------------------------------- */
    let activeCategory = 'all';
    let currentDetailId = null;

    function createFallbackThumb(thumb) {
        return `<div class="thumb-fallback ${thumb.fallbackClass}"><i class="${thumb.icon}"></i></div>`;
    }

    function renderResults() {
        const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
        const isDefaultQuery = !query || query === 'vrushabh valmik jadkar' || query === 'vrushabh jadkar';

        const filtered = PORTFOLIO_DATA.filter(item => {
            const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
            const haystack = `${item.title} ${item.company} ${item.snippet} ${(item.tags || []).join(' ')}`.toLowerCase();
            const matchesQuery = isDefaultQuery || haystack.includes(query);
            return matchesCategory && matchesQuery;
        });

        // Summary card & profile sidebar only when category is 'all'
        const isAllTab = activeCategory === 'all';
        if (profileSidebar) profileSidebar.style.display = isAllTab ? 'block' : 'none';
        if (summaryCard) summaryCard.style.display = isAllTab ? 'block' : 'none';
        if (resultsView) resultsView.classList.toggle('single-column', !isAllTab);

        if (resultsCount) {
            const ms = (0.35 + Math.random() * 0.12).toFixed(2);
            resultsCount.textContent = `${filtered.length} results (${ms} ms)`;
        }

        if (!resultsList) return;

        resultsList.innerHTML = filtered.map(item => {
            const thumbHtml = item.thumb && item.thumb.img
                ? `<img src="${item.thumb.img}" alt="${item.title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                   <div class="thumb-fallback ${item.thumb.fallbackClass}" style="display:none;"><i class="${item.thumb.icon}"></i></div>`
                : createFallbackThumb(item.thumb);

            return `
                <article class="result-item" data-id="${item.id}">
                    <div class="result-header">
                        <div class="result-favicon">
                            <img src="logo.png" alt="" class="mini-logo-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-flex';">
                            <svg class="mini-logo-svg fallback-svg" viewBox="0 0 64 64" fill="none" style="display:none;"><path d="M8 10L26 42L44 10H37L26 29L15 10H8Z" fill="currentColor"/><path d="M48 14V34C48 42 42 48 34 48H28L31 42H34C38 42 41 39 41 34V14H48Z" fill="currentColor"/></svg>
                        </div>
                        <div class="result-source">
                            <span class="source-name">Vrushabh Jadkar</span>
                            <span class="source-url">${item.url}</span>
                        </div>
                        <button class="result-share-icon" aria-label="Share result"><i class="fas fa-share-alt"></i></button>
                    </div>
                    <div class="result-body-with-thumb">
                        <div class="result-main">
                            <a href="#/detail/${item.id}" class="result-title-link" data-open-detail="${item.id}">${item.title}</a>
                            <div class="result-company">${item.company}</div>
                            <p class="result-snippet">${item.snippet}</p>
                            <div class="tech-pills">
                                ${(item.tags || []).slice(0, 6).map(t => `<span class="pill">${t}</span>`).join('')}
                            </div>
                        </div>
                        <div class="result-thumb">
                            ${thumbHtml}
                        </div>
                    </div>
                </article>
            `;
        }).join('');

        // Attach click handlers for opening detail views
        resultsList.querySelectorAll('[data-open-detail]').forEach(link => {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                const id = this.getAttribute('data-open-detail');
                openDetail(id);
            });
        });
    }

    function openDetail(id) {
        const item = PORTFOLIO_DATA.find(x => x.id === id);
        if (!item || !detailView || !resultsView) return;

        currentDetailId = id;
        window.location.hash = `#/detail/${id}`;

        resultsView.style.display = 'none';
        detailView.style.display = 'block';

        const sectionsHtml = (item.detail.sections || []).map(sec => `
            <div class="detail-subcard">
                <h4>${sec.heading}</h4>
                ${sec.subheading ? `<div class="sub-company">${sec.subheading}</div>` : ''}
                <ul class="detail-list">
                    ${sec.bullets.map(b => `<li>${b}</li>`).join('')}
                </ul>
                ${sec.image ? `
                    <img src="${sec.image}" alt="${sec.imageAlt || sec.heading}" class="detail-subcard-img"
                         onerror="this.style.display='none';">
                ` : ''}
                ${sec.links ? `
                    <div class="detail-links-row">
                        ${sec.links.map(l => `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="detail-link"><i class="${l.icon}"></i> ${l.label}</a>`).join('')}
                    </div>
                ` : ''}
            </div>
        `).join('');

        detailView.innerHTML = `
            <button class="detail-back-btn" id="detail-back-btn">
                <i class="fas fa-arrow-left"></i> Back to results
            </button>
            <div class="detail-breadcrumb">${item.url}</div>
            <h1 class="detail-title">${item.title}</h1>
            <div class="detail-subtitle">${item.company}</div>
            <div class="tech-pills" style="margin-bottom:1.25rem;">
                ${(item.tags || []).map(t => `<span class="pill">${t}</span>`).join('')}
            </div>
            <p class="detail-text"><strong>Overview:</strong> ${item.detail.objective}</p>
            ${sectionsHtml}
        `;

        const backBtn = document.getElementById('detail-back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', closeDetail);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function closeDetail() {
        currentDetailId = null;
        if (detailView) detailView.style.display = 'none';
        if (resultsView) resultsView.style.display = 'grid';
        window.location.hash = '#/';
    }

    /* ---------------------------------------------------------
       4. TAB / SEARCH / HASH EVENTS
    --------------------------------------------------------- */
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCategory = btn.getAttribute('data-filter');
            if (currentDetailId) closeDetail();
            renderResults();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', function () {
            if (currentDetailId) {
                detailView.style.display = 'none';
                resultsView.style.display = 'grid';
                currentDetailId = null;
            }
            renderResults();
        });
    }

    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', function () {
            searchInput.value = '';
            searchInput.focus();
            if (currentDetailId) closeDetail();
            renderResults();
        });
    }

    if (brandHomeLink) {
        brandHomeLink.addEventListener('click', function (e) {
            e.preventDefault();
            tabButtons.forEach(b => b.classList.remove('active'));
            const allBtn = document.querySelector('.tab-btn[data-filter="all"]');
            if (allBtn) allBtn.classList.add('active');
            activeCategory = 'all';
            if (searchInput) searchInput.value = 'Vrushabh Valmik Jadkar';
            closeDetail();
            renderResults();
        });
    }

    function handleHashChange() {
        const hash = window.location.hash;
        if (hash.startsWith('#/detail/')) {
            const id = hash.replace('#/detail/', '');
            if (PORTFOLIO_DATA.some(x => x.id === id)) {
                openDetail(id);
                return;
            }
        }
        if (detailView) detailView.style.display = 'none';
        if (resultsView) resultsView.style.display = 'grid';
        currentDetailId = null;
    }

    window.addEventListener('hashchange', handleHashChange);

    /* ---------------------------------------------------------
       5. SHARE BUTTON
    --------------------------------------------------------- */
    if (shareBtn) {
        shareBtn.addEventListener('click', async function () {
            const shareData = {
                title: 'Vrushabh Valmik Jadkar — AI / Prompt Engineering & Python Developer',
                text: 'Check out Vrushabh Jadkar\'s portfolio — AI, Computer Vision, RAG, and Python Data Operations.',
                url: window.location.href
            };
            try {
                if (navigator.share) {
                    await navigator.share(shareData);
                } else if (navigator.clipboard) {
                    await navigator.clipboard.writeText(window.location.href);
                    shareBtn.innerHTML = '<i class="fas fa-check"></i> Copied';
                    setTimeout(() => {
                        shareBtn.innerHTML = '<i class="fas fa-share-alt"></i> Share';
                    }, 1800);
                }
            } catch (err) {}
        });
    }

    /* ---------------------------------------------------------
       6. INITIALIZE
    --------------------------------------------------------- */
    renderResults();
    handleHashChange();
});