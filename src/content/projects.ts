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

type ProjectBase = {
  slug: string;
  name: string;
  /** Shorter name for the browser tab and search results, when `name` is long. */
  metaTitle?: string;
  /** One line, used in the NAME line and in listings. */
  summary: string;
  org: string;
  period: string;
  status: { kind: StatusKind; label: string }[];
  /** Highlighted and marked as featured in the home page list. Order follows the `projects` array. */
  featured?: boolean;
  overview: string;
  technologies: string[];
};

/** The standard project page: challenge, solution, ASCII architecture sketch, contribution, outcome. */
export type StandardProject = ProjectBase & {
  caseStudy?: undefined;
  challenge: string;
  solution: string[];
  diagram: { key: DiagramKey; caption: string; description: string };
  contribution: string[];
  outcome: string[];
};

/** Drawn, sanitized architecture diagrams for case studies (components in components/man). */
export type CaseStudyDiagram = "dc-dr" | "onboarding";

/**
 * A long-form case study with its own sections and a drawn architecture diagram.
 * Optional sections are left out of the page when absent: only write the ones the source supports.
 * Keeps personal work (`role.mine`) apart from team work (`role.team`) and the wider project (`role.beyond`).
 */
export type CaseStudy = {
  diagram: CaseStudyDiagram;
  context: string[];
  requirements?: string[];
  challenges?: string[];
  architecture: string[];
  primary?: string[];
  dr?: string[];
  network: string[];
  security?: string[];
  compute: string[];
  ha?: string[];
  role: { mine: string[]; team?: string[]; beyond: string[] };
  stack: { group: string; items: string[] }[];
  outcomes: string[];
};

export type CaseStudyProject = ProjectBase & { caseStudy: CaseStudy };

export type Project = StandardProject | CaseStudyProject;

