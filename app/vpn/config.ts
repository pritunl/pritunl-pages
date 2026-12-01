import type { ProductDefinition } from "../types"
import {
	Cpu,
	Mail,
	IdCard,
	CircuitBoard,
	FingerprintPattern,
	Shield,
	Grip,
	TrendingUp,
	DatabaseZap,
	HeartPlus,
	Network,
	RefreshCw,
	ScrollText,
	GitFork,
	CircleDollarSign,
	Settings,
	BrickWallShield,
	Shuffle,
	SquareTerminal,
	Server,
	Users,
	Smartphone,
	CreditCard,
	ArrowRightLeft,
	Route,
	Rocket,
	ShieldCheck,
	KeyRound,
	Laptop,
	RefreshCcw,
	Palette,
	Star,
	LogIn,
	Fingerprint,
	HeartPulse,
	Copy,
	Layers,
	Cloud,
	Link,
	Globe,
	Forward,
	Activity,
	Cable,
	UsersRound,
	Lock,
	Plug,
	CloudCog,
	AtSign,
	DatabaseBackup,
	FlaskConical,
	Scaling,
	BookOpen,
	Binary,
	UserKey,
} from "lucide-react"

import Discourse from "../icons/Discourse"
import GitBook from "../icons/GitBook"
import Substack from "../icons/Substack"
import GitHubOutline from "../icons/GitHubOutline"
import Aws from "../icons/Aws"
import Auth0 from "../logos/Auth0"
import Duo from "../logos/Duo"
import GoogleWorkspace from "../logos/GoogleWorkspace"
import JumpCloud from "../logos/JumpCloud"
import MicrosoftEntra from "../logos/MicrosoftEntra"
import Okta from "../logos/Okta"
import OneLogin from "../logos/OneLogin"
import Yubico from "../logos/Yubico"
import Slack from "../logos/Slack"
import FreeRadius from "../logos/FreeRadius"
import Windows from "../logos/Windows"
import Home from "../components/Home"
import Pritunl from "../logos/Pritunl"
import PritunlClient from "../logos/PritunlClient"
import PritunlCloud from "../logos/PritunlCloud"
import PritunlDev from "../logos/PritunlDev"
import AmazonAws from "../logos/AmazonAws"
import GoogleCloud from "../logos/GoogleCloud"
import MicrosoftAzure from "../logos/MicrosoftAzure"
import Hetzner from "../logos/Hetzner"
import Oracle from "../logos/Oracle"

