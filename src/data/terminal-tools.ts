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
  },
  {
    slug: "nmap",
    name: "Nmap",
    shortDescription: "Network discovery and security auditing utility.",
    category: "external",
    ownership: "مشروع مستقل مفتوح المصدر، ليس من تطوير نواف.",
    repositoryUrl: "https://github.com/nmap/nmap",
    sourceUrl: "https://nmap.org/",
    logoUrl: "https://www.google.com/s2/favicons?domain=nmap.org&sz=128",
    readme: "# Nmap\\n\\nNetwork discovery and security auditing utility.\\n\\n## الاستخدامات\\n\\n- Network inventory and service visibility for authorized administration.\\n\\n## روابط المشروع\\n\\n- المستودع: https://github.com/nmap/nmap\\n- الموقع الرسمي: https://nmap.org/\\n\\nهذا مشروع مستقل أُضيف كمرجع للمكتبة ولا يُنسب تطويره إلى نواف."
  },
  {
    slug: "ghidra",
    name: "Ghidra",
    shortDescription: "Software reverse-engineering framework.",
    category: "external",
    ownership: "مشروع مستقل مفتوح المصدر، ليس من تطوير نواف.",
    repositoryUrl: "https://github.com/NationalSecurityAgency/ghidra",
    sourceUrl: "https://ghidra-sre.org/",
    logoUrl: "https://www.google.com/s2/favicons?domain=ghidra-sre.org&sz=128",
    readme: "# Ghidra\\n\\nSoftware reverse-engineering framework.\\n\\n## الاستخدامات\\n\\n- Studying compiled software and supporting authorized software audits.\\n\\n## روابط المشروع\\n\\n- المستودع: https://github.com/NationalSecurityAgency/ghidra\\n- الموقع الرسمي: https://ghidra-sre.org/\\n\\nهذا مشروع مستقل أُضيف كمرجع للمكتبة ولا يُنسب تطويره إلى نواف."
  },
  {
    slug: "yara",
    name: "YARA",
    shortDescription: "Pattern-matching tool for classifying files and samples.",
    category: "external",
    ownership: "مشروع مستقل مفتوح المصدر، ليس من تطوير نواف.",
    repositoryUrl: "https://github.com/VirusTotal/yara",
    sourceUrl: "https://virustotal.github.io/yara/",
    logoUrl: "https://www.google.com/s2/favicons?domain=virustotal.github.io&sz=128",
    readme: "# YARA\\n\\nPattern-matching tool for classifying files and samples.\\n\\n## الاستخدامات\\n\\n- Classifying files and organizing indicators in defensive research.\\n\\n## روابط المشروع\\n\\n- المستودع: https://github.com/VirusTotal/yara\\n- الموقع الرسمي: https://virustotal.github.io/yara/\\n\\nهذا مشروع مستقل أُضيف كمرجع للمكتبة ولا يُنسب تطويره إلى نواف."
  },
  {
    slug: "falco",
    name: "Falco",
    shortDescription: "Runtime threat detection for cloud-native systems.",
    category: "external",
    ownership: "مشروع مستقل مفتوح المصدر، ليس من تطوير نواف.",
    repositoryUrl: "https://github.com/falcosecurity/falco",
    sourceUrl: "https://falco.org/",
    logoUrl: "https://www.google.com/s2/favicons?domain=falco.org&sz=128",
    readme: "# Falco\\n\\nRuntime threat detection for cloud-native systems.\\n\\n## الاستخدامات\\n\\n- Runtime visibility and alerting for hosts and containers.\\n\\n## روابط المشروع\\n\\n- المستودع: https://github.com/falcosecurity/falco\\n- الموقع الرسمي: https://falco.org/\\n\\nهذا مشروع مستقل أُضيف كمرجع للمكتبة ولا يُنسب تطويره إلى نواف."
  },
  {
    slug: "lynis",
    name: "Lynis",
    shortDescription: "Security auditing and hardening assessment for Unix systems.",
    category: "external",
    ownership: "مشروع مستقل مفتوح المصدر، ليس من تطوير نواف.",
    repositoryUrl: "https://github.com/CISOfy/lynis",
    sourceUrl: "https://cisofy.com/lynis/",
    logoUrl: "https://www.google.com/s2/favicons?domain=cisofy.com&sz=128",
    readme: "# Lynis\\n\\nSecurity auditing and hardening assessment for Unix systems.\\n\\n## الاستخدامات\\n\\n- Reviewing system configuration and identifying hardening opportunities.\\n\\n## روابط المشروع\\n\\n- المستودع: https://github.com/CISOfy/lynis\\n- الموقع الرسمي: https://cisofy.com/lynis/\\n\\nهذا مشروع مستقل أُضيف كمرجع للمكتبة ولا يُنسب تطويره إلى نواف."
  },
  {
    slug: "testssl",
    name: "testssl.sh",
    shortDescription: "Checks TLS and SSL configuration on authorized services.",
    category: "external",
    ownership: "مشروع مستقل مفتوح المصدر، ليس من تطوير نواف.",
    repositoryUrl: "https://github.com/testssl/testssl.sh",
    sourceUrl: "https://testssl.sh/",
    logoUrl: "https://www.google.com/s2/favicons?domain=testssl.sh&sz=128",
    readme: "# testssl.sh\\n\\nChecks TLS and SSL configuration on authorized services.\\n\\n## الاستخدامات\\n\\n- Reviewing HTTPS configuration and documenting TLS hardening.\\n\\n## روابط المشروع\\n\\n- المستودع: https://github.com/testssl/testssl.sh\\n- الموقع الرسمي: https://testssl.sh/\\n\\nهذا مشروع مستقل أُضيف كمرجع للمكتبة ولا يُنسب تطويره إلى نواف."
  },
  {
    slug: "nikto",
    name: "Nikto",
    shortDescription: "Web server assessment scanner for authorized testing.",
    category: "external",
    ownership: "مشروع مستقل مفتوح المصدر، ليس من تطوير نواف.",
    repositoryUrl: "https://github.com/sullo/nikto",
    sourceUrl: "https://cirt.net/Nikto2",
    logoUrl: "https://www.google.com/s2/favicons?domain=cirt.net&sz=128",
    readme: "# Nikto\\n\\nWeb server assessment scanner for authorized testing.\\n\\n## الاستخدامات\\n\\n- Reviewing web server configuration in authorized assessments.\\n\\n## روابط المشروع\\n\\n- المستودع: https://github.com/sullo/nikto\\n- الموقع الرسمي: https://cirt.net/Nikto2\\n\\nهذا مشروع مستقل أُضيف كمرجع للمكتبة ولا يُنسب تطويره إلى نواف."
  },
  {
    slug: "openvas",
    name: "Greenbone",
    shortDescription: "Open vulnerability management and assessment platform.",
    category: "external",
    ownership: "مشروع مستقل مفتوح المصدر، ليس من تطوير نواف.",
    repositoryUrl: "https://github.com/greenbone",
    sourceUrl: "https://www.greenbone.net/en/community-edition/",
    logoUrl: "https://www.google.com/s2/favicons?domain=greenbone.net&sz=128",
    readme: "# Greenbone\\n\\nOpen vulnerability management and assessment platform.\\n\\n## الاستخدامات\\n\\n- Tracking, prioritizing, and planning remediation of vulnerabilities.\\n\\n## روابط المشروع\\n\\n- المستودع: https://github.com/greenbone\\n- الموقع الرسمي: https://www.greenbone.net/en/community-edition/\\n\\nهذا مشروع مستقل أُضيف كمرجع للمكتبة ولا يُنسب تطويره إلى نواف."
  }
];

export function getTerminalTool(slug: string): TerminalTool | undefined {
  return terminalTools.find((tool) => tool.slug === slug);
}
