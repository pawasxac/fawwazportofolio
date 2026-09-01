Siap. Ini gue bikin **versi full dari awal sampai akhir**, khusus buat lu **copy-paste langsung ke Antigravity**. Gue bikin sebagai **master prompt / project specification**, jadi Antigravity punya gambaran jelas soal identitas, isi, layout, warna, animasi, responsive, sampai aturan supaya hasilnya nggak jadi portfolio template generik.

````markdown
# PAWAS — PERSONAL PORTFOLIO WEBSITE
## Full Design & Development Specification

---

# 01. PROJECT OVERVIEW

Buat sebuah personal portfolio website modern, clean, minimal, dan professional untuk seorang Cloud Computing student dan developer bernama:

# PAWAS

Website ini digunakan sebagai personal portfolio untuk menampilkan:

- Profile
- About
- Cloud Computing skills
- Web development skills
- Infrastructure skills
- DevOps skills
- Projects
- Learning journey
- Current focus
- Contact information

Portfolio harus menonjolkan identitas sebagai seseorang yang belajar dan mengembangkan kemampuan di bidang:

- Cloud Computing
- Web Development
- Backend Development
- DevOps
- Infrastructure
- Server Management
- Containerization
- CI/CD
- Linux
- Networking

Website harus terasa seperti portfolio milik developer sungguhan.

Jangan membuat website seperti template portfolio biasa.

---

# 02. CORE DESIGN CONCEPT

Gunakan konsep utama:

> WARM MINIMAL DEVELOPER PORTFOLIO

Visual identity:

```text
BLACK
DARK COFFEE
COFFEE BROWN
WARM BEIGE
````

Karakter desain:

* Minimal
* Modern
* Clean
* Technical
* Warm
* Elegant
* Professional
* Calm
* Confident

Website harus memiliki keseimbangan antara:

```text
Developer
+
Cloud Computing
+
Infrastructure
+
Personal Branding
```

Jangan membuat desain terlalu corporate.

Jangan membuat desain terlalu gaming.

Jangan membuat desain cyberpunk.

Jangan membuat desain hacker.

Jangan membuat desain futuristic berlebihan.

Jangan membuat desain yang terlihat AI-generated.

---

# 03. DESIGN REFERENCES / VISUAL DIRECTION

Gunakan visual direction seperti portfolio developer modern yang memiliki:

* strong typography
* large whitespace
* editorial layout
* technical diagrams
* minimal cards
* subtle borders
* clean navigation
* subtle animations
* asymmetric layout
* large headings
* technical micro-details

Website harus terlihat mahal/premium tetapi tetap sederhana.

Prioritaskan:

```text
Typography
Spacing
Composition
Hierarchy
Contrast
Consistency
```

daripada efek visual berlebihan.

---

# 04. COLOR PALETTE

Gunakan PALETTE UTAMA berikut.

## Color 01 — Black

```css
#000000
```

Nama:

```text
Black
```

Penggunaan:

* Hero background
* Footer
* Main dark background
* Navigation background
* Large visual areas
* Technical visual sections

---

## Color 02 — Dark Coffee

```css
#1F150C
```

Nama:

```text
Dark Coffee
```

Penggunaan:

* Secondary dark section
* Project cards
* Navigation scrolled state
* Dark panels
* Technical cards
* Secondary background

---

## Color 03 — Coffee Brown

```css
#412D15
```

Nama:

```text
Coffee Brown
```

Penggunaan:

* Accent
* Buttons
* Hover state
* Active state
* Borders
* Small highlights
* Tags
* Decorative elements

---

## Color 04 — Warm Beige

```css
#E1DCC9
```

Nama:

```text
Warm Beige
```

Penggunaan:

* Light sections
* Main text on dark backgrounds
* Light cards
* Secondary text
* Headings
* Large typography

---

# 05. CSS VARIABLES

Gunakan CSS variables seperti:

```css
:root {
    --black: #000000;
    --dark-coffee: #1F150C;
    --coffee-brown: #412D15;
    --warm-beige: #E1DCC9;
}
```

Semua UI harus menggunakan variables tersebut.

Jangan hardcode warna secara acak di banyak tempat.

---

# 06. COLOR RESTRICTIONS

JANGAN menggunakan:

* Neon green
* Neon blue
* Cyan
* Purple
* Pink
* Bright red
* Bright blue
* Random gradients
* RGB rainbow effects
* Cyberpunk glow

Jangan menambahkan warna lain kecuali benar-benar diperlukan untuk accessibility atau semantic state.

Jika membutuhkan opacity gunakan warna dari palette.

Contoh:

```css
rgba(225, 220, 201, 0.08)
rgba(225, 220, 201, 0.12)
rgba(225, 220, 201, 0.2)