export const projects: Project[] = [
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
    slug: "zaytoon-dc-dr",
    name: "Zaytoon Paperless Samadhan — FinTech Infrastructure Deployment (DC/DR)",
    metaTitle: "Zaytoon Paperless Samadhan DC/DR Infrastructure",
    summary:
      "Network, firewall, server and virtualization infrastructure for a FinTech platform, across a primary data centre and a disaster-recovery site.",
    org: "Polygon Technology",
    period: "2026",
    featured: true,
    status: [{ kind: "implemented", label: "deployed" }],
    overview:
      "Infrastructure for Zaytoon Fintech's Paperless Samadhan platform, running across a primary data centre (DC) and a disaster-recovery (DR) site. I designed and deployed the infrastructure layer: edge routing, firewalls, switching, physical servers, virtualization and the UAT environment. The application itself was built by the product engineering team.",
    technologies: [
      "FortiGate HA",
      "Cisco routing",
      "Cisco switching",
      "VMware ESXi",
      "GSLB",
      "HSRP",
      "OSPF",
      "BGP",
      "Dell PowerEdge",
      "HPE ProLiant",
    ],
    caseStudy: {
      diagram: "dc-dr",
      context: [
        "Paperless Samadhan is a digital financial services platform: paperless customer onboarding with eKYC, agent and merchant apps, and payment and settlement services.",
        "As a financial service it needs a production site, a disaster-recovery site that can serve the platform when the primary is unavailable, and a UAT environment kept apart from production, with network segmentation suited to financial data.",
      ],
      challenges: [
        "Two sites in different facilities had to operate as one platform, joined by a private inter-site link and each with its own upstream connectivity.",
        "At the primary site, routers, firewalls and switches each needed a redundant pair, cabled so that traffic has a second path through every tier.",
        "Production, UAT and management traffic had to be kept apart, with security zones enforced on the firewalls.",
        "Servers from two hardware vendors had to be installed, connected to both switches and brought into one virtualization layer.",
        "Every link and path had to be validated end to end before the platform went live.",
      ],
      architecture: [
        "Both sites follow the same layered design: edge routing, a firewall HA pair, a redundant switch pair, and physical servers running virtual machines.",
        "GSLB steers client traffic between the sites: the primary DC is priority 1 and the DR site priority 2.",
        "A private L3 link joins the edge routers of the two sites, carried over a primary and a backup circuit.",
        "Each tier is cross-connected to both devices in the next tier, so traffic has a second path through the stack.",
        "UAT runs in the primary DC as a separate segment with its own firewall, server and virtual machines.",
      ],
      primary: [
        "Two Cisco edge routers, primary and secondary, sharing the gateway through HSRP, with upstream connectivity at the colocation facility and the inter-site circuits to the DR site",
        "A FortiGate active-passive HA pair, each firewall cabled to both routers",
        "Two Cisco switches, linked to each other and to both firewalls",
        "Production compute on Dell PowerEdge and HPE ProLiant servers, each cabled to both switches, running the production virtual machines",
        "A separate UAT segment with its own FortiGate, server and virtual machines, reached from the edge over a dedicated link",
      ],
      dr: [
        "A Cisco edge router with redundant upstream links and the inter-site link to the primary DC",
        "A FortiGate active-passive HA pair, cabled to the router and to both switches",
        "Two Cisco switches, cross-connected with the firewalls",
        "DR compute on HPE ProLiant servers, each cabled to both switches, running the DR virtual machines",
        "The same layered design as the primary site, and the priority-2 target in the GSLB design",
      ],
      network: [
        "Configured the edge routers: upstream connectivity, first-hop redundancy (HSRP) at the primary site, and dynamic routing (OSPF) across the inter-site circuits with a preferred and a backup path",
        "Deployed the FortiGate pairs at both sites in active-passive HA, and the security zones on them: DMZ, application, data, management and UAT",
        "Cabled router-to-firewall and firewall-to-switch links as cross-connected pairs, so each device has links to both devices in the next tier",
        "Built the switching layer: a redundant Cisco pair at each site with an inter-switch link, and server ports on both switches",
        "Placed device and server management interfaces in a dedicated management zone, and put the UAT environment behind its own firewall",
      ],
      compute: [
        "Installed the physical servers at both sites (Dell PowerEdge and HPE ProLiant) and connected each one to both switches",
        "Deployed VMware ESXi on the hosts and built the virtual machine infrastructure for production, DR and UAT",
        "Brought up the UAT host and its virtual machines in their own segment",
        "Validated server networking end to end: links to both switches, VM connectivity through the firewall zones, and reachability across the inter-site link",
      ],
      role: {
        mine: [
          "Implemented the primary DC and DR infrastructure",
          "Designed and deployed the network architecture, including primary and DR connectivity",
          "Configured the edge routers and the redundant WAN connectivity",
          "Designed the GSLB traffic steering between the DC and DR sites",
          "Deployed the FortiGate firewalls, their HA configuration and the security segmentation",
          "Built the redundant Cisco switching layer",
          "Deployed the physical servers and integrated them into the network",
          "Set up the virtualization layer and the virtual machine infrastructure",
          "Deployed the UAT infrastructure and network",
          "Validated network and server connectivity end to end, and handled troubleshooting, testing and production readiness",
        ],
        beyond: [
          "The Paperless Samadhan application and its business logic were developed by the product engineering team. This case study covers the infrastructure only.",
          "Platform services on the virtual machines, such as Kubernetes and messaging, were built with the wider team and are outside this case study. The PostgreSQL clusters are covered in database-platform(7).",
        ],
      },
      stack: [
        { group: "Routing", items: ["Cisco IOS XE", "HSRP", "OSPF", "BGP"] },
        { group: "Security", items: ["FortiGate (FortiOS)", "Active-passive HA", "Security zones"] },
        { group: "Switching", items: ["Cisco switches", "Cross-connected uplinks"] },
        { group: "Compute", items: ["Dell PowerEdge", "HPE ProLiant", "VMware ESXi"] },
        { group: "Traffic steering", items: ["GSLB (DC priority 1, DR priority 2)"] },
      ],
      outcomes: [
        "Both sites are deployed with the same layered design: edge routing, firewall HA, redundant switching and virtualized compute.",
        "Firewalls run as active-passive HA pairs, and switch and server links are redundant at both sites.",
        "Production, UAT and management traffic are separated into security zones on the FortiGate pairs.",
        "The sites are joined by a private inter-site link with a backup path, and the GSLB design defines the order of sites: DC first, DR second.",
        "The network was validated end to end before go-live, and the as-built design is documented as a network diagram for operations.",
      ],
    },
  },
  {
    slug: "f5-edge-waf",
    name: "F5 BIG-IP Edge Proxy and WAF",
    summary: "Public HTTPS moved onto an F5 BIG-IP as an L7 proxy with a log-only WAF, built with Ansible and reversible with one router rule.",
    org: "Polygon Technology",
    period: "2026",
    status: [
      { kind: "implemented", label: "implemented" },
      { kind: "planned", label: "WAF blocking: planned" },
    ],
    overview:
      "A temporary move of all public HTTPS traffic from a Traefik reverse proxy to an F5 BIG-IP Virtual Edition on Proxmox, so that a web application firewall could inspect real traffic. TLS terminates on the F5, requests are routed by hostname to the same backends as before, and the WAF runs in transparent (log-only) mode while it is tuned.",
    challenge:
      "Several hundred public hostnames sat behind one Traefik instance with no web application firewall in front of them. Putting a WAF in the path meant terminating TLS in a new place without breaking any of those sites, without changing Traefik, and without making the change hard to undo.",
    solution: [
      "Deployed the BIG-IP VE virtual machine on Proxmox with an Ansible playbook, since the image supports neither cloud-init nor template cloning",
      "Built a WAF baseline policy (F5 Advanced WAF / ASM) in transparent mode: attack signatures, HTTP protocol compliance, method and file-type allow-lists, and policy learning",
      "Wrote an Ansible role with separate extract, build, validate, cutover and rollback phases; the build creates only new F5 objects, so live traffic is untouched until cutover",
      "Extracted routes and certificates from Traefik read-only, then built client-SSL profiles, per-backend pools, a host-to-pool data group and routing iRules on the F5",
      "Kept Traefik as a re-encrypting fallback pool for hosts that rely on its middlewares, path routing or HTTPS backends, so they behave exactly as before",
      "Checked every host against a baseline response matrix before cutover; the cutover is one router forwarding rule, and so is the rollback",
    ],
    diagram: {
      key: "f5-edge-waf",
      caption: "One L7 virtual in front of every public HTTPS host. Traefik stays as the fallback.",
      description:
        "Diagram: public HTTPS clients reach an edge router, where one forwarding rule does both the cutover and the rollback. Traffic goes to an F5 BIG-IP VE L7 virtual that terminates TLS (client-SSL profiles chosen by SNI), runs a transparent WAF (signatures, protocol compliance, allow-lists) and routes by hostname through a data group and an iRule. Most hosts go straight to backend pools over plain HTTP; hosts that need Traefik behaviour go to the unchanged Traefik as a re-encrypting fallback. The WAF is in log-only mode while false positives are tuned; blocking is the next step.",
    },
    technologies: ["F5 BIG-IP LTM", "F5 Advanced WAF (ASM)", "iRules", "iControl REST", "Ansible", "Proxmox VE", "Traefik", "MikroTik RouterOS", "TLS / SNI"],
    contribution: [
      "Design: a new L7 virtual beside the existing path, a router-level cutover, and Traefik kept unchanged as fallback",
      "BIG-IP VE deployment, the WAF baseline policy and the Ansible cutover role",
      "Validation, the cutover itself, and later host additions",
      "WAF event-log audit separating false positives from real attack probes, with the fix list for blocking mode",
      "Runbooks and incident write-ups for the cutover and the WAF",
    ],
    outcome: [
      "Public HTTPS runs through the F5 with TLS termination and host routing, and Traefik is still in place, unchanged, as the fallback.",
      "The WAF sees real traffic. The first audit showed most flagged requests were false positives (CORS preflights, file-type gaps), separated them from genuine remote-code-execution and env-file probes, and produced the fix list for blocking mode.",
      "Two post-change incidents were traced to root cause and written up: ARP disabled on a virtual address, and a backend that auto-banned the F5's SNAT address.",
    ],
  },
  {
    slug: "database-platform",
    name: "Database Platform: PostgreSQL, MySQL and ClusterControl",
    metaTitle: "PostgreSQL, MySQL and ClusterControl",
    summary: "PostgreSQL and MySQL replication clusters under ClusterControl, with HA proxies, backups, point-in-time recovery and DC-to-DR replication.",
    org: "Polygon Technology",
    period: "2026",
    status: [
      { kind: "implemented", label: "implemented" },
      { kind: "planned", label: "DR failover drill: planned" },
    ],
    overview:
      "Database work in two places. For the Zaytoon FinTech platform: PostgreSQL 16 clusters at the DC and DR sites, deployed through ClusterControl, fronted by pgpool-II, backed up with pgBackRest and replicated from DC to DR. For Polygon's on-premises infrastructure: a MySQL 8.4 replication cluster under ClusterControl, ProxySQL in front of it, and one backup service for both MySQL and PostgreSQL.",
    challenge:
      "Each cluster had to survive the loss of a node and be recoverable to a point in time, and it had to be built from code rather than by clicking through a management UI. The fintech data also needed a current copy at the DR site, without tying commit latency to the inter-site link and without any chance of two primaries.",
    solution: [
      "Deployed PostgreSQL 16 streaming-replication clusters at the DC and DR sites with Ansible, driving the ClusterControl controller through its s9s CLI from install to a healthy cluster, plus a guard that re-encrypts the postgres password as SCRAM where ClusterControl leaves it as MD5",
      "Put a pgpool-II pair with watchdog and a floating virtual IP in front of each cluster, so applications use one address and reads are load-balanced",
      "Set up pgBackRest with systemd timers: a daily full and an hourly incremental backup to S3-compatible object storage, a 7-day retention window, and continuous WAL archiving for point-in-time recovery",
      "Rebuilt the DR nodes as asynchronous streaming standbys of the DC primary, with one replication slot per standby and a cap on retained WAL, so a short link outage does not need a rebuild and a long one cannot fill the primary's disk",
      "Kept cross-site promotion manual: fence the DC first, promote at DR, then fail back with pg_rewind once the data has flowed back. ClusterControl's automatic recovery handles node loss within a site only",
      "Installed ClusterControl for Polygon's own infrastructure with an Ansible playbook on the Severalnines role, and ran the MySQL 8.4 GTID cluster under it: rebuilt a replica, upgraded every node in a rolling upgrade (replicas first, primary last) and fixed a binary-log retention of seconds to seven days",
      "Deployed ProxySQL 3.0 with Ansible from templates, with read/write routing that follows each server's read_only flag, so a switchover moves writes without a config change",
      "Built a backup manager in Go: one service that backs up MySQL and PostgreSQL on cron schedules to local disk or MinIO, with a web UI to browse, download, restore and schedule backups and follow live logs",
    ],
    diagram: {
      key: "database-platform",
      caption: "Replicated clusters behind a proxy, backed up for point-in-time recovery. DR promotion is manual.",
      description:
        "Diagram in two parts. Zaytoon FinTech, PostgreSQL 16: applications connect through a pgpool-II pair at each site, with watchdog, a floating virtual IP and read load balancing. At the DC site a primary streams to replicas, deployed and auto-recovered by ClusterControl, and streams WAL asynchronously to standbys at the DR site, which are promoted by hand only. pgBackRest takes a daily full backup, hourly incrementals and a continuous WAL archive to S3-compatible object storage, kept for a 7-day point-in-time recovery window. Polygon on-premises, MySQL 8.4 under ClusterControl: applications connect through ProxySQL, which routes writes by each server's read_only flag, to a primary with GTID replicas. A Go service backs up MySQL and PostgreSQL to local disk or MinIO.",
    },
    technologies: ["PostgreSQL 16", "MySQL 8.4", "ClusterControl", "s9s CLI", "pgpool-II", "pgBackRest", "ProxySQL", "MinIO", "Ansible", "Go", "systemd"],
    contribution: [
      "Design and build of the Zaytoon PostgreSQL clusters, pgpool-II, pgBackRest backups and DC-to-DR replication",
      "The failover and failback procedure for the PostgreSQL sites",
      "ClusterControl installation and operation of the MySQL cluster: replica rebuild, rolling upgrade, retention and disk fixes",
      "ProxySQL deployment and the Go backup manager",
      "Runbooks: health checks, the rolling upgrade, and known ClusterControl issues with their workarounds",
    ],
    outcome: [
      "PostgreSQL at both Zaytoon sites is built from code, with hourly backups and point-in-time recovery anywhere in a 7-day window.",
      "The MySQL cluster runs one version on every node after the rolling upgrade, with replicas in sync throughout, and keeps seven days of binary logs for point-in-time recovery.",
      "Known ClusterControl problems, such as a replica job that reports failure after the replica was built correctly, are written down with their workarounds, so the next rebuild starts from a known procedure.",
      "A DC-to-DR failover drill is planned. Until it runs, cross-site failover is a written procedure, not a tested one.",
    ],
  },
  {
    slug: "banking-onboarding-platform",
    name: "Enterprise Banking Digital Onboarding Infrastructure",
    summary:
      "Zoned infrastructure for a bank's digital customer-onboarding platform: Kubernetes in the DMZ, with GPU OCR and air-gapped logging in the internal zone.",
    org: "Polygon Technology",
    period: "2025–2026",
    status: [
      { kind: "implemented", label: "my parts: implemented" },
      { kind: "contribution", label: "team project" },
    ],
    overview:
      "Infrastructure for a bank's digital customer-onboarding platform. Customers are onboarded from mobile and tablet apps, identity documents are read by OCR, and branch and admin staff work in an admin portal. The platform runs inside the bank's network, split between a public-facing DMZ and an internal zone. The client is not named. This page separates what I built from the team's work and from the overall design.",
    technologies: [
      "Kubernetes",
      "NGINX Ingress",
      "Kustomize",
      "Redis",
      "Docker",
      "NVIDIA GPU",
      "TorchServe",
      "Elasticsearch",
      "Logstash",
      "Kibana",
      "RHEL 9",
      "F5",
    ],
    caseStudy: {
      diagram: "onboarding",
      context: [
        "The bank wanted customer onboarding to run as a digital flow: details captured in a mobile or tablet app, identity documents read by OCR, identity checked through a verification service, and the results reviewed by branch and admin staff.",
        "The platform handles customer identity data, so it runs inside the bank's network under the bank's security zoning. Only the DMZ faces the internet; the AI services, logs, data and the bank's own systems stay in the internal zone.",
      ],
      requirements: [
        "A public entry point for the customer apps, through the bank's DMZ firewall and load balancers",
        "A separate route for branch and admin staff, from inside the bank's network",
        "A container platform for the application tier: the onboarding API, an application CLI service, an OTP service, the admin portal and a Redis cache",
        "GPU compute for OCR, transliteration and model serving, placed in the internal zone",
        "Central log storage in the internal zone that can be installed and rebuilt without internet access",
        "Connections from the application to the bank's object storage, database, SMS and email services and core systems",
      ],
      architecture: [
        "Two security zones: a public-facing DMZ, and an internal zone (MZ) that holds the bank's services",
        "Customer route: mobile and tablet apps → internet → DMZ firewall → F5 load balancers → NGINX ingress → application pods on a Kubernetes cluster in the DMZ",
        "Staff route: branch and admin users inside the bank's network reach the platform through the F5 pair on a separate route",
        "From the cluster, the application calls the GPU VM for OCR and transliteration, sends logs to a log VM, and uses the bank's storage, database, SMS, email and core systems, all in the internal zone",
        "Identity checks go through a separate verification middleware",
      ],
      network: [
        "Zoned layout: only the DMZ is reachable from the internet. Data, logs, AI services and bank systems sit in the internal zone.",
        "Customer and staff traffic take separate routes through the load balancers.",
        "One NGINX ingress controller fronts the application and admin services inside the cluster.",
        "Only an allow-listed set of public endpoints is published.",
      ],
      security: [
        "The DMZ firewall is the only way in from the internet, and it passes customer traffic to the F5 pair.",
        "The F5 load balancers sit between the firewall and the Kubernetes cluster, so the cluster is never the first thing the internet reaches.",
        "Services that store or process customer data (object storage, database, logs and OCR) run in the internal zone, not in the DMZ.",
        "The log stack installs from local packages, so the internal zone needs no internet access to run or rebuild it.",
      ],
      compute: [
        "A Kubernetes cluster in the DMZ runs the application tier, deployed with Kustomize: the onboarding API, the application CLI service, the OTP service, the admin portal and Redis.",
        "A GPU virtual machine in the internal zone runs OCR, transliteration and a TorchServe model server as containers with GPU access.",
        "A log VM in the internal zone runs Elasticsearch, with Logstash and Kibana, installed offline on RHEL 9.",
        "Object storage (S3-compatible) and a MySQL database are part of the bank's services in the internal zone.",
      ],
      ha: [
        "A pair of F5 load balancers sits in front of the cluster, on both the customer and the staff route.",
        "Kubernetes restarts failed application pods and reschedules them automatically.",
        "The log VM can be rebuilt from scripts, with no internet access.",
        "Scope: the source architecture covers a single site. It shows no DR site or failover design, so this page makes no DR claim.",
      ],
      role: {
        mine: [
          "Built the Kubernetes cluster in the DMZ, with its NGINX ingress controller, and run the application workloads on it",
          "Configured the deployment and environment for the application CLI service",
          "Set up the GPU virtual machine that runs OCR, transliteration and the TorchServe model server",
          "Wrote the air-gapped ELK installation for the log VM: scripts to install, start, stop, check and uninstall Elasticsearch, Logstash and Kibana on RHEL 9 without internet access",
        ],
        team: [
          "The Kustomize layout and the manifests for Redis, ingress routes and pod log shipping were written by other engineers on the team.",
          "The container definitions for OCR, transliteration and the model server came from teammates. I provided the GPU host they run on.",
        ],
        beyond: [
          "The DMZ firewall, the F5 pair and the zone design are part of the overall architecture. They are shown here for context and are not my work.",
          "The application code (onboarding API, admin portal, OTP service) and the OCR models were built by the development and AI teams.",
          "Object storage, the database, the SMS and email services, the core banking systems and the identity verification middleware are the bank's existing systems, which the platform connects to.",
        ],
      },
      stack: [
        { group: "Platform", items: ["Kubernetes", "NGINX Ingress", "Kustomize", "Redis"] },
        { group: "AI compute", items: ["GPU VM", "Docker", "TorchServe", "OCR", "Transliteration"] },
        { group: "Logging", items: ["Elasticsearch", "Logstash", "Kibana", "RHEL 9", "Air-gapped install"] },
        { group: "Edge and security", items: ["DMZ firewall", "F5 load balancers", "DMZ / internal zoning"] },
        { group: "Bank services", items: ["S3-compatible storage", "MySQL", "SMS", "Email"] },
      ],
      outcomes: [
        "The application tier runs on Kubernetes in the DMZ, behind the bank's firewall and load balancers, with routes for customers and for staff.",
        "OCR and transliteration run on dedicated GPU compute in the internal zone, apart from the public-facing cluster.",
        "Platform logs are kept in the internal zone, and the log stack can be reinstalled offline from scripts.",
      ],
    },
  },
  {
    slug: "zaytoon-dr-services",
    name: "Zaytoon DC/DR — DR Services, Monitoring and Failover",
    metaTitle: "Zaytoon DR Services and Monitoring",
    summary: "DR site build-out, network operations services, OSPF failover and IPsec VPN connectivity for the Zaytoon FinTech platform's DC and DR sites.",
    org: "Polygon Technology",
    period: "2026",
    status: [
      { kind: "contribution", label: "team contribution" },
      { kind: "planned", label: "automatic takeover: planned" },
    ],
    overview:
      "Services and operations for the Zaytoon FinTech platform, which runs across a primary data centre (DC) and a disaster-recovery site (DR). The network and site build-out are in zaytoon-dc-dr(7); this page covers the DR services, monitoring and failover, work shared across the infrastructure team.",
    challenge:
      "A DR site is only useful if it is built to the same standard as the primary site, can be observed from the same place, and has a written plan for taking over. The DR site needed its VM fleet and services built out, both sites needed shared time, logging and configuration backup, and failover needed a plan that could be reviewed before anything changed.",
    solution: [
      "Provisioned the DR virtual machine fleet with Terraform on standalone ESXi hosts",
      "Wrote Kustomize service manifests for the DR site, with Redis and MinIO front-end configuration",
      "Added central syslog and chrony NTP to the DC and DR baselines",
      "Deployed daily switch and firewall configuration backups and a Logstash/Kibana pipeline for network devices",
      "Deployed Zabbix 8.0 with SNMPv3 polling across both sites",
      "Implemented OSPF-based routing failover between the DC and DR sites, along with IPsec VPN connectivity for secure backup-site communication and disaster recovery",
      "Wrote the automatic DC-to-DR takeover plan as phased changes with manual failback",
    ],
    diagram: {
      key: "zaytoon-dr-services",
      caption: "Two sites joined by OSPF failover and an IPsec VPN, one monitoring and log pipeline. Automatic takeover is planned.",
      description:
        "Diagram: a DC site and a DR site. The DC holds application and data services, network devices, and syslog, NTP and config backup. The DR site holds a Terraform-built VM fleet, Kustomize service manifests, Redis and MinIO front-ends, and a syslog and NTP baseline. The sites are joined by OSPF routing failover and an IPsec VPN, and both feed a shared monitoring and log pipeline (Zabbix over SNMPv3, Logstash to Kibana). Automatic DC-to-DR takeover is marked as planned, not executed.",
    },
    technologies: ["VMware ESXi", "Terraform", "Kustomize", "Kubernetes", "Redis", "MinIO", "rsyslog", "chrony", "Zabbix", "SNMPv3", "Logstash", "Kibana", "FortiGate", "OSPF", "IPsec"],
    contribution: [
      "DR VM fleet and service manifests",
      "Operations README for the running DR site",
      "Central syslog, NTP and configuration backup for both sites",
      "Zabbix monitoring, and FortiGate policy for monitoring and admin access across sites",
      "DR firewall policy items within the existing DMZ/MZ segmentation",
      "OSPF routing failover between the sites and the IPsec backup-site VPN",
      "The automatic takeover change plan (documented, not yet executed)",
    ],
    outcome: [
      "The DR site runs with documented services and an operations guide.",
      "Device logs and configurations from both sites are searchable and recoverable from one place.",
      "OSPF failover and an IPsec VPN connect the two sites for backup-site communication and disaster recovery.",
      "Automatic takeover is written down as a phased change plan with manual failback, so it can be reviewed before it is executed.",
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
    summary: "Core IIG/ISP backbone operations and enterprise network delivery in Bangladesh's ISP sector.",
    org: "STARDUST Telecom · Agni Systems · FastTrack BD NET",
    period: "2018 – 2025",
    status: [{ kind: "operated", label: "production operations" }],
    overview:
      "Work across ISP and IIG networks: first- and second-level support, enterprise connectivity and VPN delivery, and finally leading the network management centre (NMC) for a core IIG/ISP backbone.",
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

export function diagramArt(p: StandardProject): string {
  return diagrams[p.diagram.key];
}
