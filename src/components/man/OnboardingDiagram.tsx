/**
 * Public, sanitized architecture for the banking-onboarding-platform case study.
 *
 * Drawn from the project's solution diagram, with everything identifying taken out: no bank
 * name, domains, hostnames, addresses, network segments, firewall rules or names of the bank's
 * internal systems. Same visual language as DcDrDiagram: one portrait SVG per zone, side by
 * side on wide screens and stacked on narrow ones. The facing gutters carry the links that
 * cross between zones.
 */

const W = 340;
const NODE_W = 120;
const NODE_H = 36;

function Node({ x, y, title, sub }: { x: number; y: number; title: string; sub: string }) {
  return (
    <g>
      <rect className="dd-node" x={x - NODE_W / 2} y={y - NODE_H / 2} width={NODE_W} height={NODE_H} rx={4} />
      <text className="dd-t1" x={x} y={y - 3} textAnchor="middle">
        {title}
      </text>
      <text className="dd-t2" x={x} y={y + 11} textAnchor="middle">
        {sub}
      </text>
    </g>
  );
}

function Tile({ x, y, w, label }: { x: number; y: number; w: number; label: string }) {
  return (
    <g>
      <rect className="dd-vm" x={x} y={y} width={w} height={24} rx={2} />
      <text className="dd-vm-t" x={x + w / 2} y={y + 15.5} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

function Line({ x1, y1, x2, y2, kind = "data" }: { x1: number; y1: number; x2: number; y2: number; kind?: "data" | "ha" | "site" }) {
  return <line className={`dd-ln dd-ln-${kind}`} x1={x1} y1={y1} x2={x2} y2={y2} />;
}

/** DMZ: content in x 18–282; the right gutter carries links into the internal zone. */
function DmzSvg() {
  const H = 410;
  const MID = 150;
  const LEFT = 78;
  const RIGHT = 222;
  const Y = { cloud: 26, fw: 100, lb: 182, cluster: 232, ingress: 274, pods: 314 };
  const podsRow2 = Y.pods + 36;
  return (
    <svg className="dd-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="ob-dmz-title ob-dmz-desc">
      <title id="ob-dmz-title">DMZ</title>
      <desc id="ob-dmz-desc">
        Customers on mobile and tablet apps reach the platform over the internet. Traffic passes the DMZ firewall, then
        a pair of F5 load balancers: one route for customers, one for bank staff coming from the internal zone. Both
        routes end at the NGINX ingress controller of a Kubernetes cluster in the DMZ, which runs the application
        backend, an application CLI service, an OTP service, the admin portal and Redis. The cluster connects onward
        to the internal zone.
      </desc>

      {/* internet */}
      <rect className="dd-cloud" x={MID - 115} y={Y.cloud - 14} width={230} height={28} rx={14} />
      <text className="dd-t2 dd-t2-hi" x={MID} y={Y.cloud + 4} textAnchor="middle">
        internet · mobile &amp; tablet apps
      </text>
      <Line x1={MID} y1={Y.cloud + 14} x2={MID} y2={Y.fw - NODE_H / 2} />

      <Node x={MID} y={Y.fw} title="firewall" sub="DMZ perimeter" />

      {/* F5 pair: customer route from the firewall, staff route from the internal zone */}
      <Line x1={MID - 20} y1={Y.fw + NODE_H / 2} x2={LEFT} y2={Y.lb - NODE_H / 2} />
      <Line kind="ha" x1={LEFT + NODE_W / 2} y1={Y.lb} x2={RIGHT - NODE_W / 2} y2={Y.lb} />
      <text className="dd-lbl" x={MID} y={Y.lb - 24} textAnchor="middle">
        pair
      </text>
      <Node x={LEFT} y={Y.lb} title="load balancer" sub="F5 · customers" />
      <Node x={RIGHT} y={Y.lb} title="load balancer" sub="F5 · staff" />
      <Line kind="site" x1={RIGHT + NODE_W / 2} y1={Y.lb} x2={W} y2={Y.lb} />
      <text className="dd-lbl dd-lbl-site" x={W - 29} y={Y.lb - 7} textAnchor="middle">
        staff
      </text>

      {/* cluster */}
      <rect className="dd-compute" x={18} y={Y.cluster} width={264} height={H - Y.cluster - 14} rx={6} />
      <text className="dd-t2" x={30} y={H - 22}>
        Kubernetes cluster
      </text>
      <Line x1={LEFT} y1={Y.lb + NODE_H / 2} x2={MID - 20} y2={Y.ingress - NODE_H / 2} />
      <Line x1={RIGHT} y1={Y.lb + NODE_H / 2} x2={MID + 20} y2={Y.ingress - NODE_H / 2} />
      <Node x={MID} y={Y.ingress} title="ingress" sub="NGINX controller" />
      <Line x1={MID} y1={Y.ingress + NODE_H / 2} x2={MID} y2={Y.pods} />
      <Tile x={32} y={Y.pods} w={74} label="backend" />
      <Tile x={113} y={Y.pods} w={74} label="app CLI" />
      <Tile x={194} y={Y.pods} w={74} label="OTP" />
      <Tile x={55} y={podsRow2} w={92} label="admin portal" />
      <Tile x={153} y={podsRow2} w={92} label="Redis" />

      {/* onward to the internal zone */}
      <Line kind="site" x1={282} y1={Y.pods + 30} x2={W} y2={Y.pods + 30} />
      <text className="dd-lbl dd-lbl-site" x={W - 29} y={Y.pods + 22} textAnchor="middle">
        to MZ
      </text>
    </svg>
  );
}

/** Internal zone: content in x 60–320; the left gutter carries links from the DMZ. */
function InternalSvg() {
  const H = 450;
  const X = 60;
  const BOX_W = 260;
  const C1 = 72;
  const C2 = 193;
  const TILE_W = 115;
  const Y = { staff: 36, gpu: 82, log: 222, bank: 290 };
  const stub = (y: number, label?: string) => (
    <>
      <Line kind="site" x1={0} y1={y} x2={X} y2={y} />
      {label ? (
        <text className="dd-lbl dd-lbl-site" x={X / 2} y={y - 7} textAnchor="middle">
          {label}
        </text>
      ) : null}
    </>
  );
  return (
    <svg className="dd-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="ob-mz-title ob-mz-desc">
      <title id="ob-mz-title">Internal zone</title>
      <desc id="ob-mz-desc">
        Branch and admin staff inside the bank&apos;s network reach the platform through the F5 staff route. The
        internal zone holds a GPU virtual machine running OCR and transliteration containers that both use a
        TorchServe model server; a log VM running Elasticsearch, Logstash and Kibana, installed offline; and the
        bank&apos;s services: object storage, a database, SMS and email gateways, and core and back-office systems.
        The application cluster in the DMZ connects to all three.
      </desc>

      {/* staff */}
      <Line kind="site" x1={0} y1={Y.staff} x2={190 - NODE_W / 2} y2={Y.staff} />
      <text className="dd-lbl dd-lbl-site" x={X / 2} y={Y.staff - 7} textAnchor="middle">
        to F5
      </text>
      <Node x={190} y={Y.staff} title="staff users" sub="branch · admin" />

      {/* GPU VM */}
      {stub(Y.gpu + 58, "from DMZ")}
      <rect className="dd-compute" x={X} y={Y.gpu} width={BOX_W} height={124} rx={6} />
      <text className="dd-t1" x={C1} y={Y.gpu + 18}>
        GPU VM
      </text>
      <text className="dd-t2" x={C1 + 52} y={Y.gpu + 18}>
        containers
      </text>
      <Tile x={C1} y={Y.gpu + 30} w={TILE_W} label="OCR" />
      <Tile x={C2} y={Y.gpu + 30} w={TILE_W} label="transliteration" />
      <Line x1={C1 + TILE_W / 2} y1={Y.gpu + 54} x2={170} y2={Y.gpu + 86} />
      <Line x1={C2 + TILE_W / 2} y1={Y.gpu + 54} x2={210} y2={Y.gpu + 86} />
      <Tile x={132} y={Y.gpu + 86} w={TILE_W} label="TorchServe" />

      {/* log VM */}
      {stub(Y.log + 25)}
      <rect className="dd-compute" x={X} y={Y.log} width={BOX_W} height={50} rx={6} />
      <text className="dd-t1" x={C1} y={Y.log + 21}>
        log VM
      </text>
      <text className="dd-t2" x={C1} y={Y.log + 37}>
        Elasticsearch · Logstash · Kibana, offline
      </text>

      {/* bank services */}
      {stub(Y.bank + 62)}
      <rect className="dd-compute" x={X} y={Y.bank} width={BOX_W} height={146} rx={6} />
      <text className="dd-t1" x={C1} y={Y.bank + 18}>
        bank services
      </text>
      <Tile x={C1} y={Y.bank + 30} w={TILE_W} label="object storage" />
      <Tile x={C2} y={Y.bank + 30} w={TILE_W} label="database" />
      <Tile x={C1} y={Y.bank + 62} w={TILE_W} label="SMS gateway" />
      <Tile x={C2} y={Y.bank + 62} w={TILE_W} label="email gateway" />
      <Tile x={C1} y={Y.bank + 94} w={C2 + TILE_W - C1} label="core & back-office systems" />
    </svg>
  );
}

export default function OnboardingDiagram() {
  return (
    <figure className="dcdr">
      <div className="dcdr-gslb">
        <span className="dcdr-gslb-tag">ROUTES</span>
        <span>
          customers come in from the internet through the DMZ; bank staff come from inside the bank&apos;s network,
          on their own route through the F5 pair
        </span>
      </div>

      <div className="dcdr-sites">
        <section className="dcdr-site" aria-label="DMZ">
          <header className="dcdr-head">
            <h3 className="dcdr-name">DMZ</h3>
            <span className="dcdr-prio">internet-facing</span>
          </header>
          <DmzSvg />
          <p className="dcdr-uat">
            <span className="dcdr-uat-tag">ID CHECK</span> the backend verifies customer identity through a separate
            verification middleware
          </p>
        </section>

        <section className="dcdr-site dcdr-mz" aria-label="Internal zone">
          <header className="dcdr-head">
            <h3 className="dcdr-name">Internal zone (MZ)</h3>
            <span className="dcdr-prio">bank network only</span>
          </header>
          <InternalSvg />
        </section>
      </div>

      <ul className="dcdr-legend" aria-label="Legend">
        <li>
          <span className="dcdr-swatch" aria-hidden="true" /> data path
        </li>
        <li>
          <span className="dcdr-swatch dcdr-swatch-ha" aria-hidden="true" /> load-balancer pair
        </li>
        <li>
          <span className="dcdr-swatch dcdr-swatch-site" aria-hidden="true" /> crosses between zones
        </li>
      </ul>

      <figcaption>
        Simplified and sanitized. The client, domains, hostnames, addresses, network segments, firewall rules and the
        names of the bank&apos;s internal systems are left out on purpose.
      </figcaption>
    </figure>
  );
}