rgba(65, 45, 21, 0.5)
```

---

# 07. TYPOGRAPHY

Gunakan typography modern dan clean.

Heading:

* Bold
* Large
* Strong
* Tight
* Confident

Body:

* Clean
* Comfortable
* Readable
* Good line-height

Hindari font:

* sci-fi
* futuristic
* gaming
* overly decorative

Gunakan font modern seperti:

```text
Inter
Manrope
DM Sans
Plus Jakarta Sans
```

Pilih salah satu yang paling cocok.

---

# 08. TYPOGRAPHY SCALE

Desktop:

```text
H1: 72–96px
H2: 48–64px
H3: 28–36px
H4: 20–24px

Body: 16–18px
Small: 12–14px
```

Tablet:

```text
H1: 56–72px
H2: 40–48px
```

Mobile:

```text
H1: 42–54px
H2: 34–42px
H3: 24–28px
Body: 15–17px
```

Gunakan `clamp()` jika memungkinkan.

Contoh:

```css
font-size: clamp(3rem, 7vw, 6rem);
```

---

# 09. GLOBAL LAYOUT

Gunakan max-width container.

Recommended:

```css
.container {
    width: min(1200px, calc(100% - 40px));
    margin-inline: auto;
}
```

Untuk desktop besar, jangan membuat content terlalu melebar.

Gunakan whitespace yang cukup.

Section spacing:

Desktop:

```text
120px – 160px
```

Tablet:

```text
90px – 120px
```

Mobile:

```text
70px – 100px
```

---

# 10. BORDER RADIUS

Gunakan radius secara konsisten.

Recommended:

```text
8px
12px
16px
20px
```

Jangan membuat semua elemen berbentuk pill.

Jangan menggunakan radius ekstrem seperti:

```text
50px
100px
```

kecuali untuk elemen yang memang cocok.

---

# 11. NAVBAR

Buat navbar modern dan minimal.

Desktop:

```text
┌──────────────────────────────────────────────────────────┐
│ PAWAS                 Home About Projects Skills Contact │
└──────────────────────────────────────────────────────────┘
```

Logo:

```text
PAWAS
```

atau:

```text
P.
```

Gunakan:

```text
PAWAS
```

sebagai default.

Navigation:

```text
Home
About
Projects
Skills
Contact
```

Navbar harus:

* sticky
* smooth
* minimal
* tidak terlalu tinggi
* tidak terlalu banyak decoration

---

# 12. NAVBAR INITIAL STATE

Saat berada di bagian atas halaman:

Background:

```text
transparent
```

Text:

```text
#E1DCC9
```

Saat user scroll:

Background:

```text
#1F150C
```

Tambahkan:

```text
subtle bottom border
```

Transition:

```text
250ms – 350ms
```

---

# 13. MOBILE NAVBAR

Pada mobile:

```text
PAWAS                         ☰
```

Klik hamburger:

Menu muncul dengan animation.

Menu:

```text
Home
About
Projects
Skills
Contact
```

Setelah menu dipilih:

* close menu
* smooth scroll ke section

Pastikan tidak ada horizontal overflow.

---

# 14. HERO SECTION

Hero adalah section pertama dan harus menjadi bagian paling kuat.

Background:

```text
#000000
```

Minimum height:

```text
100vh
```

Gunakan layout dua kolom di desktop.

Kiri:

* introduction
* heading
* description
* CTA

Kanan:

* technical visual

---

# 15. HERO CONTENT

Small label:

```text
CLOUD COMPUTING STUDENT
```

Main heading:

```text
I build systems,
not just websites.
```

Gunakan line break agar typography kuat.

Alternative jika lebih cocok:

```text
Building the web
from code to cloud.
```

Pilih satu.

---

# 16. HERO DESCRIPTION

Gunakan text:

> I'm Pawas — a Cloud Computing student and developer focused on web development, infrastructure, containerization, and modern deployment.

Text harus pendek dan mudah dibaca.

---

# 17. HERO CTA

Primary:

```text
View Projects
```

Secondary:

```text
Let's Connect
```

Primary button:

Background:

```text
#412D15
```

Text:

```text
#E1DCC9
```

Hover:

* slightly lighter
* subtle translateY
* subtle border

Secondary button:

Transparent.

Border:

```text
rgba(225,220,201,0.3)
```

---

# 18. HERO MICRO INFORMATION

Tambahkan small text:

```text
BASED IN INDONESIA
```

dan:

```text
CLOUD • CODE • INFRASTRUCTURE
```

Posisi jangan terlalu ramai.

---

# 19. HERO TECHNICAL VISUAL

Di sisi kanan hero buat custom technical dashboard.

Jangan menggunakan stock image.

Jangan menggunakan foto random.

Buat UI seperti:

```text
┌─────────────────────────────────────┐
│ SYSTEM STATUS                       │
│                                     │
│ ● APPLICATION             ONLINE    │
│ ● DATABASE                ONLINE    │
│ ● REDIS                   ONLINE    │
│ ● NGINX                   ONLINE    │
│ ● SERVER                  ONLINE    │
│                                     │
│ CPU       ███████░░░      72%       │
│ MEMORY    █████░░░░░      54%       │
│                                     │
│ STATUS: OPERATIONAL                 │
└─────────────────────────────────────┘
```

Visual harus menggunakan:

```text
#1F150C
#412D15
#E1DCC9
```

Tidak perlu benar-benar mengambil server data.

Ini hanya visual branding.

---

# 20. HERO DECORATION

Tambahkan subtle:

* grid
* thin lines
* small dots
* connection lines
* terminal cursor
* system indicators

Jangan berlebihan.

Jangan menggunakan particle animation yang memenuhi layar.

---

# 21. SCROLL INDICATOR

Tambahkan bagian bawah hero:

```text
SCROLL TO EXPLORE
↓
```

Gunakan subtle animation.

---

# 22. ABOUT SECTION

Background:

```text
#E1DCC9
```

Text:

```text
#1F150C
```

Heading:

```text
A little about me.
```

---

# 23. ABOUT CONTENT

Gunakan:

> I'm a Cloud Computing student with a strong interest in building web applications and understanding what happens behind them.

> My interests go beyond writing code. I enjoy working with Linux servers, Docker, databases, deployment pipelines, networking, and infrastructure.

> I like understanding how an application moves from a local development environment into a production-ready system.

Jangan membuat paragraph terlalu panjang.

---

# 24. ABOUT INFORMATION

Di sisi kanan buat information block:

```text
NAME
Pawas

