# Taneem Ahmed · 
[Portfolio ↗](https://taneemahmed2013102.github.io/ahmedaround/)

**MSc Data Science @ TU Dortmund University · iOS Developer · Deep Learning Research**

I am a Computer Science graduate and Data Science master's student interested in building thoughtful software and understanding the ideas behind it. I develop native iOS applications with **Swift, UIKit, SwiftUI and ARKit**, while exploring applied machine learning through research in **computer vision and graph-based learning**.

My research includes CNN autoencoder-based image enhancement for **colour vision deficiency**, as well as experimental approaches to **node classification** using PageRank, Personalized PageRank and Heat Kernel PageRank. I enjoy moving between implementation, mathematical reasoning and experimentation.

**Areas I work in:** iOS engineering · Deep Learning · Computer Vision · Graph Machine Learning · Applied AI

[LinkedIn](https://www.linkedin.com/in/taneem-ahmed-248149215/) · [GitHub repositories](https://github.com/TaneemAhmed2013102?tab=repositories) · [ICPCID](https://icpc.global/ICPCID/5176KYSX0HC8) · [Email](mailto:taneem.ahmed@tu-dortmund.de)

---

## Explore my work

<p align="center">
  <a href="#research"><strong>Research</strong></a> ·
  <a href="#ios-development"><strong>iOS Development</strong></a> ·
  <a href="#other-software-projects"><strong>Software Projects</strong></a> ·
  <a href="#technical-toolkit"><strong>Technical Toolkit</strong></a>
</p>

<details open>
<summary><strong>Research highlights — computer vision and graph machine learning</strong></summary>

### 1. Autoencoder-based image enhancement for colour vision deficiency

**Bachelor's thesis:** *Autoencoder-Based Enhancement of Daltonized Images for Color Vision Deficiency (CVD): A Comparative Study with Glass-Based Correction*

This research investigates whether a CNN-based autoencoder can enhance daltonized images to improve colour information for people with colour vision deficiency. The work compares image enhancement with traditional glass-based correction approaches.

**Research components**
- Daltonization and colour vision deficiency simulation.
- CNN autoencoder-based image enhancement.
- Image quality and perceptual evaluation using **SSIM, MS-SSIM, PSNR and LPIPS**.
- Comparative evaluation against glass-based correction approaches.

The repository documents reported comparisons, including a 22.9% increase in distinct colours against Vino and a 29% improvement in CCI against EnChroma-Cx1. These are project-reported results; see the research documentation for methodology and context.

**Explore:** [Research repository](https://github.com/TaneemAhmed2013102/Daltonization) · [Research documentation (PDF)](https://github.com/TaneemAhmed2013102/Daltonization/blob/main/Research_Documentation.pdf) · [Research Portfolio](https://taneemahmed2013102.github.io/Daltonization/)

### 2. Graph-based node classification

This project explores node classification in citation networks, where each node represents a research paper and edges represent citation links. The notebooks investigate graph propagation and ranking-based approaches for semi-supervised node classification.

**Datasets represented in the project**
- **Cora:** 2,708 nodes, 5,429 edges, 7 classes.
- **CiteSeer:** 3,327 nodes, 4,732 edges, 6 classes.
- **PubMed:** 19,717 nodes, 44,338 edges, 3 classes.

**Methods explored in the notebooks**
- PageRank-based node scoring and propagation.
- Personalized PageRank (PPR)-based feature propagation.
- Heat Kernel PageRank (HKPR), including a heat diffusion approximation associated with Graph Diffusion Convolution (GDC).
- Experiments with an OGC classifier and graph-based embedding updates.

The repository contains separate notebooks for dataset-specific experiments and alternative propagation approaches. It is an experimental research code collection rather than a packaged software library.

**Explore:** [Node Classification repository](https://github.com/TaneemAhmed2013102/Node-Classification)

</details>

---

## iOS development

I build native iOS applications using Swift, UIKit, SwiftUI and ARKit. The projects below represent work across productivity, mobile services, messaging and augmented reality.

<details open>
<summary><strong>Sforza — iOS job-search and application workspace</strong></summary>

**Sforza** is a native iOS application designed to bring important parts of the job-search workflow into one place. It brings together job-application tracking, CV and resume documents, cover letters, and job-posting capture in a structured workspace.

**Project areas**
- **Applications:** organize and track job applications through a dedicated board.
- **CVs and documents:** manage resume content and supporting documents.
- **Cover letters:** create and organize application-specific letters.
- **Job postings:** read and capture job-posting information.
- **Data workflows:** project services include import, export and synchronization components.

**Technologies:** Swift · SwiftUI · SwiftData · Xcode

**Explore:** [Sforza-iOS repository](https://github.com/TaneemAhmed2013102/Sforza-iOS)

</details>

<details>
<summary><strong>Rulery — augmented reality measurement</strong></summary>

An AR measurement app that uses the device camera, ARKit and 3D vector calculations to measure distances between real-world points. It places virtual markers and measurement lines in the camera view.

**Technologies:** Swift · ARKit · 3D vector mathematics

[Open source code and project details](https://github.com/TaneemAhmed2013102/iOS-Swift-App-Development/tree/main/Augmented%20Reality%20Apps/Rulery)
</details>

<details>
<summary><strong>WinkChat — Firebase messaging application</strong></summary>

A UIKit-based messaging application using Firebase Authentication and Cloud Firestore to support user authentication and cloud-stored conversations.

**Technologies:** Swift · UIKit · Firebase Authentication · Cloud Firestore

[Open project](https://github.com/TaneemAhmed2013102/iOS-Swift-App-Development/tree/main/WinkChat)
</details>

<details>
<summary><strong>Clima — location-aware weather application</strong></summary>

A weather application that retrieves local weather using device location and supports searching for a city manually. The project includes dark and light interface modes.

**Technologies:** Swift · UIKit · CoreLocation · URLSession · Codable · OpenWeather API

[Open project](https://github.com/TaneemAhmed2013102/iOS-Swift-App-Development/tree/main/Clima)
</details>

<details>
<summary><strong>Hack404News — Hacker News reader</strong></summary>

A SwiftUI application that retrieves Hacker News content through the Algolia REST API.

**Technologies:** Swift · SwiftUI · Algolia REST API · URLSession · Codable

[Open project](https://github.com/TaneemAhmed2013102/iOS-Swift-App-Development/tree/main/SwiftUI%20Apps/Hack404News)
</details>

<details>
<summary><strong>CatchyMoon — AR scene placement</strong></summary>

An augmented reality project that places a 3D Moon model into the surrounding environment using ARKit, SceneKit, horizontal plane detection and raycasting.

**Technologies:** Swift · ARKit · SceneKit

[Open project](https://github.com/TaneemAhmed2013102/iOS-Swift-App-Development/tree/main/Augmented%20Reality%20Apps/CatchyMoon)
</details>

[Browse all iOS projects](https://github.com/TaneemAhmed2013102/iOS-Swift-App-Development)

---

## Other software projects

- **[ShasthoSeba](https://github.com/TaneemAhmed2013102/ShasthoSeba)** — a hospital management web application built as a software project, with a React frontend and Express/MySQL backend.
- **[BechaKena Scraper](https://github.com/TaneemAhmed2013102/BechaKena_Scraper)** — a web-scraping project with Django and React components.

---

## Technical toolkit

| Area | Technologies and methods |
|---|---|
| iOS development | Swift, UIKit, SwiftUI, SwiftData, ARKit, SceneKit, CoreLocation, Firebase |
| Programming | Python, Swift, C, C++, Java |
| Machine learning | PyTorch, CNNs, autoencoders, image processing |
| Image evaluation | SSIM, MS-SSIM, PSNR, LPIPS |
| Graph learning | Node classification, PageRank, PPR, HKPR, DGL, PyTorch |
| Web and data | React, Express, Django, MySQL, SQL, REST APIs |
| Tools | Xcode, Git, GitHub, CocoaPods, Swift Package Manager, Google Colab |

---

## A little more about me

- 🎓 MSc Data Science student at **TU Dortmund University**.
- 📱 Interested in native iOS engineering and practical mobile applications.
- 🧠 Interested in applied deep/machine learning, computer vision and graph learning.
- 🛠️ I value understanding the reasoning behind an implementation, not just making it work.

---

<p align="center">
  <strong>Thanks for visiting my profile.</strong><br/>
  Feel free to explore the repositories and research notebooks linked above.
</p>
