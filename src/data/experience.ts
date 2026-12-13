export interface Entry { role: string; org: string; period: string; points: string[] ; skillTags: string[] }

export const education = {
  school: "IIIT Kottayam",
  degree: "B.Tech, Computer Science & Engineering",
  period: "2024 - 2028",
  note: "CGPA : 8.86",
  coursework : "Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, Compiler Design, Digital Signal Processing" ,
};

export const experience: Entry[] = [
  { role: "Machine Learning Research Intern", org: "Natinal Institute of Technology, Warangal", period: "May 2026 - Jun 2026",
    points: ["Developed VeinFusionNet, a PyTorch-based multi-stream CNN combining CNN, Gabor, and Haar wavelet features for dorsal hand vein identification.",
       "Explored machine learning approaches including SVM and LDA.", 
       "Evaluated cross-dataset recognition performance using EER and AUC."],
      skillTags : ["Pytorch", "Machine Learning" ,"Deep Learning", "Image processing"], },
];