FOCUS
Cloud Computing

INTEREST
Infrastructure & Development

CURRENTLY LEARNING
Cloud • DevOps • Backend
```

Gunakan typography besar untuk value.

---

# 25. ABOUT VISUAL

Tambahkan technical decoration:

* grid
* thin border
* small terminal element
* architecture lines

Semua menggunakan palette.

---

# 26. TECH STACK SECTION

Heading:

```text
Tools I work with.
```

Subheading:

```text
A collection of technologies I've worked with across development, infrastructure, and deployment.
```

---

# 27. DEVELOPMENT SKILLS

Category:

```text
DEVELOPMENT
```

Technologies:

```text
HTML
CSS
JavaScript
PHP
Laravel
```

---

# 28. DATABASE SKILLS

Category:

```text
DATABASE
```

Technologies:

```text
MySQL
SQLite
Redis
```

---

# 29. CLOUD & DEVOPS SKILLS

Category:

```text
CLOUD & DEVOPS
```

Technologies:

```text
Docker
Docker Compose
GitHub Actions
Docker Hub
Cloudflare
Nginx
```

---

# 30. INFRASTRUCTURE SKILLS

Category:

```text
INFRASTRUCTURE
```

Technologies:

```text
Linux
Ubuntu
Proxmox
Virtual Machines
NFS
Load Balancing
```

---

# 31. DEVELOPMENT TOOLS

Category:

```text
TOOLS
```

Technologies:

```text
Git
GitHub
VS Code
Termius
```

---

# 32. SKILLS UI

Jangan menggunakan percentage bars.

Jangan menampilkan:

```text
Docker 90%
Laravel 85%
```

Karena terlihat seperti template portfolio biasa.

Gunakan:

* technology tags
* grouped lists
* hover states
* minimal icon

Example:

```text
CLOUD & DEVOPS

[ Docker ]
[ Docker Compose ]
[ GitHub Actions ]
[ Docker Hub ]
[ Cloudflare ]
[ Nginx ]
```

Hover:

* background → #412D15
* text → #E1DCC9
* transform → translateY(-2px)

---

# 33. FEATURED PROJECT SECTION

Buat section project utama.

Heading:

```text
Built from code to cloud.
```

Featured project:

```text
FULL-STACK CLOUD DEPLOYMENT
```

---

# 34. FEATURED PROJECT DESCRIPTION

Gunakan:

> An end-to-end deployment environment combining application development, containerization, caching, CI/CD, web server configuration, and cloud networking.

---

# 35. FEATURED PROJECT STACK

```text
Laravel
Docker
Docker Compose
MySQL
Redis
Nginx
GitHub Actions
Docker Hub
Cloudflare
Ubuntu
```

---

# 36. FEATURED PROJECT ARCHITECTURE

Visualize:

```text
GitHub
   │
   ▼
GitHub Actions
   │
   ▼
Docker Build
   │
   ▼
Docker Hub
   │
   ▼
Ubuntu Server
   │
   ▼
Nginx
   │
   ▼
Laravel
   │
   ├───────────┐
   ▼           ▼
 MySQL       Redis
   │
   ▼
Cloudflare
   │
   ▼
