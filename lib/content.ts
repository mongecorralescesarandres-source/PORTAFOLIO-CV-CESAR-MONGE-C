export const experience = [
  {
    period: "2025 — Present",
    role: "Network Infrastructure & Security Engineer",
    company: "Enterprise infrastructure projects",
    location: "Costa Rica",
    summary:
      "Supporting enterprise network infrastructure delivery, implementation, validation and operational readiness across campus and data-center environments.",
    highlights: [
      "Supported switching, routing, wireless and security infrastructure activities in enterprise environments.",
      "Coordinated implementation work involving Cisco Catalyst, Nexus, wireless and firewall platforms.",
      "Contributed to fiber-optic validation, structured cabling, equipment staging and infrastructure documentation.",
      "Performed operational checks and troubleshooting while following change-control and maintenance procedures."
    ],
    technologies: ["Cisco", "Catalyst", "Nexus", "Wireless", "Fiber Optics", "Network Operations"]
  },
  {
    period: "Oct 2013 — Mar 2022",
    role: "NOC / Network Operations Specialist",
    company: "ITS — RACSA Network Operations",
    location: "Costa Rica",
    summary:
      "More than eight years supporting network operations, service availability and troubleshooting in telecommunications environments.",
    highlights: [
      "Monitored and troubleshot enterprise and carrier network services in a NOC environment.",
      "Worked with Metro Ethernet, SDH, SD-WAN and IP/MPLS technologies.",
      "Performed incident analysis, escalation, service restoration and technical documentation.",
      "Collaborated with field teams and engineering groups to resolve connectivity and transport incidents."
    ],
    technologies: ["NOC", "Metro Ethernet", "SDH", "SD-WAN", "IP/MPLS", "Cisco", "Juniper"]
  },
  {
    period: "Earlier career",
    role: "Telecommunications & Field Network Technician",
    company: "Telecommunications projects",
    location: "Costa Rica",
    summary:
      "Field and technical support across cellular, wireless, fiber-optic and fixed-access environments.",
    highlights: [
      "Supported cellular-site and telecommunications infrastructure activities.",
      "Worked with fiber optics, wireless links and FTTH access technologies.",
      "Performed field troubleshooting, equipment checks and service documentation."
    ],
    technologies: ["LTE", "2G/3G/4G", "Fiber Optics", "FTTH", "Wireless", "GPON"]
  }
];

export const certifications = [
  { name: "Cisco CCNP Enterprise", detail: "Enterprise routing and switching — 2026", group: "Cisco" },
  { name: "Cisco CCNP Security", detail: "Security — 2023", group: "Cisco" },
  { name: "Cisco CCNA", detail: "Networking — 2018", group: "Cisco" },
  { name: "Cisco Enterprise Core Technologies", detail: "ENCOR 350-401", group: "Cisco" },
  { name: "Implementing Cisco SD-WAN Solutions", detail: "SD-WAN technical training", group: "Cisco" },
  { name: "Cisco Security Core / Firepower", detail: "Security technologies and firewall training", group: "Cisco" },
  { name: "JNCIA", detail: "Juniper Networks", group: "Juniper" },
  { name: "Nokia NSR1", detail: "Nokia routing", group: "Nokia" },
  { name: "ITIL 4", detail: "IT service management — 2020", group: "Professional" },
  { name: "Scrum Foundation", detail: "CertiProf", group: "Professional" },
  { name: "Lean Six Sigma White Belt", detail: "Process improvement", group: "Professional" },
  { name: "ICSI-CNSS", detail: "Network security training", group: "Security" }
];

export const skillGroups = [
  { title: "Network Engineering", items: ["Routing & Switching", "BGP", "OSPF", "EIGRP", "MPLS", "Metro Ethernet", "SDH", "IP/MPLS", "GPON", "VLANs", "QoS"] },
  { title: "Security & Connectivity", items: ["Network Security", "Firewall Concepts", "VPN", "ACLs", "Security Policies", "Network Hardening", "Segmentation", "Troubleshooting"] },
  { title: "Platforms & Vendors", items: ["Cisco", "Juniper", "Huawei", "Nokia", "Fortinet", "Palo Alto"] },
  { title: "Cloud & Automation", items: ["Cloud Networking", "AWS", "Azure", "Python", "Ansible", "Terraform", "Linux", "Automation"] }
];

