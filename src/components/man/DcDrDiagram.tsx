/**
 * Public, sanitized DC/DR architecture for the zaytoon-dc-dr case study.
 *
 * Generic on purpose: no addresses, VLANs, interface names, hostnames, device models,
 * provider names or management paths. Each site is its own portrait SVG, so the two sit
 * side by side on wide screens and stack on narrow ones without shrinking the text.
 */

const W = 340;
const H = 470;
const NODE_W = 120;
const NODE_H = 36;
const LEFT = 90;
const RIGHT = 250;
const MID = 170;
const Y = { upstream: 26, router: 104, firewall: 200, switch: 296, compute: 360 };

type Site = "dc" | "dr";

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

function Line({ x1, y1, x2, y2, kind = "data" }: { x1: number; y1: number; x2: number; y2: number; kind?: "data" | "ha" | "site" }) {
  return <line className={`dd-ln dd-ln-${kind}`} x1={x1} y1={y1} x2={x2} y2={y2} />;
}

/** Router tier to firewall tier, firewall tier to switch tier: every device links to both below it. */
function CrossLinks({ from, to, single = false }: { from: number; to: number; single?: boolean }) {
  const top = from + NODE_H / 2;
  const bottom = to - NODE_H / 2;
  if (single) {
    return (
      <>
        <Line x1={MID - 20} y1={top} x2={LEFT} y2={bottom} />
        <Line x1={MID + 20} y1={top} x2={RIGHT} y2={bottom} />
      </>
    );
  }
  return (
    <>
      <Line x1={LEFT} y1={top} x2={LEFT} y2={bottom} />
      <Line x1={LEFT + 20} y1={top} x2={RIGHT - 20} y2={bottom} />
      <Line x1={RIGHT - 20} y1={top} x2={LEFT + 20} y2={bottom} />
      <Line x1={RIGHT} y1={top} x2={RIGHT} y2={bottom} />
    </>
  );
}