Public Website
```

Buat architecture diagram secara visual.

Gunakan thin lines dan typography.

---

# 37. FEATURED PROJECT CARD

Featured project harus lebih besar dibanding project lainnya.

Layout:

Desktop:

```text
┌─────────────────────────────────────────────┐
│                                             │
│  FULL-STACK CLOUD DEPLOYMENT                │
│                                             │
│  Description...                             │
│                                             │
│  Laravel  Docker  Redis  Nginx             │
│                                             │
│                     Architecture Visual     │
│                                             │
│  VIEW PROJECT →                             │
│                                             │
└─────────────────────────────────────────────┘
```

---

# 38. PROJECTS SECTION

Heading:

```text
Things I've built.
```

Subheading:

> Projects, experiments, and infrastructure work I've explored while learning and building.

---

# 39. PROJECT FILTER

Tambahkan filter:

```text
ALL
CLOUD
WEB
DEVOPS
INFRASTRUCTURE
```

Filter harus bekerja secara client-side.

Tidak perlu reload halaman.

Animation:

```text
fade
scale
layout transition
```

Tetap subtle.

---

# 40. PROJECT LIST

Gunakan 10 project berikut sebagai portfolio project list.

---

## PROJECT 01

### Laravel Dockerization

Description:

> Containerizing a Laravel application using Docker and Docker Compose to create a consistent and portable development environment.

Stack:

```text
Laravel
Docker
Docker Compose
MySQL
```

Category:

```text
CLOUD
DEVOPS
```

---

## PROJECT 02

### Laravel + Redis Caching

Description:

> Implementing Redis as a caching layer for Laravel applications to improve application performance and reduce unnecessary database operations.

Stack:

```text
Laravel
Redis
Docker
```

Category:

```text
CLOUD
DEVOPS
```

---

## PROJECT 03

### CI/CD with GitHub Actions

Description:

> Building an automated CI/CD workflow that handles application builds and Docker image delivery through GitHub Actions.

Stack:

```text
GitHub
GitHub Actions
Docker
Docker Hub
```

Category:

```text
DEVOPS
CLOUD
```

---

## PROJECT 04

### Docker Hub Deployment

Description:

> Building and publishing container images to Docker Hub as part of a container-based deployment workflow.

Stack:

```text
Docker
Docker Hub
GitHub Actions
```

Category:

```text
DEVOPS
CLOUD
```

---

## PROJECT 05

### Ubuntu Server

Description:

> Setting up and managing an Ubuntu-based server environment for hosting and deploying web applications.

Stack:

```text
Ubuntu
Linux
SSH
Server
```

Category:

```text
INFRASTRUCTURE
CLOUD
```

---

## PROJECT 06

### Nginx Web Server

Description:

> Configuring Nginx as a web server and reverse proxy for Laravel-based applications.

Stack:

```text
Nginx
Linux
Laravel
```

Category:

```text
INFRASTRUCTURE
WEB
```

---

## PROJECT 07

### Cloudflare Tunnel

Description:

> Connecting private infrastructure to the public internet using Cloudflare Tunnel without directly exposing server ports.

Stack:

```text
Cloudflare
Cloudflare Tunnel
Linux
```

Category:

```text
CLOUD
INFRASTRUCTURE
```

---

## PROJECT 08

### Proxmox Virtualization

Description:

> Creating and managing virtual machines for server, development, and infrastructure experiments.

Stack:

```text
Proxmox
Virtual Machine
Ubuntu
Linux
```

Category:

```text
INFRASTRUCTURE
CLOUD
```

---

## PROJECT 09

### Load Balancing

Description:

> Exploring load balancing concepts to distribute incoming application traffic across multiple web server instances.

Stack:

```text
Nginx
Linux
Load Balancing
Server
```

Category:

```text
INFRASTRUCTURE
CLOUD
```

---

## PROJECT 10

### Full Cloud Deployment

Description:

> An end-to-end deployment environment combining application development, containerization, caching, CI/CD, web server configuration, and cloud networking.

Stack:

```text
Laravel
Docker
MySQL
Redis
Nginx
GitHub Actions
Docker Hub
Cloudflare
Ubuntu
```

Category:

```text
CLOUD
DEVOPS
INFRASTRUCTURE
```

---

# 41. PROJECT CARD DESIGN

Project cards harus terlihat editorial dan premium.

Jangan menggunakan 10 card yang semuanya identik.

Gunakan variasi:

* Featured card
* Horizontal card
* Numbered card
* Architecture card
* Compact card

Setiap card memiliki:

```text
01
PROJECT NAME

Description

TECH STACK

VIEW PROJECT →
```

---

# 42. PROJECT CARD EXAMPLE

```text
01

LARAVEL
DOCKERIZATION

Containerizing Laravel applications
for a portable development environment.

[ Laravel ] [ Docker ] [ MySQL ]

VIEW PROJECT →
```

---

# 43. PROJECT HOVER

Saat hover:

* Card naik 4–8px
* Border berubah ke Coffee Brown
* Arrow bergerak ke kanan
* Background sedikit berubah
* Typography tetap clean

Jangan menggunakan:

* glowing neon
* excessive shadow
* spinning
* shaking

---

# 44. PROJECT DETAILS MODAL

Jika memungkinkan, tambahkan project detail modal.

Saat user klik:

```text
VIEW PROJECT
```

Tampilkan:

```text
Project title
Description
Problem
What I did
Technology
Architecture
Result
GitHub link
```

Jika informasi tertentu belum tersedia:

Jangan mengarang.

Gunakan placeholder atau sembunyikan field.

---

# 45. LEARNING JOURNEY

Heading:

```text
My learning journey.
```

Buat timeline vertical.

Flow:

```text
WEB DEVELOPMENT
        ↓