export const projects = [
  {
    number: "01",
    category: "Enterprise Networking",
    title: "Enterprise campus & data-center infrastructure",
    description:
      "Implementation support for a multi-building enterprise environment, including switching, wireless, routing, fiber connectivity and infrastructure readiness.",
    outcomes: [
      "Supported deployment and validation activities across MDF and IDF environments.",
      "Worked with Cisco Catalyst and Nexus switching platforms.",
      "Contributed to fiber testing, equipment staging, labeling and operational handover."
    ],
    stack: ["Cisco Catalyst", "Cisco Nexus", "Wireless LAN", "Fiber Optics", "Layer 2/3"],
    note: "Client and site details intentionally generalized for confidentiality."
  },
  {
    number: "02",
    category: "Network Operations",
    title: "Carrier and enterprise network service assurance",
    description:
      "NOC operations and incident management for telecommunications services, with a focus on availability, troubleshooting and service restoration.",
    outcomes: [
      "Investigated connectivity and transport incidents.",
      "Worked across Metro Ethernet, SDH, SD-WAN and IP/MPLS services.",
      "Documented findings, escalations and service-restoration activities."
    ],
    stack: ["NOC", "Metro Ethernet", "SDH", "SD-WAN", "IP/MPLS"]
  },
  {
    number: "03",
    category: "Infrastructure Validation",
    title: "Fiber-optic testing & infrastructure validation",
    description:
      "Technical validation of fiber paths and physical connectivity as part of enterprise infrastructure readiness and troubleshooting.",
    outcomes: [
      "Supported optical testing and link validation workflows.",
      "Collaborated with field teams to investigate out-of-parameter results.",
      "Recorded test evidence and technical findings for remediation."
    ],
    stack: ["OTDR", "Optical Power Meter", "VFL", "OS2 Fiber", "Documentation"]
  },
  {
    number: "04",
    category: "Network Engineering Lab",
    title: "Routing, switching & security lab environment",
    description:
      "A continuous learning environment for validating network concepts, configurations, operational procedures and troubleshooting scenarios.",
    outcomes: [
      "Practice enterprise routing and switching concepts.",
      "Explore network security, segmentation and VPN scenarios.",
      "Document repeatable labs and lessons learned."
    ],
    stack: ["Cisco", "EVE-NG", "Linux", "Routing", "Security"]
  }
];

export const posts = [
  {
    slug: "sd-wan-maintenance-planning",
    category: "SD-WAN",
    date: "2026-11-24",
    readTime: "6 min read",
    title: "Planning a controlled Cisco SD-WAN software maintenance",
    excerpt: "A practical framework for preparation, validation, change control and post-maintenance evidence in a Cisco SD-WAN environment.",
    content: [
      "Software maintenance in a production SD-WAN environment should begin with a clear understanding of the device personality, controller mode, software compatibility and the approved upgrade or downgrade path.",
      "Before the change, capture the current software version, device inventory, control connections, tunnel status, routing state and relevant alarms. Confirm image integrity and available storage, and review the vendor-supported procedure for the exact platform and release.",
      "During the maintenance window, follow the approved sequence and avoid substituting generic IOS XE installation commands for platform-specific SD-WAN workflows. Keep a timestamped record of each milestone.",
      "After the change, validate software state, control connections, BFD sessions, routing, service reachability, monitoring and alarms. Compare the evidence with the pre-change baseline and document any deviation."
    ]
  },
  {
    slug: "fiber-optic-link-validation",
    category: "Fiber Optics",
    date: "2026-11-24",
    readTime: "5 min read",
    title: "A field engineer’s checklist for fiber-optic link validation",
    excerpt: "How to structure physical-layer checks, optical measurements, documentation and escalation.",
    content: [
      "Fiber troubleshooting is most effective when the physical path, expected optics and acceptance criteria are known before testing begins.",
      "Start by confirming the fiber type, connector type, polarity, wavelength, transceiver specifications and expected link budget. Inspect and clean connectors using the approved process before reconnecting.",
      "Use the appropriate test equipment for the question being investigated. An optical power meter helps verify received power, while an OTDR can help characterize events along a fiber path. A visual fault locator can support continuity checks on suitable links.",
      "Record test conditions, equipment identification, reference method, measured values and the exact link endpoints. Escalate results against the project’s documented acceptance thresholds rather than relying on assumptions."
    ]
  },
  {
    slug: "noc-incident-documentation",
    category: "NOC Operations",
    date: "2026-11-24",
    readTime: "4 min read",
    title: "Writing better NOC incident records",
    excerpt: "A repeatable structure for incident timelines, technical evidence, impact and service restoration.",
    content: [
      "A useful NOC record should allow another engineer to understand what happened, what was checked, what changed and why the incident was considered resolved.",
      "Separate customer impact from technical symptoms. Include timestamps with a consistent timezone, affected services, device identifiers appropriate to the audience and the first known point of failure.",
      "Document observations before conclusions. Record commands or monitoring evidence where policy permits, and distinguish confirmed facts from hypotheses.",
      "Close with the restoration evidence, remaining risks, follow-up actions and any knowledge-base update required."
    ]
  }
];
