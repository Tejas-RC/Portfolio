if (typeof AOS !== "undefined") AOS.init();

const projectcards = document.querySelector(".projectcards");

// Update this list to add or edit the projects shown on the Projects page.
const projects = [
  {
    title: "AI-Driven Self-Healing Cloud-Native Platform",
    description:
      "Built User, Order, and Payment microservices with FastAPI, Docker, and Kubernetes. Added Prometheus and Grafana monitoring, Isolation Forest anomaly detection, and automated Kubernetes recovery.",
    technologies: "FastAPI · Docker · Kubernetes · Prometheus · Grafana · Isolation Forest",
    image: "assets/images/project-page/project-card.svg",
    link: "https://github.com/Tejas-RC/AI_Driven_Self_Healing_Cloud_Native_Platform",
    linkLabel: "GitHub",
    linkIcon: "<i class=\"fab fa-github\" aria-hidden=\"true\"></i>",
  },
  {
    title: "GPU-Accelerated Handwritten Digit Recognition",
    description:
      "Trained a PyTorch CNN on MNIST with CUDA. Across 10 runs, GPU execution averaged 9.97 seconds compared with 65.05 seconds on CPU, a 6.53× speedup.",
    technologies: "Python · PyTorch · CNN · MNIST · CUDA",
    image: "assets/images/project-page/project-card.svg",
    link: "https://github.com/Tejas-RC/GPU-Handwritten-Digit-Recognition-CUDA",
    linkLabel: "GitHub",
    linkIcon: "<i class=\"fab fa-github\" aria-hidden=\"true\"></i>",
  },
  {
    title: "Fine-Tuned Vision-Language Model for Mathematics",
    description:
      "Fine-tuned Qwen2-VL-7B-Instruct with supervised fine-tuning and LoRA adapters, using TensorBoard to monitor training metrics.",
    technologies: "PyTorch · Transformers · TRL · PEFT · LoRA · TensorBoard",
    image: "assets/images/project-page/project-card.svg",
    link: "https://huggingface.co/tejasrc/qwen2-7b-Math-reader",
    linkLabel: "Hugging Face",
    linkIcon: "<span class=\"huggingface-icon\" aria-hidden=\"true\">🤗</span>",
  },
];

const showCards = () => {
  if (!projectcards) return;

  projectcards.innerHTML = projects
    .map(({ title, description, technologies, image, link, linkLabel, linkIcon }) => {
      const links = `<a href="${link}" class="project-link" target="_blank" rel="noopener noreferrer" aria-label="Open ${title} on ${linkLabel}">${linkIcon} ${linkLabel}</a>`;

      return `
        <article class="column skill-card card project-card" data-aos="zoom-in-up">
          <div class="project-card-image" style="background-image: url('${image}')" role="img" aria-label="Project illustration"></div>
          <div class="project-card-body">
            <h2 class="project-card-title">${title}</h2>
            <p class="project-card-description">${description}</p>
            <p class="project-card-tech">${technologies}</p>
            ${links ? `<div class="project-card-links">${links}</div>` : ""}
          </div>
        </article>`;
    })
    .join("");
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", showCards);
} else {
  showCards();
}