PHP & LARAVEL
        ↓
DATABASE
        ↓
LINUX & SERVER
        ↓
DOCKER
        ↓
REDIS
        ↓
CI/CD
        ↓
CLOUD INFRASTRUCTURE
```

Jangan mengarang tanggal jika tanggal sebenarnya tidak diketahui.

---

# 46. CURRENT FOCUS

Heading:

```text
Currently exploring.
```

Items:

```text
Cloud Infrastructure
DevOps
Containerization
Server Architecture
Automation
Cyber Security
```

Gunakan minimal typography.

Bisa dibuat sebagai horizontal scrolling list pada mobile.

---

# 47. CLOUD ARCHITECTURE VISUAL

Tambahkan satu visual khusus yang menunjukkan hubungan skill.

Contoh:

```text
                 CLOUD
                   │
        ┌──────────┼──────────┐
        │          │          │
      SERVER     DOCKER      NETWORK
        │          │          │
      NGINX      REDIS     CLOUDFLARE
        │          │
        └──────┬───┘
               │
             LARAVEL
               │
             MYSQL
```

Visual harus clean.

Gunakan:

```text
#E1DCC9
#412D15
```

---

# 48. EXPERIENCE / PRACTICAL WORK

Jangan membuat fake company experience.

Sebagai gantinya gunakan section:

```text
WHAT I WORK ON
```

Isi:

```text
Web Applications
Cloud Infrastructure
Server Configuration
Containerization
Deployment Automation
Database Systems
```

Section ini menunjukkan kemampuan praktis tanpa mengklaim pengalaman kerja yang tidak diberikan.

---

# 49. CONTACT SECTION

Buat contact section yang besar.

Background:

```text
#1F150C
```

Heading:

```text
Have a project in mind?
Let's build something.
```

Subheading:

> I'm always interested in learning, building, and exploring new technologies.

CTA:

```text
GitHub
LinkedIn
Email
```

Jangan mengarang URL.

Jika URL belum diberikan:

Gunakan placeholder:

```text
YOUR_GITHUB_URL
YOUR_LINKEDIN_URL
YOUR_EMAIL
```

---

# 50. CONTACT VISUAL

Tambahkan decorative architecture line.

Contoh:

```text
CODE
  │
  ▼
BUILD
  │
  ▼
DEPLOY
  │
  ▼
SCALE
```

Tetap minimal.

---

# 51. FOOTER

Footer:

Background:

```text
#000000
```

Content:

```text
© 2026 PAWAS
```

dan:

```text
CLOUD • CODE • INFRASTRUCTURE
```

Optional:

```text
Built with curiosity.
```

---

# 52. FOOTER SOCIALS

Tambahkan:

```text
GitHub
LinkedIn
Email
```

Jika URL belum diberikan jangan membuat URL palsu.

---

# 53. ANIMATION SYSTEM

Gunakan animation yang subtle.

Allowed:

```text
fade-in
fade-up
slide-up
small scale
hover translate
smooth scrolling
navbar transition
```

Duration:

```text
200ms
250ms
300ms
400ms
```

Jangan membuat semua elemen bergerak terus-menerus.

---

# 54. SCROLL REVEAL

Ketika section masuk viewport:

Initial:

```text
opacity: 0
transform: translateY(20px)
```

Final:

```text
opacity: 1
transform: translateY(0)
```

Animation:

```text
400ms – 600ms
```

Jalankan sekali.

---

# 55. REDUCED MOTION

Support:

```text
prefers-reduced-motion
```

Jika user mengaktifkan reduced motion:

* disable scroll animation
* disable excessive hover movement
* disable decorative movement

---

# 56. RESPONSIVE DESIGN

Website harus responsive untuk:

```text
320px
375px
425px
768px
1024px
1280px
1440px
1920px
```

---

# 57. MOBILE HERO

Desktop:

```text
2 columns
```

Mobile:

```text
1 column
```

Urutan:

```text
Label
Heading
Description
CTA
Technical Visual
```

Technical visual tidak boleh terlalu besar.

---

# 58. MOBILE PROJECTS

Desktop:

```text
2 columns
```

Featured:

```text
full width
```

Mobile:

```text
1 column
```

Card harus nyaman dibaca.

---

# 59. MOBILE NAVIGATION

Gunakan hamburger menu.

Pastikan:

* touch target besar
* readable
* no overflow
* menu close setelah navigation

---

# 60. ACCESSIBILITY

Gunakan:

* semantic HTML
* proper `<header>`
* `<nav>`
* `<main>`
* `<section>`
* `<footer>`
* proper heading hierarchy
* accessible button
* keyboard navigation
* focus state
* alt text
* sufficient contrast

Jangan menggunakan `<div>` untuk semua hal.

---

# 61. PERFORMANCE

Website harus ringan.

Hindari:

* heavy background video
* huge images
* unnecessary libraries
* excessive JavaScript
* unnecessary animation libraries

Gunakan CSS animation jika cukup.

Gunakan lazy loading untuk image.

Optimalkan asset.

---

# 62. SEO

Tambahkan:

```text
title
meta description
Open Graph
favicon
semantic HTML
```

Title:

```text
Pawas — Cloud Computing Student & Developer
```

Meta description:

```text
Personal portfolio of Pawas, a Cloud Computing student focused on web development, infrastructure, DevOps, and modern deployment.
```

---

# 63. OPEN GRAPH

Gunakan:

```text
Title:
Pawas — Cloud Computing Student & Developer

