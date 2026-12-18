/**
 * Employment history. Dates are the confirmed ones (YYYY-MM); `end: null` means present.
 * Responsibilities come from the verified CV. Do not add employers, dates or achievements without evidence.
 */

export type Job = {
  role: string;
  org: string;
  location: string;
  start: string;
  end: string | null;
  summary?: string;
  points: string[];
};

export const experience: Job[] = [
  {
    role: "DevOps Engineer III",
    org: "Polygon Technology",
    location: "Bangladesh",
    start: "2025-09",
    end: null,
    summary: "Production fintech infrastructure, DC/DR, Kubernetes platform and automation for banking clients.",
    points: [
      "Provisioned UAT, DC and DR VM fleets on standalone ESXi with Terraform modules, remote state and Packer-built Debian 12 templates, replacing manual VM builds with repeatable code",
      "Automated host bootstrap and RKE2 cluster setup with Ansible, delivering a UAT Kubernetes platform from inventory to cluster",
      "Designed and deployed the DC and DR infrastructure for a FinTech platform: redundant Cisco routing and switching, FortiGate HA pairs, physical servers on VMware ESXi, and a separate UAT environment",
      "Built out the DR site: Kustomize service manifests, Redis and MinIO front-end configuration, and an operations README",
      "Built the database layer for a FinTech platform: PostgreSQL 16 clusters through ClusterControl, pgpool-II, pgBackRest backups with point-in-time recovery, and DC-to-DR streaming replication",
      "Installed ClusterControl and ran a MySQL 8.4 replication cluster under it, with ProxySQL in front and a Go backup service for MySQL and PostgreSQL",
      "Designed and deployed network operations for DC and DR: syslog, NTP, daily config backups, a Logstash/Kibana pipeline and Zabbix 8.0 over SNMPv3",
      "Moved public HTTPS onto an F5 BIG-IP VE as an L7 proxy with a transparent WAF, through an Ansible role with validate, cutover and one-rule rollback phases",
      "Authored Ansible automation for a banking client's UAT, with preflight, validation, security-audit and rollback playbooks",
      "Built the Kubernetes platform with NGINX ingress, the GPU host for OCR and an air-gapped ELK log stack for a bank's digital onboarding platform, inside its DMZ and internal zones",
      "Built GitHub Actions CI that builds images, pushes them to a registry and updates deployment manifests",
      "Deployed and ran a bank's board-meeting portal behind a DMZ nginx proxy, with a release and rollback runbook",
      "Administered GPU infrastructure: a UAT GPU VM with the NVIDIA runtime, and key-only team access on an NVIDIA DGX server",
      "Implemented OSPF-based routing failover between DC and DR sites, along with IPsec VPN connectivity for secure backup-site communication and disaster recovery",
    ],
  },
  {
    role: "Core Network Engineer (Team Lead – NMC & Tech)",
    org: "STARDUST Telecom Ltd",
    location: "Bangladesh",
    start: "2022-02",
    end: "2025-08",
    points: [
      "Led NMC operations for a core IIG/ISP network, owning backbone availability, fault handling and escalation to upstream providers",
      "Optimized routing with BGP path manipulation (weight, local preference, AS-path prepend) and OSPF tuning on Juniper, Cisco and MikroTik",
      "Operated multi-vendor L2/L3 infrastructure: Juniper MX/QFX, Cisco, MikroTik, Huawei, BDCOM and FS.com",
      "Handled blackhole routing, RTBH, and DDoS monitoring and mitigation; produced daily, weekly and monthly performance reports and kept network drawings current",
      "Monitored the network with MRTG, Nagios, Cacti, Smokeping and WhatsUp Gold, and designed solutions to client requirements",
    ],
  },
  {
    role: "Technical Support Executive",
    org: "Agni Systems Limited",
    location: "Bangladesh",
    start: "2021-04",
    end: "2022-02",
    points: [
      "Designed and implemented Layer 2 and Layer 3 point-to-point and multipoint paths, and IPsec VPNs, for enterprise clients on Cisco and MikroTik",
      "Configured MikroTik bandwidth control (simple queues, PCQ), site blocking and loop prevention",
      "Delivered IPTSP with Elastix and SIP trunking, and ran WiFi site surveys",
    ],
  },
  {
    role: "Support Engineer",
    org: "FastTrack BD NET",
    location: "Bangladesh",
    start: "2018-08",
    end: "2021-03",
    points: [
      "First- and second-level support for routers, switches, OLT and ONU, resolving connectivity faults across multiple POPs",
      "IP maintenance with the upstream IIG; LAN setup and troubleshooting",
    ],
  },
];