const definition: ProductDefinition = {
	config: {
		name: "Pritunl",
		title: "Pritunl - Enterprise VPN Server",
		description: "Free open source enterprise distributed VPN server. Virtualize your private networks across datacenters and provide simple remote access in minutes.",
		logo: Pritunl,
		logoAlt: "Pritunl",
		googleTag: "G-8EVXF8J1B4",

		navigation: [
			{ name: "VPC Peering", href: "/vpc" },
			{ name: "Single Sign-On", href: "/sso" },
			{ name: "Infrastructure", href: "/infrastructure" },
			{ name: "Security", href: "/security" },
			{ name: "Platforms", href: "/platforms" },
		],
		subNavigation: [
			{ name: "Pricing", href: "#pricing" },
			{ name: "Support", href: "#support" },
			{ name: "Documentation", href: "https://docs.pritunl.com/kb/vpn", external: true },
			{ name: "Community Forums", href: "https://forum.pritunl.com", external: true },
		],

		badge: "Open Source Enterprise VPN Server",
		heading: [
			[
				{ text: "Enterprise", highlight: true },
				{ text: " Distributed OpenVPN, WireGuard and IPsec " },
				{ text: "Server", highlight: true },
			],
		],
		subheading: "Virtualize your private networks across datacenters and provide simple remote access in minutes.",

		buttons: [
			{
				label: "Live Demo",
				href: "https://demo.pritunl.com",
				style: "secondary",
				external: true,
			},
			{
				label: "Get Started",
				href: "https://docs.pritunl.com/kb/vpn/getting-started/installation",
				style: "primary",
				external: true,
			},
		],

		featureBlocks: [
			{
				type: "center_open",
				title: "Simple Virtual Private Networks",
				description: "Create a cloud vpn with complex site-to-site links, gateway links and provide local network access to remote users. Protect your network traffic and remote users connecting over public connections with secure encryption. All from a simple web interface.",
				image: "vpn_datacenter",
				imageAlt: "Protected Datacenter",
			},
			{
				type: "logos",
				title: "Multi-Cloud VPC Peering",
				description: "Create multi-cloud WireGuard or IPsec site-to-site links with Pritunl Link. Available for AWS, Google Cloud, Azure, Oracle Cloud, Pritunl Cloud and Hetzner.",
				link: "/vpc",
				linkLabel: "Explore VPC Peering Features",
				linkIcon: Network,
				logoItems: [
					{
						image: AmazonAws,
						imageAlt: "Amazon AWS",
						imageColor: "text-white",
						imageMod: "lg:scale-115 xl:scale-130",
						link: "https://docs.pritunl.com/kb/vpn/link/aws",
						external: true,
					},
					{
						image: GoogleCloud,
						imageAlt: "Google Cloud",
						imageColor: "text-white",
						link: "https://docs.pritunl.com/kb/vpn/link/google-cloud",
						external: true,
					},
					{
						image: MicrosoftAzure,
						imageAlt: "Microsoft Azure",
						link: "https://docs.pritunl.com/kb/vpn/link/azure-link",
						external: true,
					},
					{
						image: Oracle,
						imageAlt: "Oracle Cloud",
						imageColor: "text-[#f80102]",
						link: "https://docs.pritunl.com/kb/vpn/link/oracle-cloud",
						external: true,
					},
					{
						image: PritunlCloud,
						imageAlt: "Pritunl Cloud",
						imageColor: "text-white",
						link: "https://cloud.pritunl.com",
						external: true,
					},
					{
						image: Hetzner,
						imageAlt: "Hetzner",
						imageColor: "text-[#d50c2d]",
						link: "https://docs.pritunl.com/kb/vpn/link",
						external: true,
					},
				],
			},
			{
				type: "two_columns",
				title: "The Most Secure VPN Server",
				description: "Pritunl provides innovative security features not available from any other provider. Including TPM and Apple Secure Enclave device authentication, a dynamic firewall, SELinux policies, dual web server design and self shutdown notification system.",
				link: "/security",
				linkLabel: "Explore Security Features",
				linkIcon: Cpu,
				cardItems: [
					{
						icon: Cpu,
						title: "Platform and Device Support",
						description: "Pritunl supports all OpenVPN clients. Use the Pritunl Client on macOS, Windows and Linux for full functionality with support for both OpenVPN and WireGuard. Support for Chrome OS OpenVPN profiles also available.",
						link: "/platforms",
						linkLabel: "Explore Platform Support",
					},
					{
						icon: Aws,
						title: "AWS VPN Server",
						description: "Interconnect AWS VPC networks across AWS regions and provide reliable remote access with automatic failover that can scale horizontally.",
						link: "/vpc",
						linkLabel: "Explore AWS Integration",
					},
					{
						icon: IdCard,
						title: "Single Sign-On",
						description: "Securely deploy remote access to thousands of users using their existing company account with support for several single sign-on providers.",
						link: "/sso",
						linkLabel: "See All Supported Providers",
					},
					{
						icon: CircuitBoard,
						title: "Plugin System",
						description: "Highly customizable Python plugin system to allow expanding and modifying Pritunl. Plugins can be created to support custom authentication systems and custom access control systems.",
						link: "https://docs.pritunl.com/kb/vpn/system/plugins",
						linkLabel: "Learn More About Plugins",
						external: true,
					},
				],
			},
			{
				type: "left",
				title: "Distributed and Scalable",
				image: "vpn_servers",
				imageAlt: "Pritunl Distributed Cluster",
				imageNoRing: true,
				items: [
					{
						icon: TrendingUp,
						title: "Scale Easily",
						description: "Pritunl servers can be easily distributed across multiple servers and different datacenters for improved performance, high availability and automatic failover when an instance fails.",
						link: "/infrastructure",
						linkLabel: "Learn More",
					},
					{
						icon: DatabaseZap,
						title: "Simple Distribution",
						description: "All server communication and interconnecting is done with MongoDB allowing servers to be quickly connected without having to modify firewalls for inter-server communication.",
					},
					{
						icon: HeartPlus,
						title: "High Availability",
						description: "All Pritunl servers are equal in the cluster and can run independently in the event of other instances failing.",
					},
				],
			},
			{
				type: "grid",
				title: "Self Hosted and Reliable",
				description: "A self hosted VPN platform with over 10 years of proven reliability and security, trusted by thousands of organizations worldwide.",
				link: "/security",
				linkLabel: "Explore Security Features",
				linkIcon: ShieldCheck,
				gridItems: [
					{
						title: "Open Source",
						description: "All source code for Pritunl is publicly available on GitHub, allowing for complete transparency, community contributions and full customization to fit your environment.",
						icon: GitFork,
					},
					{
						title: "Free to Use",
						description: "Free and open source alternative to commercial VPN products such as Aviatrix, Pulse Secure and AnyConnect. Get started immediately with no registration or credit card required.",
						icon: CircleDollarSign,
					},
					{
						title: "Easy Configuration",
						description: "Manage users, servers and organizations from an intuitive web interface. Quickly handle complex multi-server configurations and large deployments without touching config files.",
						icon: Settings,
					},
					{
						title: "Security",
						description: "All traffic between clients and servers is encrypted. Support for two-step authentication with TOTP, push notifications and device authentication using TPM and Secure Enclave.",
						icon: BrickWallShield,
					},
					{
						title: "Multiple Protocols",
						description: "Support for both OpenVPN and WireGuard client connections. WireGuard and IPsec are used for high performance site-to-site links and VPC peering between datacenters.",
						icon: Shuffle,
					},
					{
						title: "REST API",
						description: "Fully integrate Pritunl into your existing infrastructure and CI/CD pipelines using the REST API. Automate user provisioning, server management and configuration changes.",
						icon: SquareTerminal,
					},
				],
			},
			{
				type: "center",
				title: "Connect Infrastructure",
				description: "Provide secure remote access to your corporate infrastructure for users across your organization and interconnect sites.",
				link: "/infrastructure",
				linkLabel: "Explore Infrastructure Features",
				linkIcon: Server,
				diagram: {
					nodes: [
						{ id: "aws-east", type: "group", position: { x: -10, y: 5 }, data: {}, style: { width: 520, height: 260, background: "rgba(30, 41, 59, 0.5)", border: "1px solid rgba(100, 116, 139, 0.3)", borderRadius: "8px" } },
						{ id: "aws-east-title", type: "label", position: { x: 10, y: 10 }, parentId: "aws-east", extent: "parent", data: { label: "AWS US-East" } },
						{ id: "aws-east-subnet", type: "label", position: { x: 10, y: 30 }, parentId: "aws-east", extent: "parent", data: { label: "10.150.0.0/16" } },
						{ id: "mongo", type: "device", position: { x: 271, y: 11 }, parentId: "aws-east", extent: "parent", data: { icon: "Database", label: "MongoDB\nReplica Set", delay: 0 } },
						{ id: "link-client-east", type: "device", position: { x: 13, y: 155 }, parentId: "aws-east", extent: "parent", data: { icon: "Server", label: "Pritunl Link Client", delay: 0.2 } },
						{ id: "server1", type: "device", position: { x: 227, y: 155 }, parentId: "aws-east", extent: "parent", data: { icon: "Server", label: "Pritunl Server", delay: 0.2 } },
						{ id: "server2", type: "device", position: { x: 373, y: 155 }, parentId: "aws-east", extent: "parent", data: { icon: "Server", label: "Pritunl Server", delay: 0.2 } },
						{ id: "cloud-vpn", type: "cloud", position: { x: 630, y: 173 }, data: { icon: "Globe", label: "", delay: 0.3 } },
						{ id: "mac-user", type: "device", position: { x: 753, y: 52 }, data: { icon: "Monitor", label: "macOS User", delay: 0.5 } },
						{ id: "win-user", type: "device", position: { x: 753, y: 160 }, data: { icon: "Monitor", label: "Windows User", delay: 0.5 } },
						{ id: "linux-user", type: "device", position: { x: 755, y: 269 }, data: { icon: "Monitor", label: "Linux User", delay: 0.5 } },
						{ id: "aws-west", type: "group", position: { x: -16, y: 430 }, data: {}, style: { width: 200, height: 180, background: "rgba(30, 41, 59, 0.5)", border: "1px solid rgba(100, 116, 139, 0.3)", borderRadius: "8px" } },
						{ id: "link-west", type: "device", position: { x: 19, y: 15 }, parentId: "aws-west", extent: "parent", data: { icon: "Server", label: "Pritunl Link Client", delay: 0.6 } },
						{ id: "aws-west-subnet", type: "label", position: { x: 44, y: 135 }, parentId: "aws-west", extent: "parent", data: { label: "10.160.0.0/16" } },
						{ id: "aws-west-title", type: "label", position: { x: 50, y: 154 }, parentId: "aws-west", extent: "parent", data: { label: "AWS US-West" } },
						{ id: "gcloud", type: "group", position: { x: 301, y: 429 }, data: {}, style: { width: 200, height: 180, background: "rgba(30, 41, 59, 0.5)", border: "1px solid rgba(100, 116, 139, 0.3)", borderRadius: "8px" } },
						{ id: "link-gcloud", type: "device", position: { x: 17, y: 15 }, parentId: "gcloud", extent: "parent", data: { icon: "Server", label: "Pritunl Link Client", delay: 0.6 } },
						{ id: "gcloud-subnet", type: "label", position: { x: 41, y: 128 }, parentId: "gcloud", extent: "parent", data: { label: "10.170.0.0/16" } },
						{ id: "gcloud-title", type: "label", position: { x: 43, y: 148 }, parentId: "gcloud", extent: "parent", data: { label: "Google Cloud" } },
						{ id: "unifi", type: "group", position: { x: 607, y: 429 }, data: {}, style: { width: 200, height: 180, background: "rgba(30, 41, 59, 0.5)", border: "1px solid rgba(100, 116, 139, 0.3)", borderRadius: "8px" } },
						{ id: "link-unifi", type: "device", position: { x: 17, y: 13 }, parentId: "unifi", extent: "parent", data: { icon: "Server", label: "Pritunl Link Client", delay: 0.6 } },
						{ id: "unifi-subnet", type: "label", position: { x: 52, y: 128 }, parentId: "unifi", extent: "parent", data: { label: "10.180.0.0/16" } },
						{ id: "unifi-title", type: "label", position: { x: 57, y: 148 }, parentId: "unifi", extent: "parent", data: { label: "Unifi Office" } },
					],
					edges: [
						{ id: "e-m1", source: "mongo", sourceHandle: "bottom-source", target: "server1", targetHandle: "top-target", type: "animated" },
						{ id: "e-m2", source: "mongo", sourceHandle: "bottom-source", target: "server2", targetHandle: "top-target", type: "animated" },
						{ id: "e-vpn1", source: "server2", target: "cloud-vpn", type: "animated", label: "OpenVPN\nWireGuard" },
						{ id: "e-mac", source: "cloud-vpn", target: "mac-user", type: "animated" },
						{ id: "e-win", source: "cloud-vpn", target: "win-user", type: "animated" },
						{ id: "e-linux", source: "cloud-vpn", target: "linux-user", type: "animated" },
						{ id: "e-east-west", source: "link-client-east", sourceHandle: "bottom-source", target: "link-west", targetHandle: "top-target", type: "animated", label: "IPsec\nWireGuard" },
						{ id: "e-west-gcloud", source: "link-west", target: "link-gcloud", type: "animated", label: "IPsec\nWireGuard" },
						{ id: "e-gcloud-unifi", source: "link-gcloud", target: "link-unifi", type: "animated", label: "IPsec\nWireGuard" },
					],
				},
				items: [
					{
						icon: Network,
						title: "WireGuard and IPsec Links",
						description: "Create high performance site-to-site links between datacenters and on-premise networks using WireGuard and IPsec with support for both hub-and-spoke and mesh topologies.",
						link: "/vpc",
						linkLabel: "Explore VPC Peering",
					},
					{
						icon: RefreshCw,
						title: "Replication and Automated Failover",
						description: "All servers in the cluster operate as equal peers with no single point of failure. When an instance fails, connected clients are automatically routed to a healthy node with no manual intervention.",
					},
					{
						icon: ScrollText,
						title: "Advanced Auditing",
						description: "Capture detailed audit events in structured JSON format for integration with SIEM systems. Track user connections, authentication events and configuration changes across the entire cluster.",
					},
				],
			},
			{
				type: "grid",
				title: "Open Source Alternative",
				description: "Pritunl is the best open source alternative to proprietary commercial vpn products such as Aviatrix, Ivanti Secure Access, Pulse Secure and AnyConnect. Create larger cloud vpn networks supporting thousands of concurrent users and get more control over your vpn server without any per-user pricing.",
				link: "https://github.com/pritunl/pritunl",
				linkLabel: "Explore GitHub Repository",
				linkIcon: GitHubOutline,
				gridItems: [
					{
						title: "Ivanti Secure Access Alternative",
						description: "Lower cost and more customizable alternative to Ivanti Secure Access with transparent pricing.",
						icon: FingerprintPattern,
					},
					{
						title: "OpenVPN Access Server Alternative",
						description: "Open source low cost alternative to OpenVPN Access Server with no per-user pricing.",
						icon: Shield,
					},
					{
						title: "Tailscale Alternative",
						description: "Lower cost and more customizable WireGuard server alternative to Tailscale.",
						icon: Grip,
					},
				],
			},
			{
				type: "logos",
				title: "Single Sign-On",
				description: "Securely deploy remote access to thousands of users using their existing company account with support for several single sign-on providers and protocols.",
				link: "/sso",
				linkLabel: "Explore Single Sign-On Features",
				linkIcon: UserKey,
				logoItems: [
					{
						image: GoogleWorkspace,
						imageAlt: "Google Workspace",
						imageColor: "text-white",
						link: "https://workspace.google.com",
						external: true,
					},
					{
						image: Okta,
						imageAlt: "Okta",
						imageColor: "text-white",
						link: "https://okta.com",
						external: true,
					},
					{
						image: OneLogin,
						imageAlt: "OneLogin",
						imageColor: "text-white",
						link: "https://onelogin.com",
						external: true,
					},
					{
						image: MicrosoftEntra,
						imageAlt: "Microsoft Entra",
						imageColor: "text-white",
						link: "https://www.microsoft.com/en-us/security/business/microsoft-entra",
						external: true,
					},
					{
						image: Auth0,
						imageAlt: "Auth0",
						imageColor: "text-white",
						link: "https://auth0.com",
						external: true,
					},
					{
						image: JumpCloud,
						imageAlt: "JumpCloud",
						imageColor: "text-white",
						link: "https://jumpcloud.com",
						external: true,
					},
					{
						image: Duo,
						imageAlt: "Duo",
						imageColor: "text-white",
						link: "https://duo.com",
						external: true,
					},
					{
						image: Yubico,
						imageAlt: "Yubico",
						imageColor: "text-white",
						link: "https://yubico.com",
						external: true,
					},
				],
			},
		],

		featureBlocksLower: [
			{
				type: "grid",
				title: "Example Tutorials",
				link: "https://docs.pritunl.com/kb/vpn/tutorials/tutorials",
				linkLabel: "View All Tutorials",
				external: true,
				linkIcon: GitHubOutline,
				gridItems: [
					{
						title: "Getting Started",
						description: "Install and configure your first Pritunl VPN server with users, organizations and a running VPN connection.",
						icon: Rocket,
						diagram: {
							nodes: [
								{ id: "client", type: "device", position: { x: 0, y: 48 }, data: { icon: "Monitor", label: "Remote User", sublabel: "10.60.0.20\nPritunl Client", delay: 0 } },
								{ id: "internet", type: "cloud", position: { x: 250, y: 70 }, data: { icon: "Globe", label: "Internet", delay: 0.2 } },
								{ id: "server", type: "device", position: { x: 500, y: 58 }, data: { icon: "Server", label: "Pritunl Server", sublabel: "10.50.0.20", delay: 0.4 } },
							],
							edges: [
								{ id: "e1", source: "client", target: "internet", type: "animated" },
								{ id: "e2", source: "internet", target: "server", type: "animated" },
							],
						},
						link: "https://docs.pritunl.com/kb/vpn/getting-started/installation",
						linkLabel: "View Getting Started Tutorial",
						external: true,
					},
					{
						title: "Replicated Servers",
						description: "Deploy multiple Pritunl hosts for high availability with replicated VPN servers and automatic failover.",
						icon: Copy,
						diagram: {
							nodes: [
								{ id: "client", type: "device", position: { x: 0, y: 137 }, data: { icon: "Monitor", label: "Remote User", sublabel: "10.60.0.20\nPritunl Client", delay: 0 } },
								{ id: "internet", type: "cloud", position: { x: 200, y: 160 }, data: { icon: "Globe", label: "Internet", delay: 0.2 } },
								{ id: "subnet", type: "group", position: { x: 350, y: 0 }, data: { label: "10.50.0.0/16" }, style: { width: 420, height: 400, background: "rgba(30, 41, 59, 0.5)", border: "1px solid rgba(100, 116, 139, 0.3)", borderRadius: "8px", padding: "16px" } },
								{ id: "router", type: "device", position: { x: 20, y: 150 }, parentId: "subnet", extent: "parent", data: { icon: "Router", label: "Router", sublabel: "10.50.0.1", delay: 0.4 } },
								{ id: "mongo", type: "device", position: { x: 240, y: 20 }, parentId: "subnet", extent: "parent", data: { icon: "Database", label: "MongoDB Cluster", delay: 0.6 } },
								{ id: "server1", type: "device", position: { x: 240, y: 130 }, parentId: "subnet", extent: "parent", data: { icon: "Server", label: "Pritunl Server", sublabel: "10.50.0.20", delay: 0.6 } },
								{ id: "server2", type: "device", position: { x: 240, y: 265 }, parentId: "subnet", extent: "parent", data: { icon: "Server", label: "Pritunl Server", sublabel: "10.50.0.30", delay: 0.6 } },
								{ id: "subnet-label", type: "label", position: { x: 15, y: 373 }, parentId: "subnet", extent: "parent", data: { label: "10.50.0.0/24" } },
							],
							edges: [
								{ id: "e1", source: "client", target: "internet", type: "animated" },
								{ id: "e2", source: "internet", target: "router", type: "animated" },
								{ id: "e3", source: "router", target: "mongo", type: "animated" },
								{ id: "e4", source: "router", target: "server1", type: "animated" },
								{ id: "e5", source: "router", target: "server2", type: "animated" },
							],
						},
						link: "https://docs.pritunl.com/kb/vpn/tutorials/replicated-servers",
						linkLabel: "View Replicated Servers Tutorial",
						external: true,
					},
					{
						title: "Secure Access to Cloud Network",
						description: "Route VPN client traffic to private cloud resources such as AWS VPCs and other internal networks.",
						icon: Cloud,
						diagram: {
							nodes: [
								{ id: "client", type: "device", position: { x: 0, y: 128 }, data: { icon: "Monitor", label: "Remote User", sublabel: "10.60.0.20\nPritunl Client", delay: 0 } },
								{ id: "internet", type: "cloud", position: { x: 200, y: 150 }, data: { icon: "Globe", label: "Internet", delay: 0.2 } },
								{ id: "subnet", type: "group", position: { x: 370, y: 0 }, data: { label: "10.50.0.0/24" }, style: { width: 380, height: 405, background: "rgba(30, 41, 59, 0.5)", border: "1px solid rgba(100, 116, 139, 0.3)", borderRadius: "8px" } },
								{ id: "router", type: "device", position: { x: 20, y: 139 }, parentId: "subnet", extent: "parent", data: { icon: "Router", label: "Router", sublabel: "10.50.0.1", delay: 0.4 } },
								{ id: "local", type: "device", position: { x: 230, y: 15 }, parentId: "subnet", extent: "parent", data: { icon: "Monitor", label: "Local User", sublabel: "10.50.0.10", delay: 0.6 } },
								{ id: "server", type: "device", position: { x: 230, y: 145 }, parentId: "subnet", extent: "parent", data: { icon: "Server", label: "Server", sublabel: "10.50.0.20", delay: 0.6 } },
								{ id: "pritunl", type: "device", position: { x: 230, y: 275 }, parentId: "subnet", extent: "parent", data: { icon: "Server", label: "Pritunl Server", sublabel: "10.50.0.20", delay: 0.6 } },
								{ id: "subnet-label", type: "label", position: { x: 15, y: 376 }, parentId: "subnet", extent: "parent", data: { label: "10.50.0.0/24" } },
							],
							edges: [
								{ id: "e1", source: "client", target: "internet", type: "animated" },
								{ id: "e2", source: "internet", target: "router", type: "animated" },
								{ id: "e3", source: "router", target: "local", type: "animated" },
								{ id: "e4", source: "router", target: "server", type: "animated" },
								{ id: "e5", source: "router", target: "pritunl", type: "animated" },
							],
						},
						link: "https://docs.pritunl.com/kb/vpn/tutorials/accessing-a-private-network",
						linkLabel: "View Secure Access to Cloud Network Tutorial",
						external: true,
					},
					{
						title: "Site-to-Site Configuration",
						description: "Connect multiple networks across locations using Pritunl Links for encrypted site-to-site WireGuard or IPsec tunnels.",
						icon: Network,
						diagram: {
							nodes: [
								{ id: "subnet-left", type: "group", position: { x: 0, y: 0 }, data: { label: "10.40.0.0/24" }, style: { width: 340, height: 420, background: "rgba(30, 41, 59, 0.5)", border: "1px solid rgba(100, 116, 139, 0.3)", borderRadius: "8px" } },
								{ id: "local-left", type: "device", position: { x: 10, y: 10 }, parentId: "subnet-left", extent: "parent", data: { icon: "Monitor", label: "Local User", sublabel: "10.40.0.10", delay: 0 } },
								{ id: "server-left", type: "device", position: { x: 10, y: 140 }, parentId: "subnet-left", extent: "parent", data: { icon: "Server", label: "Server", sublabel: "10.40.0.20", delay: 0 } },
								{ id: "pritunl-left", type: "device", position: { x: 10, y: 270 }, parentId: "subnet-left", extent: "parent", data: { icon: "Server", label: "Pritunl Server", sublabel: "10.40.0.30", delay: 0 } },
								{ id: "router-left", type: "device", position: { x: 240, y: 140 }, parentId: "subnet-left", extent: "parent", data: { icon: "Router", label: "Router", sublabel: "10.40.0.1", delay: 0.2 } },
								{ id: "subnet-left-label", type: "label", position: { x: 10, y: 395 }, parentId: "subnet-left", extent: "parent", data: { label: "10.40.0.0/24" } },
								{ id: "mongo", type: "device", position: { x: 393, y: 0 }, data: { icon: "Database", label: "MongoDB Cluster", delay: 0.3 } },
								{ id: "internet", type: "cloud", position: { x: 430, y: 150 }, data: { icon: "Globe", label: "Internet", delay: 0.4 } },
								{ id: "remote", type: "device", position: { x: 412  , y: 300 }, data: { icon: "Monitor", label: "Remote User", sublabel: "10.60.0.20\nPritunl Client", delay: 0.5 } },
								{ id: "subnet-right", type: "group", position: { x: 600, y: 0 }, data: { label: "10.50.0.0/24" }, style: { width: 340, height: 420, background: "rgba(30, 41, 59, 0.5)", border: "1px solid rgba(100, 116, 139, 0.3)", borderRadius: "8px" } },
								{ id: "router-right", type: "device", position: { x: 20, y: 140 }, parentId: "subnet-right", extent: "parent", data: { icon: "Router", label: "Router", sublabel: "10.50.0.1", delay: 0.6 } },
								{ id: "local-right", type: "device", position: { x: 190, y: 10 }, parentId: "subnet-right", extent: "parent", data: { icon: "Monitor", label: "Local User", sublabel: "10.50.0.10", delay: 0.8 } },
								{ id: "server-right", type: "device", position: { x: 190, y: 140 }, parentId: "subnet-right", extent: "parent", data: { icon: "Server", label: "Server", sublabel: "10.50.0.20", delay: 0.8 } },
								{ id: "pritunl-right", type: "device", position: { x: 190, y: 270 }, parentId: "subnet-right", extent: "parent", data: { icon: "Server", label: "Pritunl Server", sublabel: "10.50.0.30", delay: 0.8 } },
								{ id: "subnet-right-label", type: "label", position: { x: 10, y: 395 }, parentId: "subnet-right", extent: "parent", data: { label: "10.50.0.0/24" } },
							],
							edges: [
								{ id: "e1", source: "local-left", target: "router-left", type: "animated" },
								{ id: "e2", source: "server-left", target: "router-left", type: "animated" },
								{ id: "e3", source: "pritunl-left", target: "router-left", type: "animated" },
								{ id: "e4", source: "router-left", target: "internet", type: "animated" },
								{ id: "e5", source: "internet", target: "router-right", type: "animated" },
								{ id: "e6", source: "remote", sourceHandle: "top-source", target: "internet", targetHandle: "bottom-target", type: "animated" },
								{ id: "e7", source: "mongo", sourceHandle: "bottom-source", target: "internet", targetHandle: "top-target", type: "animated" },
								{ id: "e8", source: "router-right", target: "local-right", type: "animated" },
								{ id: "e9", source: "router-right", target: "server-right", type: "animated" },
								{ id: "e10", source: "router-right", target: "pritunl-right", type: "animated" },
							],
						},
						link: "https://docs.pritunl.com/kb/vpn/tutorials/pritunl-link",
						linkLabel: "View Site-to-Site Configuration Tutorial",
						external: true,
					},
				],
			},
		],

		pricing: {
			title: "Pricing",
			description: "Simple per-host pricing with unlimited users and connections on every plan.",
			plans: [
				{
					name: "Community",
					cost: 0,
					description: "Single server with unlimited users.",
					features: [
						{
							label: "Single server",
							details: "Run a single Pritunl instance",
							icon: Server,
						},
						{
							label: "Unlimited users",
							details: "No limit on the number of users created or users connected",
							icon: Users,
						},
						{
							label: "Unlimited devices",
							details: "No limit on the number of devices that each user has connected",
							icon: Smartphone,
						},
					],
				},
				{
					name: "Premium",
					cost: 10,
					description: "Per-host billing with advanced features.",
					href: "https://app.pritunl.com/checkout/premium",
					external: true,
					buttonLabel: "Subscribe",
					features: [
						{
							label: "Billing per host",
							details: "Each Pritunl host is billed at $10/month. The host can contain an unlimited number of VPN servers and unlimited number of users or connections",
							icon: CreditCard,
						},
						{
							label: "Unlimited users",
							details: "No limit on the number of users created or users connected",
							icon: Users,
						},
						{
							label: "Unlimited devices",
							details: "No limit on the number of devices that each user has connected",
							icon: Smartphone,
						},
						{
							label: "Port forwarding",
							details: "Forward ports to vpn clients",
							icon: ArrowRightLeft,
						},
						{
							label: "Gateway links",
							details: "Create a gateway link to route traffic for a local network to a vpn client. Allowing the vpn clients to access the remote network that is available to the linked vpn client",
							icon: Route,
						},
						{
							label: "Failover gateway links",
							details: "Connect multiple gateway links to a Pritunl server and when a link goes down another available link will automatically be used",
							icon: ShieldCheck,
						},
						{
							label: "Bypass secondary auth",
							details: "Per-user option to bypass secondary authentication such as two-factor authentication. For server users that can't provide a two-factor code",
							icon: KeyRound,
						},
						{
							label: "Chromebook support",
							details: "Easily connect Chromebook users with ChromeOS compatible vpn profiles",
							icon: Laptop,
						},
						{
							label: "Configuration sync",
							details: "When clients connect with a Pritunl client, vpn setting changes such as port/protocol will be updated to allow the client to connect without needing to download a new configuration",
							icon: RefreshCcw,
						},
						{
							label: "Email user keys",
							details: "Email users a link to download vpn profiles using a configured SMTP server",
							icon: Mail,
						},
						{
							label: "Additional themes",
							details: "Change the interface to light or dark theme",
							icon: Palette,
						},
					],
				},
				{
					name: "Enterprise",
					cost: 70,
					description: "All Premium features plus SSO, failover and site-to-site links.",
					featured: true,
					href: "https://app.pritunl.com/checkout/enterprise",
					external: true,
					buttonLabel: "Subscribe",
					features: [
						{
							label: "All Premium features",
							details: "All of the features included with a Premium subscription",
							icon: Star,
						},
						{
							label: "Billing per host",
							details: "Each Pritunl host is billed at $70/month. The host can contain an unlimited number of VPN servers and unlimited number of users or connections",
							icon: CreditCard,
						},
						{
							label: "Single sign-on",
							details: "Single sign-on with SAML, Google Apps, Duo Security and Radius",
							icon: LogIn,
						},
						{
							label: "TPM device authentication",
							details: "Device authentication with TPM and Apple Secure Enclave",
							icon: Fingerprint,
						},
						{
							label: "Automatic failover",
							details: "When a Pritunl instance fails the vpn servers running on the instance will automatically failover to another available Pritunl instance",
							icon: HeartPulse,
						},
						{
							label: "Replicated servers",
							details: "Replicate a vpn server across multiple Pritunl instances to easily scale horizontally to handle more user connections",
							icon: Copy,
						},
						{
							label: "VXLan support",
							details: "Automatic VXLan management for replication across availability zones without layer 2 connectivity while still maintaining client-to-client communication",
							icon: Layers,
						},
						{
							label: "AWS VPC integration",
							details: "Integrate with AWS VPC to allow Pritunl to dynamically control the VPC routing table",
							icon: Cloud,
						},
						{
							label: "Site-to-site VPN",
							details: "Easily create a site-to-site link between two Pritunl instances without any complicated configuration",
							icon: Link,
						},
						{
							label: "Server route NAT control",
							details: "Enable or disable NAT for server routes",
							icon: Route,
						},
						{
							label: "DNS mapping",
							details: "Map connected vpn clients to dns domains such as user0.org0.vpn using a custom dns server that runs along with the Pritunl server",
							icon: Globe,
						},
						{
							label: "DNS forwarding",
							details: "Forward dns queries to a dns server on a remote network such as a consul server on an AWS VPC",
							icon: Forward,
						},
						{
							label: "Monitoring",
							details: "Monitor server and user metrics with InfluxDB",
							icon: Activity,
						},
						{
							label: "Advanced auditing",
							details: "Optional advanced auditing of user and administrator related events for improved security and intrusion detection",
							icon: ScrollText,
						},
						{
							label: "Bridged VPN mode",
							details: "Create tap servers that bridge the vpn clients to the servers local network interface. Allowing vpn clients to get an ip address on the servers local network",
							icon: Cable,
						},
						{
							label: "Multiple administrators",
							details: "Allow multiple administrators to manage the Pritunl server",
							icon: UsersRound,
						},
						{
							label: "User pin policy",
							details: "Control over requiring users to set a pin before they are able to connect to a vpn server",
							icon: Lock,
						},
						{
							label: "Plugin system",
							details: "Integrate Pritunl with other systems using plugins written in Python",
							icon: Plug,
						},
						{
							label: "API access",
							details: "Manage Pritunl cluster using RESTful API with support for multiple API keys",
							icon: SquareTerminal,
						},
						{
							label: "IPsec site-to-site links",
							details: "Site-to-site links with IPsec using pritunl-link client. Link client does not require database connection",
							icon: Shield,
						},
						{
							label: "Multi-Cloud VPC peering",
							details: "Simple VPC peering and hybrid cloud with Pritunl link client",
							icon: CloudCog,
						},
						{
							label: "Automated link failover",
							details: "Link failover with automated routing table management and automated port forwarding for Unifi links",
							icon: RefreshCw,
						},
					],
				},
			],
		},

		installTitle: "Installation",
		installDescription: "Select your distribution to view installation instructions.",
		repositories: [
			{ type: "vpn", distro: "arch", version: "", package: "pritunl", mongo: "8.2" },
			{ type: "vpn", distro: "amazon", version: "2023", package: "pritunl", mongo: "8.2" },
			{ type: "vpn", distro: "alma", version: "8", package: "pritunl", mongo: "8.2" },
			{ type: "vpn", distro: "alma", version: "9", package: "pritunl", mongo: "8.2" },
			{ type: "vpn", distro: "alma", version: "10", package: "pritunl", mongo: "8.2" },
			{ type: "vpn", distro: "oracle", version: "8", package: "pritunl", mongo: "8.2" },
			{ type: "vpn", distro: "oracle", version: "9", package: "pritunl", mongo: "8.2" },
			{ type: "vpn", distro: "oracle", version: "10", package: "pritunl", mongo: "8.2" },
			{ type: "vpn", distro: "rocky", version: "8", package: "pritunl", mongo: "8.2" },
			{ type: "vpn", distro: "rocky", version: "9", package: "pritunl", mongo: "8.2" },
			{ type: "vpn", distro: "rocky", version: "10", package: "pritunl", mongo: "8.2" },
			{ type: "vpn", distro: "debian", version: "12", package: "pritunl", mongo: "8.2" },
			{ type: "vpn", distro: "debian", version: "13", package: "pritunl", mongo: "8.2" },
			{ type: "vpn", distro: "ubuntu", version: "20.04", package: "pritunl", mongo: "8.2" },
			{ type: "vpn", distro: "ubuntu", version: "22.04", package: "pritunl", mongo: "8.2" },
			{ type: "vpn", distro: "ubuntu", version: "24.04", package: "pritunl", mongo: "8.2" },
		],

		client: {
			logo: PritunlClient,
			logoAlt: "Pritunl Client",
			title: "OpenVPN and WireGuard Client",
			description: "Free and open source cross platform OpenVPN and WireGuard client. Connect to any OpenVPN server with a secure open source client. Additional integration available when connecting to a Pritunl server. Free and open source alternative to Viscosity.",
			image: "client_macos",
			imageAlt: "Pritunl Client",
			link: "https://client.pritunl.com",
			linkLabel: "Visit Client Homepage",
			external: true,

			installTitle: "Client Installation",
			installDescription: "Select your distribution to view client installation instructions.",
			repositories: [
				{ distro: "arch", version: "", package: "pritunl-client-electron" },
				{ distro: "alma", version: "10", package: "pritunl-client-electron" },
				{ distro: "oracle", version: "10", package: "pritunl-client-electron" },
				{ distro: "debian", version: "13", package: "pritunl-client-electron" },
				{ distro: "fedora", version: "42", package: "pritunl-client-electron" },
				{ distro: "fedora", version: "43", package: "pritunl-client-electron" },
				{ distro: "ubuntu", version: "24.04", package: "pritunl-client-electron" },
				{ distro: "ubuntu", version: "25.10", package: "pritunl-client-electron" },
			],

			installers: {
				macos: {
					label: "macOS",
					version: "1.3.4566.62",
					url: "https://github.com/pritunl/pritunl-client/releases/download/$version/Pritunl.pkg.zip",
					hashUrl: "https://raw.githubusercontent.com/pritunl/pritunl-client/master/SHA256",
				},
				windows: {
					label: "Windows",
					version: "1.3.4566.62",
					url: "https://github.com/pritunl/pritunl-client/releases/download/$version/Pritunl.exe",
					hashUrl: "https://raw.githubusercontent.com/pritunl/pritunl-client/master/SHA256",
				},
			},
		},

		support: {
			title: "Support",
			description: "Email and community forums available for support. Subscribe to the Substack for security and update announcements.",
			buttons: [
				{ label: "Email Support", link: "https://support.pritunl.com", icon: Mail },
				{ label: "Community Forum", link: "https://forum.pritunl.com", icon: Discourse },
				{ label: "Documentation", link: "https://docs.pritunl.com/kb/vpn", icon: GitBook },
				{ label: "Substack Newsletter", link: "https://pritunl.substack.com/subscribe", icon: Substack },
			],
		},

		footer: {
			icon: Pritunl,
			address1: "1700 7th Ave Ste 116-211",
			address2: "Seattle, WA 98101",
			phone: "(206) 202-2276",
			copyright: `Pritunl, Inc © ${new Date().getFullYear()}`,
			privacy: "/privacy",
			terms: "/terms",
			twitter: "https://x.com/pritunl",
			bluesky: "https://bsky.app/profile/pritunl.bsky.social",
			github: "https://github.com/pritunl/pritunl",
			linkedin: "https://linkedin.com/company/pritunl",
			substack: "https://pritunl.substack.com",
		},
	},

	pages: {
		home: Home,
		"vpc": {
			title: "Pritunl - Multi-Cloud VPC Peering",
			description: "Free and open source enterprise VPN server with distributed architecture and scalability.",

			badge: "Site-to-Site Multi-Cloud",
			heading: [
				[
					{ text: "Multi-Cloud VPC Peering" },
				],
			],
			subheading: "Interconnect VPC networks using WireGuard or IPsec across AWS, Google Cloud and Oracle Cloud to provide reliable peering with automatic failover that can scale horizontally.",

			buttons: [
				{
					label: "Live Demo",
					href: "https://demo.pritunl.com",
					style: "secondary",
					external: true,
				},
				{
					label: "Get Started",
					href: "https://docs.pritunl.com/kb/vpn/link",
					style: "primary",
					external: true,
				},
			],

			featureBlocks: [
				{
					type: "right",
					title: "Reliable VPC Networking",
					description: "Interconnect your VPC networks and provide remote access in minutes. Pritunl can handle both small and large use cases on AWS without any complicated configuration.",
					image: "vpn_infrastructure",
					imageAlt: "High Availability Infrastructure",
					imageNoRing: true,
					items: [
						{
							icon: Shield,
							title: "WireGuard and IPsec Links",
							description: "Create high performance site-to-site links between datacenters and cloud networks using WireGuard and IPsec with support for both hub-and-spoke and mesh topologies.",
						},
						{
							icon: RefreshCw,
							title: "Automated Failover",
							description: "Automatically update cloud provider routing tables using native APIs when a link failure is detected, ensuring traffic is rerouted to a healthy node with no manual intervention.",
						},
						{
							icon: Globe,
							title: "Multi-Cloud Connectivity",
							description: "Link networks across AWS, Google Cloud, Azure, Oracle Cloud, Pritunl Cloud, Hetzner and on-premise datacenters from a single management interface with unified routing and monitoring.",
						},
						{
							icon: Binary,
							title: "IPv6 Support",
							description: "Full IPv6 support for both client connections and site-to-site links with dual-stack networking, allowing seamless connectivity across IPv4 and IPv6 networks.",
						},
					],
				},
				{
					type: "grid",
					title: "Supported Link Providers",
					link: "https://docs.pritunl.com/kb/vpn/link",
					linkLabel: "Explore VPN Link Documentation",
					linkIcon: Network,
					gridItems: [
						{
							title: "Amazon AWS",
							description: "Create site-to-site VPN links between Pritunl servers and AWS VPC networks.",
							image: AmazonAws,
							imageAlt: "Amazon AWS",
							imageColor: "text-white",
							imageNoRing: true,
							imageFit: true,
							imageBox: "p-5 h-30",
							link: "https://docs.pritunl.com/kb/vpn/link/aws",
							linkLabel: "View AWS Documentation",
							external: true,
						},
						{
							title: "Google Cloud",
							description: "Establish VPN links between Pritunl servers and Google Cloud VPC networks.",
							image: GoogleCloud,
							imageAlt: "Google Cloud",
							imageColor: "text-white",
							imageNoRing: true,
							imageFit: true,
							imageBox: "p-5 h-30",
							link: "https://docs.pritunl.com/kb/vpn/link/google-cloud",
							linkLabel: "View Google Cloud Documentation",
							external: true,
						},
						{
							title: "Microsoft Azure",
							description: "Connect Pritunl servers to Azure virtual networks with site-to-site VPN links.",
							image: MicrosoftAzure,
							imageAlt: "Microsoft Azure",
							imageNoRing: true,
							imageFit: true,
							imageBox: "p-5 h-30",
							link: "https://docs.pritunl.com/kb/vpn/link/azure-link",
							linkLabel: "View Azure Documentation",
							external: true,
						},
						{
							title: "Oracle Cloud",
							description: "Link Pritunl servers to Oracle Cloud Infrastructure virtual cloud networks.",
							image: Oracle,
							imageAlt: "Oracle Cloud",
							imageColor: "text-[#f80102]",
							imageNoRing: true,
							imageFit: true,
							imageBox: "p-5 h-30",
							link: "https://docs.pritunl.com/kb/vpn/link/oracle-cloud",
							linkLabel: "View Oracle Cloud Documentation",
							external: true,
						},
						{
							title: "Pritunl Cloud",
							description: "Deploy VPN links natively within the Pritunl Cloud virtualization platform.",
							image: PritunlCloud,
							imageAlt: "Pritunl Cloud",
							imageColor: "text-white",
							imageNoRing: true,
							imageFit: true,
							imageBox: "p-5 h-30",
							link: "https://docs.pritunl.com/kb/cloud",
							linkLabel: "View Pritunl Cloud Documentation",
							external: true,
						},
						{
							title: "Hetzner",
							description: "Build site-to-site VPN links between Pritunl servers and Hetzner Cloud networks.",
							image: Hetzner,
							imageAlt: "Hetzner",
							imageColor: "text-[#d50c2d]",
							imageNoRing: true,
							imageFit: true,
							imageBox: "p-5 h-30",
							link: "https://docs.pritunl.com/kb/vpn/link",
							linkLabel: "View Hetzner Documentation",
							external: true,
						},
					],
				},
				{
					type: "grid",
					title: "Dynamic DNS",
					description: "Automatically manage DNS records for connected VPN users and forward queries to remote networks.",
					gridItems: [
						{
							icon: AtSign,
							title: "DNS Mapping",
							description: "All connected users and devices are automatically mapped to a DNS domain using their username and organization name, such as user0.organization0.vpn.",
						},
						{
							icon: Route,
							title: "DNS Forwarding",
							description: "Forward DNS queries to a DNS server on a remote network such as a Consul server on an AWS VPC. Map user domains to internal services, for example search.user.org.vpn resolves to search.node.consul.",
						},
					],
				},
			],
		},
		"sso": {
			title: "Pritunl - Single Sign On",
			description: "Free and open source enterprise VPN server with distributed architecture and scalability.",

			badge: "Secure Single Sign On VPN",
			heading: [
				[
					{ text: "Pritunl " },
					{ text: "Server", highlight: true },
					{ text: " Single Sign On" },
				],
			],
			subheading: "Securely deploy remote access to thousands of users using their existing company account with support for several single sign-on providers and protocols.",

			buttons: [
				{
					label: "Live Demo",
					href: "https://demo.pritunl.com",
					style: "secondary",
					external: true,
				},
				{
					label: "Get Started",
					href: "https://docs.pritunl.com/kb/vpn/sso/connection-authentication",
					style: "primary",
					external: true,
				},
			],

			featureBlocks: [
				{
					type: "grid",
					title: "Single Sign On Providers",
					link: "https://docs.pritunl.com/kb/vpn/sso/connection-authentication",
					linkLabel: "Explore Single Sign-On Documentation",
					linkIcon: IdCard,
					gridItems: [
						{
							title: "Google Workspace",
							description: "Authenticate VPN users with Google Workspace accounts using OAuth single sign-on.",
							image: GoogleWorkspace,
							imageAlt: "Google Workspace",
							imageColor: "text-white",
							imageNoRing: true,
							imageFit: true,
							imageBox: "p-5 h-30",
							link: "https://docs.pritunl.com/kb/vpn/sso/google",
							linkLabel: "View Google Workspace Documentation",
							external: true,
						},
						{
							title: "Okta",
							description: "Integrate Okta identity management for SAML-based VPN authentication. Multi factor supported with Okta Verify app.",
							image: Okta,
							imageAlt: "Okta",
							imageColor: "text-white",
							imageNoRing: true,
							imageFit: true,
							imageBox: "p-5 h-30",
							link: "https://docs.pritunl.com/kb/vpn/sso/okta",
							linkLabel: "View Okta Documentation",
							external: true,
						},
						{
							title: "OneLogin",
							description: "Connect OneLogin for centralized SAML single sign-on to your VPN servers. Multi factor supported with OneLogin Protect app.",
							image: OneLogin,
							imageAlt: "OneLogin",
							imageColor: "text-white",
							imageNoRing: true,
							imageFit: true,
							imageBox: "p-5 h-30",
							link: "https://docs.pritunl.com/kb/vpn/sso/onelogin",
							linkLabel: "View OneLogin Documentation",
							external: true,
						},
						{
							title: "Microsoft Entra",
							description: "Enable VPN authentication with Microsoft Entra ID using SAML or Azure AD integration.",
							image: MicrosoftEntra,
							imageAlt: "Microsoft Entra",
							imageColor: "text-white",
							imageNoRing: true,
							imageFit: true,
							imageBox: "p-5 h-30",
							link: "https://docs.pritunl.com/kb/vpn/sso/azure",
							linkLabel: "View Microsoft Entra Documentation",
							external: true,
						},
						{
							title: "Auth0",
							description: "Configure Auth0 as an identity provider for flexible VPN single sign-on.",
							image: Auth0,
							imageAlt: "Auth0",
							imageColor: "text-white",
							imageNoRing: true,
							imageFit: true,
							imageBox: "p-5 h-30",
							link: "https://docs.pritunl.com/kb/vpn/sso/auth0",
							linkLabel: "View Auth0 Documentation",
							external: true,
						},
						{
							title: "JumpCloud",
							description: "Integrate JumpCloud directory for SAML-based VPN user authentication.",
							image: JumpCloud,
							imageAlt: "JumpCloud",
							imageColor: "text-white",
							imageNoRing: true,
							imageFit: true,
							imageBox: "p-5 h-30",
							link: "https://docs.pritunl.com/kb/vpn/sso/jumpcloud",
							linkLabel: "View JumpCloud Documentation",
							external: true,
						},
						{
							title: "Duo Security",
							description: "Add Duo push-based multi-factor authentication to VPN connections.",
							image: Duo,
							imageAlt: "Duo",
							imageColor: "text-white",
							imageNoRing: true,
							imageFit: true,
							imageBox: "p-5 h-30",
							link: "https://docs.pritunl.com/kb/vpn/sso/duo",
							linkLabel: "View Duo Security Documentation",
							external: true,
						},
						{
							title: "YubiKey",
							description: "Require YubiKey hardware token verification for VPN authentication.",
							image: Yubico,
							imageAlt: "Yubico",
							imageColor: "text-white",
							imageNoRing: true,
							imageFit: true,
							imageBox: "p-5 h-30",
							link: "https://docs.pritunl.com/kb/vpn/sso/yubikey",
							linkLabel: "View YubiKey Documentation",
							external: true,
						},
						{
							title: "Slack",
							description: "Authenticate VPN users with Slack workspace accounts using OAuth single sign-on.",
							image: Slack,
							imageAlt: "Slack",
							imageColor: "text-white",
							imageNoRing: true,
							imageFit: true,
							imageBox: "p-5 h-30",
							link: "https://docs.pritunl.com/kb/vpn/sso/slack",
							linkLabel: "View Slack Documentation",
							external: true,
						},
					],
				},
				{
					type: "grid",
					title: "Custom Authentication",
					description: "Custom single sign-on authentication configurations are also available.",
					gridItems: [
						{
							title: "RADIUS",
							description: "Authenticate VPN users against a RADIUS server for centralized credential management.",
							image: FreeRadius,
							imageAlt: "FreeRADIUS",
							imageColor: "text-white",
							imageNoRing: true,
							imageFit: true,
							imageBox: "p-5 h-30",
							link: "https://docs.pritunl.com/kb/vpn/sso/active-directory",
							linkLabel: "View RADIUS Documentation",
							external: true,
						},
						{
							title: "Custom Plugin",
							description: "Build custom authentication logic with a Python-based plugin system.",
							image: PritunlDev,
							imageAlt: "Pritunl Plugin",
							imageColor: "text-white",
							imageNoRing: true,
							imageFit: true,
							imageBox: "p-5 h-30",
							link: "https://docs.pritunl.com/kb/vpn/system/plugins",
							linkLabel: "View Plugin Documentation",
							external: true,
						},
						{
							title: "Windows Active Directory",
							description: "Authenticate VPN users against a local Active Directory domain using RADIUS integration.",
							image: Windows,
							imageAlt: "Windows",
							imageColor: "text-white",
							imageNoRing: true,
							imageFit: true,
							imageBox: "p-5 h-30",
							link: "https://docs.pritunl.com/kb/vpn/sso/active-directory",
							linkLabel: "View Active Directory Documentation",
							external: true,
						},
					],
				},
			],
		},
		"security": {
			title: "Pritunl - Advanced Security",
			description: "Pritunl is the most secure VPN server available and the only VPN server to offer up to five layers of authentication. Including a user certificate, six digit user pin, two-factor authenticator, single sign-on and mobile push authentication.",

			badge: "Advanced VPN Security",
			heading: [
				[
					{ text: "Advanced " },
					{ text: "Security", highlight: true },
				],
			],
			subheading: "Pritunl is the most secure VPN server available and the only VPN server to offer up to five layers of authentication. Including a user certificate, six digit user pin, two-factor authenticator, single sign-on and mobile push authentication.",

			buttons: [
				{
					label: "Live Demo",
					href: "https://demo.pritunl.com",
					style: "secondary",
					external: true,
				},
				{
					label: "Learn More",
					href: "https://docs.pritunl.com/kb/vpn/security/features",
					style: "primary",
					external: true,
				},
			],

			featureBlocks: [
				{
					type: "grid",
					title: "Security Features",
					link: "https://docs.pritunl.com/kb/vpn/security/features",
					linkLabel: "View Security Features Documentation",
					linkIcon: ShieldCheck,
					gridItems: [
						{
							icon: ScrollText,
							title: "User Auditing",
							description: "Audit user and administrator events to assist in intrusion detection, improve security and fulfill regulatory requirements.",
							link: "https://docs.pritunl.com/kb/vpn/system/auditing",
							linkLabel: "View Auditing Documentation",
						},
						{
							icon: LogIn,
							title: "Single Sign-On",
							description: "Prevent phishing attacks, add additional layers of security and enforce user security policies with single sign-on. Pritunl has full support for several single sign-on providers without any complicated setup.",
							link: "https://docs.pritunl.com/kb/vpn/sso/connection-authentication",
							linkLabel: "View Single Sign-On Documentation",
						},
						{
							icon: Fingerprint,
							title: "Device Authentication",
							description: "TPM and Apple Secure Enclave device authentication provides hardware-level identity verification, ensuring only trusted and authorized devices can establish VPN connections.",
							link: "https://docs.pritunl.com/kb/vpn/security/device-authentication",
							linkLabel: "View Device Authentication Documentation",
						},
						{
							icon: ShieldCheck,
							title: "SELinux",
							description: "Pritunl has full support for SELinux with included policies to restrict each component for improved security.",
							link: "https://docs.pritunl.com/kb/vpn/security/features",
							linkLabel: "View Security Documentation",
						},
					],
				},
			],
		},
		"infrastructure": {
			title: "Pritunl - Distributed and Scalable Infrastructure",
			description: "Quickly scale to thousands of users with high availability in a cloud environment without the need for expensive proprietary hardware.",

			badge: "Scalable Infrastructure",
			heading: [
				[
					{ text: "Distributed and Scalable " },
					{ text: "Infrastructure", highlight: true },
				],
			],
			subheading: "Quickly scale to thousands of users with high availability in a cloud environment without the need for expensive proprietary hardware.",

			buttons: [
				{
					label: "Live Demo",
					href: "https://demo.pritunl.com",
					style: "secondary",
					external: true,
				},
				{
					label: "Learn More",
					href: "https://docs.pritunl.com/kb/vpn/system/infrastructure",
					style: "primary",
					external: true,
				},
			],

			heroImage: {
				image: "vpn_servers",
				alt: "Pritunl Distributed Infrastructure",
				ring: false,
				noBorder: true,
				small: true,
			},

			featureBlocks: [
				{
					type: "grid",
					title: "Reliable Infrastructure",
					link: "https://docs.pritunl.com/kb/vpn/system/infrastructure",
					linkLabel: "View Infrastructure Documentation",
					linkIcon: Server,
					gridItems: [
						{
							icon: DatabaseBackup,
							title: "Replication and High Availability",
							description: "All servers operate as equal peers with no single point of failure. When an instance fails, connected clients are automatically routed to a healthy node with no manual intervention required.",
							link: "https://medium.com/@pritunl/pritunl-20k-clients-e990a399e954",
							linkIcon: FlaskConical,
							linkLabel: "View 20k Concurrent Clients Test",
						},
						{
							icon: Scaling,
							title: "Scale Complex Configurations",
							description: "Deploy complex multi-server topologies and site-to-site network links with minimal configuration. Redundant link design ensures failover without unexpected outages.",
							link: "https://docs.pritunl.com/kb/vpn/system/scaling",
							linkIcon: BookOpen,
							linkLabel: "Explore Scaling Documentation",
						},
					],
				},
				{
					type: "logos",
					title: "Multi-Cloud VPC Peering",
					description: "Create multi-cloud WireGuard or IPsec site-to-site links with Pritunl Link. Available for AWS, Google Cloud, Azure, Oracle Cloud, Pritunl Cloud and Hetzner.",
					link: "/vpc",
					linkLabel: "Explore VPC Peering Features",
					linkIcon: Network,
					logoItems: [
						{
							image: AmazonAws,
							imageAlt: "Amazon AWS",
							imageColor: "text-white",
							link: "https://docs.pritunl.com/kb/vpn/link/aws",
							external: true,
						},
						{
							image: GoogleCloud,
							imageAlt: "Google Cloud",
							imageColor: "text-white",
							link: "https://docs.pritunl.com/kb/vpn/link/google-cloud",
							external: true,
						},
						{
							image: MicrosoftAzure,
							imageAlt: "Microsoft Azure",
							link: "https://docs.pritunl.com/kb/vpn/link/azure-link",
							external: true,
						},
						{
							image: Oracle,
							imageAlt: "Oracle Cloud",
							imageColor: "text-[#f80102]",
							link: "https://docs.pritunl.com/kb/vpn/link/oracle-cloud",
							external: true,
						},
						{
							image: PritunlCloud,
							imageAlt: "Pritunl Cloud",
							imageColor: "text-white",
							link: "https://cloud.pritunl.com",
							external: true,
						},
						{
							image: Hetzner,
							imageAlt: "Hetzner",
							imageColor: "text-[#d50c2d]",
							link: "https://docs.pritunl.com/kb/vpn/link",
							external: true,
						},
					],
				},
				{
					type: "grid",
					title: "Scalable Architecture",
					gridItems: [
						{
							icon: DatabaseZap,
							title: "Built on MongoDB",
							description: "Pritunl is built on MongoDB, a reliable and scalable database that can be quickly deployed. With built in support for replication a reliable database can be setup in minutes making a Pritunl cluster deployment fast and easy.",
						},
						{
							icon: Activity,
							title: "Monitoring with InfluxDB",
							description: "Monitor Pritunl clusters using InfluxDB with tools such as Grafana.",
						},
						{
							icon: RefreshCw,
							title: "Automated Failover",
							description: "Automated failover ensures all VPN servers are running and in the event that an instance fails the VPN server will automatically be started on a healthy instance.",
						},
						{
							icon: Copy,
							title: "Server Replication",
							description: "Full support for server replication to scale clusters for thousands of concurrent users. Clients are automatically routed between replicas to maintain client-to-client communication. Automatic VXLan management for replication across availability zones.",
						},
					],
				},
			],
		},
		"platforms": {
			title: "Pritunl - Platform and Device Support",
			description: "Pritunl supports all OpenVPN clients and the Pritunl Client is available on macOS, Windows and Linux.",

			badge: "Cross Platform VPN",
			heading: [
				[
					{ text: "Platform and " },
					{ text: "Device", highlight: true },
					{ text: " Support" },
				],
			],
			subheading: "Pritunl supports all OpenVPN clients and the Pritunl Client is available on macOS, Windows and Linux.",

			buttons: [
				{
					label: "Live Demo",
					href: "https://demo.pritunl.com",
					style: "secondary",
					external: true,
				},
				{
					label: "View Client Homepage",
					href: "https://client.pritunl.com",
					style: "primary",
					external: true,
				},
			],

			heroImages: [
				{
					image: "client_windows",
					alt: "Pritunl Client Windows",
					rounded: "rounded-lg",
				},
				{
					image: "client_macos",
					alt: "Pritunl Client macOS",
					rounded: "rounded-xl",
				},
				{
					image: "client_linux",
					alt: "Pritunl Client Linux",
					rounded: "rounded-sm",
				},
			],

			installers: {
				macos: {
					label: "macOS",
					version: "1.3.4566.62",
					url: "https://github.com/pritunl/pritunl-client/releases/download/$version/Pritunl.pkg.zip",
					hashUrl: "https://raw.githubusercontent.com/pritunl/pritunl-client/master/SHA256",
				},
				windows: {
					label: "Windows",
					version: "1.3.4566.62",
					url: "https://github.com/pritunl/pritunl-client/releases/download/$version/Pritunl.exe",
					hashUrl: "https://raw.githubusercontent.com/pritunl/pritunl-client/master/SHA256",
				},
			},

			installTitle: "Client Installation",
			installDescription: "Select your distribution to view installation instructions.",
			repositories: [
				{ distro: "arch", version: "", package: "pritunl-client-electron" },
				{ distro: "alma", version: "10", package: "pritunl-client-electron" },
				{ distro: "oracle", version: "10", package: "pritunl-client-electron" },
				{ distro: "debian", version: "13", package: "pritunl-client-electron" },
				{ distro: "fedora", version: "42", package: "pritunl-client-electron" },
				{ distro: "fedora", version: "43", package: "pritunl-client-electron" },
				{ distro: "ubuntu", version: "24.04", package: "pritunl-client-electron" },
				{ distro: "ubuntu", version: "25.10", package: "pritunl-client-electron" },
			],
		},
		"terms": {
			legal: `PRITUNL TERMS OF SERVICE
Last Updated: April 18, 2014

These terms of service ("Terms") apply to your access and use of Pritunl (the "Service") public services including the homepages, documentation and forum. These terms do not apply to the usage of self-hosted software provided by Pritunl. Please read them carefully.

Accepting these Terms

If you access or use the Service, it means you agree to be bound by all of the terms below. So, before you use the Service, please read all of the terms. If you don't agree to all of the terms below, please do not use the Service. Also, if a term does not make sense to you, please let us know by e-mailing "contact@pritunl.com".

Changes to these Terms

We reserve the right to modify these Terms at any time. For instance, we may need to change these Terms if we come out with a new feature or for some other reason.

Whenever we make changes to these Terms, the changes are effective 24 hours after we post such revised Terms (indicated by revising the date at the top of these Terms) or upon your acceptance if we provide a mechanism for your immediate acceptance of the revised Terms (such as a click-through confirmation or acceptance button). It is your responsibility to check Pritunl for changes to these Terms.

If you continue to use the Service after the revised Terms go into effect, then you have accepted the changes to these Terms.

Privacy Policy

For information about how we collect and use information about users of the Service, please check out our privacy policy available at http://pritunl.com.

Third-Party Services

From time to time, we may provide you with links to third party websites or services that we do not own or control. Your use of the Service may also include the use of applications that are developed or owned by a third party. Your use of such third party applications, websites, and services is governed by that party's own terms of service or privacy policies. We encourage you to read the terms and conditions and privacy policy of any third party application, website or service that you visit or use.

Creating Accounts

When you create an account or use another service to log in to the Service, you agree to maintain the security of your password and accept all risks of unauthorized access to any data or other information you provide to the Service.

If you discover or suspect any Service security breaches, please let us know as soon as possible.

Your Content & Conduct

Content that is libelous, defamatory, bigoted, fraudulent or deceptive;
Content that is illegal or unlawful, that would otherwise create liability;
Content that may infringe or violate any patent, trademark, trade secret, copyright, right of privacy, right of publicity or other intellectual or other right of any party;
Mass or repeated promotions, political campaigning or commercial messages directed at users who do not follow you (SPAM);
Private information of any third party (e.g., addresses, phone numbers, email addresses, Social Security numbers and credit card numbers); and
Viruses, corrupted data or other harmful, disruptive or destructive files or code.
Also, you agree that you will not do any of the following in connection with the Service or other users:

Use the Service in any manner that could interfere with, disrupt, negatively affect or inhibit other users from fully enjoying the Service or that could damage, disable, overburden or impair the functioning of the Service;
Impersonate or post on behalf of any person or entity or otherwise misrepresent your affiliation with a person or entity;
Collect any personal information about other users, or intimidate, threaten, stalk or otherwise harass other users of the Service;
Create an account or post any content if you are not over 13 years of age years of age; and
Circumvent or attempt to circumvent any filtering, security measures, rate limits or other features designed to protect the Service, users of the Service, or third parties.

Pritunl Materials

We put a lot of effort into creating the Service including, the logo and all designs, text, graphics, pictures, information and other content (excluding your content). This property is owned by us or our licensors and it is protected by U.S. and international copyright laws. We grant you the right to use it.

However, unless we expressly state otherwise, your rights do not include: (i) publicly performing or publicly displaying the Service; (ii) modifying or otherwise making any derivative uses of the Service or any portion thereof; (iii) using any data mining, robots or similar data gathering or extraction methods; (iv) downloading (other than page caching) of any portion of the Service or any information contained therein; (v) reverse engineering or accessing the Service in order to build a competitive product or service; or (vi) using the Service other than for its intended purposes. If you do any of this stuff, we may terminate your use of the Service.

Hyperlinks and Third Party Content

You may create a hyperlink to the Service. But, you may not use, frame or utilize framing techniques to enclose any of our trademarks, logos or other proprietary information without our express written consent.

Pritunl makes no claim or representation regarding, and accepts no responsibility for third party websites accessible by hyperlink from the Service or websites linking to the Service. When you leave the Service, you should be aware that these Terms and our policies no longer govern.

If there is any content on the Service from you and others, we don't review, verify or authenticate it, and it may include inaccuracies or false information. We make no representations, warranties, or guarantees relating to the quality, suitability, truth, accuracy or completeness of any content contained in the Service. You acknowledge sole responsibility for and assume all risk arising from your use of or reliance on any content.

Unavoidable Legal Stuff

THE SERVICE AND ANY OTHER SERVICE AND CONTENT INCLUDED ON OR OTHERWISE MADE AVAILABLE TO YOU THROUGH THE SERVICE ARE PROVIDED TO YOU ON AN AS IS OR AS AVAILABLE BASIS WITHOUT ANY REPRESENTATIONS OR WARRANTIES OF ANY KIND. WE DISCLAIM ANY AND ALL WARRANTIES AND REPRESENTATIONS (EXPRESS OR IMPLIED, ORAL OR WRITTEN) WITH RESPECT TO THE SERVICE AND CONTENT INCLUDED ON OR OTHERWISE MADE AVAILABLE TO YOU THROUGH THE SERVICE WHETHER ALLEGED TO ARISE BY OPERATION OF LAW, BY REASON OF CUSTOM OR USAGE IN THE TRADE, BY COURSE OF DEALING OR OTHERWISE.

IN NO EVENT WILL PRITUNL BE LIABLE TO YOU OR ANY THIRD PARTY FOR ANY SPECIAL, INDIRECT, INCIDENTAL, EXEMPLARY OR CONSEQUENTIAL DAMAGES OF ANY KIND ARISING OUT OF OR IN CONNECTION WITH THE SERVICE OR ANY OTHER SERVICE AND/OR CONTENT INCLUDED ON OR OTHERWISE MADE AVAILABLE TO YOU THROUGH THE SERVICE, REGARDLESS OF THE FORM OF ACTION, WHETHER IN CONTRACT, TORT, STRICT LIABILITY OR OTHERWISE, EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES OR ARE AWARE OF THE POSSIBILITY OF SUCH DAMAGES. OUR TOTAL LIABILITY FOR ALL CAUSES OF ACTION AND UNDER ALL THEORIES OF LIABILITY WILL BE LIMITED TO THE AMOUNT YOU PAID TO PRITUNL. THIS SECTION WILL BE GIVEN FULL EFFECT EVEN IF ANY REMEDY SPECIFIED IN THIS AGREEMENT IS DEEMED TO HAVE FAILED OF ITS ESSENTIAL PURPOSE.

You agree to defend, indemnify and hold us harmless from and against any and all costs, damages, liabilities, and expenses (including attorneys' fees, costs, penalties, interest and disbursements) we incur in relation to, arising from, or for the purpose of avoiding, any claim or demand from a third party relating to your use of the Service or the use of the Service by any person using your account, including any claim that your use of the Service violates any applicable law or regulation, or the rights of any third party, and/or your violation of these Terms.

Governing Law

The validity of these Terms and the rights, obligations, and relations of the parties under these Terms will be construed and determined under and in accordance with the laws of the New York, without regard to conflicts of law principles.

Jurisdiction

You expressly agree that exclusive jurisdiction for any dispute with the Service or relating to your use of it, resides in the courts of the New York and you further agree and expressly consent to the exercise of personal jurisdiction in the courts of the New York in connection with any such dispute including any claim involving Service. You further agree that you and Service will not commence against the other a class action, class arbitration or other representative action or proceeding.

Termination

If you breach any of these Terms, we have the right to suspend or disable your access to or use of the Service.

Entire Agreement

These Terms constitute the entire agreement between you and Pritunl regarding the use of the Service, superseding any prior agreements between you and Pritunl relating to your use of the Service.

Feedback

Please let us know what you think of the Service, these Terms and, in general, Pritunl. When you provide us with any feedback, comments or suggestions about the Service, these Terms and, in general, Pritunl, you irrevocably assign to us all of your right, title and interest in and to your feedback, comments and suggestions.

Questions & Contact Information

Questions or comments about the Service may be directed to us at the email address "contact@pritunl.com".`,
		},
		"privacy": {
			legal: `PRITUNL PRIVACY POLICY
Last Revised: April 18, 2014

Our privacy policy applies to information we collect when you use or access Pritunl public services including the homepages, documentation and forum. This policy does not apply to the usage of self-hosted software provided by Pritunl. We may change this privacy policy from time to time. Whenever we make changes to this privacy policy, the changes are effective 24 hours after we post the revised privacy policy (as indicated by revising the date at the top of our privacy policy). We encourage you to review our privacy policy whenever you access our services to stay informed about our information practices and the ways you can help protect your privacy.

Collection of Information

Information You Provide to Us

We collect information you provide directly to us. For example, we collect information when you participate in any interactive features of our services, fill out a form, request customer support, provide any contact or identifying information or otherwise communicate with us. The types of information we may collect include your name, email address, postal address, credit card information and other contact or identifying information you choose to provide.

Information We Collect Automatically When You Use the Services

When you access or use our services, we automatically collect information about you, including:

Log Information: We log information about your use of our services, including the type of browser you use, access times, pages viewed, your IP address and the page you visited before navigating to our services.
Device Information: We collect information about the computer you use to access our services, including the hardware model, and operating system and version.
Location Information: We may collect information about the location of your device each time you access or use one of our mobile applications or otherwise consent to the collection of this information.
Information Collected by Cookies and Other Tracking Technologies: We use various technologies to collect information, and this may include sending cookies to your computer. Cookies are small data files stored on your hard drive or in your device memory that helps us to improve our services and your experience, see which areas and features of our services are popular and count visits. We may also collect information using web beacons (also known as "tracking pixels"). Web beacons are electronic images that may be used in our services or emails and to track count visits or understand usage and campaign effectiveness.
For more details about how we collect information, including details about cookies and how to disable them, please see "Your Information Choices" below.

Information We Collect From Other Sources

In order to provide you with access to the Service, or to provide you with better service in general, we may combine information obtained from other sources (for example, a third-party service whose application you have authorized or used to sign in) and combine that with information we collect through our services.

Use of Information

We use information about you for various purposes, including to:

Provide, maintain and improve our services;
Provide services you request, process transactions and to send you related information;
Send you technical notices, updates, security alerts and support and administrative messages;
Respond to your comments, questions and requests and provide customer service;
Communicate with you about news and information related to our service;
Monitor and analyze trends, usage and activities in connection with our services; and
Personalize and improve our services.
By accessing and using our services, you consent to the processing and transfer of your information in and to the United States and other countries.

Sharing of Information

We may share personal information about you as follows:

With third party vendors and other service providers who need access to your information to carry out work on our behalf;
If we believe disclosure is reasonably necessary to comply with any applicable law, regulation, legal process or governmental request;
To enforce applicable user agreements or policies, including our Terms of Service http://pritunl.com; and to protect us, our users or the public from harm or illegal activities;
In connection with any merger, sale of Pritunl assets, financing or acquisition of all or a portion of our business to another company; and
If we notify you through our services (or in our privacy policy) that the information you provide will be shared in a particular manner and you provide such information.
We may also share aggregated or anonymized information that does not directly identify you.

Third Party Analytics

We may allow third parties to provide analytics services. These third parties may use cookies, web beacons and other technologies to collect information about your use of the services and other websites, including your IP address, web browser, pages viewed, time spent on pages, links clicked and conversion information. This information may be used by us and third parties to, among other things, analyze and track data, determine the popularity of certain content and other websites and better understand your online activity. Our privacy policy does not apply to, and we are not responsible for, third party cookies, web beacons or other tracking technologies and we encourage you to check the privacy policies of these third parties to learn more about their privacy practices.

Security

We take reasonable measures to help protect personal information from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction.

Your Information Choices

Location Information

When you first launch any of our mobile applications that collect location information, you will be asked to consent to the application's collection of this information. If you initially consent to our collection of location information, you can subsequently stop the collection of this information at any time by changing the preferences on your mobile device. [If you do so, our mobile applications, or certain features thereof, will no longer function.] You may also stop our collection of location information by following the standard uninstall process to remove all of our mobile applications from your device.

Cookies

Most web browsers are set to accept cookies by default. If you prefer, you can usually choose to set your browser to remove or reject browser cookies. Please note that if you choose to remove or reject cookies, this could affect the availability and functionality of our services.

Promotional Communications

You may opt out of receiving any promotional emails from us by following the instructions in those emails. If you opt out, we may still send you non-promotional communications, such as those about your account or our ongoing business relations.

Your California Privacy Rights

California law permits residents of California to request certain details about how their information is shared with third parties for direct marketing purposes. If you are a California resident and would like to make such a request, please contact us at "contact@pritunl.com". However, please note that under the law, Services such as ours that permit California residents to opt in to, or opt out of, this type of sharing are not required to provide such information upon receiving a request, but rather may respond by notifying the user of his or her right to prevent the disclosure. To opt out of having information about you shared with third parties for direct marketing purposes, please please contact us at "contact@pritunl.com".

Contact Us

If you have any questions about this privacy policy, please contact us at: "contact@pritunl.com".`,
		},
	},
}

export default definition