Description:
Building the web from code to cloud.

Image:
Use a dedicated portfolio preview image if available.
```

Jangan membuat fake external image URL.

---

# 64. FAVICON

Gunakan simple:

```text
P
```

atau:

```text
P.
```

Background:

```text
#000000
```

Foreground:

```text
#E1DCC9
```

---

# 65. COMPONENT STRUCTURE

Jika menggunakan React / Next.js, gunakan component architecture.

Suggested:

```text
components/
│
├── Navbar
├── Hero
├── SystemDashboard
├── About
├── TechStack
├── SkillGroup
├── FeaturedProject
├── Projects
├── ProjectCard
├── ProjectFilter
├── LearningJourney
├── CurrentFocus
├── Contact
└── Footer
```

---

# 66. PROJECT DATA STRUCTURE

Project data harus dipisahkan dari UI.

Contoh:

```js
const projects = [
    {
        id: 1,
        title: "Laravel Dockerization",
        category: ["cloud", "devops"],
        description: "...",
        technologies: [
            "Laravel",
            "Docker",
            "Docker Compose",
            "MySQL"
        ],
        featured: false
    }
];
```

Tujuannya agar project baru bisa ditambahkan tanpa mengubah component utama.

---

# 67. TECH STACK DATA STRUCTURE

Gunakan data structure untuk skills.

Contoh:

```js
const skillGroups = [
    {
        title: "Development",
        skills: [
            "HTML",
            "CSS",
            "JavaScript",
            "PHP",
            "Laravel"
        ]
    },
    {
        title: "Database",
        skills: [
            "MySQL",
            "SQLite",
            "Redis"
        ]
    },
    {
        title: "Cloud & DevOps",
        skills: [
            "Docker",
            "Docker Compose",
            "GitHub Actions",
            "Docker Hub",
            "Cloudflare",
            "Nginx"
        ]
    }
];
```

---

# 68. BUTTON SYSTEM

Primary:

```text
background: #412D15
color: #E1DCC9
```

Secondary:

```text
background: transparent
border: rgba(225,220,201,0.3)
color: #E1DCC9
```

Light section button:

```text
background: #1F150C
color: #E1DCC9
```

Hover:

```text
translateY(-2px)
```

---

# 69. CARD SYSTEM

Dark card:

```text
background: #1F150C
border: rgba(225,220,201,0.12)
```

Light card:

```text
background: #E1DCC9
border: rgba(31,21,12,0.15)
```

Hover:

```text
border → #412D15
```

---

# 70. SHADOW

Gunakan shadow secara minimal.

Jangan menggunakan huge black shadow.

Recommended:

```text
0 10px 30px rgba(0,0,0,0.15)
```

Tetapi prioritaskan border dan contrast daripada shadow.

---

# 71. DECORATIVE GRID

Gunakan grid hanya di beberapa area.

Example:

```css
background-image:
    linear-gradient(
        rgba(225,220,201,0.04) 1px,
        transparent 1px
    ),
    linear-gradient(
        90deg,
        rgba(225,220,201,0.04) 1px,
        transparent 1px
    );
```

Gunakan subtle.

Jangan memenuhi seluruh website dengan grid.

---

# 72. TERMINAL VISUAL

Boleh digunakan pada Hero atau project section.

Contoh:

```text
$ docker compose up -d

✔ app
✔ mysql
✔ redis

$ nginx -t

configuration ok

$ deployment status

