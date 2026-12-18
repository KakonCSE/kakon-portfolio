/**
 * Professional practice areas, shown in the SKILLS section in five groups:
 * devops, networking, platform, sysadmin and automation.
 *
 * Only hands-on or operational experience is listed. Planned work is marked as planned.
 */

export type Practice = {
  /** Anchor id, also used for the sub-flag. */
  id: string;
  title: string;
  lead: string;
  points: string[];
  stack: string[];
  /** Optional status note, e.g. for planned work. */
  note?: string;
};

export type Domain = {
  /** Anchor id inside SKILLS; the domain's flag is `--${id}`. */
  id: "devops" | "networking" | "platform" | "sysadmin" | "automation";
  title: string;
  /** Short keyword hint, shown in SYNOPSIS and the command line. */
  hint: string;
  lead: string;
  practices: Practice[];
};

export const domains: Domain[] = [
  {
    id: "devops",
    title: "DevOps",
    hint: "devsecops, ci/cd, observability, fintech",
    lead: "Delivery, security and visibility for production infrastructure, currently for a fintech platform and its banking clients.",
    practices: [
      {
        id: "devsecops",
        title: "DevOps & DevSecOps",
        lead: "Infrastructure changes go out as code with preflight checks, validation and a written rollback path, backed by a runbook and change tracking. Security work stays close to the infrastructure.",
        points: [
          "Security-audit, preflight, validation and rollback playbooks in the Ansible automation for a banking client's UAT",
          "Team-based, key-only SSH access on shared hosts, including an NVIDIA DGX server",
          "FortiGate policy changes for cross-site administrative access and monitoring",
          "A DMZ nginx reverse proxy in front of a containerized application tier, with a release and rollback runbook",
        ],
        stack: ["Ansible", "FortiGate", "nginx", "OpenSSH", "Docker"],
      },
      {
        id: "cicd",
        title: "CI/CD & GitOps",
        lead: "GitHub Actions workflows that build container images, push them to a registry and update the deployment manifests in the same run, keeping delivery manifest-driven.",
        points: [
          "Image build, registry push and manifest update in a single workflow",
          "Self-hosted runners and token-based authentication fallbacks in workflows",
          "Kubernetes ingress, registry and configuration changes for several internal products",
        ],
        stack: ["GitHub Actions", "Docker", "Container registry", "Kustomize", "Kubernetes"],
      },
      {
        id: "observability",
        title: "Monitoring & Observability",
        lead: "Monitoring that covers the network as well as the hosts, so a problem can be followed from an application symptom down to a link or a device.",
        points: [
          "Zabbix 8.0 polling routers, switches and firewalls over SNMPv3 across DC and DR, with a live link-traffic weathermap",
          "Central syslog collectors and chrony NTP in the DC and DR baselines",
          "Daily switch and firewall configuration backups from a Python collector",
          "A Logstash and Kibana pipeline with long-term retention, so device logs and configs are searchable and recoverable",
          "Gatus uptime checks for client and internal endpoints",
          "Earlier, in ISP operations: MRTG, Nagios, Cacti, Smokeping and WhatsUp Gold",
        ],
        stack: ["Zabbix", "SNMPv3", "Elasticsearch", "Logstash", "Kibana", "Filebeat", "rsyslog", "chrony", "Gatus"],
      },
      {
        id: "fintech",
        title: "Production FinTech Infrastructure",
        lead: "UAT, DC and DR environments for a fintech platform and its banking clients: provisioning, service configuration, operations documentation and release management.",
        points: [
          "UAT, DC and DR virtual machine fleets provisioned from code",
          "DR site build-out: service manifests, Redis and MinIO front-end configuration, and an operations README for the running site",
          "Deployment and operation of a bank's board-meeting portal: containerized application tier behind a DMZ proxy, release log and rollback runbook",
        ],
        stack: ["VMware ESXi", "Terraform", "Ansible", "Kubernetes", "PostgreSQL", "MySQL", "Redis", "MinIO", "nginx"],
      },
    ],
  },
  {
    id: "networking",
    title: "Networking",
    hint: "bgp, ospf, firewalls, vpn",
    lead: "ISP and IIG network operations, from first-line support to leading a network management centre, and now network operations for fintech data centres.",
    practices: [
      {
        id: "core-networking",
        title: "Core Networking & Routing",
        lead: "Led NMC operations for a core IIG/ISP network: backbone availability, fault handling and escalation to upstream providers.",
        points: [
          "BGP path manipulation with weight, local preference and AS-path prepend; OSPF tuning",
          "Multi-vendor L2/L3 operations on Juniper MX/QFX, Cisco, MikroTik, Huawei, BDCOM and FS.com",
          "Blackhole routing, RTBH, and DDoS monitoring and mitigation",
          "Daily, weekly and monthly performance reporting; network drawings and documentation kept current",
        ],
        stack: ["BGP", "OSPF", "Junos", "Cisco IOS", "MikroTik RouterOS", "VLAN", "STP/RSTP/MSTP"],
      },
      {
        id: "network-security",
        title: "Network Security",
        lead: "Segmentation, firewall policy and encrypted transport for enterprise clients and production sites.",
        points: [
          "F5 BIG-IP in front of public HTTPS: TLS termination, host-routing iRules and a transparent-mode WAF (Advanced WAF / ASM)",
          "FortiGate policy changes for cross-site administrative access and monitoring in DC and DR",
          "DR firewall policy items within an existing DMZ/MZ segmentation",
          "IPsec site-to-site VPNs and L2/L3 point-to-point and multipoint paths for enterprise clients on Cisco and MikroTik",
          "MikroTik bandwidth control (simple queues, PCQ), site blocking and loop prevention",
        ],
        stack: ["F5 BIG-IP", "FortiGate", "IPsec", "ACLs", "MikroTik", "Cisco"],
      },
      {
        id: "dc-dr-resilience",
        title: "DC-DR Network Resilience",
        lead: "Routing failover and encrypted connectivity between the DC and DR sites, for backup-site communication and disaster recovery.",
        points: [
          "OSPF-based routing failover between the DC and DR sites",
          "IPsec backup-site VPN on strongSwan, for secure backup-site communication and disaster recovery",
          "Automatic DC-to-DR takeover (planned): written as a phased change plan with manual failback, not yet executed",
        ],
        stack: ["OSPF", "IPsec", "strongSwan"],
      },
    ],
  },
  {
    id: "platform",
    title: "Platform engineering",
    hint: "kubernetes, rke2, gpu",
    lead: "Kubernetes and GPU platforms on self-managed infrastructure, built from inventory to running cluster with code.",
    practices: [
      {
        id: "kubernetes",
        title: "Kubernetes & Cloud-Native Infrastructure",
        lead: "A UAT Kubernetes platform delivered from Ansible inventory to running cluster, plus Kustomize-based service manifests for a DR site.",
        points: [
          "RKE2 cluster setup automated with Ansible",
          "MetalLB installed with Helm for LoadBalancer services on self-managed hosts",
          "Ingress, ConfigMap and registry configuration for internal products",
          "Kustomize service manifests for the DR site",
        ],
        stack: ["Kubernetes", "RKE2", "MetalLB", "Helm", "ingress-nginx", "Kustomize", "Docker"],
      },
      {
        id: "gpu",
        title: "AI/GPU Infrastructure",
        lead: "GPU capacity for an OCR/eKYC service and controlled, shared access to an NVIDIA DGX server.",
        points: [
          "UAT GPU virtual machine with Docker and the NVIDIA container toolkit, provisioned with Ansible",
          "Team-based, key-only access management on an NVIDIA DGX server, automated with Ansible",
        ],
        stack: ["NVIDIA Container Toolkit", "Docker", "Ansible", "NVIDIA DGX"],
      },
      {
        id: "data-services",
        title: "Databases & Data Services",
        lead: "Replicated databases and other stateful services, deployed and run through code, with backups that can restore to a point in time.",
        points: [
          "PostgreSQL 16 clusters deployed with Ansible through ClusterControl, behind pgpool-II, with pgBackRest backups and DC-to-DR streaming replication",
          "A MySQL 8.4 GTID replication cluster run under ClusterControl, with ProxySQL routing reads and writes",
          "A Go backup service for MySQL and PostgreSQL, with a web UI for restores and schedules",
          "MySQL, Redis and MinIO Ansible roles for a banking client's UAT",
          "Redis and MinIO front-end configuration at the DR site",
          "A Kafka management console (Conduktor) deployed with an Ansible playbook",
        ],
        stack: ["PostgreSQL", "MySQL", "ClusterControl", "pgpool-II", "ProxySQL", "pgBackRest", "Redis", "MinIO", "Kafka"],
      },
    ],
  },
  {
    id: "sysadmin",
    title: "System administration",
    hint: "linux, esxi, systemd",
    lead: "Linux administration from the base image up: templates, baselines, services and access.",
    practices: [
      {
        id: "linux",
        title: "Linux System Administration",
        lead: "Debian and Ubuntu hosts built from Packer templates and brought to a known baseline with Ansible. Red Hat Enterprise Linux administration, certified through RHCSA.",
        points: [
          "Debian 12 baseline: users, SSH access, time sync and logging",
          "systemd services, chrony NTP and rsyslog forwarding to central collectors",
          "RHEL and AlmaLinux administration",
        ],
        stack: ["Debian", "Ubuntu", "RHEL", "AlmaLinux", "systemd", "rsyslog", "chrony", "OpenSSH", "Bash"],
      },
      {
        id: "virtualization",
        title: "Virtualization",
        lead: "Standalone VMware ESXi hosts managed as code.",
        points: [
          "VM fleets for UAT, DC and DR provisioned with Terraform",
          "Packer-built Debian 12 templates, with cloud-init fixes for template self-healing and networking",
        ],
        stack: ["VMware ESXi", "Terraform", "Packer", "cloud-init"],
      },
    ],
  },
  {
    id: "automation",
    title: "Automation",
    hint: "terraform, packer, ansible",
    lead: "Terraform and Packer build the machines, Ansible configures them, and small Python and Bash tools cover the gaps.",
    practices: [
      {
        id: "iac",
        title: "Infrastructure as Code",
        lead: "Environments described in code and reviewed like code.",
        points: [
          "Terraform modules for standalone ESXi, with remote state and separate UAT, DC and DR environments",
          "Packer Debian 12 templates; cloud-init for first-boot configuration",
        ],
        stack: ["Terraform", "Packer", "cloud-init"],
      },
      {
        id: "configuration-management",
        title: "Configuration Management",
        lead: "Ansible projects that take a host from bare install to a configured, validated state.",
        points: [
          "Roles for a common baseline, Docker, nginx, MySQL, Redis, MinIO and ELK",
          "Preflight, validation, security-audit and rollback playbooks, with a runbook and change tracking",
          "Host bootstrap: users and SSH access, Debian baseline, Docker with the NVIDIA toolkit, RKE2 and MetalLB",
        ],
        stack: ["Ansible", "Jinja2", "YAML"],
      },
      {
        id: "scripting",
        title: "Scripting",
        lead: "Small tools where a playbook is not the right shape.",
        points: [
          "Python collector for daily switch and firewall configuration backups",
          "Python sync for Zabbix network maps",
          "Bash for host and operations tasks",
        ],
        stack: ["Python", "Bash"],
      },
    ],
  },
];