function SiteSvg({ site }: { site: Site }) {
  const dc = site === "dc";
  const id = `dd-${site}`;
  const top = Y.compute;
  return (
    <svg
      className="dd-svg"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-labelledby={`${id}-title ${id}-desc`}
    >
      <title id={`${id}-title`}>{dc ? "Primary data centre" : "Disaster-recovery site"}</title>
      <desc id={`${id}-desc`}>
        {dc
          ? "Upstream connectivity at the colocation facility feeds two Cisco edge routers, primary and secondary, sharing the gateway through HSRP. Both routers are cross-connected to a FortiGate active-passive HA pair, which is cross-connected to two linked Cisco switches. Both switches connect to the physical servers (Dell PowerEdge and HPE ProLiant) that run the production virtual machines. The secondary router carries the inter-site link to the DR site."
          : "Redundant upstream links feed one Cisco edge router, which also carries the inter-site link to the primary DC. The router connects to both firewalls of a FortiGate active-passive HA pair, which is cross-connected to two linked Cisco switches. Both switches connect to the physical servers (HPE ProLiant) that run the DR virtual machines."}
      </desc>

      {/* upstream */}
      <rect className="dd-cloud" x={MID - 85} y={Y.upstream - 14} width={170} height={28} rx={14} />
      <text className="dd-t2 dd-t2-hi" x={MID} y={Y.upstream + 4} textAnchor="middle">
        upstream · colocation
      </text>
      {dc ? (
        <>
          <Line x1={MID - 30} y1={Y.upstream + 14} x2={LEFT} y2={Y.router - NODE_H / 2} />
          <Line x1={MID + 30} y1={Y.upstream + 14} x2={RIGHT} y2={Y.router - NODE_H / 2} />
        </>
      ) : (
        <>
          <Line x1={MID - 10} y1={Y.upstream + 14} x2={MID - 10} y2={Y.router - NODE_H / 2} />
          <Line x1={MID + 10} y1={Y.upstream + 14} x2={MID + 10} y2={Y.router - NODE_H / 2} />
        </>
      )}

      {/* routers */}
      {dc ? (
        <>
          <Line x1={LEFT + NODE_W / 2} y1={Y.router} x2={RIGHT - NODE_W / 2} y2={Y.router} />
          <text className="dd-lbl" x={MID} y={Y.router - 6} textAnchor="middle">
            HSRP
          </text>
          <Node x={LEFT} y={Y.router} title="edge router" sub="Cisco · primary" />
          <Node x={RIGHT} y={Y.router} title="edge router" sub="Cisco · secondary" />
          <Line kind="site" x1={RIGHT + NODE_W / 2} y1={Y.router} x2={W} y2={Y.router} />
          <text className="dd-lbl dd-lbl-site" x={W - 15} y={Y.router + 16} textAnchor="middle">
            to DR
          </text>
        </>
      ) : (
        <>
          <Line kind="site" x1={0} y1={Y.router} x2={MID - NODE_W / 2} y2={Y.router} />
          <text className="dd-lbl dd-lbl-site" x={(MID - NODE_W / 2) / 2} y={Y.router - 7} textAnchor="middle">
            to DC
          </text>
          <Node x={MID} y={Y.router} title="edge router" sub="Cisco" />
        </>
      )}

      {/* firewalls */}
      <CrossLinks from={Y.router} to={Y.firewall} single={!dc} />
      <Line kind="ha" x1={LEFT + NODE_W / 2} y1={Y.firewall} x2={RIGHT - NODE_W / 2} y2={Y.firewall} />
      <text className="dd-lbl dd-lbl-ha" x={MID} y={Y.firewall - 6} textAnchor="middle">
        HA
      </text>
      <Node x={LEFT} y={Y.firewall} title="firewall" sub="FortiGate · active" />
      <Node x={RIGHT} y={Y.firewall} title="firewall" sub="FortiGate · passive" />

      {/* switches */}
      <CrossLinks from={Y.firewall} to={Y.switch} />
      <Line x1={LEFT + NODE_W / 2} y1={Y.switch} x2={RIGHT - NODE_W / 2} y2={Y.switch} />
      <Node x={LEFT} y={Y.switch} title="switch" sub="Cisco" />
      <Node x={RIGHT} y={Y.switch} title="switch" sub="Cisco" />

      {/* compute */}
      <Line x1={LEFT} y1={Y.switch + NODE_H / 2} x2={LEFT} y2={top} />
      <Line x1={LEFT + 20} y1={Y.switch + NODE_H / 2} x2={RIGHT - 20} y2={top} />
      <Line x1={RIGHT - 20} y1={Y.switch + NODE_H / 2} x2={LEFT + 20} y2={top} />
      <Line x1={RIGHT} y1={Y.switch + NODE_H / 2} x2={RIGHT} y2={top} />
      <rect className="dd-compute" x={20} y={top} width={W - 40} height={96} rx={6} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect className="dd-server" x={36} y={top + 16 + i * 11} width={36} height={9} rx={1.5} />
          <circle className="dd-led" cx={66} cy={top + 20.5 + i * 11} r={1.6} />
        </g>
      ))}
      <text className="dd-t1" x={84} y={top + 28}>
        physical servers
      </text>
      <text className="dd-t2" x={84} y={top + 42}>
        {dc ? "Dell PowerEdge · HPE ProLiant" : "HPE ProLiant"}
      </text>
      <text className="dd-t2" x={36} y={top + 78}>
        VMs
      </text>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <rect className="dd-vm" x={74 + i * 38} y={top + 63} width={32} height={20} rx={2} />
          <text className="dd-vm-t" x={74 + i * 38 + 16} y={top + 77} textAnchor="middle">
            VM
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function DcDrDiagram() {
  return (
    <figure className="dcdr">
      <div className="dcdr-gslb">
        <span className="dcdr-gslb-tag">GSLB</span>
        <span>
          steers clients to the primary DC first <span className="dim">(priority 1)</span> and to the DR site second{" "}
          <span className="dim">(priority 2)</span>
        </span>
      </div>

      <div className="dcdr-sites">
        <section className="dcdr-site dcdr-dc" aria-label="Primary data centre">
          <header className="dcdr-head">
            <h3 className="dcdr-name">Primary data centre</h3>
            <span className="dcdr-prio">GSLB priority 1</span>
          </header>
          <SiteSvg site="dc" />
          <p className="dcdr-uat">
            <span className="dcdr-uat-tag">UAT</span> separate segment: its own FortiGate, server and VMs, reached from
            the edge over a dedicated link
          </p>
        </section>

        <section className="dcdr-site dcdr-dr" aria-label="Disaster-recovery site">
          <header className="dcdr-head">
            <h3 className="dcdr-name">Disaster-recovery site</h3>
            <span className="dcdr-prio">GSLB priority 2</span>
          </header>
          <SiteSvg site="dr" />
        </section>
      </div>

      <p className="dcdr-link">
        <span className="dcdr-swatch dcdr-swatch-site" aria-hidden="true" />
        Private L3 inter-site link between the edge routers, over a primary and a backup circuit
      </p>

      <ul className="dcdr-legend" aria-label="Legend">
        <li>
          <span className="dcdr-swatch" aria-hidden="true" /> data link
        </li>
        <li>
          <span className="dcdr-swatch dcdr-swatch-ha" aria-hidden="true" /> HA heartbeat
        </li>
        <li>
          <span className="dcdr-swatch dcdr-swatch-site" aria-hidden="true" /> inter-site link
        </li>
        <li>crossed lines: each device links to both devices in the next tier</li>
      </ul>

      <figcaption>
        Simplified and sanitized. Addresses, VLANs, interface names, hostnames, device models and provider details are
        left out on purpose.
      </figcaption>
    </figure>
  );
}
