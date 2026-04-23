# AuraFit: AR-Based Posture Correction & Fitness Trainer
## Abstract

### Overview
Poor posture during physical exercise not only reduces the effectiveness of the workout but also significantly increases the risk of long-term musculoskeletal injuries. **AuraFit** is a professional-grade fitness platform that utilizes Augmented Reality (AR) and Computer Vision to provide real-time postural analysis and correction for athletes and fitness enthusiasts.

### Problem Statement
Traditional fitness apps provide instructional videos, but they lack a "feedback loop." A user might follow a video but perform the movement incorrectly without realizing it. Hiring a personal trainer for every session is expensive and not always feasible. There is a need for an automated, low-cost solution that can "see" the user and provide instant, expert-level feedback on their alignment and form.

### The Solution
AuraFit transforms any smartphone or laptop camera into an expert fitness coach. Using a neural pose estimation engine (simulated via our FastAPI backend), the platform tracks key skeletal landmarks in real-time. The AR-inspired dashboard overlays digital markers on the user's video feed, highlighting misalignments in the spine, shoulders, or limbs. When the system detects "Poor" alignment, it provides immediate corrective tips (e.g., "Rotate shoulders backwards"). This real-time feedback loop ensures that users maintain "Optimal" form throughout their set, maximizing muscle engagement and minimizing injury risk. The high-contrast "Cyber-Aerospace" UI is designed to be easily readable from a distance, making it ideal for home gym environments.

### Key Features
1. **Neural Pose Estimation**: Real-time tracking of skeletal alignment and form.
2. **AR Overlay Feedback**: Digital markers that highlight misalignments on the live feed.
3. **Corrective Coaching Feed**: Instant, actionable tips to fix posture during exercise.
4. **Alignment Score**: Quantifies the quality of each set for long-term progress tracking.

### Target Audience
- Home Fitness Enthusiasts
- Physical Therapists & Posture Specialists
- Computer Vision & HealthTech Students (Major Project)
