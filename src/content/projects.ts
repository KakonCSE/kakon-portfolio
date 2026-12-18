import { diagrams, type DiagramKey } from "./diagrams";

/**
 * Project case studies.
 *
 * Rules for this file:
 * - Generalised descriptions only. No client or bank names, IP addresses, hostnames,
 *   internal domains, repository URLs, credentials or device counts.
 * - No invented metrics. Outcomes are qualitative and come from the CV.
 * - Planned work is labelled as planned and never described as executed.
 */

export type StatusKind = "implemented" | "contribution" | "planned" | "operated";

export type Project = {
  slug: string;
  name: string;
  /** One line, used in the NAME line and in listings. */
  summary: string;
  org: string;
  period: string;
  status: { kind: StatusKind; label: string }[];
  overview: string;
  challenge: string;
  solution: string[];
  diagram: { key: DiagramKey; caption: string; description: string };
  technologies: string[];
  contribution: string[];
  outcome: string[];
};

export const projects: Project[] = [
  {
    slug: "banking-dc-dr",
    name: "Banking DC/DR Infrastructure",
    summary: "DR site build-out, network operations services and failover planning for a banking platform's data centres.",
    org: "Polygon Technology",
    period: "2026",
    status: [
      { kind: "contribution", label: "team contribution" },
      { kind: "planned", label: "failover: planned" },
    ],
    overview:
      "Infrastructure for a banking platform that runs across a primary data centre (DC) and a disaster-recovery site (DR). The work was shared across an infrastructure team. This page covers my part of it.",
    challenge:
      "A DR site is only useful if it is built to the same standard as the primary site, can be observed from the same place, and has a written plan for taking over. The DR site needed its VM fleet and services built out, both sites needed shared time, logging and configuration backup, and failover needed a plan that could be reviewed before anything changed.",
    solution: [
      "Provisioned the DR virtual machine fleet with Terraform on standalone ESXi hosts",
      "Wrote Kustomize service manifests for the DR site, with Redis and MinIO front-end configuration",
      "Added central syslog and chrony NTP to the DC and DR baselines",
      "Deployed daily switch and firewall configuration backups and a Logstash/Kibana pipeline for network devices",
      "Deployed Zabbix 8.0 with SNMPv3 polling across both sites",
      "Wrote the DC-DR OSPF failover, automatic takeover and IPsec backup-site VPN plans as phased changes with manual failback",
    ],
    diagram: {
      key: "banking-dc-dr",
      caption: "Two sites, one monitoring and log pipeline. Failover paths are documented plans.",
      description:
        "Diagram: a DC site and a DR site. The DC holds application and data services, network devices, and syslog, NTP and config backup. The DR site holds a Terraform-built VM fleet, Kustomize service manifests, Redis and MinIO front-ends, and a syslog and NTP baseline. Both sites feed a shared monitoring and log pipeline (Zabbix over SNMPv3, Logstash to Kibana). OSPF failover, DC-to-DR takeover and an IPsec backup VPN are marked as planned, not executed.",
    },
    technologies: ["VMware ESXi", "Terraform", "Kustomize", "Kubernetes", "Redis", "MinIO", "rsyslog", "chrony", "Zabbix", "SNMPv3", "Logstash", "Kibana", "FortiGate", "OSPF", "IPsec"],
    contribution: [
      "DR VM fleet and service manifests",
      "Operations README for the running DR site",
      "Central syslog, NTP and configuration backup for both sites",
      "Zabbix monitoring, and FortiGate policy for monitoring and admin access across sites",
      "DR firewall policy items within the existing DMZ/MZ segmentation",
      "Failover and backup-VPN change plans (documented, not yet executed)",
    ],
    outcome: [
      "The DR site runs with documented services and an operations guide.",
      "Device logs and configurations from both sites are searchable and recoverable from one place.",
      "Failover is written down as phased change plans with manual failback, so it can be reviewed before it is executed.",
    ],
  },
  {
    slug: "kubernetes-platform",
    name: "Kubernetes Platform Engineering",
    summary: "A UAT Kubernetes platform on self-managed hosts, built from Ansible inventory to a running RKE2 cluster.",
    org: "Polygon Technology",
    period: "2026",
    status: [{ kind: "implemented", label: "implemented" }],
    overview: "A Kubernetes platform for UAT workloads on self-managed virtual machines, reproducible from an inventory file.",
    challenge:
      "Self-managed hosts come without a cloud load balancer or a managed control plane. The cluster, its networking add-ons and the host baseline underneath all had to be repeatable rather than hand-built.",
    solution: [
      "Ansible playbooks for users, SSH access and a Debian baseline on every node",
      "Docker with the NVIDIA toolkit on hosts that run GPU workloads",
      "RKE2 installation and cluster bootstrap driven from inventory",
      "MetalLB installed with Helm to provide LoadBalancer services without a cloud provider",
      "Ingress, ConfigMap and registry configuration for internal products",
    ],
    diagram: {
      key: "kubernetes-platform",
      caption: "From inventory to cluster in one Ansible run.",
      description:
        "Diagram: an inventory feeds ansible-playbook, which sets up users, SSH keys and a Debian baseline, installs Docker and the NVIDIA toolkit where needed, and installs and bootstraps RKE2. The result is an RKE2 UAT cluster with MetalLB (installed with Helm) for LoadBalancer addresses, ingress-nginx for HTTP routing, and workloads pulling images from a container registry.",
    },
    technologies: ["Kubernetes", "RKE2", "Ansible", "Helm", "MetalLB", "ingress-nginx", "Kustomize", "Docker", "Debian 12"],
    contribution: [
      "Wrote the Ansible automation from host bootstrap to running cluster",
      "Installed and configured MetalLB",
      "Supported ingress, registry and configuration changes for several internal products",
    ],
    outcome: [
      "A working UAT Kubernetes platform that can be rebuilt from inventory to cluster.",
      "Every node goes through the same baseline, so nodes stay consistent.",
    ],
  },
  {
    slug: "infrastructure-automation",
    name: "Infrastructure Automation",
    summary: "Terraform, Packer and Ansible for repeatable UAT, DC and DR environments, plus a complete Ansible project for a banking client's UAT.",
    org: "Polygon Technology",
    period: "2026",
    status: [{ kind: "implemented", label: "implemented" }],
    overview:
      "Two related pieces of work: provisioning VM fleets as code across three environments, and an Ansible project that takes a banking client's UAT hosts to a configured, validated state.",
    challenge:
      "Building virtual machines by hand on standalone ESXi hosts is slow and hard to keep consistent across UAT, DC and DR. Configuration changes for a banking client also needed checks before and after, and a way back.",
    solution: [
      "Terraform modules and per-environment layouts for standalone ESXi, with remote state",
      "Packer-built Debian 12 templates, with cloud-init fixes for template self-healing and networking",
      "Ansible roles for a common baseline, Docker, nginx, MySQL, Redis, MinIO and ELK",
      "Preflight, validation, security-audit and rollback playbooks around every change",
      "A runbook and change tracking kept alongside the code",
    ],
    diagram: {
      key: "infrastructure-automation",
      caption: "Template, then fleet, then configuration, each step as code.",
      description:
        "Diagram: packer build produces a Debian 12 VM template with cloud-init. terraform apply turns it into VM fleets on standalone ESXi for UAT, DC and DR, with remote state. ansible-playbook then applies the baseline, Docker, nginx, MySQL, Redis, MinIO and ELK, wrapped in preflight, apply, validate and rollback steps.",
    },
    technologies: ["Terraform", "Packer", "cloud-init", "Ansible", "Jinja2", "VMware ESXi", "Debian 12", "Docker", "nginx", "MySQL", "Redis", "MinIO", "ELK"],
    contribution: [
      "Authored the Terraform ESXi modules, environment layouts and Packer template",
      "Authored the banking UAT Ansible project end to end",
    ],
    outcome: [
      "Manual VM builds were replaced with repeatable, reviewable code.",
      "UAT changes for the banking client follow one pattern: check, apply, validate, and roll back if needed.",
    ],
  },
  {
    slug: "ci-cd-gitops",
    name: "CI/CD & GitOps Delivery",
    summary: "GitHub Actions pipelines that build container images, push them to a registry and update deployment manifests.",
    org: "Polygon Technology",
    period: "2026",
    status: [{ kind: "implemented", label: "implemented" }],
    overview: "Continuous integration for internal products that ends in a manifest update rather than a manual deploy step.",
    challenge:
      "Building images, pushing them and editing manifests by hand is slow and easy to get out of step. The image tag in the registry and the tag in the manifests need to move together.",
    solution: [
      "Workflows that build a container image on each change",
      "Push to a container registry",
      "Update the deployment manifests with the new image tag in the same workflow",
      "Self-hosted runners and token-based authentication fallbacks where needed",
    ],
    diagram: {
      key: "ci-cd-gitops",
      caption: "The registry and the manifests are updated by the same workflow run.",
      description:
        "Diagram: a git push triggers GitHub Actions, which builds an image and pushes it to a container registry, then commits the new image tag to the deployment manifests. The manifests are applied to Kubernetes, and the workloads pull the image from the registry.",
    },
    technologies: ["GitHub Actions", "Docker", "Container registry", "Kustomize", "Kubernetes"],
    contribution: [
      "Wrote the CI workflows across two product repositories",
      "Supported the Kubernetes ingress, registry and configuration changes around them",
    ],
    outcome: ["Image builds and manifest updates are automated and move together, so deployments are driven by the manifests."],
  },
  {
    slug: "observability",
    name: "Monitoring & Observability",
    summary: "Network operations stack for DC and DR: central syslog and NTP, configuration backups, a Logstash/Kibana pipeline and Zabbix over SNMPv3.",
    org: "Polygon Technology",
    period: "2026",
    status: [{ kind: "implemented", label: "implemented" }],
    overview:
      "Visibility for the network layer of a two-site environment: what the devices are logging, how loaded the links are, and what each device's configuration was yesterday.",
    challenge:
      "Device logs and configurations spread across routers, switches and firewalls at two sites are hard to investigate and recover one device at a time. Link usage also needed to be visible at a glance.",
    solution: [
      "Syslog collectors and chrony NTP, so every device logs to the same place with the same clock",
      "A Python collector that backs up switch and firewall configurations daily",
      "A Logstash pipeline into Kibana with long-term retention",
      "Zabbix 8.0 polling routers, switches and firewalls over SNMPv3, with a live link-traffic weathermap",
      "FortiGate policy for monitoring and admin access across sites",
      "Gatus uptime checks for client and internal endpoints",
    ],
    diagram: {
      key: "observability",
      caption: "Three feeds from the same devices: logs, metrics and configuration.",
      description:
        "Diagram: routers, switches and firewalls in DC and DR send syslog to a syslog collector with chrony NTP, are polled over SNMPv3 by Zabbix 8.0 with a link weathermap, and have their configuration collected daily by a Python backup collector. Logs flow through Logstash into Elasticsearch and Kibana for searchable, long-term retention.",
    },
    technologies: ["Zabbix 8.0", "SNMPv3", "rsyslog", "chrony", "Python", "Logstash", "Elasticsearch", "Kibana", "Filebeat", "Gatus"],
    contribution: [
      "Designed and deployed the stack for both sites",
      "Wrote the configuration-backup collector and the Zabbix map sync in Python",
    ],
    outcome: [
      "Device logs and configurations are searchable and recoverable from one place.",
      "Link utilisation is visible on a live map.",
    ],
  },
  {
    slug: "gpu-infrastructure",
    name: "NVIDIA GPU Infrastructure",
    summary: "A GPU-enabled UAT environment for an OCR/eKYC service, and managed access to an NVIDIA DGX server.",
    org: "Polygon Technology",
    period: "2026",
    status: [{ kind: "implemented", label: "implemented" }],
    overview: "GPU infrastructure for a fintech eKYC workflow, and for a DGX system shared between teams.",
    challenge:
      "GPU containers need the NVIDIA runtime on the host, and a shared DGX server needs access that is controlled per team without sharing passwords.",
    solution: [
      "A UAT GPU virtual machine with Docker and the NVIDIA container toolkit, provisioned with Ansible",
      "Containers for the OCR/eKYC service running on that host",
      "Ansible-managed groups and key-only SSH access on the DGX server",
    ],
    diagram: {
      key: "gpu-infrastructure",
      caption: "Both hosts are configured from code.",
      description:
        "Diagram: a UAT GPU VM running Docker with the NVIDIA container toolkit and the OCR/eKYC service containers, provisioned with Ansible. Next to it, an NVIDIA DGX server with team groups and key-only SSH access, managed with Ansible.",
    },
    technologies: ["NVIDIA Container Toolkit", "Docker", "Ansible", "NVIDIA DGX", "OpenSSH", "Debian"],
    contribution: ["Provisioned the GPU VM and its container runtime", "Automated DGX group and access management"],
    outcome: [
      "The eKYC service's GPU environment can be rebuilt from code.",
      "DGX access is granted per team and is key-only.",
    ],
  },
  {
    slug: "network-engineering",
    name: "Network Infrastructure Engineering",
    summary: "Core IIG/ISP backbone operations and enterprise network delivery, across seven years in Bangladesh's ISP sector.",
    org: "STARDUST Telecom · Agni Systems · FastTrack BD NET",
    period: "2018 – 2025",
    status: [{ kind: "operated", label: "production operations" }],
    overview:
      "Seven years in ISP and IIG networks: first- and second-level support, enterprise connectivity and VPN delivery, and finally leading the network management centre (NMC) for a core IIG/ISP backbone.",
    challenge:
      "A core backbone has to stay up while it carries traffic for downstream ISPs and enterprises, through link faults, upstream problems and DDoS attacks.",
    solution: [
      "BGP path manipulation (weight, local preference, AS-path prepend) and OSPF tuning",
      "Blackhole routing and RTBH for DDoS mitigation",
      "Multi-vendor L2/L3 operations: Juniper MX/QFX, Cisco, MikroTik, Huawei, BDCOM, FS.com",
      "Monitoring with MRTG, Nagios, Cacti, Smokeping and WhatsUp Gold",
      "Enterprise delivery: L2/L3 point-to-point and multipoint paths, IPsec VPNs, MikroTik queues and PCQ",
    ],
    diagram: {
      key: "network-engineering",
      caption: "A generic ISP backbone, not a specific network.",
      description:
        "Diagram: upstream providers connect to core and border routers through BGP policy (weight, local preference, AS-path prepend). RTBH and blackhole routing are applied at the core for DDoS. An OSPF backbone connects to POPs serving ISP and home users and to enterprise links using L2/L3 paths and IPsec. Monitoring uses MRTG, Nagios, Cacti, Smokeping and WhatsUp Gold.",
    },
    technologies: ["BGP", "OSPF", "Junos", "Cisco IOS", "MikroTik RouterOS", "Huawei", "IPsec", "VLAN", "MRTG", "Nagios", "Cacti", "Smokeping"],
    contribution: [
      "Team lead for NMC and technical operations at STARDUST Telecom (2022 – 2025)",
      "Enterprise network design and implementation at Agni Systems (2021 – 2022)",
      "Router, switch, OLT and ONU support across multiple POPs at FastTrack BD NET (2018 – 2021)",
    ],
    outcome: [
      "Owned backbone availability, fault handling and upstream escalation as NMC team lead.",
      "Kept network drawings, documentation and daily, weekly and monthly performance reports current.",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function diagramArt(p: Project): string {
  return diagrams[p.diagram.key];
}
