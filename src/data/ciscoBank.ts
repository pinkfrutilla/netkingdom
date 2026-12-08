export type ThemeMode = "princess" | "knight" | "normal";
export type SectionId = "ccna1" | "ccna2" | "ccna3" | "custom" | "upload";
export type StudyMode = "flashcards" | "mcq" | "match" | "subnetting" | "cli";
export type MoodType = "idle" | "happy" | "angry" | "defeat";

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  tag: string;
}

export interface MCQItem {
  id: string;
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface MatchSet {
  id: string;
  title: string;
  pairs: { left: string; right: string }[];
}

export interface CLIItem {
  id: string;
  prompt: string;
  scenario: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface SubnetQuestion {
  ip: string;
  cidr: number;
  ask: string;
  correct: string;
  hint: string;
  options: string[];
}

export const PRINCESS_SPRITES: Record<string, string> = {
  pink: "/sprites/princess-pink.png",
  angry: "/sprites/princess-angry.png",
  happy: "/sprites/princess-happy.png",
  blue: "/sprites/princess-blue.png",
  rpg: "/sprites/princess-rpg.png",
  lavender: "/sprites/princess-lavender.png",
};

export const KNIGHT_SPRITES: Record<string, string> = {
  iron: "/sprites/knight-iron.png",
  angry: "/sprites/knight-angry.png",
  happy: "/sprites/knight-happy.png",
  flame: "/sprites/knight-flame.png",
  lightning: "/sprites/knight-lightning.png",
  golden: "/sprites/knight-golden.png",
};

export const OUTFITS_DEF = [
  { id: "pink", name: "Rosa Real", sprite: PRINCESS_SPRITES.pink, unlockHint: "Disponible desde el inicio", requiredBadges: [] as string[] },
  { id: "blue", name: "Zafiro Floral", sprite: PRINCESS_SPRITES.blue, unlockHint: "Logro: Primer Acierto", requiredBadges: ["first_right"] },
  { id: "lavender", name: "Lavanda Pastel", sprite: PRINCESS_SPRITES.lavender, unlockHint: "Logro: Racha de 5 o Subnetting", requiredBadges: ["streak_5", "subnet_pro"] },
  { id: "rpg", name: "Guerrera Pixel RPG", sprite: PRINCESS_SPRITES.rpg, unlockHint: "Logro: CLI Ninja o Conexión Perfecta", requiredBadges: ["cli_ninja", "match_win"] },
];

export const WEAPONS_DEF = [
  { id: "iron", name: "Espada de Hierro", sprite: KNIGHT_SPRITES.iron, unlockHint: "Disponible desde el inicio", requiredBadges: [] as string[] },
  { id: "flame", name: "Espada de Fuego Rubí", sprite: KNIGHT_SPRITES.flame, unlockHint: "Logro: Primer Acierto", requiredBadges: ["first_right"] },
  { id: "lightning", name: "Lanza de Rayo", sprite: KNIGHT_SPRITES.lightning, unlockHint: "Logro: Racha de 5 o Subnetting", requiredBadges: ["streak_5", "subnet_pro"] },
  { id: "golden", name: "Mandoble Legendario", sprite: KNIGHT_SPRITES.golden, unlockHint: "Logro: CLI Ninja o Conexión Perfecta", requiredBadges: ["cli_ninja", "match_win"] },
];

export const DANCES_DEF = [
  { id: "jump", name: "Salto Clásico", icon: "🙌", anim: "dance-jump", unlockHint: "Disponible desde el inicio", requiredBadges: [] as string[] },
  { id: "disco", name: "Baile Disco", icon: "🕺", anim: "dance-disco", unlockHint: "Logro: Primer Acierto", requiredBadges: ["first_right"] },
  { id: "spin", name: "Giro Breakdance 360°", icon: "🌀", anim: "dance-spin", unlockHint: "Logro: Racha de 5 o Subnetting", requiredBadges: ["streak_5", "subnet_pro"] },
  { id: "robot", name: "Paso Robot Pro", icon: "🤖", anim: "dance-robot", unlockHint: "Logro: CLI Ninja o Conexión Perfecta", requiredBadges: ["cli_ninja", "match_win"] },
];

export const PRINCESS_BGS_DEF = [
  { id: "palace", name: "Palacio por Afuera", img: "/backgrounds/princess-palace.jpg", unlockHint: "Disponible desde el inicio", requiredBadges: [] as string[] },
  { id: "pastel", name: "Jardín Pastel", css: "linear-gradient(180deg, #FFD6E8 0%, #FFF0F7 68%, #FBCFE8 100%)", unlockHint: "Disponible desde el inicio", requiredBadges: [] as string[] },
  { id: "bedroom", name: "Habitación Real", img: "/backgrounds/princess-bedroom.jpg", unlockHint: "Logro: Primer Acierto", requiredBadges: ["first_right"] },
  { id: "throne", name: "Salón del Trono", img: "/backgrounds/princess-throne.jpg", unlockHint: "Logro: Racha de 5 o Subnetting", requiredBadges: ["streak_5", "subnet_pro"] },
];

export const KNIGHT_BGS_DEF = [
  { id: "dragon", name: "Pelea contra Dragón", img: "/backgrounds/knight-dragon.jpg", unlockHint: "Disponible desde el inicio", requiredBadges: [] as string[] },
  { id: "castle", name: "Patio del Castillo", css: "linear-gradient(180deg, #BFDBFE 0%, #EFF6FF 68%, #93C5FD 100%)", unlockHint: "Disponible desde el inicio", requiredBadges: [] as string[] },
  { id: "goblins", name: "Bosque de Duendes", img: "/backgrounds/knight-goblins.jpg", unlockHint: "Logro: Primer Acierto", requiredBadges: ["first_right"] },
];

export const STICKMAN_BGS_DEF = [
  { id: "clean", name: "Pizarra Blanca", css: "#F8FAFC", unlockHint: "Disponible desde el inicio", requiredBadges: [] as string[] },
  { id: "grid", name: "Cuadrícula de Redes", css: "radial-gradient(#CBD5E1 1.2px, #F8FAFC 1.2px)", unlockHint: "Disponible desde el inicio", requiredBadges: [] as string[] },
  { id: "cyber", name: "Consola Nocturna", css: "linear-gradient(180deg, #0F172A 0%, #1E293B 100%)", unlockHint: "Logro: Primer Acierto", requiredBadges: ["first_right"] },
];

export const ACHIEVEMENTS_DEF = [
  { id: "first_right", icon: "✨", title: "Primer Acierto", desc: "Desbloquea: Habitación Real, Bosque de Duendes, Zafiro Floral, Espada de Fuego y Baile Disco." },
  { id: "streak_5", icon: "🔥", title: "Racha de 5", desc: "Desbloquea: Salón del Trono, Lavanda Pastel, Lanza de Rayo y Giro Breakdance." },
  { id: "subnet_pro", icon: "🧮", title: "Maestro del Subnetting", desc: "Resuelve 3 Subnetting IPv4. Desbloquea: Salón del Trono, Lavanda Pastel y Giro Breakdance." },
  { id: "cli_ninja", icon: "💻", title: "Cisco CLI Ninja", desc: "Supera 3 desafíos CLI. Desbloquea: Guerrera RPG, Mandoble Legendario y Paso Robot." },
  { id: "match_win", icon: "🔗", title: "Conexión Perfecta", desc: "Completa Unir Conceptos. Desbloquea: Guerrera RPG, Mandoble Legendario y Paso Robot." },
  { id: "stickman_style", icon: "🎨", title: "Estilo Propio", desc: "Personaliza el color de tu Stickman." },
  { id: "uploader", icon: "📚", title: "Apuntes Propios", desc: "Sube o procesa tu primer PPT / informe en la plataforma." },
];

export const ROASTS: Record<ThemeMode, string[]> = {
  princess: [
    "¿En serio pusiste eso?! ¡Hasta un cable cortado conecta mejor que tu cerebro! 😤",
    "¡Ay no, qué vergüenza! Ni un router de 1998 se equivocaría así, cabecita de paquete perdido 🔥",
    "¿Adivinaste al azar o te hackearon las neuronas? ¡Lee bien ese comando Cisco! 💢",
    "¡Qué desastre! Tienes menos conectividad que un switch apagado, concéntrate 😠",
    "¡Error de Capa 8 total! ¿De verdad estudiaste o solo estás apretando botones? 😤",
  ],
  knight: [
    "¡Por mi espada! ¿Cómo fallaste eso?! ¡Hasta un duende configura mejor un router! ⚔️🔥",
    "¡Deshonra para la orden de Cisco! ¡Ese paquete jamás llegará a su destino! 💢",
    "¡¿Qué fue ese comando, escudero?! ¡El dragón se está riendo de nosotros! 😤",
    "¡Error crítico de Capa 8! ¡Ponte el casco y vuelve a leer la pregunta! 🔥",
  ],
  normal: [
    "💢 ¡Oye! ¿De verdad marcaste eso? Hasta un ping con 100% de pérdida tiene más puntería.",
    "💢 ¡Error de Capa 8! Ni siquiera tienes excusa, revisa bien la sintaxis Cisco.",
    "💢 ¡Qué fallo! Concéntrate un segundo antes de perder todos los corazones.",
    "💢 ¿Adivinando al azar? Así no vas a pasar CCNA, ¡vuelve a intentarlo!",
  ],
};

export const PRAISES: Record<ThemeMode, string[]> = {
  princess: [
    "¡Felicitaciones! Tu reino de paquetes fluye sin ninguna pérdida 👑✨",
    "¡Brillante! Eres oficialmente la realeza de Cisco IOS 💖",
    "¡Increíble! Ni un solo paquete caído, ¡estoy súper orgullosa de ti! ✨",
    "¡Así se hace! ¡Vas directo a sacar un 7.0 en Redes! 👑",
  ],
  knight: [
    "¡Victoria gloriosa! ¡Has conquistado este desafío de Cisco como un verdadero caballero! ⚔️✨",
    "¡Magistral! Tu precisión con los comandos es digna de un héroe de CCNA 🛡️",
    "¡Excelente golpe! Ni el dragón ni los duendes podrán detenerte ahora 🏆",
    "¡Felicitaciones, estratega! Tu tabla de enrutamiento es impecable ⚔️",
  ],
  normal: [
    "¡Felicitaciones! Respuesta exacta y sin margen de error ✨",
    "¡Excelente trabajo! Dominaste ese concepto de Cisco al instante 🎯",
    "¡Genial! Mantén ese ritmo y vas a arrasar en tu prueba de Redes 🚀",
    "¡Impecable! Tu racha y precisión técnica van en subida 👏",
  ],
};

export const VICTORY_SPEECHES: Record<ThemeMode, string> = {
  princess: "¡FELICITACIONES! ¡Ganaste el desafío como toda una leyenda de las redes! ¡Tu corona brilla más que nunca! 👑💖✨",
  knight: "¡VICTORIA TOTAL! ¡Has vencido en la batalla de CCNA con honor! ¡El reino de Cisco celebra tu triunfo! ⚔️🏆✨",
  normal: "¡FELICITACIONES! ¡Hora del baile de victoria por ese dominio técnico de Redes Cisco! 🎉🕺",
};

export const CISCO_BANK: Record<"ccna1" | "ccna2" | "ccna3", { title: string; flashcards: Flashcard[]; mcq: MCQItem[]; matches: MatchSet[]; cli: CLIItem[] }> = {
  ccna1: {
    title: "CCNA 1: Introducción a Redes (ITN)",
    flashcards: [
      { id: "c1f1", front: "Modelo OSI — 7 Capas", back: "1. Física, 2. Enlace de Datos, 3. Red, 4. Transporte, 5. Sesión, 6. Presentación, 7. Aplicación.", tag: "OSI" },
      { id: "c1f2", front: "enable / configure terminal", back: "enable pasa del modo EXEC usuario (>) al privilegiado (#). configure terminal (conf t) entra al modo de configuración global (config)#.", tag: "Cisco IOS" },
      { id: "c1f3", front: "copy running-config startup-config", back: "Guarda la configuración activa en RAM hacia la NVRAM para que no se pierda al reiniciar el router o switch Cisco.", tag: "Cisco IOS" },
      { id: "c1f4", front: "show ip interface brief", back: "Muestra un resumen rápido de todas las interfaces, su dirección IPv4 asignada, el estado de Capa 1 (Status) y Capa 2 (Protocol).", tag: "Verificación" },
      { id: "c1f5", front: "Protocolo ARP (Address Resolution Protocol)", back: "Resuelve una dirección IPv4 conocida en su dirección MAC desconocida dentro de la misma red local (LAN) mediante un broadcast.", tag: "Capa 2/3" },
      { id: "c1f6", front: "TCP vs UDP", back: "TCP es orientado a conexión, confiable (3-way handshake, ACK, control de flujo). UDP es sin conexión, rápido y sin retransmisión (DNS, VoIP, DHCP).", tag: "Capa 4" },
    ],
    mcq: [
      { id: "c1m1", q: "¿Qué capa del modelo OSI se encarga del direccionamiento lógico (IP) y del enrutamiento de paquetes?", options: ["Capa 2 — Enlace de Datos", "Capa 3 — Red", "Capa 4 — Transporte", "Capa 1 — Física"], answer: 1, explain: "La Capa 3 (Red) maneja direcciones IPv4/IPv6 y determina la mejor ruta entre redes." },
      { id: "c1m2", q: "¿Qué comando de Cisco IOS cifra todas las contraseñas en texto plano visibles en el archivo running-config?", options: ["enable secret", "service password-encryption", "login local", "crypto key generate rsa"], answer: 1, explain: "service password-encryption aplica cifrado tipo 7 a las contraseñas en texto plano en running-config." },
      { id: "c1m3", q: "¿Cuál es el puerto bien conocido utilizado por el protocolo SSH?", options: ["Puerto 23 (TCP)", "Puerto 22 (TCP)", "Puerto 53 (UDP)", "Puerto 80 (TCP)"], answer: 1, explain: "SSH usa TCP/22 (cifrado), mientras que Telnet usa TCP/23 en texto plano." },
      { id: "c1m4", q: "¿Cuál es la dirección IPv6 equivalente a la dirección de loopback 127.0.0.1 de IPv4?", options: ["FE80::1", "::1/128", "FF02::1", "2001:DB8::1"], answer: 1, explain: "::1/128 es la dirección de loopback en IPv6; FE80::/10 corresponde a Link-Local." },
    ],
    matches: [
      {
        id: "c1mat1",
        title: "Puertos y Protocolos Esenciales",
        pairs: [
          { left: "HTTP / HTTPS", right: "Puertos TCP 80 / 443" },
          { left: "DNS", right: "Resuelve nombres a IP (Puerto 53)" },
          { left: "ICMP", right: "Diagnóstico con ping y traceroute" },
          { left: "DHCP", right: "Asigna IP, máscara y gateway (67/68)" },
        ],
      },
      {
        id: "c1mat2",
        title: "PDUs por Capa del Modelo OSI",
        pairs: [
          { left: "Capa 4 (Transporte)", right: "Segmento / Datagrama" },
          { left: "Capa 3 (Red)", right: "Paquete" },
          { left: "Capa 2 (Enlace)", right: "Trama (Frame)" },
          { left: "Capa 1 (Física)", right: "Bits" },
        ],
      },
    ],
    cli: [
      { id: "c1c1", prompt: "Switch(config)#", scenario: "Necesitas configurar el nombre del switch como SW-LAB1.", options: ["hostname SW-LAB1", "set name SW-LAB1", "ip host SW-LAB1"], answer: 0, explain: "En modo de configuración global se usa exactamente: hostname <nombre>." },
      { id: "c1c2", prompt: "Router(config-if)#", scenario: "Ya asignaste la IP 192.168.10.1 255.255.255.0 a GigabitEthernet0/0, pero sigue administrativamente caída. ¿Qué comando la activa?", options: ["interface up", "no shutdown", "enable interface"], answer: 1, explain: "Las interfaces de router Cisco vienen apagadas por defecto; no shutdown las habilita." },
      { id: "c1c3", prompt: "Router#", scenario: "Quieres guardar tus cambios de la RAM a la NVRAM para sobrevivir un reinicio.", options: ["copy startup-config running-config", "copy running-config startup-config", "save config flash:"], answer: 1, explain: "copy running-config startup-config (o wr) copia la configuración actual hacia la NVRAM." },
    ],
  },
  ccna2: {
    title: "CCNA 2: Switching, Routing y Wireless (SRWE)",
    flashcards: [
      { id: "c2f1", front: "VLAN y Trunk 802.1Q", back: "Las VLAN segmentan dominios de broadcast en Capa 2. Un enlace Trunk (IEEE 802.1Q) etiqueta tramas con un tag de 4 bytes para transportar múltiples VLAN entre switches o hacia un router.", tag: "Switching" },
      { id: "c2f2", front: "Router-on-a-Stick", back: "Enrutamiento Inter-VLAN usando subinterfaces lógicas en un router (ej: interface g0/0.10) con encapsulation dot1Q <vlan-id>.", tag: "Inter-VLAN" },
      { id: "c2f3", front: "Spanning Tree Protocol (STP)", back: "Previene bucles de Capa 2 bloqueando enlaces redundantes. Elige un Root Bridge según el Bridge ID (Prioridad + MAC más baja).", tag: "STP" },
      { id: "c2f4", front: "PortFast y BPDU Guard", back: "PortFast pasa un puerto de acceso directo a Forwarding. BPDU Guard deshabilita (err-disabled) el puerto si recibe una BPDU inesperada.", tag: "Seguridad L2" },
      { id: "c2f5", front: "EtherChannel (LACP vs PAgP)", back: "Agrupa múltiples enlaces físicos en un único enlace lógico (Port-Channel). LACP es estándar IEEE 802.3ad (active/passive); PAgP es propietario Cisco (desirable/auto).", tag: "EtherChannel" },
      { id: "c2f6", front: "Ruta Estática por Defecto (IPv4)", back: "ip route 0.0.0.0 0.0.0.0 <next-hop | exit-int> envía todo el tráfico sin coincidencia específica hacia el gateway de último recurso.", tag: "Routing" },
    ],
    mcq: [
      { id: "c2m1", q: "¿Qué combinación de modos LACP forma exitosamente un EtherChannel entre dos switches Cisco?", options: ["passive + passive", "active + passive", "auto + auto", "on + active"], answer: 1, explain: "En LACP al menos un extremo debe estar en modo active (active+active o active+passive)." },
      { id: "c2m2", q: "¿Cuál es la Distancia Administrativa (AD) predeterminada de una ruta estática en Cisco IOS?", options: ["0", "1", "90", "110"], answer: 1, explain: "Conectada = 0, Estática = 1, EIGRP = 90, OSPF = 110, RIP = 120." },
      { id: "c2m3", q: "Si un servidor DHCP está en otra subred, ¿qué comando se configura en la interfaz del router que recibe los broadcasts DHCP de los clientes?", options: ["ip dhcp excluded-address", "ip helper-address <IP-servidor>", "ip address dhcp", "service dhcp"], answer: 1, explain: "ip helper-address convierte el broadcast DHCP en unicast dirigido al servidor DHCP remoto." },
      { id: "c2m4", q: "En Switch Port Security, ¿qué modo de violación descarta los paquetes no autorizados, envía un mensaje Syslog/SNMP, pero NO apaga el puerto?", options: ["shutdown", "restrict", "protect", "err-disable"], answer: 1, explain: "restrict descarta tráfico y notifica/cuenta violaciones sin apagar el puerto; shutdown lo deja en err-disabled." },
    ],
    matches: [
      {
        id: "c2mat1",
        title: "Comandos de VLAN y Port Security",
        pairs: [
          { left: "switchport mode access", right: "Fuerza puerto para dispositivos finales" },
          { left: "switchport mode trunk", right: "Transporta múltiples VLAN (802.1Q)" },
          { left: "switchport port-security mac-address sticky", right: "Aprende y guarda MACs dinámicamente" },
          { left: "show vlan brief", right: "Lista VLANs activas y sus puertos" },
        ],
      },
      {
        id: "c2mat2",
        title: "Estados y Roles de RSTP",
        pairs: [
          { left: "Root Bridge", right: "Switch con el Bridge ID más bajo" },
          { left: "Root Port", right: "Mejor ruta hacia el Root Bridge" },
          { left: "PortFast", right: "Salta Listening/Learning en puertos de acceso" },
          { left: "BPDU Guard", right: "Bloquea puerto si detecta otro switch" },
        ],
      },
    ],
    cli: [
      { id: "c2c1", prompt: "Switch(config-if)#", scenario: "Quieres asignar la interfaz FastEthernet0/5 a la VLAN 20 como puerto de acceso.", options: ["switchport access vlan 20", "vlan 20 access", "ip vlan 20"], answer: 0, explain: "Primero switchport mode access y luego switchport access vlan 20." },
      { id: "c2c2", prompt: "Router(config)#", scenario: "Crea una ruta estática hacia la red 10.20.0.0/16 vía el siguiente salto 172.16.1.2.", options: ["ip route 10.20.0.0 255.255.0.0 172.16.1.2", "route add 10.20.0.0/16 172.16.1.2", "ip static 10.20.0.0 255.255.0.0 172.16.1.2"], answer: 0, explain: "La sintaxis Cisco IOS es: ip route <red> <máscara> <siguiente-salto>." },
      { id: "c2c3", prompt: "Router(config-subif)#", scenario: "Estás configurando la subinterfaz g0/0.30 para Router-on-a-Stick en la VLAN 30.", options: ["switchport trunk vlan 30", "encapsulation dot1Q 30", "vlan tag 30"], answer: 1, explain: "En subinterfaces de router se debe habilitar encapsulation dot1Q <id> antes de asignar la IP." },
    ],
  },
  ccna3: {
    title: "CCNA 3: Redes Empresariales, Seguridad y Automatización (ENSA)",
    flashcards: [
      { id: "c3f1", front: "OSPF de Área Única (Area 0)", back: "Protocolo de estado de enlace (AD 110). Usa el algoritmo Dijkstra (SPF) y métrica de Costo basada en ancho de banda (Referencia / BW).", tag: "OSPF" },
      { id: "c3f2", front: "Router ID en OSPF", back: "Orden de elección: 1) Comando router-id manual, 2) IP más alta de interfaz Loopback activa, 3) IP más alta de interfaz física activa.", tag: "OSPF" },
      { id: "c3f3", front: "ACL Estándar vs Extendida", back: "Estándar (1-99): filtra solo por IP origen; se coloca cerca del DESTINO. Extendida (100-199): filtra origen, destino, protocolo y puertos; se coloca cerca del ORIGEN.", tag: "ACLs" },
      { id: "c3f4", front: "PAT (NAT Overload)", back: "Traduce múltiples direcciones IP privadas internas a una única IP pública externa diferenciándolas mediante números de puerto origen.", tag: "NAT/PAT" },
      { id: "c3f5", front: "NTP y Syslog", back: "NTP (UDP 123) sincroniza los relojes de routers/switches para que los registros de Syslog (UDP 514) tengan marcas de tiempo precisas.", tag: "Gestión" },
      { id: "c3f6", front: "REST API y JSON", back: "Las APIs REST usan verbos HTTP (GET, POST, PUT, DELETE) sobre HTTPS e intercambian datos estructurados usualmente en formato JSON.", tag: "Automatización" },
    ],
    mcq: [
      { id: "c3m1", q: "¿Dónde recomienda Cisco aplicar una ACL Extendida para optimizar el tráfico de la red?", options: ["Lo más cerca posible del destino", "Lo más cerca posible del origen del tráfico", "Solo en interfaces Loopback", "Siempre en dirección outbound del router destino"], answer: 1, explain: "Las ACL extendidas filtran con precisión (origen, destino, puerto), por eso van cerca del origen para descartar tráfico no deseado cuanto antes." },
      { id: "c3m2", q: "¿Qué ocurre al final de toda ACL en Cisco IOS si un paquete no coincide con ninguna sentencia permit/deny?", options: ["Se permite por defecto (implicit permit)", "Se descarta por defecto (implicit deny any)", "Se envía por la ruta por defecto", "Se guarda en Syslog y continúa"], answer: 1, explain: "Toda ACL tiene un 'deny any' implícito al final; si no hay al menos un permit, bloqueará todo el tráfico." },
      { id: "c3m3", q: "¿Cuál es la máscara wildcard correcta para una subred /24 (255.255.255.0) al configurar OSPF o ACLs?", options: ["0.0.0.255", "255.255.255.0", "0.0.255.255", "0.0.0.0"], answer: 0, explain: "La wildcard se obtiene restando la máscara a 255.255.255.255 → 0.0.0.255." },
      { id: "c3m4", q: "¿Qué comando OSPF evita enviar mensajes Hello innecesarios hacia una LAN de usuarios finales sin dejar de anunciar esa red?", options: ["no network", "passive-interface g0/0", "ip ospf shutdown", "area 0 stub"], answer: 1, explain: "passive-interface detiene el envío de Hellos por esa interfaz pero mantiene la red anunciada en OSPF." },
    ],
    matches: [
      {
        id: "c3mat1",
        title: "Conceptos Clave de OSPF y NAT",
        pairs: [
          { left: "show ip ospf neighbor", right: "Verifica adyacencias en estado FULL" },
          { left: "ip nat inside / outside", right: "Define roles de interfaz para NAT" },
          { left: "overload", right: "Habilita PAT (múltiples IPs en 1 pública)" },
          { left: "DR / BDR", right: "Reducen adyacencias en redes multiacceso" },
        ],
      },
      {
        id: "c3mat2",
        title: "Seguridad y Automatización",
        pairs: [
          { left: "ACL 1–99", right: "Estándar (solo IP de origen)" },
          { left: "ACL 100–199", right: "Extendida (IPs, protocolo y puertos)" },
          { left: "GET (REST)", right: "Consulta / lee información de la API" },
          { left: "SNMP", right: "Monitoreo de dispositivos de red (UDP 161/162)" },
        ],
      },
    ],
    cli: [
      { id: "c3c1", prompt: "Router(config-router)#", scenario: "Dentro de router ospf 1, anuncia la red 192.168.10.0/24 en el área 0.", options: ["network 192.168.10.0 255.255.255.0 area 0", "network 192.168.10.0 0.0.0.255 area 0", "ospf network 192.168.10.0/24 area 0"], answer: 1, explain: "OSPF en Cisco IOS requiere máscara wildcard: 0.0.0.255 para /24." },
      { id: "c3c2", prompt: "Router(config-if)#", scenario: "Aplica la ACL 100 en la interfaz g0/0 para filtrar tráfico entrante.", options: ["ip access-group 100 in", "access-list 100 apply in", "ip acl 100 inbound"], answer: 0, explain: "Para aplicar una ACL a una interfaz se usa: ip access-group <número|nombre> <in|out>." },
      { id: "c3c3", prompt: "Router(config)#", scenario: "Configura PAT (Overload) traduciendo la ACL 1 hacia la IP de la interfaz Serial0/1/0.", options: ["ip nat inside source list 1 interface s0/1/0 overload", "ip pat source list 1 interface s0/1/0", "nat overload acl 1 out s0/1/0"], answer: 0, explain: "La palabra clave overload al final activa PAT sobre la interfaz de salida." },
    ],
  },
};

export function generateSubnetQuestion(): SubnetQuestion {
  const cidrs = [24, 25, 26, 27, 28, 29, 30];
  const cidr = cidrs[Math.floor(Math.random() * cidrs.length)];
  const hostBits = 32 - cidr;
  const blockSize = Math.pow(2, hostBits);
  const usableHosts = blockSize - 2;

  const oct1 = [192, 172, 10][Math.floor(Math.random() * 3)];
  const oct2 = oct1 === 192 ? 168 : oct1 === 172 ? 16 + Math.floor(Math.random() * 15) : Math.floor(Math.random() * 50);
  const oct3 = Math.floor(Math.random() * 200) + 1;
  const hostOct4 = Math.floor(Math.random() * 254) + 1;

  const netOct4 = Math.floor(hostOct4 / blockSize) * blockSize;
  const bcastOct4 = netOct4 + blockSize - 1;
  const firstHost = netOct4 + 1;
  const lastHost = bcastOct4 - 1;
  const maskOct4 = 256 - blockSize;

  const ip = `${oct1}.${oct2}.${oct3}.${hostOct4}/${cidr}`;
  const prefix = `${oct1}.${oct2}.${oct3}`;

  const types = [
    {
      ask: `¿Cuál es la dirección de Red para el host ${ip}?`,
      correct: `${prefix}.${netOct4}`,
      hint: `Con /${cidr}, el salto (bloque) en el 4º octeto es ${blockSize}. El múltiplo de ${blockSize} menor o igual a ${hostOct4} es ${netOct4}.`,
      distractors: [`${prefix}.${Math.max(0, netOct4 - blockSize)}`, `${prefix}.${bcastOct4}`, `${prefix}.${firstHost}`],
    },
    {
      ask: `¿Cuál es la dirección de Broadcast de la subred que contiene a ${ip}?`,
      correct: `${prefix}.${bcastOct4}`,
      hint: `Red = ${prefix}.${netOct4}. El salto es ${blockSize}, así que el broadcast es ${netOct4} + ${blockSize} - 1 = ${bcastOct4}.`,
      distractors: [`${prefix}.${lastHost}`, `${prefix}.${netOct4}`, `${prefix}.${Math.min(255, bcastOct4 + 1)}`],
    },
    {
      ask: `¿Cuántos hosts utilizables admite una subred con prefijo /${cidr}?`,
      correct: `${usableHosts}`,
      hint: `Fórmula: 2^(32 - ${cidr}) - 2 = 2^${hostBits} - 2 = ${blockSize} - 2 = ${usableHosts}.`,
      distractors: [`${blockSize}`, `${Math.max(2, usableHosts / 2 - 1)}`, `${usableHosts * 2 + 2}`],
    },
    {
      ask: `¿Cuál es la máscara de subred en decimal punteado equivalente a /${cidr}?`,
      correct: `255.255.255.${maskOct4}`,
      hint: `/${cidr} tiene ${cidr - 24} bits encendidos en el 4º octeto → 256 - ${blockSize} = ${maskOct4}.`,
      distractors: [`255.255.255.${Math.max(0, maskOct4 - blockSize)}`, `255.255.255.${Math.min(252, maskOct4 + Math.max(4, Math.floor(blockSize / 2)))}`, `255.255.${maskOct4}.0`],
    },
  ];

  const picked = types[Math.floor(Math.random() * types.length)];
  const uniqueOpts = Array.from(new Set([picked.correct, ...picked.distractors])).slice(0, 4);
  while (uniqueOpts.length < 4) uniqueOpts.push(`${prefix}.${Math.floor(Math.random() * 250)}`);
  return { ip, cidr, ask: picked.ask, correct: picked.correct, hint: picked.hint, options: uniqueOpts.sort(() => Math.random() - 0.5) };
}