ONLINE
```

Ini hanya decorative visual.

Jangan membuat terminal benar-benar menjalankan command.

---

# 73. TECHNICAL MICROCOPY

Gunakan microcopy seperti:

```text
SYSTEM STATUS
ONLINE
DEPLOYED
BUILD SUCCESS
CONTAINER RUNNING
DATABASE CONNECTED
```

Gunakan secara dekoratif.

Jangan membuat klaim bahwa server benar-benar sedang online jika tidak ada backend real-time.

---

# 74. NO FAKE DATA

PENTING.

Jangan membuat:

```text
500+ Projects
99.9% Uptime
20+ Clients
5 Years Experience
100K Users
```

karena informasi tersebut tidak diberikan.

Jangan membuat fake statistics.

---

# 75. NO FAKE TESTIMONIALS

Jangan menambahkan testimonial.

Jangan membuat nama client palsu.

Jangan membuat logo perusahaan palsu.

---

# 76. NO FAKE EXPERIENCE

Jangan menambahkan:

```text
Senior Developer
Cloud Engineer at XYZ
DevOps Engineer
Freelance Developer
```

kecuali informasi tersebut diberikan secara eksplisit.

Gunakan:

```text
Cloud Computing Student
Developer
```

---

# 77. PERSONAL BRANDING

Nama:

```text
PAWAS
```

Headline identity:

```text
CLOUD COMPUTING STUDENT & DEVELOPER
```

Core identity:

```text
CLOUD
CODE
INFRASTRUCTURE
```

---

# 78. ABOUT IDENTITY

Gunakan deskripsi yang natural:

> I'm a Cloud Computing student who enjoys building web applications and exploring the infrastructure behind them.

> From Laravel applications to Docker containers and Linux servers, I like understanding how different pieces of a system work together.

Jangan membuat tulisan terlalu formal.

---

# 79. WEBSITE COPY STYLE

Gunakan bahasa Inggris untuk primary website content agar terlihat professional.

Tone:

```text
Simple
Direct
Technical
Natural
Confident
```

Jangan menggunakan corporate buzzwords.

Hindari:

```text
Visionary
Revolutionary
World-class
Industry-leading
Innovative solutions
Digital transformation expert
```

---

# 80. PAGE FLOW

Final page flow:

```text
┌───────────────────────────────┐
│ NAVBAR                        │
├───────────────────────────────┤
│ HERO                          │
│                               │
│ I BUILD SYSTEMS,              │
│ NOT JUST WEBSITES.            │
│                               │
│ [View Projects] [Contact]     │
│                     SYSTEM UI │
├───────────────────────────────┤
│ ABOUT                         │
├───────────────────────────────┤
│ TECH STACK                    │
├───────────────────────────────┤
│ FEATURED PROJECT              │
├───────────────────────────────┤
│ PROJECTS                      │
├───────────────────────────────┤
│ LEARNING JOURNEY              │
├───────────────────────────────┤
│ CURRENT FOCUS                 │
├───────────────────────────────┤
│ CONTACT                       │
├───────────────────────────────┤
│ FOOTER                        │
└───────────────────────────────┘
```

---

# 81. SECTION TRANSITIONS

Jangan membuat semua section terlihat seperti blok terpisah.

Gunakan visual transition:

```text
Black
↓
Warm Beige
↓
Dark Coffee
↓
Black
↓
Warm Beige
↓
Dark Coffee
↓
Black
```

Tetapi transition harus tetap natural.

---

# 82. SUGGESTED SECTION COLORS

Gunakan:

```text
Hero
#000000

About
#E1DCC9

Tech Stack
#1F150C

Featured Project
#000000

Projects
#E1DCC9

Learning Journey
#1F150C

Current Focus
#E1DCC9

Contact
#1F150C

Footer
#000000
```

---

# 83. DESKTOP COMPOSITION

Desktop harus memanfaatkan whitespace.

Jangan membuat content terlalu centered secara monoton.

Gunakan:

* asymmetric grid
* large headings
* left aligned text
* technical visual di kanan
* full-width featured project
* alternating layouts

---

# 84. MOBILE COMPOSITION

Mobile harus tetap terasa premium.

Jangan sekadar mengecilkan desktop.

Atur ulang:

* typography
* spacing
* visual order
* cards
* navigation
* architecture diagram

Architecture diagram boleh dibuat horizontal scroll jika terlalu panjang.

---

# 85. INTERACTION DETAILS

Button hover:

```text
translateY(-2px)
```

Card hover:

```text
translateY(-5px)
```

Tag hover:

```text
background → #412D15
```

Navbar:

```text
transparent → #1F150C
```

Link arrow:

```text
→
```

bergerak sedikit ke kanan saat hover.

---

# 86. SCROLL BEHAVIOR

Gunakan:

```css
scroll-behavior: smooth;
```

Pastikan anchor navigation tidak tertutup navbar.

Gunakan scroll margin:

```css
scroll-margin-top: 100px;
```

---

# 87. CURSOR

Jangan menggunakan custom cursor yang terlalu besar.

Gunakan default cursor.

Jika ingin custom interaction:

* sangat subtle
* tidak mengganggu usability
* harus tetap usable di mobile

---

# 88. LOADING STATE

Buat loading sederhana jika dibutuhkan.

Jangan membuat loading screen panjang.

Jika ada initial loading:

```text
PAWAS
```

dengan subtle fade.

Loading harus cepat.

---

# 89. ERROR HANDLING

Jika image gagal load:

* gunakan fallback
* jangan membuat layout rusak

Jika external link belum tersedia:

* gunakan placeholder
* jangan membuat broken link

---

# 90. CODE QUALITY

Kode harus:

* clean
* modular
* readable
* reusable
* maintainable

Jangan membuat satu file dengan ribuan baris jika bisa dipecah.

Gunakan naming convention yang konsisten.

---

# 91. COMPONENT REUSABILITY

Reusable component:

```text
Button
Tag
SectionHeading
ProjectCard
SkillGroup
SocialLink
```

Jangan duplicate markup jika bisa menggunakan component.

---

# 92. FINAL TECHNICAL REQUIREMENTS

Website harus:

* responsive
* accessible
* fast
* semantic
* SEO friendly
* maintainable
* component based
* smooth
* visually consistent

---

# 93. IMPORTANT — DO NOT OVERRIDE THE DESIGN

Jika ada bagian yang tidak dijelaskan:

Pilih design decision yang paling dekat dengan:

> Warm Minimal Developer Portfolio

Jangan otomatis menggunakan:

* gradient
* purple
* blue
* neon
* glassmorphism
* huge shadows
* 3D objects
* random illustrations

---

# 94. IMPORTANT — DO NOT MAKE IT LOOK AI GENERATED

Hindari pola desain:

```text
Huge centered heading
+
three identical cards
+
gradient background
+
random glowing blobs
+
generic developer illustration
```

Gunakan:

* asymmetric layout
* typography
* whitespace
* real project information
* technical diagrams
* subtle visual hierarchy

---

# 95. FINAL VISUAL TARGET

Website harus terasa seperti:

> A personal digital workspace belonging to a young Cloud Computing developer.

Ketika seseorang membuka website, mereka harus langsung memahami:

```text
WHO?
Pawas.

