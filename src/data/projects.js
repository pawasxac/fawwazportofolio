export const projects = [
    {
        id: 1,
        num: '01',
        title: 'Implementasi CI/CD Pipeline Menggunakan Docker dan GitHub Actions untuk Deployment Aplikasi Node.js',
        shortTitle: 'CI/CD Pipeline Docker & GitHub Actions (Node.js)',
        description:
            'Perancangan dan implementasi pipeline Continuous Integration & Continuous Deployment (CI/CD) otomatis untuk aplikasi Node.js. Setiap perubahan pada repository akan otomatis melewati proses linting/testing, automated build container image menggunakan Docker, push image ke container registry (Docker Hub), hingga deployment otomatis ke target server secara seamless.',
        features: [
            'Automated workflow via GitHub Actions triggered by branch push / pull request',
            'Multi-stage Dockerfile optimization untuk image size yang efisien dan secure',
            'Automated container publishing ke Docker Hub Registry',
            'Zero-downtime deployment script & server health checking',
            'Environment secrets management dengan GitHub Secrets'
        ],
        technologies: ['GitHub Actions', 'Docker', 'Node.js', 'Docker Hub', 'Linux Server', 'CI/CD', 'YAML'],
        categories: ['devops', 'cloud'],
        docUrl: 'https://app.notion.com/p/Implementasi-CI-CD-Pipeline-Menggunakan-Docker-dan-GitHub-Actions-untuk-Deployment-Aplikasi-Node-js-321c130496508021a0a8ded3dcfce07a?source=copy_link',
        hasDoc: true
    },
    {
        id: 2,
        num: '02',
        title: 'Dokumentasi Aplikasi Convert Container',
        shortTitle: 'Aplikasi Convert Container',
        description:
            'Dokumentasi teknis menyeluruh mengenai perancangan, arsitektur sistem, dan penerapan kontainerisasi aplikasi konversi file/data berbasis Docker. Mencakup standarisasi containerized environment, manajemen dependensi, volume mounting, optimasi resource footprint, serta pengujian isolasi container.',
        features: [
            'Isolasi environment dan library konversi file di dalam Docker Container',
            'Persistent storage handling menggunakan Docker Volumes',
            'Optimasi dependencies dan base image Alpine/Debian slim',
            'Dokumentasi konfigurasi port forwarding, resource limit, dan network bridge',
            'Troubleshooting guide dan standard operating procedure (SOP)'
        ],
        technologies: ['Docker', 'Containerization', 'Shell / Bash', 'Linux', 'Microservices', 'Docker Compose'],
        categories: ['cloud', 'infrastructure'],
        docUrl: 'https://app.notion.com/p/Dokumentasi-Aplikasi-Convert-Container-308c1304965080b894c5de7c10711988?source=copy_link',
        hasDoc: true
    },
    {
        id: 3,
        num: '03',
        title: 'Dokumentasi Pengerjaan Latihan Git',
        shortTitle: 'Dokumentasi Pengerjaan Latihan Git',
        description:
            'Panduan dan catatan dokumentasi komprehensif mengenai penerapan Version Control System (VCS) Git dalam alur kerja pengembangan software tim & individual. Membahas branching strategy (Git Flow), resolving merge conflicts, commit convention, rebase vs merge, cherry-pick, dan integrasi remote repository.',
        features: [
            'Penerapan Branching Strategy (Feature, Bugfix, Release, Hotfix)',
            'Penanganan skenario Conflict Resolution secara aman',
            'Struktur commit message standar (Conventional Commits)',
            'Kolaborasi Git: Pull Request, Code Review, dan Tagging versioning',
            'Best practice keamanan repository & .gitignore configuration'
        ],
        technologies: ['Git', 'GitHub', 'CLI / Terminal', 'Version Control', 'Workflow Automation'],
        categories: ['tools', 'devops'],
        docUrl: 'https://app.notion.com/p/Dokumentasi-Pengerjaan-Latihan-Git-308c13049650808798dfe2f63730a69a?source=copy_link',
        hasDoc: true
    }
];
