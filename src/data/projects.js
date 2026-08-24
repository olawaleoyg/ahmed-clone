export const projects = [
  {
    id: 1,
    title: 'PIPE (MLOps Pipeline Platform)',
    description:
      'A company-wide MLOps platform that runs any containerized code on any compute target (Kubernetes, Databricks, or local Docker), fully orchestrated with Dagster and tracked via MLflow.',
    category: 'MLOps',
    techStack: ['Python', 'Dagster', 'Kubernetes', 'MLflow', 'Docker', 'Helm', 'Argo', 'FastAPI', 'PostgreSQL', 'Redis', 'Grafana', 'OpenTelemetry'],
    gradient: 'from-blue-600/20 to-purple-600/20',
  },
  {
    id: 2,
    title: 'BioNBench Validation Platform',
    description:
      'An end-to-end platform that accelerates ML model validation with a dataset registry, a model registry, automated evaluation pipelines, and an interactive leaderboard.',
    category: 'MLOps',
    techStack: ['PIPE', 'Python', 'FastAPI', 'React', 'PostgreSQL', 'Docker', 'Kubernetes', 'MLflow', 'Grafana'],
    gradient: 'from-emerald-600/20 to-blue-600/20',
  },
  {
    id: 3,
    title: 'ELISpot Analysis Platform',
    description:
      'A scalable, AI-powered computer-vision web app for ELISpot assay analysis. Owned its full lifecycle from .NET 5 to .NET 9 and led its strategic migration.',
    category: 'SWE',
    techStack: ['.NET 5 to 9', 'ASP.NET Core', 'Computer Vision', 'Entity Framework', 'SignalR', 'RabbitMQ', 'Docker'],
    gradient: 'from-orange-600/20 to-red-600/20',
  },
  {
    id: 4,
    title: 'Real-Time Analytics Dashboard',
    description:
      'A high-performance, real-time analytics dashboard built with .NET and SignalR, processing thousands of concurrent events with sub-second latency.',
    category: 'SWE',
    techStack: ['.NET 8', 'SignalR', 'React', 'PostgreSQL', 'Redis', 'Docker'],
    gradient: 'from-cyan-600/20 to-blue-600/20',
  },
  {
    id: 5,
    title: 'ML Model Serving Infrastructure',
    description:
      'Scalable model-serving infrastructure using Ray Serve with auto-scaling, A/B testing, canary deployments, and full observability via OpenTelemetry and Grafana.',
    category: 'MLOps',
    techStack: ['Ray Serve', 'Kubernetes', 'Prometheus', 'Grafana', 'OpenTelemetry', 'Helm', 'ArgoCD'],
    gradient: 'from-violet-600/20 to-pink-600/20',
  },
  {
    id: 6,
    title: 'Kubernetes Validation Platform',
    description:
      'A self-service Kubernetes validation platform with GitOps workflows, automated testing, and infrastructure-as-code for development clusters.',
    category: 'DevOps',
    techStack: ['Kubernetes', 'Terraform', 'GitHub Actions', 'ArgoCD', 'Helm', 'Grafana'],
    gradient: 'from-teal-600/20 to-emerald-600/20',
  },
];

export const projectCategories = ['All', 'SWE', 'DevOps', 'MLOps'];