WHAT?
Cloud Computing Student & Developer.

WHAT DOES HE WORK WITH?
Web Development
Cloud
Infrastructure
DevOps
Linux
Docker
CI/CD

WHAT HAS HE BUILT?
Real projects and infrastructure experiments.

WHAT IS HE INTERESTED IN?
Building systems from code to cloud.

HOW TO CONTACT?
GitHub / LinkedIn / Email.
```

---

# 96. FINAL BRAND STATEMENT

Gunakan konsep:

```text
PAWAS

CLOUD
CODE
INFRASTRUCTURE
```

Main tagline:

```text
I build systems,
not just websites.
```

Alternative tagline:

```text
Building the web
from code to cloud.
```

Gunakan salah satu sebagai primary hero headline.

---

# 97. FINAL IMPLEMENTATION INSTRUCTION

Build the complete portfolio website from this specification.

Do NOT simplify the specification into a generic portfolio template.

Do NOT remove major sections.

Do NOT invent personal information.

Do NOT invent work experience.

Do NOT invent achievements.

Do NOT invent statistics.

Do NOT invent project URLs.

Do NOT invent GitHub repositories.

Use placeholders for information that has not been provided.

Prioritize visual quality and consistency.

Before implementation, establish:

1. Color system
2. Typography system
3. Spacing system
4. Component system
5. Responsive system
6. Animation system

Then implement the page.

The final website must feel cohesive from the first viewport to the footer.

---

# 98. FINAL QUALITY CHECKLIST

Before considering the website finished, verify:

## Visual

* [ ] Warm coffee palette is consistent
* [ ] No neon colors
* [ ] No unnecessary gradients
* [ ] No excessive glassmorphism
* [ ] No generic AI aesthetic
* [ ] Typography is strong
* [ ] Spacing is consistent
* [ ] Cards are not repetitive

## Content

* [ ] Pawas identity is clear
* [ ] Cloud Computing identity is clear
* [ ] Projects are clearly presented
* [ ] Skills are grouped
* [ ] No fake experience
* [ ] No fake achievements
* [ ] No fake statistics
* [ ] No fake links

## UX

* [ ] Navbar works
* [ ] Mobile menu works
* [ ] Smooth scrolling works
* [ ] Project filters work
* [ ] Buttons work
* [ ] Hover states work
* [ ] Contact links work when provided
* [ ] No horizontal overflow

## Responsive

* [ ] 320px works
* [ ] 375px works
* [ ] 425px works
* [ ] 768px works
* [ ] 1024px works
* [ ] 1280px works
* [ ] 1440px works
* [ ] 1920px works

## Accessibility

* [ ] Semantic HTML
* [ ] Proper headings
* [ ] Keyboard navigation
* [ ] Focus states
* [ ] Alt text
* [ ] Color contrast
* [ ] Reduced motion

## Performance

* [ ] Fast initial load
* [ ] Optimized assets
* [ ] No unnecessary dependencies
* [ ] No excessive JavaScript
* [ ] Images lazy loaded when appropriate

---

# 99. FINAL RESULT

The final portfolio should be:

```text
MINIMAL
+
WARM
+
TECHNICAL
+
MODERN
+
PERSONAL
+
PROFESSIONAL
```

Color identity:

```text
#000000
#1F150C
#412D15
#E1DCC9
```

Brand identity:

```text
PAWAS
```

Role:

```text
CLOUD COMPUTING STUDENT & DEVELOPER
```

Focus:

```text
CLOUD
CODE
INFRASTRUCTURE
```

Hero:

```text
I BUILD SYSTEMS,
NOT JUST WEBSITES.
```

The website should look like a portfolio that Pawas can genuinely use to showcase his development and Cloud Computing journey.

```
```
