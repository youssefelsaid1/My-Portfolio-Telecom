export const me={name:"Youssef Zakaria",title:"Telecom Site Engineer | RAN & Mobile Network Infrastructure",email:"youssef.zakaria.me@gmail.com",phone:"+20 151 583 2474",location:"Cairo, Egypt",linkedin:"https://linkedin.com/in/youssef-zakaria-355ba8369",github:"https://github.com/youssefelsaid1"};
const s=(x:string)=>x.split("|");
export const about=[
["Telecommunications engineering","B.Sc. student in Communications & Computers Engineering, interested in telecom infrastructure and field operations."],
["Mobile networks and RAN","Foundational knowledge of 2G to 5G, RAN and Core Network architecture."],
["IP networking and cybersecurity","Network troubleshooting, secure device configuration and Wi-Fi security."],
["Software development","Background in .NET Core, C#, Python and SQL."]];
export const jobs=[
{role:"Telecom Site Engineer",org:"Trio",when:"August 2026 – Present",tags:s("Installation|Commissioning|Maintenance|Troubleshooting"),points:s("Telecom equipment installation and deployment support|Equipment mounting and cable routing|Site readiness inspections|Hardware and connectivity troubleshooting|Equipment testing and commissioning support|Preventive maintenance and inspections|Technical documentation and reporting")},
{role:"Web Development Trainee",org:"Creativa",when:"January 2025 – July 2025",tags:s(".NET Core|REST|SQL Server|JavaScript"),points:s("Developed backend services using .NET Core|Built RESTful APIs|Worked with SQL Server databases|Developed responsive interfaces with HTML, CSS and JavaScript")}];
export const vendors=[
{name:"Huawei",gear:s("BBU3900 / BBU5900|BTS3900|RRU series|AAU series|RTN microwave|RF antennas|Fiber optic cables|RF feeders and connectors|Routers and switches"),work:s("Equipment installation|Physical connectivity|Cable routing|IP configuration|VLAN setup|Connectivity testing|Basic network commissioning|Ping and Traceroute troubleshooting")},
{name:"Ericsson",gear:s("Baseband 5216 / 6502 / 6630 / 6648|RBS 6101 / 6201 / 6302 / 6601|RRUS series|AIR series|MINI-LINK microwave|RF antennas|Fiber optic cables|RF feeders and connectors|Routers and switches"),work:s("Baseband and Radio Unit installation|RBS installation|AIR antenna integration|RF and fiber connections|IP configuration|Hardware integration|RF signal verification|Fiber and cable testing|Antenna alignment checks|Alarm inspection|Basic fault identification")}];
export const gens=[["2G","GSM"],["2.5G","GPRS"],["2.75G","EDGE"],["3G","UMTS"],["3.5G","HSPA"],["4G","LTE"],["5G","NR"]];
export const ran=s("RAN architecture|Core Network architecture|Cellular fundamentals|Mobile network infrastructure|3G Drive Test fundamentals");
export const skills:[string,string[]][]=[
["Telecommunications",s("GSM|GPRS|EDGE|UMTS|HSPA|4G LTE|5G NR|RAN Architecture|Core Network Architecture")],
["Huawei & Ericsson",s("Huawei BBU3900 / BBU5900|Huawei BTS3900|Huawei RRU / AAU|Huawei RTN Microwave|Ericsson Baseband|Ericsson RBS 6000|Ericsson RRUS / AIR|Ericsson MINI-LINK")],
["IP Networking",s("TCP/IP|OSI Model|IPv4 / IPv6|Subnetting|Routing & Switching|VLANs|DHCP / DNS|HSRP|LACP|VoIP")],
["Cybersecurity",s("Kali Linux|Network Security|Wi-Fi Traffic Analysis|Scapy|IDS/IPS|Firewall|VPN")],
["Programming & Development",s("C#|.NET Core|Python|C++|SQL|HTML|CSS|JavaScript")],
["Tools",s("Cisco Packet Tracer|Git & GitHub|VMware|Kali Linux")]];
export const levels:[string,string,number][]=[["Huawei & Ericsson equipment","Practical Experience",4],["IP networking","Working Knowledge",3],["C# / .NET Core","Working Knowledge",3],["Python / Scapy","Working Knowledge",3],["2G–5G and RAN","Foundational Knowledge",2],["C++","Familiar With",1]];
export type Project={slug:string;name:string;cats:string[];tech:string[];text:string;flow:string[];features:string[];github?:string;link?:string};
const gh=me.github+"/";
export const projects:Project[]=[
{slug:"wids",name:"Wireless Intrusion Detection System",cats:["Cybersecurity","Programming"],tech:s("Python|Scapy|Multi-threading|Wi-Fi Traffic Analysis"),text:"A four-layer system for real-time Wi-Fi monitoring and threat detection.",flow:s("Packet capture|Detection engine|Intelligence analysis|Alerting"),features:s("Deauthentication flood detection|Rogue AP / Evil Twin detection|Wireless traffic analysis|Behavior analysis|Telegram and email alerts"),github:gh+"WIDS-Project"},
{slug:"enterprise-network",name:"Secure Enterprise Network Design",cats:["Networking","Cybersecurity"],tech:s("Cisco|VLANs|DMZ|HSRP|LACP|VoIP"),text:"A designed and simulated enterprise topology with segmentation, redundancy and VoIP.",flow:s("Edge and DMZ|HSRP gateways|LACP links|User and voice VLANs"),features:s("VLAN segmentation|DMZ isolation|Network redundancy|VoIP integration"),link:"https://drive.google.com/file/d/12DyJPBGLKiBb1diBJS1bV3WsH5zLCELZ/view"},
{slug:"student-management",name:"Student Management System",cats:[".NET","Programming"],tech:s(".NET Core|C#|MySQL|3-Tier"),text:"Desktop application for managing student records.",flow:s("Presentation|Business logic|Data (MySQL)"),features:s("Student record management|3-Tier architecture"),link:"https://drive.google.com/file/d/1-KnVuiMgO700uKcEcSy_uCRVN2DoZ9Qn/view"},
{slug:"bank-management",name:"Bank Management System",cats:["Programming"],tech:s("C++|OOP|STL"),text:"Object-oriented system for core banking operations.",flow:s("Accounts|Transactions|Reporting"),features:s("Account creation|Transactions|Reporting"),github:gh+"Bank-project-By-Using-OOP"},
{slug:"atm",name:"ATM System",cats:["Programming"],tech:s("C++|Functional programming"),text:"Console-based ATM simulation.",flow:s("PIN|Menu|Transaction"),features:s("Withdrawals|Deposits|Balance inquiries|PIN management"),github:gh+"ATMProject"}];
export const certs=[
["November 2026","3G UMTS, 3.8G HSPA and 3G Drive Test","Udemy"],["September 2026","GSM, GPRS and EDGE","Udemy"],["May 2026","CCNA 200-301 Training","NTI"],["August 2025","Network Security Internship","NTI"],["2025","CCTV Systems Course",""],["2025","Frontend Bootcamp","Creativa"],["2024","Database Design & SQL Server","ProgrammingAdvices"],["2024","Desktop Applications Development (.NET)","ProgrammingAdvices"],["2024","Git & GitHub","BigData"],["2024","Introduction to Software Testing","Sprints"]];
