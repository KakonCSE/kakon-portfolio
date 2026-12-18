/**
 * Public-safe architecture sketches for the project pages.
 * Generic patterns only: no addresses, hostnames, client names, device counts or topology details.
 * Every line is monospace-aligned; edit with a fixed-width editor and keep lines under 76 columns.
 */

export const diagrams = {
  "f5-edge-waf": String.raw`
     public HTTPS clients
              │
              ▼
     ┌─────────────────┐
     │ edge router     │◀── cutover and rollback: one forwarding rule
     └────────┬────────┘
              ▼
┌──────────────────── F5 BIG-IP VE · L7 virtual ─────────────────────┐
│ TLS termination   client-SSL profiles, chosen by SNI               │
│ WAF               transparent: signatures · protocol · allow-lists │
│ host routing      data group (host → pool) + iRule                 │
└─────────────┬─────────────────────────────────────┬────────────────┘
              │ most hosts                          │ hosts that need
              ▼                                     ▼ Traefik behaviour
       ┌────────────────────┐               ┌────────────────────────┐
       │ backend pools      │               │ Traefik, unchanged     │
       │ direct, plain HTTP │               │ re-encrypt fallback    │
       └────────────────────┘               └────────────────────────┘

 WAF in log-only mode while false positives are tuned; blocking is next
`.slice(1, -1),
  "database-platform": String.raw`
 Zaytoon FinTech · PostgreSQL 16
              applications
                   │
                   ▼
     ┌──────────────────────────┐
     │ pgpool-II pair, per site │  watchdog · floating VIP · read balancing
     └─────────────┬────────────┘
                   ▼
┌─────────────── DC site ───────────────┐  async   ┌──── DR site ─────┐
│ primary ──▶ streaming replicas        │───WAL───▶│ standbys         │
│ ClusterControl: deploy · auto-recover │          │ manual promotion │
└───────────────────┬───────────────────┘          └──────────────────┘
                    │ pgBackRest: full daily · incremental hourly · WAL
                    ▼
     S3-compatible object storage · 7-day window · point-in-time recovery

 Polygon on-premises · MySQL 8.4 under ClusterControl
 apps ──▶ ProxySQL ──▶ primary ──GTID──▶ replicas
          routes writes by each server's read_only flag
 backups: a Go service for MySQL and PostgreSQL, to local disk or MinIO
`.slice(1, -1),
  "zaytoon-dr-services": String.raw`
┌─────────── DC site ───────────┐   ┌─────────── DR site ───────────┐
│ application & data services   │   │ VM fleet          (Terraform) │
│ routers, switches, firewalls  │   │ service manifests (Kustomize) │
│ syslog · NTP · config backup  │   │ Redis and MinIO front-ends    │
└───────────────┬───────────────┘   │ syslog · NTP baseline         │
                │                   └───────────────┬───────────────┘
                │          inter-site links         │
                └─────────────────┬─────────────────┘
                                  ▼
              ┌────────────────────────────────────────┐
              │ monitoring and log pipeline            │
              │ Zabbix over SNMPv3 · Logstash → Kibana │
              └────────────────────────────────────────┘

 planned, not executed:  OSPF failover · DC→DR takeover · IPsec backup VPN
`.slice(1, -1),
  "kubernetes-platform": String.raw`
 inventory ──▶ ansible-playbook
                 ├─ users, SSH keys, Debian baseline
                 ├─ Docker, NVIDIA toolkit where needed
                 └─ RKE2 install and cluster bootstrap
                                 │
                                 ▼
┌──────────────────── RKE2 cluster (UAT) ────────────────────┐
│ MetalLB (Helm)   LoadBalancer addresses for services       │
│ ingress-nginx    HTTP routing into workloads               │
│ workloads        images pulled from the container registry │
└────────────────────────────────────────────────────────────┘
`.slice(1, -1),
  "infrastructure-automation": String.raw`
  packer build        terraform apply          ansible-playbook
┌───────────────┐    ┌─────────────────┐    ┌─────────────────────┐
│ Debian 12     │───▶│ VM fleets on    │───▶│ baseline, Docker    │
│ VM template   │    │ standalone ESXi │    │ nginx, MySQL        │
│ + cloud-init  │    │ UAT · DC · DR   │    │ Redis, MinIO, ELK   │
└───────────────┘    └────────┬────────┘    └──────────┬──────────┘
                              │                        │
                        remote state       preflight → apply →
                                           validate → rollback
`.slice(1, -1),
  "ci-cd-gitops": String.raw`
 git push
    │
    ▼
┌────────────────────┐  docker push  ┌────────────────────┐
│ GitHub Actions     │──────────────▶│ container registry │
│ build image        │               └─────────┬──────────┘
└─────────┬──────────┘                         │
          │ commit new image tag               │ pull
          ▼                                    ▼
┌────────────────────┐    applied    ┌────────────────────┐
│ deployment         │──────────────▶│ Kubernetes         │
│ manifests          │               │ workloads          │
└────────────────────┘               └────────────────────┘
`.slice(1, -1),
  "observability": String.raw`
        routers, switches and firewalls  (DC and DR)
            │ syslog          │ SNMPv3          │ config, daily
            ▼                 ▼                 ▼
┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
│ syslog collector │ │ Zabbix 8.0       │ │ Python backup    │
│ chrony NTP       │ │ link weathermap  │ │ collector        │
└────────┬─────────┘ └──────────────────┘ └──────────────────┘
         │ Logstash
         ▼
┌──────────────────────┐
│ Elasticsearch/Kibana │   searchable logs, long-term retention
└──────────────────────┘
`.slice(1, -1),
  "gpu-infrastructure": String.raw`
┌───────────── UAT GPU VM ─────────────┐   ┌──────── NVIDIA DGX ────────┐
│ Docker with NVIDIA container toolkit │   │ team groups                │
│ OCR/eKYC service containers          │   │ key-only SSH access        │
└──────────────────────────────────────┘   └────────────────────────────┘
          ▲ provisioned with Ansible                ▲ managed with Ansible
`.slice(1, -1),
  "network-engineering": String.raw`
               upstream providers
                       │  BGP policy: weight · local-pref · AS-path prepend
                       ▼
        ┌──────────────────────────────┐
        │ core and border routers      │◀── RTBH, blackhole (DDoS)
        └──────────────┬───────────────┘
                       │ OSPF backbone
             ┌─────────┴──────────┐
             ▼                    ▼
     ┌──────────────┐     ┌──────────────────┐
     │ POPs         │     │ enterprise links │
     │ ISP and home │     │ L2/L3 · IPsec    │
     └──────────────┘     └──────────────────┘

 monitored with MRTG · Nagios · Cacti · Smokeping · WhatsUp Gold
`.slice(1, -1),
} as const;

export type DiagramKey = keyof typeof diagrams;
