export type ToolCategory = "my-tools" | "modified" | "used" | "external";

export interface TerminalTool {
  slug: string;
  name: string;
  shortDescription: string;
  category: ToolCategory;
  ownership: string;
  coverImage?: string;
  logoUrl?: string;
  sourceUrl?: string;
  repositoryUrl?: string;
  readme: string;
}

/** External projects are independent repositories, not projects created or modified by Nawaf. */
export const terminalTools: TerminalTool[] = [
  {
    slug: "wazuh",
    name: "Wazuh",
    shortDescription: "Open-source security monitoring and XDR platform.",
    category: "external",
    ownership: "مشروع مستقل مفتوح المصدر، ليس من تطوير نواف.",
    repositoryUrl: "https://github.com/wazuh/wazuh",
    sourceUrl: "https://wazuh.com/",
    logoUrl: "https://www.google.com/s2/favicons?domain=wazuh.com&sz=128",
    readme: "# Wazuh\n\nWazuh is an open-source security platform for endpoint monitoring, log analysis, threat detection, file-integrity monitoring, and compliance visibility.\n\n## الاستخدامات\n\n- Collecting and analyzing security events\n- Detecting suspicious activity through configured rules\n- Monitoring file integrity and system configuration.\n\n## روابط المشروع\n\n- المستودع: https://github.com/wazuh/wazuh\n- الموقع الرسمي: https://wazuh.com/\n\n## ملاحظة المكتبة\n\nهذا مشروع مستقل تابع لجهة تطويره الأصلية، أُضيف هنا كعنصر مرجعي للمكتبة، ولا يُنسب تطويره إلى نواف."
  },
  {
    slug: "wireshark",
    name: "Wireshark",
    shortDescription: "Network protocol analyzer for traffic inspection.",
    category: "external",
    ownership: "مشروع مستقل مفتوح المصدر، ليس من تطوير نواف.",
    repositoryUrl: "https://github.com/wireshark/wireshark",
    sourceUrl: "https://www.wireshark.org/",
    logoUrl: "https://www.google.com/s2/favicons?domain=wireshark.org&sz=128",
    readme: "# Wireshark\n\nWireshark is a network protocol analyzer that helps administrators and security teams understand network communications and troubleshoot protocol issues.\n\n## الاستخدامات\n\n- Inspecting packet captures from networks you are authorized to monitor\n- Understanding protocol behavior\n- Troubleshooting network performance.\n\n## روابط المشروع\n\n- المستودع: https://github.com/wireshark/wireshark\n- الموقع الرسمي: https://www.wireshark.org/\n\n## ملاحظة المكتبة\n\nهذا مشروع مستقل تابع لجهة تطويره الأصلية، أُضيف هنا كعنصر مرجعي للمكتبة، ولا يُنسب تطويره إلى نواف."
  },
  {
    slug: "suricata",
    name: "Suricata",
    shortDescription: "Network threat detection and intrusion prevention engine.",
    category: "external",
    ownership: "مشروع مستقل مفتوح المصدر، ليس من تطوير نواف.",
    repositoryUrl: "https://github.com/OISF/suricata",
    sourceUrl: "https://suricata.io/",
    logoUrl: "https://www.google.com/s2/favicons?domain=suricata.io&sz=128",
    readme: "# Suricata\n\nSuricata is an open-source network security engine that supports intrusion detection, intrusion prevention, and network security monitoring.\n\n## الاستخدامات\n\n- Monitoring network traffic for suspicious patterns\n- Producing alerts from configured detection rules\n- Recording protocol and flow information.\n\n## روابط المشروع\n\n- المستودع: https://github.com/OISF/suricata\n- الموقع الرسمي: https://suricata.io/\n\n## ملاحظة المكتبة\n\nهذا مشروع مستقل تابع لجهة تطويره الأصلية، أُضيف هنا كعنصر مرجعي للمكتبة، ولا يُنسب تطويره إلى نواف."
  },
  {
    slug: "zeek",
    name: "Zeek",
    shortDescription: "Network security monitoring and traffic analysis framework.",
    category: "external",
    ownership: "مشروع مستقل مفتوح المصدر، ليس من تطوير نواف.",
    repositoryUrl: "https://github.com/zeek/zeek",
    sourceUrl: "https://zeek.org/",
    logoUrl: "https://www.google.com/s2/favicons?domain=zeek.org&sz=128",
    readme: "# Zeek\n\nZeek is an open-source network security monitoring platform that turns observed network activity into structured logs for analysis.\n\n## الاستخدامات\n\n- Creating detailed records of network activity\n- Supporting defensive investigations\n- Understanding protocol-level behavior.\n\n## روابط المشروع\n\n- المستودع: https://github.com/zeek/zeek\n- الموقع الرسمي: https://zeek.org/\n\n## ملاحظة المكتبة\n\nهذا مشروع مستقل تابع لجهة تطويره الأصلية، أُضيف هنا كعنصر مرجعي للمكتبة، ولا يُنسب تطويره إلى نواف."
  },
  {
    slug: "snort",
    name: "Snort",
    shortDescription: "Open-source network intrusion detection and prevention system.",
    category: "external",
    ownership: "مشروع مستقل مفتوح المصدر، ليس من تطوير نواف.",
    repositoryUrl: "https://github.com/snort3/snort3",
    sourceUrl: "https://www.snort.org/",
    logoUrl: "https://www.google.com/s2/favicons?domain=snort.org&sz=128",
    readme: "# Snort\n\nSnort is an open-source network intrusion detection and prevention system. It analyzes network traffic and compares activity with configured detection rules.\n\n## الاستخدامات\n\n- Detecting suspicious network traffic\n- Generating alerts based on rule matches\n- Supporting defensive network visibility.\n\n## روابط المشروع\n\n- المستودع: https://github.com/snort3/snort3\n- الموقع الرسمي: https://www.snort.org/\n\n## ملاحظة المكتبة\n\nهذا مشروع مستقل تابع لجهة تطويره الأصلية، أُضيف هنا كعنصر مرجعي للمكتبة، ولا يُنسب تطويره إلى نواف."
  },
  {
    slug: "trivy",
    name: "Trivy",
    shortDescription: "Scanner for vulnerabilities and misconfigurations in software artifacts.",
    category: "external",
    ownership: "مشروع مستقل مفتوح المصدر، ليس من تطوير نواف.",
    repositoryUrl: "https://github.com/aquasecurity/trivy",
    sourceUrl: "https://trivy.dev/",
    logoUrl: "https://www.google.com/s2/favicons?domain=trivy.dev&sz=128",
    readme: "# Trivy\n\nTrivy is an open-source security scanner for identifying vulnerabilities and configuration issues in containers, file systems, repositories, and cloud-native environments.\n\n## الاستخدامات\n\n- Reviewing container images for known vulnerabilities\n- Checking dependencies and file systems\n- Finding infrastructure configuration issues.\n\n## روابط المشروع\n\n- المستودع: https://github.com/aquasecurity/trivy\n- الموقع الرسمي: https://trivy.dev/\n\n## ملاحظة المكتبة\n\nهذا مشروع مستقل تابع لجهة تطويره الأصلية، أُضيف هنا كعنصر مرجعي للمكتبة، ولا يُنسب تطويره إلى نواف."
  },
  {
    slug: "clamav",
    name: "ClamAV",
    shortDescription: "Open-source antivirus engine for detecting malicious files.",
    category: "external",
    ownership: "مشروع مستقل مفتوح المصدر، ليس من تطوير نواف.",
    repositoryUrl: "https://github.com/Cisco-Talos/clamav",
    sourceUrl: "https://www.clamav.net/",
    logoUrl: "https://www.google.com/s2/favicons?domain=clamav.net&sz=128",
    readme: "# ClamAV\n\nClamAV is an open-source antivirus engine designed to detect trojans, viruses, malware, and other malicious threats.\n\n## الاستخدامات\n\n- Scanning files for known malicious signatures\n- Checking files in mail gateways\n- Supporting defensive malware detection workflows.\n\n## روابط المشروع\n\n- المستودع: https://github.com/Cisco-Talos/clamav\n- الموقع الرسمي: https://www.clamav.net/\n\n## ملاحظة المكتبة\n\nهذا مشروع مستقل تابع لجهة تطويره الأصلية، أُضيف هنا كعنصر مرجعي للمكتبة، ولا يُنسب تطويره إلى نواف."
  },
  {
    slug: "osquery",
    name: "osquery",
    shortDescription: "Operating-system visibility through SQL-based queries.",
    category: "external",
    ownership: "مشروع مستقل مفتوح المصدر، ليس من تطوير نواف.",
    repositoryUrl: "https://github.com/osquery/osquery",
    sourceUrl: "https://osquery.io/",
    logoUrl: "https://www.google.com/s2/favicons?domain=osquery.io&sz=128",
    readme: "# osquery\n\nosquery exposes operating-system information through a SQL-based interface, allowing administrators and defenders to inspect system state consistently.\n\n## الاستخدامات\n\n- Reviewing processes, users, and system configuration\n- Collecting endpoint inventory\n- Supporting security monitoring and investigation.\n\n## روابط المشروع\n\n- المستودع: https://github.com/osquery/osquery\n- الموقع الرسمي: https://osquery.io/\n\n## ملاحظة المكتبة\n\nهذا مشروع مستقل تابع لجهة تطويره الأصلية، أُضيف هنا كعنصر مرجعي للمكتبة، ولا يُنسب تطويره إلى نواف."
  }
];

export function getTerminalTool(slug: string): TerminalTool | undefined {
  return terminalTools.find((tool) => tool.slug === slug);
}
