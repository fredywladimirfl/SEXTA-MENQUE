import React, { useEffect, useMemo, useRef, useState } from "react";
import { Search, Users, BadgeCheck, Download, Loader2, Flag, Shield, CalendarDays, Clock, Siren, Truck, Plus, X, Filter, FileDown, AlertTriangle, BarChart3, Trash2, FileText, Eye, Save, ScrollText, Pencil, UserRound, Phone, Mail, MapPin, HeartPulse, GraduationCap, Shirt, FolderOpen, History, ClipboardList, QrCode, BookOpen, Megaphone, Package, HardHat, Fuel, Wallet, Send, IdCard, Flame, HeartHandshake, UserPlus, CheckCircle2, ChevronDown, Home, Camera, Vote } from "lucide-react";
import logoSextaUrl from "container:///mnt/data/src/assets/269332e0a9effad6-logo-sexta.jpg";
import logoCiaNuevoUrl from "container:///mnt/data/src/assets/b8875bc9190ea14a-logo-cia-menque-nuevo.jpg";

// Fotos corregidas con fondo verde uniforme #0f4c4c
import eduardoCorregidoUrl from "container:///mnt/data/src/assets/776061835de20cef-eduardo-corregido.jpg";
import edwardNuevoUrl from "container:///mnt/data/src/assets/98139914a2c6bab0-image_20261213_134635.webp";
import fredyCorregidoCentradoUrl from "container:///mnt/data/src/assets/d0608948d903e07d-image_20261213_131351.webp";
import guillermoNuevoUrl from "container:///mnt/data/src/assets/8cf0a43b51535bed-image_20261213_200506.webp";
import jorgeMatoCorregidoUrl from "container:///mnt/data/src/assets/e7579fb3fce8327a-image_20261213_195623.webp";
import karlaCorregidoUrl from "container:///mnt/data/src/assets/b14666b5ef84e6c2-image_20261213_195020.webp";
import miguelCorregidoUrl from "container:///mnt/data/src/assets/1ee418708f468d02-image_20261213_194920.webp";
import ricardoCorregidoUrl from "container:///mnt/data/src/assets/5f7e94236391b399-ricardo-corregido.jpg";
import victorNuevoUrl from "container:///mnt/data/src/assets/3c5836085172f98e-image_20261213_230002.webp";
import guiselleCorregidoUrl from "container:///mnt/data/src/assets/95c2ef79595842a3-image_20261213_195144.webp";
import manuelCorregidoUrl from "container:///mnt/data/src/assets/b5bdabeaaf5f529b-image_20261213_195436.webp";
import diarlenNuevoUrl from "container:///mnt/data/src/assets/f41d012b589e1d80-image_20261213_200055.webp";
import hectorNuevoUrl from "container:///mnt/data/src/assets/ab4ea94e76453d46-image_20261213_201955.webp";
import manuelZapataAficheUrl from "container:///mnt/data/src/assets/394c5238687a8bf2-image_20261213_231731.webp";

import { QRCodeModel, QRErrorCorrectLevel } from "./qrcodeGen";

const PHOTOS: Record<string, string> = {
  "SEXTA-001": eduardoCorregidoUrl,
  "SEXTA-002": fredyCorregidoCentradoUrl,
  "SEXTA-003": hectorNuevoUrl,
  "SEXTA-004": ricardoCorregidoUrl,
  "SEXTA-005": jorgeMatoCorregidoUrl,
  "SEXTA-007": manuelCorregidoUrl,
  "SEXTA-008": guiselleCorregidoUrl,
  "SEXTA-009": miguelCorregidoUrl,
  "SEXTA-010": karlaCorregidoUrl,
  "SEXTA-011": guillermoNuevoUrl,
  "SEXTA-012": edwardNuevoUrl,
  "SEXTA-013": manuelZapataAficheUrl,
  "SEXTA-014": victorNuevoUrl,
  "SEXTA-015": diarlenNuevoUrl,
};

type Vol = {
  nombre: string;
  cargo: string;
  folio: string;
  rut: string;
  regGeneral: string;
  fechaIngreso: string;
  servicioBase: number;
  merito: number;
  servicioTotal: number;
  estrellas: number;
  diamantes: number;
  honorario: string;
  telefonoEmergencia: string;
  grupoSanguineo: string;
};

type CopyMode = "cargo" | "voluntario";
type ViewMode = "portada" | "credenciales" | "afiche" | "guardias" | "acuartelamientos" | "amonestaciones" | "ficha" | "asistencia" | "bitacora" | "libro_guardia" | "citaciones" | "inventario" | "epp" | "combustible" | "actas" | "tesoreria" | "oficios" | "hoja_vida" | "emergencias" | "visitas" | "postulantes" | "alertas" | "calendario" | "busqueda" | "grifos" | "felicitaciones" | "mapa_grifos" | "informe_mensual" | "banco_fotos" | "votacion" | "central_alarmas" | "uniformes" | "mantencion_preventiva" | "socios" | "documentos_cia" | "puntos_criticos" | "campanas" | "hoja_vida_carro" | "respaldo" | "historial_cambios" | "qr_cuartel" | "portal_vecinos" | "panel_mando" | "donaciones" | "oficios_constancias";
type NavGroup = "principal" | "operativo" | "material" | "administrativa" | "comunidad";

// Nuevos tipos 2027
type Guardia = {
  fecha: string; // YYYY-MM-DD
  hora_inicio: string;
  hora_termino: string;
  motivo: string;
  oficial_a_cargo: string;
  dotacion: number;
  carro: string;
  observaciones: string;
  estado: "Activa" | "Finalizada" | "Programada";
};

type Acuartelamiento = {
  fecha: string;
  hora_llamado: string;
  motivo_llamado: string;
  oficial_a_cargo: string;
  hora_acuartelado: string;
  hora_desacuartelado: string;
  dotacion_presente: number;
  dotacion_total: number;
  observaciones: string;
  estado: "Vigente" | "Finalizado" | "Cancelado";
};

type Amonestacion = {
  voluntario_nombre: string;
  voluntario_folio: string;
  rut: string;
  cargo: string;
  fecha_citacion: string;
  tipo_citacion: string;
  detalle_citacion: string;
  hora_citacion: string;
  lugar_citacion: string;
  motivo: string;
  numero: string;
  sancion: string;
  fecha_emision: string;
  oficial_emite: string;
  plazo_descargos_dias: number;
  firma?: FirmaMeta | null;
};

// ----- Ficha personal por voluntario -----
type FichaDoc = { nombre: string; estado: string; vencimiento: string };
type FichaVoluntario = {
  folio: string;
  fechaNacimiento: string;
  estadoCivil: string;
  direccion: string;
  telefono: string;
  correo: string;
  contactoEmergenciaNombre: string;
  contactoEmergenciaTelefono: string;
  grupoSanguineo: string;
  alergias: string;
  enfermedades: string;
  medicamentos: string;
  cargoAnterior: string;
  categoria: string;
  cursos: string[];
  licenciaClase: string;
  especialidad: string;
  tallaChaqueta: string;
  tallaPantalon: string;
  tallaCalzado: string;
  tallaCasco: string;
  asistenciaEmergencias: number;
  asistenciaReuniones: number;
  asistenciaEjercicios: number;
  documentos: FichaDoc[];
  notas: string;
  firma?: FirmaMeta | null;
};
const ESTADOS_CIVILES = ["", "Soltero(a)", "Casado(a)", "Conviviente civil", "Viudo(a)", "Divorciado(a)"];
const CATEGORIAS_FICHA = ["Activo", "Aspirante", "Cadete", "Honorario de Compañía", "Honorario de Cuerpo", "Insigne de Chile"];
const ESPECIALIDADES = ["", "Rescate", "Agua", "Forestal", "Rescate y Agua", "Rescate y Forestal", "Agua y Forestal", "Sin especialidad registrada"];
const LICENCIAS = ["", "Sin licencia", "Clase B", "Clase A-2", "Clase A-3", "Clase A-4", "Clase A-5", "Clase C", "Clase D", "Clase F"];
const ESTADOS_DOC = ["Vigente", "Vencido", "En trámite", "Pendiente"];
function parseFechaFlexible(fecha: string): Date | null {
  if (!fecha) return null;
  const s = fecha.trim();
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (iso) { const d = new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3])); return isNaN(d.getTime()) ? null : d; }
  const lat = /^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/.exec(s);
  if (lat) { const d = new Date(Number(lat[3]), Number(lat[2]) - 1, Number(lat[1])); return isNaN(d.getTime()) ? null : d; }
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
}
function calcEdad(fechaNacimiento: string): number | null {
  const d = parseFechaFlexible(fechaNacimiento);
  if (!d) return null;
  const hoy = new Date();
  let edad = hoy.getFullYear() - d.getFullYear();
  if (hoy.getMonth() < d.getMonth() || (hoy.getMonth() === d.getMonth() && hoy.getDate() < d.getDate())) edad -= 1;
  return edad >= 0 && edad < 120 ? edad : null;
}
function calcAniosServicio(fechaIngreso: string): number | null {
  const d = parseFechaFlexible(fechaIngreso);
  if (!d) return null;
  const hoy = new Date();
  let anios = hoy.getFullYear() - d.getFullYear();
  if (hoy.getMonth() < d.getMonth() || (hoy.getMonth() === d.getMonth() && hoy.getDate() < d.getDate())) anios -= 1;
  return anios >= 0 ? anios : null;
}
function categoriaForServicio(servicioTotal: number): string {
  if (servicioTotal > 50) return "Insigne de Chile";
  if (servicioTotal > 25) return "Honorario de Cuerpo";
  if (servicioTotal > 15) return "Honorario de Compañía";
  return "Activo";
}
function fichaBase(v: Vol): FichaVoluntario {
  return {
    folio: v.folio, fechaNacimiento: "", estadoCivil: "", direccion: "", telefono: "", correo: "",
    contactoEmergenciaNombre: "", contactoEmergenciaTelefono: "", grupoSanguineo: v.grupoSanguineo || "",
    alergias: "", enfermedades: "", medicamentos: "", cargoAnterior: "", categoria: categoriaForServicio(v.servicioTotal),
    cursos: [], licenciaClase: "", especialidad: "", tallaChaqueta: "", tallaPantalon: "", tallaCalzado: "", tallaCasco: "",
    asistenciaEmergencias: 0, asistenciaReuniones: 0, asistenciaEjercicios: 0, documentos: [], notas: "",
  };
}
function FichaField({ label, value, editing, onChange, type = "text", options, placeholder, textarea, mono }: { label: string; value: string; editing: boolean; onChange?: (v: string) => void; type?: string; options?: string[]; placeholder?: string; textarea?: boolean; mono?: boolean }) {
  return (
    <label className="block min-w-0">
      <span className="block text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]">{label}</span>
      {editing ? (
        options ? (
          <select value={value} onChange={(e) => onChange?.(e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/25 bg-white text-[13px] font-semibold outline-none focus:border-[#0F4C4C]">{options.map((o) => <option key={o} value={o}>{o || "— Seleccione —"}</option>)}</select>
        ) : textarea ? (
          <textarea value={value} onChange={(e) => onChange?.(e.target.value)} placeholder={placeholder} rows={2} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/25 bg-white text-[13px] font-medium outline-none resize-none" />
        ) : (
          <input type={type} value={value} onChange={(e) => onChange?.(e.target.value)} placeholder={placeholder} className={`mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/25 bg-white text-[13px] font-semibold outline-none focus:border-[#0F4C4C] ${mono ? "mono" : ""}`} />
        )
      ) : (
        <span className={`block mt-1 text-[13px] font-semibold text-[#1A1A1A] [overflow-wrap:anywhere] ${mono ? "mono" : ""}`}>{value?.trim() ? value : "—"}</span>
      )}
    </label>
  );
}

const TIPOS_CITACION = ["Emergencia", "Reunión", "Ejercicio", "Citación Obligatoria", "Guardia Preventiva", "Acuartelamiento"];
const NUMEROS_AMONESTACION = ["1ra", "2da", "3ra"];
const SANCIONES_AMONESTACION = ["Llamado de atención verbal", "Amonestación escrita", "Suspensión", "Derivación a Consejo de Disciplina según Reglamento"];
const OFICIALES_EMITEN = ["Director — Guillermo Retamal Vergara", "Capitán — Fredy Wladimir Flores Sandoval", "Secretario — Miguel Palma González"];
const MOTIVO_AMONESTACION_DEFAULT = "No asistió y no hizo llegar justificación alguna dentro del plazo";

type Rec<T> = { id: string; value: T; created_at?: string };

const INITIAL: Vol[] = [
  { nombre: "Eduardo Albornoz Gutiérrez", cargo: "Teniente Máquina", folio: "SEXTA-001", rut: "11234567-8", regGeneral: "1234", fechaIngreso: "30/06/1989", servicioBase: 34, merito: 1, servicioTotal: 35, estrellas: 4, diamantes: 3, honorario: "", telefonoEmergencia: "", grupoSanguineo: "" },
  { nombre: "Fredy Wladimir Flores Sandoval", cargo: "Capitán", folio: "SEXTA-002", rut: "13.795.721-3", regGeneral: "235", fechaIngreso: "01-03-2008", servicioBase: 18, merito: 1, servicioTotal: 19, estrellas: 2, diamantes: 1, honorario: "", telefonoEmergencia: "+56978483227", grupoSanguineo: "RHO+" },
  { nombre: "Héctor Leonel Gutiérrez Retamal", cargo: "Instructor de Cadetes", folio: "SEXTA-003", rut: "13456789-0", regGeneral: "1236", fechaIngreso: "24/02/2016", servicioBase: 10, merito: 0, servicioTotal: 10, estrellas: 1, diamantes: 1, honorario: "", telefonoEmergencia: "", grupoSanguineo: "" },
  { nombre: "Ricardo Jara Jara", cargo: "Ayudante de Cía", folio: "SEXTA-004", rut: "14567890-1", regGeneral: "1237", fechaIngreso: "11/03/2020", servicioBase: 6, merito: 0, servicioTotal: 6, estrellas: 1, diamantes: 0, honorario: "", telefonoEmergencia: "", grupoSanguineo: "" },
  { nombre: "Jorge Mato Garrido", cargo: "Teniente 1°", folio: "SEXTA-005", rut: "15678901-2", regGeneral: "1238", fechaIngreso: "26/10/1987", servicioBase: 14, merito: 0, servicioTotal: 14, estrellas: 1, diamantes: 1, honorario: "", telefonoEmergencia: "", grupoSanguineo: "" },
  { nombre: "Yuri Monsalve Monsalve", cargo: "", folio: "SEXTA-006", rut: "16789012-3", regGeneral: "1239", fechaIngreso: "12/07/1992", servicioBase: 31, merito: 0, servicioTotal: 31, estrellas: 3, diamantes: 3, honorario: "", telefonoEmergencia: "", grupoSanguineo: "" },
  { nombre: "Manuel Orellana Romero", cargo: "", folio: "SEXTA-007", rut: "17890123-4", regGeneral: "1240", fechaIngreso: "24/02/2016", servicioBase: 10, merito: 0, servicioTotal: 10, estrellas: 1, diamantes: 1, honorario: "", telefonoEmergencia: "", grupoSanguineo: "" },
  { nombre: "Guiselle Orellana Yévenes", cargo: "", folio: "SEXTA-008", rut: "18901234-5", regGeneral: "1241", fechaIngreso: "18/12/2019", servicioBase: 11, merito: 0, servicioTotal: 11, estrellas: 1, diamantes: 1, honorario: "", telefonoEmergencia: "", grupoSanguineo: "" },
  { nombre: "Miguel Palma González", cargo: "Secretario", folio: "SEXTA-009", rut: "19012345-6", regGeneral: "1242", fechaIngreso: "17/02/2021", servicioBase: 5, merito: 0, servicioTotal: 5, estrellas: 1, diamantes: 0, honorario: "", telefonoEmergencia: "", grupoSanguineo: "" },
  { nombre: "Karla Retamal Urrutia", cargo: "", folio: "SEXTA-010", rut: "20123456-7", regGeneral: "1243", fechaIngreso: "14/04/2021", servicioBase: 11, merito: 0, servicioTotal: 11, estrellas: 1, diamantes: 1, honorario: "", telefonoEmergencia: "", grupoSanguineo: "" },
  { nombre: "Guillermo Retamal Vergara", cargo: "Director", folio: "SEXTA-011", rut: "21234567-8", regGeneral: "1244", fechaIngreso: "01/01/1984", servicioBase: 40, merito: 1, servicioTotal: 41, estrellas: 4, diamantes: 4, honorario: "", telefonoEmergencia: "", grupoSanguineo: "" },
  { nombre: "Edward Stuardo Carrasco", cargo: "", folio: "SEXTA-012", rut: "22345678-9", regGeneral: "1245", fechaIngreso: "20/05/2020", servicioBase: 6, merito: 0, servicioTotal: 6, estrellas: 1, diamantes: 0, honorario: "", telefonoEmergencia: "", grupoSanguineo: "" },
  { nombre: "Manuel Zapata Aguilera", cargo: "Tesorero", folio: "SEXTA-013", rut: "23456789-0", regGeneral: "1246", fechaIngreso: "02/10/2001", servicioBase: 25, merito: 1, servicioTotal: 26, estrellas: 3, diamantes: 2, honorario: "", telefonoEmergencia: "", grupoSanguineo: "" },
  { nombre: "Víctor Rodrigo Zapata Campos", cargo: "Abanderado / Estandarte", folio: "SEXTA-014", rut: "24567890-1", regGeneral: "1247", fechaIngreso: "16/09/2020", servicioBase: 6, merito: 0, servicioTotal: 6, estrellas: 1, diamantes: 0, honorario: "", telefonoEmergencia: "", grupoSanguineo: "" },
  { nombre: "Diarlen Zapata Jara", cargo: "", folio: "SEXTA-015", rut: "25678901-2", regGeneral: "1248", fechaIngreso: "10/04/2024", servicioBase: 2, merito: 0, servicioTotal: 2, estrellas: 0, diamantes: 0, honorario: "", telefonoEmergencia: "", grupoSanguineo: "" },
  { nombre: "Rodrigo Zapata Jara", cargo: "", folio: "SEXTA-016", rut: "26789012-3", regGeneral: "1249", fechaIngreso: "16/09/2020", servicioBase: 6, merito: 0, servicioTotal: 6, estrellas: 1, diamantes: 0, honorario: "", telefonoEmergencia: "", grupoSanguineo: "" },
];

const FEMALE_FIRST = ["Guiselle", "Karla", "Diarlen"];
function voluntarioLabel(v: Vol) { return FEMALE_FIRST.some(n => v.nombre.includes(n)) ? "VOLUNTARIA" : "VOLUNTARIO"; }
function initials(name: string) { const p = name.trim().split(/\s+/); if (p.length===1) return p[0].slice(0,2).toUpperCase(); return (p[0][0]+p[p.length-1][0]).toUpperCase(); }
function displayCargoFor(v: Vol, displayCargo?: string) { if (displayCargo) return displayCargo; return v.cargo.trim() ? v.cargo : voluntarioLabel(v); }
function computeHonorario(v: Vol): string | null {
  const t = v.servicioTotal;
  if (t > 50) return "Insigne de Chile";
  if (t > 25) return "Honorario de Cuerpo";
  if (t > 15) return "Honorario de Compañía";
  return null;
}
function honorarioDisplayComputed(v: Vol) { const h = computeHonorario(v); return h ?? "—"; }
function encoded(v: Vol, displayCargo?: string) {
  const cargoDisp = displayCargoFor(v, displayCargo).toUpperCase();
  const hon = honorarioDisplayComputed(v);
  return `${v.folio} | ${v.nombre.toUpperCase()} | ${cargoDisp} | HONORARIO: ${hon.toUpperCase()}`;
}

const NAVY = "#0A2A5E";
const PETROLEO = "#0F4C4C";
const PETROLEO_DARK = "#0b3d2e";
const GOLD = "#C9A227";
const GOLD_LIGHT = "#D4AF37";
const HECTOR_GREEN = "#2E7D4A";
const HECTOR_RGB: [number, number, number] = [46, 125, 74];
const PHOTO_BG_LIGHT = HECTOR_GREEN;
const CRED_BG = "#EDE7DA";

function slugFileName(v: Vol) {
  const parts = v.nombre.trim().split(/\s+/);
  const first = parts[0] || "voluntario";
  const paternal = parts.length >= 2 ? parts[parts.length - 2] : parts[0];
  const clean = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return `credencial-${clean(first)}-${clean(paternal)}.png`;
}
function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("No se pudo cargar la imagen"));
    img.src = src;
  });
}
const unifiedPhotoCache = new Map<string, Promise<string>>();
function unifyPhotoBackground(src: string): Promise<string> {
  if (!unifiedPhotoCache.has(src)) {
    unifiedPhotoCache.set(src, (async () => {
      try {
        const img = await loadImage(src);
        const w = img.naturalWidth, h = img.naturalHeight;
        if (!w || !h) return src;
        const c = document.createElement("canvas"); c.width = w; c.height = h;
        const ctx = c.getContext("2d"); if (!ctx) return src;
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;
        const corners = [0, (w - 1) * 4];
        let r = 0, g = 0, b = 0;
        corners.forEach((off) => { r += data[off]; g += data[off + 1]; b += data[off + 2]; });
        r /= 2; g /= 2; b /= 2;
        const distHector = Math.sqrt((r - HECTOR_RGB[0]) ** 2 + (g - HECTOR_RGB[1]) ** 2 + (b - HECTOR_RGB[2]) ** 2);
        if (distHector < 14) return src;
        const visited = new Uint8Array(w * h);
        const queue: number[] = [];
        const pushIf = (idx: number) => {
          if (visited[idx]) return;
          const off = idx * 4;
          const dr = data[off] - r, dg = data[off + 1] - g, db = data[off + 2] - b;
          if (dr * dr + dg * dg + db * db <= 45 * 45) { visited[idx] = 1; queue.push(idx); }
        };
        for (let x = 0; x < w; x++) { pushIf(x); pushIf((h - 1) * w + x); }
        for (let y = 0; y < h; y++) { pushIf(y * w); pushIf(y * w + w - 1); }
        let qi = 0;
        while (qi < queue.length) {
          const idx = queue[qi++]; const x = idx % w; const y = (idx - x) / w;
          const off = idx * 4;
          data[off] = HECTOR_RGB[0]; data[off + 1] = HECTOR_RGB[1]; data[off + 2] = HECTOR_RGB[2];
          if (x > 0) pushIf(idx - 1);
          if (x < w - 1) pushIf(idx + 1);
          if (y > 0) pushIf(idx - w);
          if (y < h - 1) pushIf(idx + w);
        }
        ctx.putImageData(imageData, 0, 0);
        return c.toDataURL("image/jpeg", 0.93);
      } catch { return src; }
    })());
  }
  return unifiedPhotoCache.get(src)!;
}
function roundRectPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}
function wrapCanvasText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  words.forEach((word) => {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width <= maxWidth || !line) line = next;
    else { lines.push(line); line = word; }
  });
  if (line) lines.push(line);
  return lines;
}
function drawImageCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number, focalY = 0.5, zoom = 1) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = w / h;
  let dw = w, dh = h;
  if (imgRatio > boxRatio) { dh = h * zoom; dw = dh * imgRatio; } else { dw = w * zoom; dh = dw / imgRatio; }
  const dx = x + (w - dw) / 2;
  const dy = y + (h - dh) * focalY;
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();
}
function drawImageContain(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number) {
  const scale = Math.min(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale;
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}
function drawCenteredText(ctx: CanvasRenderingContext2D, text: string, cx: number, y: number, maxWidth: number, lineHeight: number, maxLines = 3) {
  const lines = wrapCanvasText(ctx, text, maxWidth).slice(0, maxLines);
  lines.forEach((line, i) => ctx.fillText(line, cx, y + i * lineHeight));
  return lines.length;
}

async function renderCredentialCanvas(v: Vol, displayCargo?: string): Promise<HTMLCanvasElement> {
  try { await (document as any).fonts?.ready; } catch {}
  const cargoText = displayCargoFor(v, displayCargo).toUpperCase();
  const honorario = computeHonorario(v);
  const foto = PHOTOS[v.folio];
  const centered = ["SEXTA-002","SEXTA-003","SEXTA-005","SEXTA-007","SEXTA-008","SEXTA-009","SEXTA-010","SEXTA-011","SEXTA-012","SEXTA-013","SEXTA-014","SEXTA-015"].includes(v.folio);
  const [logoCia, logoSexta, photoImg] = await Promise.all([
    loadImage(logoCiaNuevoUrl),
    loadImage(logoSextaUrl),
    foto ? unifyPhotoBackground(foto).then((src) => loadImage(src)).catch(() => null) : Promise.resolve(null),
  ]);
  const W = 1400;
  const frontH = honorario ? 1000 : 920;
  const backH = 1180;
  const gap = 48;
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = frontH + gap + backH;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No se pudo crear la imagen");
  ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, W, canvas.height);
  ctx.textBaseline = "alphabetic";

  ctx.save();
  roundRectPath(ctx, 0, 0, W, frontH, 36); ctx.fillStyle = CRED_BG; ctx.fill(); ctx.save(); ctx.clip();
  ctx.fillStyle = "rgba(255,255,255,0.72)"; ctx.fillRect(0, 0, W, 160);
  ctx.fillStyle = "rgba(15,76,76,0.2)"; ctx.fillRect(0, 159, W, 1);
  const drawLogo = (img: HTMLImageElement, x: number, y: number, s: number) => {
    ctx.save(); ctx.beginPath(); ctx.arc(x + s / 2, y + s / 2, s / 2, 0, Math.PI * 2); ctx.clip(); ctx.fillStyle = "#FFF"; ctx.fillRect(x, y, s, s); drawImageCover(ctx, img, x, y, s, s, 0.5, 1); ctx.restore();
    ctx.beginPath(); ctx.arc(x + s / 2, y + s / 2, s / 2, 0, Math.PI * 2); ctx.strokeStyle = GOLD; ctx.lineWidth = 5; ctx.stroke();
  };
  drawLogo(logoCia, 48, 24, 112);
  drawLogo(logoSexta, W - 160, 24, 112);
  ctx.fillStyle = NAVY; ctx.textAlign = "center";
  ctx.font = "900 29px Archivo, system-ui, sans-serif";
  ctx.fillText("CUERPO DE BOMBEROS DE TOMÉ", W / 2, 62);
  ctx.fillText("SEXTA COMPAÑÍA - MENQUE", W / 2, 98);
  ctx.font = "700 22px Archivo, system-ui, sans-serif";
  ctx.fillText("Fund. 20 de enero de 1959", W / 2, 132);
  const photoX = 48, photoY = 196, photoW = 340, photoH = 453;
  ctx.fillStyle = HECTOR_GREEN; roundRectPath(ctx, photoX, photoY, photoW, photoH, 24); ctx.fill();
  ctx.save(); roundRectPath(ctx, photoX, photoY, photoW, photoH, 24); ctx.clip(); ctx.fillStyle = "#2E7D4A"; ctx.fillRect(photoX, photoY, photoW, photoH);
  if (photoImg) {
    drawImageCover(ctx, photoImg, photoX, photoY, photoW, photoH, 0.5, 1);
  }
  else { ctx.fillStyle = GOLD_LIGHT; ctx.font = "900 76px Archivo, system-ui, sans-serif"; ctx.fillText(initials(v.nombre), photoX + photoW / 2, photoY + photoH / 2 - 10); ctx.fillStyle = "rgba(255,255,255,0.85)"; ctx.font = "900 20px Archivo, system-ui, sans-serif"; ctx.fillText("SIN FOTO", photoX + photoW / 2, photoY + photoH / 2 + 38); ctx.fillText("REGISTRO", photoX + photoW / 2, photoY + photoH / 2 + 66); }
  ctx.restore();
  const bandY = photoY + photoH + 20, bandH = 84;
  ctx.fillStyle = "#A6192E"; roundRectPath(ctx, photoX, bandY, photoW, bandH, 18); ctx.fill();
  ctx.fillStyle = "#FFF"; ctx.font = "900 24px Archivo, system-ui, sans-serif"; ctx.textAlign = "center";
  drawCenteredText(ctx, cargoText, photoX + photoW / 2, bandY + 36, photoW - 28, 28, 2);
  const dx = 440, dataW = W - dx - 48;
  ctx.textAlign = "left"; ctx.fillStyle = NAVY; ctx.font = "900 20px Archivo, system-ui, sans-serif"; ctx.fillText("NOMBRE", dx, 232);
  ctx.fillStyle = "#000"; ctx.font = "900 52px Archivo, system-ui, sans-serif";
  const nameLines = wrapCanvasText(ctx, v.nombre.toUpperCase(), dataW).slice(0, 2);
  nameLines.forEach((line, i) => ctx.fillText(line, dx, 292 + i * 58));
  const row = (label: string, value: string, y: number) => {
    ctx.textAlign = "left"; ctx.fillStyle = NAVY; ctx.font = "900 20px Archivo, system-ui, sans-serif"; ctx.fillText(label, dx, y);
    ctx.fillStyle = "#000"; ctx.font = "800 27px 'IBM Plex Mono', monospace"; ctx.fillText(value, dx + 250, y);
    ctx.fillStyle = "rgba(15,76,76,0.15)"; ctx.fillRect(dx, y + 18, dataW, 1);
  };
  const baseY = 292 + nameLines.length * 58 + 28;
  row("RUT", v.rut || "—", baseY);
  row("REG. GENERAL", v.regGeneral || "—", baseY + 62);
  ctx.fillStyle = NAVY; ctx.font = "900 18px Archivo, system-ui, sans-serif"; ctx.fillText("FECHA INGRESO", dx, baseY + 124);
  ctx.fillStyle = "#000"; ctx.font = "700 24px 'IBM Plex Mono', monospace"; ctx.fillText(v.fechaIngreso || "—", dx, baseY + 156);
  ctx.fillStyle = NAVY; ctx.font = "900 18px Archivo, system-ui, sans-serif"; ctx.fillText("FOLIO", dx + 460, baseY + 124);
  ctx.fillStyle = PETROLEO_DARK; ctx.font = "900 24px 'IBM Plex Mono', monospace"; ctx.fillText(v.folio, dx + 460, baseY + 156);
  ctx.fillStyle = "rgba(15,76,76,0.15)"; ctx.fillRect(dx, baseY + 174, dataW, 1);
  row("VIGENTE HASTA", "Diciembre 2027", baseY + 236);
  if (honorario) { ctx.fillStyle = PETROLEO_DARK; ctx.fillRect(0, frontH - 76, W, 76); ctx.fillStyle = "#FFF"; ctx.textAlign = "center"; ctx.font = "900 26px Archivo, system-ui, sans-serif"; ctx.fillText(honorario.toUpperCase(), W / 2, frontH - 28); }
  ctx.restore(); ctx.restore();
  ctx.strokeStyle = PETROLEO; ctx.lineWidth = 7; roundRectPath(ctx, 2, 2, W - 4, frontH - 4, 34); ctx.stroke();

  const by = frontH + gap;
  ctx.save();
  roundRectPath(ctx, 0, by, W, backH, 32); ctx.fillStyle = CRED_BG; ctx.fill(); ctx.save(); ctx.clip();
  drawLogo(logoCia, 48, by + 28, 84);
  drawLogo(logoSexta, W - 132, by + 28, 84);
  ctx.fillStyle = NAVY; ctx.textAlign = "center"; ctx.font = "900 22px Archivo, system-ui, sans-serif";
  ctx.fillText("IDENTIFICACIÓN OFICIAL", W / 2, by + 66);
  ctx.font = "700 17px Archivo, system-ui, sans-serif"; ctx.fillText("SEXTA COMPAÑÍA — MENQUE · 1959", W / 2, by + 96);
  ctx.fillStyle = "rgba(15,76,76,0.15)"; ctx.fillRect(48, by + 138, W - 96, 1);
  const qrText = encoded(v, displayCargo);
  const qr = new QRCodeModel(-1, QRErrorCorrectLevel.H); qr.addData(qrText); qr.make();
  const modules = qr.getModuleCount();
  const qrSize = 330, qrX = (W - qrSize) / 2, qrY = by + 172, pad = 18;
  ctx.fillStyle = "#FFF"; roundRectPath(ctx, qrX - pad, qrY - pad, qrSize + pad * 2, qrSize + pad * 2, 18); ctx.fill(); ctx.strokeStyle = "rgba(15,76,76,0.2)"; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = "#000"; const cell = qrSize / modules;
  for (let r = 0; r < modules; r++) for (let c = 0; c < modules; c++) if (qr.isDark(r, c)) ctx.fillRect(qrX + c * cell, qrY + r * cell, Math.ceil(cell) + 0.5, Math.ceil(cell) + 0.5);
  ctx.fillStyle = "rgba(0,0,0,0.7)"; ctx.font = "700 17px 'IBM Plex Mono', monospace"; ctx.textAlign = "center";
  ctx.fillText(`${v.folio} · ${displayCargoFor(v, displayCargo)}${honorario ? ` · ${honorario}` : ""}`, W / 2, qrY + qrSize + 52);
  const boxY = qrY + qrSize + 82, boxW = (W - 96 - 24) / 2, boxH = 104;
  [ { label: "TEL. EMERGENCIA CUARTEL", value: (v.telefonoEmergencia || "").trim() || "—" }, { label: "GRUPO SANGUÍNEO", value: (v.grupoSanguineo || "").trim() || "—" } ].forEach((b, i) => {
    const bx = 48 + i * (boxW + 24);
    ctx.fillStyle = "rgba(255,255,255,0.9)"; roundRectPath(ctx, bx, boxY, boxW, boxH, 16); ctx.fill(); ctx.strokeStyle = "rgba(15,76,76,0.15)"; ctx.lineWidth = 2; ctx.stroke();
    ctx.textAlign = "left"; ctx.fillStyle = NAVY; ctx.font = "900 16px Archivo, system-ui, sans-serif"; ctx.fillText(b.label, bx + 22, boxY + 34);
    ctx.fillStyle = "#000"; ctx.font = "900 26px 'IBM Plex Mono', monospace"; ctx.fillText(b.value, bx + 22, boxY + 72);
    ctx.fillStyle = "rgba(15,76,76,0.4)"; ctx.fillRect(bx + 22, boxY + 86, boxW - 44, 1);
  });
  const accY = boxY + boxH + 24, accH = 92;
  ctx.fillStyle = "rgba(255,255,255,0.7)"; roundRectPath(ctx, 48, accY, W - 96, accH, 16); ctx.fill();
  ctx.fillStyle = "#222"; ctx.font = "600 21px Archivo, system-ui, sans-serif"; ctx.textAlign = "center";
  const isVoluntaria = displayCargoFor(v, displayCargo).toLowerCase().includes("voluntaria");
  const accLines = wrapCanvasText(ctx, `Esta credencial acredita como ${isVoluntaria ? "voluntaria" : "voluntario(a)"} de la Sexta Compañía. Uso exclusivo institucional.`, W - 160).slice(0, 2);
  accLines.forEach((line, i) => ctx.fillText(line, W / 2, accY + 36 + i * 28));
  ctx.font = "600 21px Archivo, system-ui, sans-serif"; ctx.fillText("Presentar junto a cédula si es requerida.", W / 2, accY + 36 + accLines.length * 28);
  const sigY = accY + accH + 52;
  [["Fredy Wladimir Flores Sandoval", "CAPITÁN"], ["Guillermo Retamal Vergara", "DIRECTOR"]].forEach((s, i) => {
    const cx = 48 + i * ((W - 96) / 2) + (W - 96) / 4;
    ctx.fillStyle = "#000"; ctx.textAlign = "center"; ctx.font = "italic 700 24px Archivo, system-ui, sans-serif"; ctx.fillText(s[0], cx, sigY);
    ctx.fillStyle = PETROLEO; ctx.fillRect(cx - 260, sigY + 14, 520, 2);
    ctx.fillStyle = "#000"; ctx.font = "900 17px Archivo, system-ui, sans-serif"; ctx.fillText(s[1], cx, sigY + 42);
  });
  ctx.fillStyle = "rgba(15,76,76,0.1)"; ctx.fillRect(48, by + backH - 62, W - 96, 1);
  ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.textAlign = "left"; ctx.font = "700 16px 'IBM Plex Mono', monospace"; ctx.fillText(v.folio, 48, by + backH - 26);
  ctx.fillStyle = NAVY; ctx.textAlign = "right"; ctx.font = "900 16px Archivo, system-ui, sans-serif"; ctx.fillText("VIGENTE HASTA Diciembre 2027", W - 48, by + backH - 26);
  ctx.restore(); ctx.restore();
  ctx.strokeStyle = PETROLEO; ctx.lineWidth = 6; roundRectPath(ctx, 2, by + 2, W - 4, backH - 4, 30); ctx.stroke();
  return canvas;
}
async function downloadCredentialPng(v: Vol, displayCargo?: string) {
  const canvas = await renderCredentialCanvas(v, displayCargo);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("No se pudo crear la imagen");
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = slugFileName(v);
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ------- AFICHE RENDER FOR DOWNLOAD (2400px Facebook cover) -------
async function renderAficheCanvas(vols: Vol[], unifiedPhotos: Record<string,string>): Promise<HTMLCanvasElement> {
  try { await (document as any).fonts?.ready; } catch {}
  const W = 2400;
  const H = 1680;
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No canvas");
  ctx.fillStyle = "#FDFCF8";
  ctx.fillRect(0,0,W,H);

  const logoCia = await loadImage(logoCiaNuevoUrl);
  const logoSexta = await loadImage(logoSextaUrl);
  const neededFolios = ["SEXTA-011","SEXTA-009","SEXTA-013","SEXTA-002","SEXTA-005","SEXTA-001","SEXTA-004","SEXTA-003","SEXTA-014"];
  const photoImgs: Record<string, HTMLImageElement> = {};
  for (const f of neededFolios) {
    const srcRaw = PHOTOS[f];
    if (!srcRaw) continue;
    const src = unifiedPhotos[f] || await unifyPhotoBackground(srcRaw).catch(()=>srcRaw);
    try { photoImgs[f] = await loadImage(src); } catch {}
  }

  ctx.fillStyle = "#0A1931";
  ctx.fillRect(0,0,W,210);
  ctx.fillStyle = GOLD;
  ctx.fillRect(0,210,W,6);

  const drawLogoCircle = (img: HTMLImageElement, x:number,y:number,s:number)=>{
    ctx.save();
    ctx.beginPath(); ctx.arc(x+s/2,y+s/2,s/2,0,Math.PI*2); ctx.clip();
    ctx.fillStyle="#FFF"; ctx.fillRect(x,y,s,s);
    const ratio = img.naturalWidth/img.naturalHeight;
    let dw=s, dh=s;
    if(ratio>1) { dh=s; dw=dh*ratio; } else { dw=s; dh=dw/ratio; }
    ctx.drawImage(img, x+(s-dw)/2, y+(s-dh)/2, dw,dh);
    ctx.restore();
    ctx.strokeStyle=GOLD; ctx.lineWidth=5; ctx.beginPath(); ctx.arc(x+s/2,y+s/2,s/2,0,Math.PI*2); ctx.stroke();
  };
  drawLogoCircle(logoCia, 60, 30, 150);
  drawLogoCircle(logoSexta, W-210, 30, 150);

  ctx.textAlign="center";
  ctx.fillStyle="#FFF";
  ctx.font="900 74px Archivo, system-ui, sans-serif";
  ctx.fillText("OFICIALIDAD AÑO 2027-2028", W/2, 92);
  ctx.font="700 26px Archivo, system-ui, sans-serif";
  ctx.fillStyle="#C9A227";
  ctx.fillText("SEXTA COMPAÑÍA - MENQUE - CUERPO DE BOMBEROS DE TOMÉ", W/2, 138);
  ctx.fillStyle="rgba(255,255,255,0.75)";
  ctx.font="600 20px Archivo, system-ui, sans-serif";
  ctx.fillText("Fund. 20 enero 1959 · DISCIPLINA Y TRABAJO", W/2, 172);

  const drawCard = (folio:string, nombre:string, cargo:string, x:number,y:number,w:number,h:number)=>{
    ctx.fillStyle = GOLD;
    roundRectPath(ctx, x, y, w, h+86, 18); ctx.fill();
    ctx.fillStyle = HECTOR_GREEN;
    roundRectPath(ctx, x+4, y+4, w-8, h-8+4, 14); ctx.fill();
    const img = photoImgs[folio];
    if(img){
      ctx.save();
      roundRectPath(ctx, x+4, y+4, w-8, h-8+4, 14); ctx.clip();
      drawImageCover(ctx, img, x+4, y+4, w-8, h-8+4, 0.5, 1);
      ctx.restore();
    }
    ctx.fillStyle = "#111"; roundRectPath(ctx, x, y+h+8, w, 78, 12); ctx.fill();
    ctx.fillStyle="#FFF"; ctx.textAlign="center";
    ctx.font="900 22px Archivo, system-ui, sans-serif";
    const lines = wrapCanvasText(ctx, nombre.toUpperCase(), w-20);
    ctx.fillText(lines[0]||"", x+w/2, y+h+36);
    if(lines[1]){ ctx.font="800 18px Archivo, system-ui, sans-serif"; ctx.fillText(lines[1], x+w/2, y+h+58); }
    ctx.fillStyle=GOLD_LIGHT; ctx.font="800 17px Archivo, system-ui, sans-serif";
    ctx.fillText(cargo.toUpperCase(), x+w/2, y+h+78);
  };

  const sectionTitle = (title:string, y:number)=>{
    ctx.fillStyle=NAVY; ctx.textAlign="center"; ctx.font="900 28px Archivo, system-ui, sans-serif";
    ctx.fillText(title, W/2, y);
    ctx.fillStyle=GOLD; ctx.fillRect(W/2-80, y+12, 160, 4);
  };

  const getVol = (folio:string)=> vols.find(v=>v.folio===folio);
  const yAdmin = 280;
  sectionTitle("PARTE ADMINISTRATIVA", yAdmin);
  const adminData = [
    {folio:"SEXTA-011", cargo:"Director"},
    {folio:"SEXTA-009", cargo:"Secretario"},
    {folio:"SEXTA-013", cargo:"Tesorero"},
  ];
  const cardW= 340, cardH=340, gap=50;
  let startX = (W - (adminData.length*cardW + (adminData.length-1)*gap))/2;
  adminData.forEach((d,i)=>{
    const v = getVol(d.folio);
    drawCard(d.folio, v?.nombre || d.folio, d.cargo, startX + i*(cardW+gap), yAdmin+32, cardW, cardH);
  });

  const yOp = yAdmin+32+cardH+110+18;
  sectionTitle("PARTE OPERATIVA", yOp);
  const opData = [
    {folio:"SEXTA-002", cargo:"Capitán"},
    {folio:"SEXTA-005", cargo:"Teniente 1°"},
    {folio:"SEXTA-001", cargo:"Teniente Máquina"},
    {folio:"SEXTA-004", cargo:"Ayudante"},
  ];
  const cardW2=300, cardH2=300, gap2=40;
  startX = (W - (opData.length*cardW2 + (opData.length-1)*gap2))/2;
  opData.forEach((d,i)=>{
    const v = getVol(d.folio);
    drawCard(d.folio, v?.nombre || d.folio, d.cargo, startX + i*(cardW2+gap2), yOp+32, cardW2, cardH2);
  });

  const yApoyo = yOp+32+cardH2+110+18;
  sectionTitle("APOYO + ESTANDARTE", yApoyo);
  const apoyoData = [
    {folio:"SEXTA-003", cargo:"Instructor de Cadetes"},
    {folio:"SEXTA-014", cargo:"Abanderado Estandarte"},
  ];
  const cardW3=300, cardH3=300, gap3=60;
  startX = (W - (apoyoData.length*cardW3 + (apoyoData.length-1)*gap3))/2;
  apoyoData.forEach((d,i)=>{
    const v = getVol(d.folio);
    drawCard(d.folio, v?.nombre || d.folio, d.cargo, startX + i*(cardW3+gap3), yApoyo+32, cardW3, cardH3);
  });

  ctx.fillStyle="rgba(0,0,0,0.12)"; ctx.fillRect(40, H-46, W-80, 1);
  ctx.fillStyle=NAVY; ctx.font="800 18px 'IBM Plex Mono', monospace"; ctx.textAlign="left";
  ctx.fillText("SEXTA COMPAÑÍA MENQUE · 20 ENE 1959 · TOMÉ", 40, H-18);
  ctx.textAlign="right"; ctx.fillText("OFICIALIDAD 2027-2028 · DISCIPLINA Y TRABAJO", W-40, H-18);

  return canvas;
}

async function downloadAfichePng(vols: Vol[], unifiedPhotos: Record<string,string>) {
  const canvas = await renderAficheCanvas(vols, unifiedPhotos);
  const blob = await new Promise<Blob | null>((r)=>canvas.toBlob(r,"image/png"));
  if(!blob) throw new Error("No se pudo crear");
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href=url; a.download="afiche-oficialidad-2027-2028-2400px.png";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

function QRCanvas({ text, size = 115 }: { text: string; size?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext("2d"); if (!ctx) return;
    try {
      const qr = new QRCodeModel(-1, QRErrorCorrectLevel.H);
      qr.addData(text); qr.make();
      const moduleCount = qr.getModuleCount();
      const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
      const quiet = 8;
      cv.width = size * dpr; cv.height = size * dpr;
      cv.style.width = `${size}px`; cv.style.height = `${size}px`;
      ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.fillStyle = "#FFFFFF";
      (ctx as any).imageSmoothingEnabled = false;
      ctx.fillRect(0,0,size,size);
      const inner = size - quiet*2;
      const cell = inner / moduleCount;
      ctx.fillStyle = "#000000";
      for(let r=0;r<moduleCount;r++){ for(let c=0;c<moduleCount;c++){ if(qr.isDark(r,c)){ ctx.fillRect(quiet + c*cell, quiet + r*cell, Math.ceil(cell)+0.4, Math.ceil(cell)+0.4); } } }
    } catch {
      const dpr = window.devicePixelRatio||1;
      cv.width=size*dpr; cv.height=size*dpr; cv.style.width=`${size}px`; cv.style.height=`${size}px`;
      ctx.setTransform(dpr,0,0,dpr,0,0); ctx.fillStyle="#FFF"; ctx.fillRect(0,0,size,size); ctx.fillStyle="#000"; ctx.font="11px monospace"; ctx.fillText("QR",10,size/2);
    }
  }, [text,size]);
  return <canvas ref={ref} width={size} height={size} style={{width:size,height:size,display:"block",background:"#FFF",borderRadius:0}} aria-label="QR credencial" />;
}

function Frente({ v, displayCargo, photoSrc }: { v: Vol; displayCargo?: string; photoSrc?: string }) {
  const cargoText = displayCargoFor(v, displayCargo);
  const foto = photoSrc ?? PHOTOS[v.folio];
  const isManuelZapata = v.folio === "SEXTA-013";
  const isCentrado = ["SEXTA-002","SEXTA-003","SEXTA-005","SEXTA-007","SEXTA-008","SEXTA-009","SEXTA-010","SEXTA-011","SEXTA-012","SEXTA-013","SEXTA-014","SEXTA-015"].includes(v.folio);
  const honorario = computeHonorario(v);
  const photoBg = PHOTO_BG_LIGHT;

  return (
    <div className="relative rounded-[18px] overflow-hidden w-full" style={{ border: `3.5px solid ${PETROLEO}`, boxShadow: "0 12px 32px rgba(15,76,76,0.18)", background: CRED_BG, minHeight: 0 }}>
      <div className="relative z-10 flex items-center justify-between gap-1.5 sm:gap-2 px-2.5 sm:px-4 pt-3 pb-2.5 border-b border-[#0F4C4C]/20" style={{ background: "rgba(255,255,255,0.72)" }}>
        <div className="w-10 h-10 sm:w-[56px] sm:h-[56px] rounded-full border-[2.5px] shrink-0 flex items-center justify-center overflow-hidden bg-white" style={{ borderColor: GOLD, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
          <img src={logoCiaNuevoUrl} alt="Logo Cía Menque Tomé" className="w-full h-full object-cover block" style={{ borderRadius: "50%" }} />
        </div>
        <div className="flex-1 min-w-0 text-center px-1">
          <p className="font-black leading-[1.1] tracking-[0.02em] text-[10px] sm:text-[12px] [overflow-wrap:anywhere]" style={{ color: NAVY, overflowWrap: "anywhere" as any }}>CUERPO DE BOMBEROS DE TOMÉ</p>
          <p className="font-black leading-[1.1] tracking-[0.02em] text-[10px] sm:text-[12px] mt-[1px] [overflow-wrap:anywhere]" style={{ color: NAVY, overflowWrap: "anywhere" as any }}>SEXTA COMPAÑÍA - MENQUE</p>
          <p className="font-bold leading-none text-[8px] sm:text-[10px] mt-1 tracking-[0.04em]" style={{ color: NAVY }}>Fund. 20 de enero de 1959</p>
        </div>
        <div className="w-10 h-10 sm:w-[56px] sm:h-[56px] rounded-full border-[2.5px] shrink-0 flex items-center justify-center overflow-hidden bg-white" style={{ borderColor: GOLD, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
          <img src={logoSextaUrl} alt="Logo Sexta Compañía" className="w-full h-full object-cover block" style={{ borderRadius: "50%" }} />
        </div>
      </div>

      <div className="relative z-10 flex flex-col sm:flex-row gap-3 sm:gap-4 px-3 sm:px-4 py-3.5" style={{ background: CRED_BG }}>
        <div className="shrink-0 w-full max-w-[170px] mx-auto sm:mx-0 sm:w-[148px] sm:max-w-none flex flex-col items-stretch">
          <div
            className="w-full rounded-[12px] overflow-hidden relative flex items-center justify-center"
            style={{
              background: photoBg,
              border: `3px solid ${photoBg}`,
              aspectRatio: "3/4",
              boxShadow: "0 0 0 1px rgba(15,76,76,0.18) inset",
            }}
          >
            {foto ? (
              <img
                src={foto}
                alt={`Foto de ${v.nombre}`}
                className="relative z-10 w-full h-full block"
                style={{
                  objectFit: "cover",
                  objectPosition: "50% 50%",
                  background: photoBg,
                  display: "block",
                  width: "100%",
                  height: "100%",
                  margin: "0 auto",
                }}
              />
            ) : (
              <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-2" style={{ background: photoBg }}>
                <span className="font-black text-[34px] tracking-tight leading-none" style={{ color: GOLD_LIGHT, fontFamily: "'Archivo',system-ui,sans-serif", textShadow: "0 1px 0 rgba(0,0,0,0.25)" }}>{initials(v.nombre)}</span>
                <span className="mt-2 text-[9px] font-black tracking-[0.18em] text-white/80 text-center leading-tight">SIN FOTO<br />REGISTRO</span>
              </div>
            )}
          </div>
          <div className="w-full mt-2 rounded-[9px] flex items-center justify-center text-center" style={{ background: "#A6192E", padding: "8px 8px", minHeight: 38, border: `1px solid rgba(0,0,0,0.08)`, boxShadow: "0 2px 8px rgba(166,25,46,0.18)" }}>
            <p className="font-black uppercase tracking-[0.06em] text-white leading-[1.1] text-center [overflow-wrap:anywhere]" style={{ fontSize: "11px", overflowWrap: "anywhere" as any }}>{cargoText}</p>
          </div>
        </div>

        <div className="flex-1 min-w-0 flex flex-col">
          <div className="min-w-0">
            <p className="text-[10px] font-black tracking-[0.14em] leading-none" style={{ color: NAVY }}>NOMBRE</p>
            <p className="font-black uppercase leading-[1.08] [overflow-wrap:anywhere] text-black mt-1" style={{ fontSize: "clamp(18px,5vw,24px)", letterSpacing: "-0.01em", overflowWrap: "anywhere" as any }}>{v.nombre}</p>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-2.5">
            <div className="grid grid-cols-[110px_1fr] items-baseline gap-2 border-b border-[#0F4C4C]/15 pb-1.5">
              <span className="text-[10px] font-black tracking-[0.12em]" style={{ color: NAVY }}>RUT</span>
              <span className="text-[13px] font-extrabold text-black mono [overflow-wrap:anywhere]">{v.rut || "—"}</span>
            </div>
            <div className="grid grid-cols-[110px_1fr] items-baseline gap-2 border-b border-[#0F4C4C]/15 pb-1.5">
              <span className="text-[10px] font-black tracking-[0.12em]" style={{ color: NAVY }}>REG. GENERAL</span>
              <span className="text-[13px] font-extrabold text-black mono">{v.regGeneral || "—"}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="border-b border-[#0F4C4C]/15 pb-1.5">
                <p className="text-[9px] font-black tracking-[0.12em]" style={{ color: NAVY }}>FECHA INGRESO</p>
                <p className="text-[12px] font-bold text-black mono mt-0.5">{v.fechaIngreso || "—"}</p>
              </div>
              <div className="border-b border-[#0F4C4C]/15 pb-1.5">
                <p className="text-[9px] font-black tracking-[0.12em]" style={{ color: NAVY }}>FOLIO</p>
                <p className="text-[12px] font-black mono" style={{ color: PETROLEO_DARK }}>{v.folio}</p>
              </div>
            </div>
            <div className="grid grid-cols-[110px_1fr] items-baseline gap-2 pt-0.5">
              <span className="text-[10px] font-black tracking-[0.12em]" style={{ color: NAVY }}>VIGENTE HASTA</span>
              <span className="text-[12px] font-extrabold text-black">Diciembre 2027</span>
            </div>
          </div>
        </div>
      </div>
      {honorario ? (
        <div className="relative z-10 w-full" style={{ background: PETROLEO_DARK, padding: "10px 14px" }}>
          <p className="text-white font-black tracking-[0.06em] text-[12px] leading-none text-center uppercase">{honorario}</p>
        </div>
      ) : null}
    </div>
  );
}

function Reverso({ v, displayCargo }: { v: Vol; displayCargo?: string }) {
  const txt = encoded(v, displayCargo);
  const tel = (v.telefonoEmergencia || "").trim();
  const grupo = (v.grupoSanguineo || "").trim();
  const honorario = computeHonorario(v);
  return (
    <div className="relative rounded-[16px] overflow-hidden w-full max-w-[380px] mx-auto" style={{ border: `3px solid ${PETROLEO}`, background: CRED_BG, boxShadow: "0 10px 28px rgba(15,76,76,0.14)" }}>
      <div className="relative z-10 flex flex-col items-center px-4 pt-4 pb-3" style={{ background: CRED_BG }}>
        <div className="w-full flex items-center justify-between gap-2 pb-2.5 border-b border-[#0F4C4C]/15">
          <div className="w-9 h-9 rounded-full border-[2px] bg-white overflow-hidden flex items-center justify-center" style={{ borderColor: GOLD }}>
            <img src={logoCiaNuevoUrl} alt="" className="w-full h-full object-cover" />
          </div>
          <p className="flex-1 text-center font-black text-[10px] tracking-[0.08em] leading-[1.1]" style={{ color: NAVY }}>IDENTIFICACIÓN OFICIAL<br /><span className="font-bold tracking-[0.14em] text-[8px]">SEXTA COMPAÑÍA — MENQUE · 1959</span></p>
          <div className="w-9 h-9 rounded-full border-[2px] bg-white overflow-hidden flex items-center justify-center" style={{ borderColor: GOLD }}>
            <img src={logoSextaUrl} alt="" className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="mt-4 flex flex-col items-center">
          <div style={{ background: "#FFFFFF", padding: 8, borderRadius: 10, border: `1px solid ${PETROLEO}33`, boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}>
            <div style={{ background: "#FFFFFF", lineHeight: 0, borderRadius: 2 }}>
              <QRCanvas text={txt} size={115} />
            </div>
          </div>
          <p className="mono text-[8px] font-bold tracking-[0.06em] text-black/70 mt-2 text-center [overflow-wrap:anywhere]">{v.folio} · {displayCargoFor(v, displayCargo)} {honorario ? `· ${honorario}` : ""}</p>
        </div>
        <div className="w-full grid grid-cols-2 gap-2.5 mt-4">
          <div className="bg-white/90 rounded-[8px] px-2.5 py-2 border border-[#0F4C4C]/15">
            <p className="text-[8px] font-black tracking-[0.12em]" style={{ color: NAVY }}>TEL. EMERGENCIA CUARTEL</p>
            <p className="mono text-[12px] font-black text-black mt-1 [overflow-wrap:anywhere] border-b border-dotted border-[#0F4C4C]/40 pb-1">{tel || "—"}</p>
          </div>
          <div className="bg-white/90 rounded-[8px] px-2.5 py-2 border border-[#0F4C4C]/15">
            <p className="text-[8px] font-black tracking-[0.12em]" style={{ color: NAVY }}>GRUPO SANGUÍNEO</p>
            <p className="mono text-[12px] font-black text-black mt-1 [overflow-wrap:anywhere] border-b border-dotted border-[#0F4C4C]/40 pb-1">{grupo || "—"}</p>
          </div>
        </div>
        <p className="w-full text-center text-[10px] leading-[1.35] font-semibold text-[#222] bg-white/70 border border-[#0F4C4C]/10 rounded-[8px] px-3 py-2.5 mt-3.5">
          Esta credencial acredita como <b>{displayCargoFor(v, displayCargo).toLowerCase().includes("voluntaria") ? "voluntaria" : "voluntario(a)"}</b> de la Sexta Compañía. Uso exclusivo institucional. Presentar junto a cédula si es requerida.
        </p>
        <div className="w-full grid grid-cols-2 gap-4 mt-4">
          <div className="flex flex-col items-center">
            <p className="font-bold text-[11px] leading-[1.15] text-black text-center [overflow-wrap:anywhere] italic">Fredy Wladimir Flores Sandoval</p>
            <div className="w-full h-px mt-1.5 mb-1" style={{ background: PETROLEO }} />
            <p className="text-[8px] font-black tracking-[0.14em] text-black">CAPITÁN</p>
          </div>
          <div className="flex flex-col items-center">
            <p className="font-bold text-[11px] leading-[1.15] text-black text-center [overflow-wrap:anywhere] italic">Guillermo Retamal Vergara</p>
            <div className="w-full h-px mt-1.5 mb-1" style={{ background: PETROLEO }} />
            <p className="text-[8px] font-black tracking-[0.14em] text-black">DIRECTOR</p>
          </div>
        </div>
        <div className="w-full flex items-center justify-between mt-3 pt-2 border-t border-[#0F4C4C]/10">
          <span className="mono text-[8px] font-bold text-black/50">{v.folio}</span>
          <span className="text-[8px] font-black tracking-[0.08em]" style={{ color: NAVY }}>VIGENTE HASTA Diciembre 2027</span>
        </div>
      </div>
    </div>
  );
}

// ------- AFICHE COMPONENTS -------
function AficheCard({ vol, cargo, photoSrc, folio }: { vol?: Vol; cargo: string; photoSrc?: string; folio: string }) {
  const nombre = vol?.nombre || "";
  const displayName = nombre || folio;
  const isZapata = folio === "SEXTA-013";
  return (
    <div className="flex flex-col items-center group">
      <div className="relative w-full aspect-square rounded-[16px] overflow-hidden bg-[#2E7D4A] border-[4px] border-[#C9A227] shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_14px_36px_rgba(0,0,0,0.22)]">
        {photoSrc ? (
          <img
            src={photoSrc}
            alt={displayName}
            className="w-full h-full block"
            style={{
              objectFit: "cover",
              objectPosition: "50% 50%",
              margin: "0 auto",
              background: HECTOR_GREEN,
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#2E7D4A]">
            <span className="text-white/80 font-black text-2xl">{initials(displayName)}</span>
          </div>
        )}
        <div className="absolute inset-0 pointer-events-none border border-white/10 rounded-[12px]" />
      </div>
      <div className="mt-3 w-full text-center">
        <p className="font-black text-[13px] sm:text-[15px] leading-[1.1] tracking-tight uppercase text-[#0A2A5E] [overflow-wrap:anywhere]">{displayName}</p>
        <p className="mt-1 inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#0A2A5E] text-[#C9A227] font-black text-[11px] tracking-[0.08em] uppercase">{cargo}</p>
      </div>
    </div>
  );
}

function OficialidadAficheView({ vols, unifiedPhotos }: { vols: Vol[]; unifiedPhotos: Record<string,string> }) {
  const [downloading, setDownloading] = useState(false);
  const getVol = (folio: string) => vols.find(v => v.folio === folio);
  const getPhoto = (folio: string) => unifiedPhotos[folio] || PHOTOS[folio];

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    try { await downloadAfichePng(vols, unifiedPhotos); } catch {}
    finally { setDownloading(false); }
  };

  return (
    <div className="w-full">
      <div className="w-full overflow-x-auto pb-4">
        <div className="mx-auto bg-[#FDFCF8] rounded-[24px] border-[3px] border-[#0A2A5E] shadow-[0_18px_60px_rgba(10,42,94,0.18)] overflow-hidden" style={{ width: "100%", maxWidth: 2400, minWidth: 320 }}>
          <div className="relative w-full bg-[#0A1931] px-4 sm:px-10 py-5 sm:py-8 flex flex-col items-center text-center border-b-[5px] border-[#C9A227]">
            <div className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 hidden md:flex w-[92px] h-[92px] rounded-full border-[3px] border-[#C9A227] bg-white overflow-hidden shadow-[0_4px_18px_rgba(0,0,0,0.25)]">
              <img src={logoCiaNuevoUrl} alt="Bomberos Chile" className="w-full h-full object-cover" />
            </div>
            <div className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 hidden md:flex w-[92px] h-[92px] rounded-full border-[3px] border-[#C9A227] bg-white overflow-hidden shadow-[0_4px_18px_rgba(0,0,0,0.25)]">
              <img src={logoSextaUrl} alt="Sexta 6 Menque" className="w-full h-full object-cover" />
            </div>
            <div className="flex md:hidden items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-full border-[2px] border-[#C9A227] bg-white overflow-hidden"><img src={logoCiaNuevoUrl} alt="" className="w-full h-full object-cover" /></div>
              <div className="w-12 h-12 rounded-full border-[2px] border-[#C9A227] bg-white overflow-hidden"><img src={logoSextaUrl} alt="" className="w-full h-full object-cover" /></div>
            </div>
            <h1 className="font-black text-white leading-[0.95] tracking-[-0.02em] text-[clamp(22px,5vw,56px)]">OFICIALIDAD AÑO 2027-2028</h1>
            <p className="mt-2 sm:mt-3 text-[#C9A227] font-black tracking-[0.12em] text-[10px] sm:text-[16px] uppercase">SEXTA COMPAÑÍA - MENQUE - CUERPO DE BOMBEROS DE TOMÉ</p>
            <p className="mt-1 text-white/70 font-bold tracking-[0.14em] text-[9px] sm:text-[12px] uppercase">Fund. 20 enero 1959 · DISCIPLINA Y TRABAJO · TOMÉ</p>
            <div className="mt-4 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white font-bold text-[10px] tracking-[0.08em]"><Shield className="w-3 h-3 text-[#C9A227]" /> 2400px PORTADA FACEBOOK</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C9A227] text-black font-black text-[10px] tracking-[0.08em]">OFICIAL</span>
            </div>
          </div>

          <div className="px-4 sm:px-8 md:px-12 py-8 sm:py-10 bg-[#FDFCF8]">
            <div className="w-full">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="h-px w-12 sm:w-20 bg-[#0A2A5E]/20" />
                <h2 className="font-black text-[14px] sm:text-[20px] tracking-[0.18em] text-[#0A2A5E] uppercase text-center">PARTE ADMINISTRATIVA</h2>
                <div className="h-px w-12 sm:w-20 bg-[#0A2A5E]/20" />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-8 max-w-[1100px] mx-auto">
                <AficheCard vol={getVol("SEXTA-011")} cargo="Director" folio="SEXTA-011" photoSrc={getPhoto("SEXTA-011")} />
                <AficheCard vol={getVol("SEXTA-009")} cargo="Secretario" folio="SEXTA-009" photoSrc={getPhoto("SEXTA-009")} />
                <AficheCard vol={getVol("SEXTA-013")} cargo="Tesorero" folio="SEXTA-013" photoSrc={getPhoto("SEXTA-013")} />
              </div>
            </div>

            <div className="my-8 sm:my-10 h-px w-full bg-gradient-to-r from-transparent via-[#C9A227]/40 to-transparent" />

            <div className="w-full">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="h-px w-12 sm:w-20 bg-[#A6192E]/20" />
                <h2 className="font-black text-[14px] sm:text-[20px] tracking-[0.18em] text-[#A6192E] uppercase text-center flex items-center gap-2"><Flag className="w-4 h-4 sm:w-5 sm:h-5" /> PARTE OPERATIVA</h2>
                <div className="h-px w-12 sm:w-20 bg-[#A6192E]/20" />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 max-w-[1400px] mx-auto">
                <AficheCard vol={getVol("SEXTA-002")} cargo="Capitán" folio="SEXTA-002" photoSrc={getPhoto("SEXTA-002")} />
                <AficheCard vol={getVol("SEXTA-005")} cargo="Teniente 1°" folio="SEXTA-005" photoSrc={getPhoto("SEXTA-005")} />
                <AficheCard vol={getVol("SEXTA-001")} cargo="Teniente Máquina" folio="SEXTA-001" photoSrc={getPhoto("SEXTA-001")} />
                <AficheCard vol={getVol("SEXTA-004")} cargo="Ayudante" folio="SEXTA-004" photoSrc={getPhoto("SEXTA-004")} />
              </div>
            </div>

            <div className="my-8 sm:my-10 h-px w-full bg-gradient-to-r from-transparent via-[#0A2A5E]/20 to-transparent" />

            <div className="w-full">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="h-px w-12 sm:w-20 bg-[#0F4C4C]/20" />
                <h2 className="font-black text-[14px] sm:text-[20px] tracking-[0.18em] text-[#0F4C4C] uppercase text-center">APOYO + ESTANDARTE</h2>
                <div className="h-px w-12 sm:w-20 bg-[#0F4C4C]/20" />
              </div>
              <div className="grid grid-cols-2 gap-4 sm:gap-10 max-w-[700px] mx-auto">
                <AficheCard vol={getVol("SEXTA-003")} cargo="Instructor de Cadetes" folio="SEXTA-003" photoSrc={getPhoto("SEXTA-003")} />
                <AficheCard vol={getVol("SEXTA-014")} cargo="Abanderado Estandarte" folio="SEXTA-014" photoSrc={getPhoto("SEXTA-014")} />
              </div>
            </div>

            <div className="mt-10 sm:mt-14 border-t border-[#0A2A5E]/10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.08em] text-[#0A2A5E]/60 mono">
                <span className="w-2 h-2 rounded-full bg-[#C9A227]" /> SEXTA COMPAÑÍA MENQUE · 20 ENE 1959 · TOMÉ · OFICIALIDAD 2027-2028
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black tracking-[0.14em] text-[#0A2A5E] bg-[#EDE7DA] border border-[#E8E0D3] px-3 py-1 rounded-full">BOMBEROS DE CHILE</span>
                <span className="text-[10px] font-black tracking-[0.14em] text-white bg-[#0A2A5E] px-3 py-1 rounded-full">DISCIPLINA Y TRABAJO</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[2400px] mx-auto flex flex-wrap items-center justify-center gap-3 pt-2">
        <button onClick={handleDownload} disabled={downloading} className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A2A5E] text-white font-black text-[13px] tracking-[0.04em] shadow-[0_8px_20px_rgba(10,42,94,0.28)] hover:bg-[#12306A] transition-colors disabled:opacity-60">
          {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />} DESCARGAR AFICHE 2400PX
        </button>
        <span className="text-[11px] text-[#6A6A6A] font-semibold">Foto Manuel Zapata Aguilera: casco negro N°6 · fondo #2E7D4A sólido · borde dorado</span>
      </div>

      <div className="max-w-[2400px] mx-auto mt-6 bg-white border border-[#E8E0D3] rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
        <p className="text-[10px] font-black tracking-[0.18em] text-[#6A6A6A]">DETALLE OFICIALIDAD</p>
        <div className="mt-3 grid sm:grid-cols-3 gap-3 text-[12px] leading-snug">
          <div className="bg-[#FBF8F1] border border-[#E8E0D3] rounded-xl p-3"><b className="text-[#0A2A5E]">Administrativa:</b><br/>Director Guillermo Retamal Vergara<br/>Secretario Miguel Palma Gonzalez<br/>Tesorero Manuel Zapata Aguilera (casco 6)</div>
          <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-3"><b className="text-[#A6192E]">Operativa:</b><br/>Capitán Fredy Flores Sandoval<br/>Teniente 1° Jorge Mato Garrido<br/>Teniente Máquina Eduardo Albornoz<br/>Ayudante Ricardo Jara Jara</div>
          <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl p-3"><b className="text-[#0F4C4C]">Apoyo:</b><br/>Instructor Héctor Gutiérrez Retamal<br/>Abanderado Estandarte Víctor Zapata Campos</div>
        </div>
      </div>
    </div>
  );
}

// ---------------- NEW MODULES HELPERS ----------------
const MOTIVOS_GUARDIA = ["Año Nuevo", "Fiestas Patrias", "Alerta Forestal", "Preventiva Invernal", "Evento Comunal", "Semana Santa", "Navidad", "Preventiva General"];
const MOTIVOS_ACUARTEL = ["Incendio Forestal", "Temporal", "Emergencia Comunal", "Orden de Cuerpo", "Orden de Comandancia", "Alerta Roja Comunal", "Apoyo Intercomunal"];
const CARROS = ["B-6", "BX-6", "J-6", "K-6", "M-6", "Otro"];
const MESES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];

function formatFecha(fecha: string) {
  if (!fecha) return "—";
  const d = new Date(fecha + "T00:00:00");
  if (isNaN(d.getTime())) return fecha;
  return d.toLocaleDateString("es-CL", { day: "2-digit", month: "short", year: "numeric" });
}
function diffHours(inicio: string, termino: string): number {
  if (!inicio || !termino) return 0;
  const [h1,m1] = inicio.split(":").map(Number);
  const [h2,m2] = termino.split(":").map(Number);
  if (isNaN(h1) || isNaN(h2)) return 0;
  let diff = (h2*60+m2) - (h1*60+m1);
  if (diff < 0) diff += 24*60;
  return diff/60;
}
function calcAsistencia(presente: number, total: number) {
  if (!total || total <=0) return 0;
  return Math.round((presente/total)*100);
}
function semaforoColor(pct: number) {
  if (pct >= 80) return { bg: "#DCFCE7", text: "#166534", dot: "#16A34A", label: "VERDE >80%" };
  if (pct >= 50) return { bg: "#FEF9C3", text: "#854D0E", dot: "#EAB308", label: "AMARILLO 50-79%" };
  return { bg: "#FEE2E2", text: "#991B1B", dot: "#DC2626", label: "ROJO <50%" };
}

async function apiFetch(action: string, args: any) {
  const res = await fetch("actions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action, args }) });
  const json: any = await res.json().catch(()=>({}));
  if (!res.ok || json.error) throw new Error(json.error || "Error de conexión");
  return json.data;
}

function exportCSV(filename: string, rows: any[], headers: string[]) {
  const csv = [headers.join(","), ...rows.map(r=> headers.map(h=> {
    const v = r[h] ?? r[h.toLowerCase()] ?? "";
    const s = String(v).replace(/"/g,'""');
    return `"${s}"`;
  }).join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

type FirmaMeta = { firmado: boolean; firmante: string; fecha_firma: string };
const CHECKLIST_SALIDA = ["Agua", "Combustible", "ERA", "Material", "Dotación", "Luces / sirena"];
const CURSOS_OBLIGATORIOS = ["BORA", "ERA", "Rescate", "Primeros Auxilios"];
const PUNTOS_ASISTENCIA: Record<string, number> = { Emergencia: 3, "Reunión": 2, Ejercicio: 2, "Citación": 2, Guardia: 3 };
function formatFieldValue(f: FieldDef, value: any): string {
  if (f.type === "firma") return value?.firmado ? `Firmado · ${value.firmante || ""} · ${value.fecha_firma || ""}` : "Sin firma";
  if (f.type === "checklist") { const items = value?.items || {}; const n = CHECKLIST_SALIDA.filter((k) => items[k]).length; return `${n}/6 completo${n < 6 ? ` · Falta: ${CHECKLIST_SALIDA.filter((k) => !items[k]).join(", ")}` : ""}`; }
  if (value === undefined || value === null || value === "") return "—";
  return String(value);
}
function SignaturePad({ value, onChange, firmanteDefault, label }: { value: FirmaMeta | null | undefined; onChange: (v: FirmaMeta | null) => void; firmanteDefault: string; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [firmante, setFirmante] = useState(value?.firmante || firmanteDefault);
  const [hasStroke, setHasStroke] = useState(false);
  const [editing, setEditing] = useState(!value?.firmado);
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => { setFirmante(value?.firmante || firmanteDefault); setEditing(!value?.firmado); }, [value?.firmado, firmanteDefault]);
  const pos = (e: React.PointerEvent) => { const c = ref.current!; const r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) * (c.width / r.width), y: (e.clientY - r.top) * (c.height / r.height) }; };
  const start = (e: React.PointerEvent) => { (e.target as Element).setPointerCapture(e.pointerId); drawing.current = true; last.current = pos(e); };
  const move = (e: React.PointerEvent) => { if (!drawing.current || !last.current) return; const c = ref.current!; const ctx = c.getContext("2d"); if (!ctx) return; const p = pos(e); ctx.strokeStyle = "#0A2A5E"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(last.current.x, last.current.y); ctx.lineTo(p.x, p.y); ctx.stroke(); last.current = p; setHasStroke(true); };
  const end = () => { drawing.current = false; last.current = null; };
  const clear = () => { const c = ref.current; if (!c) return; const ctx = c.getContext("2d"); ctx?.clearRect(0, 0, c.width, c.height); setHasStroke(false); };
  const confirm = () => { if (!hasStroke) { setMsg("Dibuja la firma antes de confirmar."); return; } if (!firmante.trim()) { setMsg("Escribe quién firma."); return; } onChange({ firmado: true, firmante: firmante.trim(), fecha_firma: new Date().toISOString().slice(0, 10) }); setEditing(false); setMsg(null); };
  if (value?.firmado && !editing) return (<div className="rounded-xl border border-[#86EFAC] bg-[#DCFCE7] p-3"><p className="text-[12px] font-black text-[#166534] flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> {label}: FIRMADO</p><p className="text-[12px] font-semibold mt-1">Firmante: {value.firmante} · Fecha: {formatFecha(value.fecha_firma)}</p><p className="text-[11px] text-[#4A4A4A] mt-1">El trazo se confirma como registro de firma; no se guarda imagen.</p><button type="button" onClick={() => { setEditing(true); setHasStroke(false); setTimeout(clear, 0); }} className="mt-2 px-3 py-1.5 rounded-full bg-white border text-[11px] font-black">VOLVER A FIRMAR</button></div>);
  return (<div className="rounded-xl border border-[#0F4C4C]/25 bg-white p-3"><p className="text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">{label} · FIRMA CON DEDO O MOUSE</p><label className="block mt-2 text-[11px] font-black text-[#0F4C4C]">QUIÉN FIRMA<input value={firmante} onChange={(e) => setFirmante(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg border bg-white text-[13px] font-semibold outline-none" /></label><canvas ref={ref} width={560} height={150} onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerLeave={end} className="mt-2 w-full h-[110px] rounded-lg border border-dashed border-[#0F4C4C]/40 bg-[#FBF8F1] touch-none cursor-crosshair" /><div className="mt-2 flex flex-wrap gap-2"><button type="button" onClick={clear} className="px-3 py-1.5 rounded-full bg-white border text-[11px] font-black">LIMPIAR</button><button type="button" onClick={confirm} className="px-4 py-1.5 rounded-full bg-[#0F4C4C] text-white text-[11px] font-black">CONFIRMAR FIRMA</button></div>{msg && <p role="alert" className="mt-2 text-[12px] font-bold text-[#991B1B]">{msg}</p>}<p className="mt-2 text-[11px] text-[#6A6A6A]">El trazo se confirma como registro de firma; no se guarda imagen.</p></div>);
}
function ChecklistEditor({ value, onChange }: { value: any; onChange: (v: any) => void }) {
  const items: Record<string, boolean> = value?.items || {};
  const nota: string = value?.nota || "";
  const faltan = CHECKLIST_SALIDA.filter((k) => !items[k]);
  const setItem = (k: string, v: boolean) => onChange({ items: { ...items, [k]: v }, nota });
  return (<div className="rounded-xl border border-[#0F4C4C]/25 bg-white p-3"><p className="text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">CHECKLIST ANTES DE SALIDA · {CHECKLIST_SALIDA.filter((k) => items[k]).length}/6</p><div className="mt-2 grid sm:grid-cols-2 gap-2">{CHECKLIST_SALIDA.map((k) => (<label key={k} className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-[13px] font-bold ${items[k] ? "bg-[#DCFCE7] border-[#86EFAC] text-[#166534]" : "bg-[#FEE2E2] border-[#FCA5A5] text-[#991B1B]"}`}><input type="checkbox" checked={!!items[k]} onChange={(e) => setItem(k, e.target.checked)} className="w-4 h-4" /> {k}{!items[k] && <span className="ml-auto text-[10px] font-black">FALTA</span>}</label>))}</div>{faltan.length > 0 && <p role="alert" className="mt-2 text-[12px] font-bold text-[#991B1B]">Falta: {faltan.join(", ")}. No se puede guardar la salida hasta completar el checklist.</p>}<label className="block mt-2 text-[11px] font-black text-[#0F4C4C]">NOTA DEL CHECKLIST<textarea value={nota} onChange={(e) => onChange({ items, nota: e.target.value })} rows={2} className="mt-1 w-full px-3 py-2 rounded-lg border bg-white text-[13px] font-medium outline-none resize-none" placeholder="Detalle si algo quedó pendiente…" /></label></div>);
}
function CursosObligatoriosPanel({ vols }: { vols: Vol[] }) {
  const [list, setList] = useState<Rec<any>[]>([]);
  const [folio, setFolio] = useState(vols[0]?.folio || "");
  const [curso, setCurso] = useState(CURSOS_OBLIGATORIOS[0]);
  const [estado, setEstado] = useState("Vigente");
  const [vencimiento, setVencimiento] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const load = async () => { try { const d = await apiFetch("records.list", { collection: "cursos_obligatorios" }); setList(((d?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value, created_at: r.created_at }))); } catch {} };
  useEffect(() => { load(); }, []);
  const vol = vols.find((v) => v.folio === folio) || vols[0];
  const porCurso = CURSOS_OBLIGATORIOS.map((c) => { const rec = list.find((r) => r.value?.voluntario_folio === folio && r.value?.curso === c); return { curso: c, rec }; });
  const bloqueado = porCurso.some((p) => !p.rec || p.rec.value?.estado !== "Vigente");
  const save = async () => { if (!vol) return; setSaving(true); setMsg(null); try { const payload = { voluntario_folio: folio, voluntario_nombre: vol.nombre, curso, estado, vencimiento }; const ex = list.find((r) => r.value?.voluntario_folio === folio && r.value?.curso === curso); if (ex) await apiFetch("records.replace", { collection: "cursos_obligatorios", id: ex.id, value: payload }); else await apiFetch("records.create", { collection: "cursos_obligatorios", value: payload, idempotency_key: `curso-${folio}-${curso}` }); setMsg(`Curso ${curso} guardado para ${vol.nombre}.`); await load(); } catch (e: any) { setMsg(e.message || "No se pudo guardar."); } finally { setSaving(false); } };
  const del = async (id: string) => { try { await apiFetch("records.delete", { collection: "cursos_obligatorios", id }); await load(); } catch {} };
  return (<div className="bg-white rounded-[20px] border border-[#E8E0D3] p-5 shadow"><h3 className="font-black text-[15px] text-[#0A2A5E] flex items-center gap-2"><GraduationCap className="w-5 h-5 text-[#0F4C4C]" /> Cursos obligatorios</h3><p className="text-[12px] text-[#6A6A6A] mt-1">BORA · ERA · Rescate · Primeros Auxilios. Si un curso está vencido o falta, el voluntario no puede salir a emergencia.</p><div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end"><label className="block text-[11px] font-black text-[#0F4C4C]">VOLUNTARIO<select value={folio} onChange={(e) => setFolio(e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none">{vols.map((v) => <option key={v.folio} value={v.folio}>{v.nombre} ({v.folio})</option>)}</select></label><label className="block text-[11px] font-black text-[#0F4C4C]">CURSO<select value={curso} onChange={(e) => setCurso(e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none">{CURSOS_OBLIGATORIOS.map((c) => <option key={c}>{c}</option>)}</select></label><label className="block text-[11px] font-black text-[#0F4C4C]">ESTADO<select value={estado} onChange={(e) => setEstado(e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none">{["Vigente", "Vencido", "Falta"].map((c) => <option key={c}>{c}</option>)}</select></label><label className="block text-[11px] font-black text-[#0F4C4C]">VENCIMIENTO<input type="date" value={vencimiento} onChange={(e) => setVencimiento(e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label></div><button onClick={save} disabled={saving} className="mt-3 px-5 py-2.5 rounded-full bg-[#0F4C4C] text-white font-black text-[12px] disabled:opacity-60">{saving ? "Guardando…" : "GUARDAR CURSO"}</button>{msg && <p role="status" className="mt-3 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{msg}</p>}<div className="mt-4 overflow-x-auto"><table className="w-full text-left min-w-[620px] text-[13px]"><thead><tr className="bg-[#0F4C4C]/5 text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]"><th className="px-3 py-2">CURSO</th><th className="px-3 py-2">ESTADO</th><th className="px-3 py-2">VENCIMIENTO</th><th className="px-3 py-2 text-right">ACC</th></tr></thead><tbody>{porCurso.map(({ curso: c, rec }) => { const st = rec?.value?.estado || "Falta"; return (<tr key={c} className="border-t border-[#E8E0D3]"><td className="px-3 py-2 font-black">{c}</td><td className="px-3 py-2"><span className={`px-2.5 py-1 rounded-full text-[11px] font-black ${st === "Vigente" ? "bg-[#DCFCE7] text-[#166534]" : st === "Vencido" ? "bg-[#FEE2E2] text-[#991B1B]" : "bg-[#FEF9C3] text-[#854D0E]"}`}>{st.toUpperCase()}</span></td><td className="px-3 py-2">{rec?.value?.vencimiento ? formatFecha(rec.value.vencimiento) : "—"}</td><td className="px-3 py-2 text-right">{rec && <button onClick={() => del(rec.id)} className="w-8 h-8 rounded-full bg-[#FEE2E2] text-[#991B1B] inline-flex items-center justify-center"><Trash2 className="w-4 h-4" /></button>}</td></tr>); })}</tbody></table></div>{bloqueado ? <p role="alert" className="mt-3 p-3 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] text-[12px] font-black flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> {vol?.nombre} NO PUEDE SALIR A EMERGENCIA: tiene un curso vencido o faltante.</p> : <p className="mt-3 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-black flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> {vol?.nombre} tiene los 4 cursos obligatorios vigentes.</p>}</div>);
}
function computeScores(vols: Vol[], asistencias: any[], guardias: any[]) {
  return vols.map((v) => { let puntos = 0; const det: Record<string, number> = {}; asistencias.filter((a) => a.voluntario_folio === v.folio).forEach((a) => { const p = PUNTOS_ASISTENCIA[a.tipo] || 0; puntos += p; det[a.tipo] = (det[a.tipo] || 0) + 1; }); const g = guardias.filter((x) => x.oficial_a_cargo === v.nombre).length; puntos += g * 3; det["Guardia"] = g; return { vol: v, puntos, detalle: det, guardias: g }; }).sort((a, b) => b.puntos - a.puntos);
}
function RankingPanel({ vols }: { vols: Vol[] }) {
  const [rows, setRows] = useState<ReturnType<typeof computeScores>>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { (async () => { try { const [a, g] = await Promise.all([apiFetch("records.list", { collection: "asistencias_qr" }), apiFetch("records.list", { collection: "guardias_preventivas" })]); setRows(computeScores(vols, ((a?.records || []) as any[]).map((r: any) => r.value), ((g?.records || []) as any[]).map((r: any) => r.value))); } catch {} finally { setLoading(false); } })(); }, [vols]);
  const top = rows.slice(0, 5);
  return (<div className="bg-white rounded-[20px] border border-[#E8E0D3] p-5 shadow"><h3 className="font-black text-[15px] text-[#0A2A5E] flex items-center gap-2"><BarChart3 className="w-5 h-5 text-[#C9A227]" /> Ranking por puntaje · Top 5 para felicitación</h3><p className="text-[12px] text-[#6A6A6A] mt-1">Emergencia 3 pts · Reunión 2 pts · Ejercicio 2 pts · Guardia 3 pts.</p>{loading ? <p className="mt-3 text-[12px] font-bold text-[#6A6A6A]">Cargando puntaje…</p> : top.length === 0 ? <p className="mt-3 text-[12px] font-bold text-[#6A6A6A]">Sin registros de asistencia o guardias todavía.</p> : <ol className="mt-3 space-y-2">{top.map((r, i) => (<li key={r.vol.folio} className="flex items-center gap-3 rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] px-3 py-2.5"><span className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-[13px] ${i === 0 ? "bg-[#C9A227] text-black" : "bg-[#0F4C4C] text-white"}`}>{i + 1}</span><span className="flex-1 min-w-0"><span className="block font-black text-[13px] [overflow-wrap:anywhere]">{r.vol.nombre}</span><span className="block text-[11px] text-[#6A6A6A]">{r.vol.folio} · Emerg. {r.detalle["Emergencia"] || 0} · Reun. {r.detalle["Reunión"] || 0} · Ejerc. {r.detalle["Ejercicio"] || 0} · Guardias {r.guardias}</span></span><span className="font-black text-[16px] text-[#0A2A5E]">{r.puntos} pts</span></li>))}</ol>}</div>);
}
function TurnosAutomaticos({ vols }: { vols: Vol[] }) {
  const [mes, setMes] = useState(() => new Date().toISOString().slice(0, 7));
  const [draft, setDraft] = useState<any[]>([]);
  const [saved, setSaved] = useState<Rec<any>[]>([]);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ saved: number; remaining: number; error: string | null; reloadError: string | null } | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const reloadRecords = async () => { const d = await apiFetch("records.list", { collection: "turnos_guardias" }); setSaved(((d?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value, created_at: r.created_at })).filter((r: any) => String(r.value?.mes || "") === mes)); };
  useEffect(() => { reloadRecords().catch(() => {}); }, [mes]);
  const generar = () => { if (!vols.length) return; const [y, m] = mes.split("-").map(Number); const days = new Date(y, m, 0).getDate(); const fines: string[] = []; for (let d = 1; d <= days; d++) { const dt = new Date(y, m - 1, d); if (dt.getDay() === 0 || dt.getDay() === 6) fines.push(`${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`); } const pool = [...vols]; const out: any[] = []; let prev = new Set<string>(); let idx = 0; const weekends: string[][] = []; let cur: string[] = []; fines.forEach((f) => { cur.push(f); if (new Date(f + "T00:00:00").getDay() === 0 || f === fines[fines.length - 1]) { weekends.push(cur); cur = []; } }); weekends.forEach((wk) => { const elegidos: string[] = []; wk.forEach((fecha) => { let tries = 0; let pick = pool[idx % pool.length]; while ((prev.has(pick.folio) || elegidos.includes(pick.folio)) && tries < pool.length * 2) { idx++; tries++; pick = pool[idx % pool.length]; } elegidos.push(pick.folio); out.push({ mes, fecha, turno: new Date(fecha + "T00:00:00").getDay() === 6 ? "Sábado" : "Domingo", voluntario_folio: pick.folio, voluntario_nombre: pick.nombre, cargo: pick.cargo || "Voluntario", estado: "Programado" }); idx++; }); prev = new Set(elegidos); }); setDraft(out); setResult(null); setMsg(`Turnos generados: ${out.length} días de fin de semana, sin repetir voluntario en 2 fines de semana seguidos.`); };
  const createRow = async (row: any) => { await apiFetch("records.create", { collection: "turnos_guardias", value: row, idempotency_key: `turno-${row.mes}-${row.fecha}-${row.voluntario_folio}` }); };
  const guardarTodos = async () => { setBusy(true); let savedCount = 0; let error: string | null = null; try { for (const row of draft) { await createRow(row); savedCount += 1; } } catch (e) { error = e instanceof Error ? e.message : String(e); } let reloadError: string | null = null; try { await reloadRecords(); } catch (e) { reloadError = e instanceof Error ? e.message : String(e); } setResult({ saved: savedCount, remaining: draft.length - savedCount, error, reloadError }); setBusy(false); if (!error) setDraft([]); };
  const cambiarDraft = (i: number, folio: string) => { const v = vols.find((x) => x.folio === folio); if (!v) return; setDraft((d) => d.map((r, j) => j === i ? { ...r, voluntario_folio: folio, voluntario_nombre: v.nombre, cargo: v.cargo || "Voluntario" } : r)); };
  const cambiarGuardado = async (rec: Rec<any>, folio: string) => { const v = vols.find((x) => x.folio === folio); if (!v) return; try { await apiFetch("records.replace", { collection: "turnos_guardias", id: rec.id, value: { ...rec.value, voluntario_folio: folio, voluntario_nombre: v.nombre, cargo: v.cargo || "Voluntario" } }); await reloadRecords(); } catch {} };
  const del = async (id: string) => { try { await apiFetch("records.delete", { collection: "turnos_guardias", id }); await reloadRecords(); } catch {} };
  return (<div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow p-5 mb-4"><h3 className="font-black text-[16px] text-[#0A2A5E] flex items-center gap-2"><CalendarDays className="w-5 h-5 text-[#C9A227]" /> Turnos automáticos del mes</h3><p className="text-[12px] text-[#6A6A6A] mt-1">Reparto equitativo por fin de semana. Ningún voluntario repite en 2 fines de semana seguidos. Puedes editar cada turno antes de guardar.</p><div className="mt-3 flex flex-wrap gap-2 items-end"><label className="block text-[11px] font-black text-[#0F4C4C]">MES<input type="month" value={mes} onChange={(e) => setMes(e.target.value)} className="mt-1 px-3 py-2.5 rounded-xl border bg-white text-[13px] font-bold outline-none" /></label><button onClick={generar} className="px-5 py-2.5 rounded-full bg-[#2E7D4A] text-white font-black text-[12px]">GENERAR TURNOS DEL MES</button>{draft.length > 0 && <button onClick={guardarTodos} disabled={busy} className="px-5 py-2.5 rounded-full bg-[#C9A227] text-black font-black text-[12px] disabled:opacity-60">{busy ? "Guardando…" : `GUARDAR ${draft.length} TURNOS`}</button>}</div>{msg && <p className="mt-3 text-[12px] font-bold text-[#0F4C4C]">{msg}</p>}{result && <p role="status" className="mt-3 p-3 rounded-xl bg-[#FBF8F1] border border-[#E8E0D3] text-[12px] font-bold">Guardados: {result.saved} · Pendientes: {result.remaining}{result.error ? ` · Error: ${result.error}` : ""}{result.reloadError ? ` · Error al recargar: ${result.reloadError}` : ""}</p>}{draft.length > 0 && <div className="mt-4 overflow-x-auto"><table className="w-full text-left min-w-[620px] text-[13px]"><thead><tr className="bg-[#0F4C4C]/5 text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]"><th className="px-3 py-2">FECHA</th><th className="px-3 py-2">TURNO</th><th className="px-3 py-2">VOLUNTARIO (EDITABLE)</th><th className="px-3 py-2 text-right">ACC</th></tr></thead><tbody>{draft.map((r, i) => (<tr key={`${r.fecha}-${i}`} className="border-t border-[#E8E0D3]"><td className="px-3 py-2 font-bold mono">{formatFecha(r.fecha)}</td><td className="px-3 py-2">{r.turno}</td><td className="px-3 py-2"><select value={r.voluntario_folio} onChange={(e) => cambiarDraft(i, e.target.value)} className="w-full px-2 py-1.5 rounded-lg border bg-white text-[12px] font-semibold outline-none">{vols.map((v) => <option key={v.folio} value={v.folio}>{v.nombre} ({v.folio})</option>)}</select></td><td className="px-3 py-2 text-right"><button onClick={() => setDraft((d) => d.filter((_, j) => j !== i))} className="w-8 h-8 rounded-full bg-[#FEE2E2] text-[#991B1B] inline-flex items-center justify-center"><Trash2 className="w-4 h-4" /></button></td></tr>))}</tbody></table></div>}{saved.length > 0 && <div className="mt-4"><p className="text-[11px] font-black tracking-[0.12em] text-[#0F4C4C]">TURNOS GUARDADOS · {mes} ({saved.length})</p><div className="mt-2 overflow-x-auto"><table className="w-full text-left min-w-[620px] text-[13px]"><thead><tr className="bg-[#FBF8F1] text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]"><th className="px-3 py-2">FECHA</th><th className="px-3 py-2">TURNO</th><th className="px-3 py-2">VOLUNTARIO (EDITABLE)</th><th className="px-3 py-2 text-right">ACC</th></tr></thead><tbody>{saved.sort((a, b) => String(a.value.fecha).localeCompare(String(b.value.fecha))).map((r) => (<tr key={r.id} className="border-t border-[#E8E0D3]"><td className="px-3 py-2 font-bold mono">{formatFecha(r.value.fecha)}</td><td className="px-3 py-2">{r.value.turno}</td><td className="px-3 py-2"><select value={r.value.voluntario_folio} onChange={(e) => cambiarGuardado(r, e.target.value)} className="w-full px-2 py-1.5 rounded-lg border bg-white text-[12px] font-semibold outline-none">{vols.map((v) => <option key={v.folio} value={v.folio}>{v.nombre} ({v.folio})</option>)}</select></td><td className="px-3 py-2 text-right"><button onClick={() => del(r.id)} className="w-8 h-8 rounded-full bg-[#FEE2E2] text-[#991B1B] inline-flex items-center justify-center"><Trash2 className="w-4 h-4" /></button></td></tr>))}</tbody></table></div></div>}</div>);
}
function GrifosMapaView({ vols }: { vols: Vol[] }) {
  const [list, setList] = useState<Rec<any>[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sector, setSector] = useState("todos");
  const [estado, setEstado] = useState("todos");
  const [puntoAgua, setPuntoAgua] = useState("todos");
  const [sinSalida, setSinSalida] = useState("todos");
  const [riesgo, setRiesgo] = useState("todos");
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [form, setForm] = useState<any>({ ubicacion: "", calle: "", sector: "Menque", estado: "Bueno", punto_agua: "Grifo", calle_sin_salida: "No", sector_riesgo: "Medio", ultima_revision: new Date().toISOString().slice(0, 10), encargado: "", mapa_sector: "", observaciones: "" });
  const load = async () => { setLoading(true); try { const d = await apiFetch("records.list", { collection: "grifos" }); setList(((d?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value, created_at: r.created_at }))); } catch {} finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const sectores = useMemo(() => [...new Set(list.map((r) => String(r.value?.sector || "Sin sector")))].sort(), [list]);
  const filtered = list.filter(({ value }) => { const q = search.toLowerCase().trim(); if (q && !`${value.calle || ""} ${value.ubicacion || ""} ${value.sector || ""}`.toLowerCase().includes(q)) return false; if (sector !== "todos" && String(value.sector) !== sector) return false; if (estado !== "todos" && String(value.estado) !== estado) return false; if (puntoAgua !== "todos" && String(value.punto_agua || "Grifo") !== puntoAgua) return false; if (sinSalida !== "todos" && String(value.calle_sin_salida || "No") !== sinSalida) return false; if (riesgo !== "todos" && String(value.sector_riesgo || "Medio") !== riesgo) return false; return true; });
  const grouped = useMemo(() => { const m = new Map<string, Rec<any>[]>(); filtered.forEach((r) => { const s = String(r.value?.sector || "Sin sector"); m.set(s, [...(m.get(s) || []), r]); }); return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0])); }, [filtered]);
  const save = async () => { if (!form.ubicacion.trim() || !form.calle.trim()) { setMsg("Ubicación y calle son obligatorias."); return; } setSaving(true); try { await apiFetch("records.create", { collection: "grifos", value: form, idempotency_key: `grifo-${Date.now()}` }); setShowModal(false); setMsg("Grifo guardado."); await load(); } catch (e: any) { setMsg(e.message || "No se pudo guardar."); } finally { setSaving(false); } };
  const del = async (id: string) => { try { await apiFetch("records.delete", { collection: "grifos", id }); await load(); } catch {} };
  const setF = (k: string, v: any) => setForm((f: any) => ({ ...f, [k]: v }));
  return (<div className="w-full max-w-[1440px] mx-auto space-y-4"><div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden"><div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#0F4C4C] to-[#2E7D4A] text-white flex flex-col sm:flex-row justify-between gap-4"><div><h2 className="font-black text-[22px] flex items-center gap-2.5"><MapPin className="w-6 h-6 text-[#C9A227]" /> Mapa de grifos y sectores</h2><p className="text-white/80 text-[12px] mt-1 font-semibold">Un mapa no está disponible. Lista y panel por sector: Menque / Tomé · {list.length} grifos</p></div><div className="flex flex-wrap gap-2"><button onClick={() => exportModuleJson(`grifos-${new Date().toISOString().slice(0, 10)}.json`, filtered.map((r) => r.value))} className="px-4 py-2.5 rounded-full bg-white/15 border border-white/20 text-white font-black text-[12px]">EXPORTAR JSON</button><button onClick={() => setShowModal(true)} className="px-5 py-2.5 rounded-full bg-[#C9A227] text-black font-black text-[13px] flex items-center gap-1.5"><Plus className="w-4 h-4" /> AGREGAR GRIFO</button></div></div><div className="px-5 sm:px-7 py-4 bg-[#FBF8F1] border-b border-[#E8E0D3] flex flex-wrap gap-2 items-center"><div className="relative flex-1 min-w-[200px] max-w-[340px]"><Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar por calle…" className="w-full pl-9 pr-3 py-2 rounded-full border bg-white text-[12px] font-semibold outline-none" /></div><select value={sector} onChange={(e) => setSector(e.target.value)} className="px-3 py-2 rounded-full border bg-white text-[12px] font-bold outline-none"><option value="todos">Todos los sectores</option>{sectores.map((s) => <option key={s}>{s}</option>)}</select><select value={estado} onChange={(e) => setEstado(e.target.value)} className="px-3 py-2 rounded-full border bg-white text-[12px] font-bold outline-none"><option value="todos">Todos los estados</option><option>Bueno</option><option>Malo</option></select><select value={puntoAgua} onChange={(e) => setPuntoAgua(e.target.value)} className="px-3 py-2 rounded-full border bg-white text-[12px] font-bold outline-none"><option value="todos">Punto de agua: todos</option><option>Grifo</option><option>Estanque</option><option>Río / canal</option><option>Otro</option></select><select value={sinSalida} onChange={(e) => setSinSalida(e.target.value)} className="px-3 py-2 rounded-full border bg-white text-[12px] font-bold outline-none"><option value="todos">Calle sin salida: todas</option><option>Sí</option><option>No</option></select><select value={riesgo} onChange={(e) => setRiesgo(e.target.value)} className="px-3 py-2 rounded-full border bg-white text-[12px] font-bold outline-none"><option value="todos">Riesgo: todos</option><option>Alto</option><option>Medio</option><option>Bajo</option></select><span className="ml-auto text-[11px] font-bold text-[#6A6A6A]">{filtered.length} / {list.length}</span></div>{msg && <p role="status" className="mx-5 sm:mx-7 my-3 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{msg}</p>}<div className="p-5 sm:p-6">{loading ? <p className="text-[12px] font-bold text-[#6A6A6A]">Cargando grifos…</p> : grouped.length === 0 ? <p className="text-[13px] font-bold text-[#6A6A6A]">Sin grifos para este filtro. Agrega el primero.</p> : <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">{grouped.map(([sec, items]) => (<section key={sec} className="rounded-[16px] border border-[#E8E0D3] bg-[#FBF8F1] overflow-hidden"><header className="px-4 py-3 bg-[#0F4C4C] text-white flex items-center justify-between"><h3 className="font-black text-[13px] tracking-[0.06em] uppercase [overflow-wrap:anywhere]">Sector {sec}</h3><span className="px-2.5 py-1 rounded-full bg-[#C9A227] text-black text-[11px] font-black">{items.length}</span></header><ul className="p-3 space-y-2">{items.map(({ id, value }) => (<li key={id} className="bg-white rounded-xl border border-[#E8E0D3] p-3"><div className="flex items-start justify-between gap-2"><p className="font-black text-[13px] [overflow-wrap:anywhere] flex items-center gap-1.5"><MapPin className="w-4 h-4 text-[#A6192E] shrink-0" />{value.calle || value.ubicacion}</p><button onClick={() => del(id)} aria-label="Eliminar grifo" className="w-7 h-7 shrink-0 rounded-full bg-[#FEE2E2] text-[#991B1B] flex items-center justify-center"><Trash2 className="w-3.5 h-3.5" /></button></div><p className="text-[12px] text-[#4A4A4A] mt-1 [overflow-wrap:anywhere]">{value.ubicacion}</p><div className="mt-2 flex flex-wrap gap-1.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${value.estado === "Bueno" ? "bg-[#DCFCE7] text-[#166534]" : "bg-[#FEE2E2] text-[#991B1B]"}`}>{String(value.estado || "—").toUpperCase()}</span><span className="px-2 py-0.5 rounded-full bg-[#0A2A5E]/10 text-[#0A2A5E] text-[10px] font-black">{String(value.punto_agua || "Grifo").toUpperCase()}</span>{String(value.calle_sin_salida || "No") === "Sí" && <span className="px-2 py-0.5 rounded-full bg-[#FEF9C3] text-[#854D0E] text-[10px] font-black">CALLE SIN SALIDA</span>}<span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${value.sector_riesgo === "Alto" ? "bg-[#FEE2E2] text-[#991B1B]" : value.sector_riesgo === "Bajo" ? "bg-[#DCFCE7] text-[#166534]" : "bg-[#FEF9C3] text-[#854D0E]"}`}>RIESGO {String(value.sector_riesgo || "Medio").toUpperCase()}</span></div><p className="text-[11px] text-[#6A6A6A] mt-2">Revisión: {value.ultima_revision ? formatFecha(value.ultima_revision) : "—"} · Encargado: {value.encargado || "—"}</p>{value.mapa_sector && <p className="text-[11px] text-[#4A4A4A] mt-1 [overflow-wrap:anywhere]">{value.mapa_sector}</p>}</li>))}</ul></section>))}</div>}</div></div><ModalBase open={showModal} onClose={() => setShowModal(false)} title="NUEVO GRIFO"><div className="grid sm:grid-cols-2 gap-4"><label className="block text-[11px] font-black text-[#0F4C4C]">CALLE*<input value={form.calle} onChange={(e) => setF("calle", e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C]">SECTOR*<input value={form.sector} onChange={(e) => setF("sector", e.target.value)} placeholder="Menque / Tomé" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2">UBICACIÓN*<input value={form.ubicacion} onChange={(e) => setF("ubicacion", e.target.value)} placeholder="Referencia, esquina, frente a…" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C]">ESTADO<select value={form.estado} onChange={(e) => setF("estado", e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none"><option>Bueno</option><option>Malo</option></select></label><label className="block text-[11px] font-black text-[#0F4C4C]">PUNTO DE AGUA<select value={form.punto_agua} onChange={(e) => setF("punto_agua", e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none"><option>Grifo</option><option>Estanque</option><option>Río / canal</option><option>Otro</option></select></label><label className="block text-[11px] font-black text-[#0F4C4C]">CALLE SIN SALIDA<select value={form.calle_sin_salida} onChange={(e) => setF("calle_sin_salida", e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none"><option>No</option><option>Sí</option></select></label><label className="block text-[11px] font-black text-[#0F4C4C]">SECTOR RIESGO<select value={form.sector_riesgo} onChange={(e) => setF("sector_riesgo", e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none"><option>Alto</option><option>Medio</option><option>Bajo</option></select></label><label className="block text-[11px] font-black text-[#0F4C4C]">ÚLTIMA REVISIÓN<input type="date" value={form.ultima_revision} onChange={(e) => setF("ultima_revision", e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C]">ENCARGADO<input value={form.encargado} onChange={(e) => setF("encargado", e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2">DESCRIPCIÓN EN EL SECTOR<textarea value={form.mapa_sector} onChange={(e) => setF("mapa_sector", e.target.value)} rows={2} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-medium outline-none resize-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2">OBSERVACIONES<textarea value={form.observaciones} onChange={(e) => setF("observaciones", e.target.value)} rows={2} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-medium outline-none resize-none" /></label></div><div className="mt-6 flex justify-end gap-2"><button onClick={() => setShowModal(false)} className="px-4 py-2.5 rounded-full bg-white border text-[12px] font-bold">CANCELAR</button><button onClick={save} disabled={saving} className="px-6 py-2.5 rounded-full bg-[#0F4C4C] text-white font-black text-[12px] disabled:opacity-60">GUARDAR GRIFO</button></div></ModalBase></div>);
}
function VerificacionQR({ vols, unifiedPhotos }: { vols: Vol[]; unifiedPhotos: Record<string, string> }) {
  const [folio, setFolio] = useState("");
  const [verificado, setVerificado] = useState<Vol | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [historial, setHistorial] = useState(0);
  const loadHist = async () => { try { const d = await apiFetch("records.list", { collection: "verificaciones_qr" }); setHistorial(((d?.records || []) as any[]).length); } catch {} };
  useEffect(() => { loadHist(); }, []);
  const verificar = () => { const v = vols.find((x) => x.folio === folio.trim().toUpperCase()); if (!v) { setVerificado(null); setMsg("Folio no encontrado. Usa SEXTA-001 a SEXTA-016."); return; } setVerificado(v); setMsg(null); };
  const registrar = async () => { if (!verificado) return; setSaving(true); try { await apiFetch("records.create", { collection: "verificaciones_qr", value: { folio: verificado.folio, nombre: verificado.nombre, cargo: displayCargoFor(verificado), resultado: "VIGENTE", vigente_hasta: "Diciembre 2027", fecha_verificacion: new Date().toISOString() }, idempotency_key: `verif-${verificado.folio}-${new Date().toISOString().slice(0, 10)}` }); setMsg("Verificación registrada."); await loadHist(); } catch (e: any) { setMsg(e.message || "No se pudo registrar."); } finally { setSaving(false); } };
  const foto = verificado ? (unifiedPhotos[verificado.folio] || PHOTOS[verificado.folio]) : undefined;
  return (<div className="bg-white border border-[#E8E0D3] rounded-2xl p-4 shadow"><h3 className="font-black text-[15px] text-[#0A2A5E] flex items-center gap-2"><QrCode className="w-5 h-5 text-[#0F4C4C]" /> Carnet digital QR vivo · Verificación</h3><p className="text-[12px] text-[#6A6A6A] mt-1">Escribe el folio del carnet para verificarlo. Verificaciones registradas: {historial}.</p><div className="mt-3 flex flex-wrap gap-2"><input value={folio} onChange={(e) => setFolio(e.target.value.toUpperCase())} placeholder="SEXTA-001" className="flex-1 min-w-[160px] px-3 py-2.5 rounded-xl border bg-white text-[14px] font-black mono outline-none uppercase" /><button onClick={verificar} className="px-5 py-2.5 rounded-full bg-[#0F4C4C] text-white font-black text-[12px]">VERIFICAR QR</button></div>{msg && <p role="status" className="mt-3 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{msg}</p>}{verificado && <div className="mt-4 rounded-xl border-2 border-[#2E7D4A] bg-[#F0FDF4] p-4 flex flex-col sm:flex-row gap-4 items-start"><div className="w-[110px] h-[146px] rounded-lg overflow-hidden border-[3px] border-[#C9A227] bg-[#2E7D4A] shrink-0">{foto ? <img src={foto} alt={`Foto de ${verificado.nombre}`} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-white font-black">{initials(verificado.nombre)}</div>}</div><div className="flex-1 min-w-0"><p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2E7D4A] text-white font-black text-[12px]"><BadgeCheck className="w-4 h-4" /> VERIFICADO · VIGENTE</p><p className="mt-2 font-black text-[17px] leading-tight [overflow-wrap:anywhere]">{verificado.nombre}</p><p className="text-[13px] font-bold text-[#4A4A4A]">{displayCargoFor(verificado)} · {verificado.folio} · Reg. General {verificado.regGeneral || "—"}</p><p className="text-[13px] font-bold mt-1">Vigente hasta: Diciembre 2027</p><p className="text-[11px] text-[#6A6A6A] mt-1">Verificación realizada en esta pantalla contra el registro de la Compañía.</p><button onClick={registrar} disabled={saving} className="mt-3 px-4 py-2 rounded-full bg-[#C9A227] text-black font-black text-[12px] disabled:opacity-60">REGISTRAR VERIFICACIÓN</button></div></div>}</div>);
}
function InformeMensualView({ vols }: { vols: Vol[] }) {
  const [mes, setMes] = useState(() => new Date().toISOString().slice(0, 7));
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const load = async () => { setLoading(true); try { const cols = ["registro_emergencias", "asistencias_qr", "guardias_preventivas", "acuartelamientos", "tesoreria", "amonestaciones", "felicitaciones"]; const res = await Promise.all(cols.map((c) => apiFetch("records.list", { collection: c }).catch(() => ({ records: [] })))); const by = (i: number) => ((res[i]?.records || []) as any[]).map((r: any) => r.value); const inMes = (v: any) => String(v?.fecha || v?.fecha_emision || "").startsWith(mes); const emerg = by(0).filter(inMes); const asist = by(1).filter(inMes); const guard = by(2).filter(inMes); const acuart = by(3).filter(inMes); const tes = by(4).filter(inMes); const amon = by(5).filter(inMes); const feli = by(6).filter(inMes); const ing = tes.filter((v: any) => v.tipo === "Ingreso").reduce((a: number, v: any) => a + (Number(v.monto) || 0), 0); const egr = tes.filter((v: any) => v.tipo === "Egreso").reduce((a: number, v: any) => a + (Number(v.monto) || 0), 0); const claves = new Map<string, number>(); emerg.forEach((v: any) => claves.set(v.clave || "—", (claves.get(v.clave || "—") || 0) + 1)); setData({ emerg, asist, guard, acuart, tes, amon, feli, ing, egr, saldo: ing - egr, claves: [...claves.entries()], avgAcuart: acuart.length ? Math.round(acuart.reduce((a: number, v: any) => a + calcAsistencia(v.dotacion_presente, v.dotacion_total), 0) / acuart.length) : 0 }); } catch {} finally { setLoading(false); } };
  useEffect(() => { load(); }, [mes]);
  const resumenTexto = data ? `INFORME MENSUAL — SEXTA COMPAÑÍA MENQUE · ${mes}\nEmergencias: ${data.emerg.length}\nAsistencias registradas: ${data.asist.length}\nGuardias preventivas: ${data.guard.length}\nAcuartelamientos: ${data.acuart.length} · Asistencia promedio ${data.avgAcuart}%\nTesorería del mes: ingresos $${data.ing.toLocaleString("es-CL")} · egresos $${data.egr.toLocaleString("es-CL")} · saldo $${data.saldo.toLocaleString("es-CL")}\nAmonestaciones: ${data.amon.length} · Felicitaciones: ${data.feli.length}\nListo para entregar al Cuerpo.` : "";
  return (<div className="w-full max-w-[1440px] mx-auto space-y-4"><div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden"><div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#0F4C4C] to-[#2E7D4A] text-white flex flex-col sm:flex-row justify-between gap-4"><div><h2 className="font-black text-[22px] flex items-center gap-2.5"><FileText className="w-6 h-6 text-[#C9A227]" /> Informe mensual automático</h2><p className="text-white/80 text-[12px] mt-1 font-semibold">Selecciona mes y año. El informe se genera desde los registros guardados, listo para entregar al Cuerpo.</p></div><div className="flex flex-wrap gap-2 items-end"><label className="block text-[11px] font-black">MES<input type="month" value={mes} onChange={(e) => setMes(e.target.value)} className="mt-1 px-3 py-2.5 rounded-xl bg-white text-black text-[13px] font-bold outline-none" /></label><button onClick={() => exportModuleJson(`informe-mensual-${mes}.json`, data || {})} className="px-4 py-2.5 rounded-full bg-white/15 border border-white/20 text-white font-black text-[12px]">EXPORTAR JSON</button></div></div>{loading ? <p className="p-6 text-[12px] font-bold text-[#6A6A6A]">Generando informe…</p> : data && <div className="p-5 sm:p-6"><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">{[{ l: "EMERGENCIAS", v: data.emerg.length }, { l: "ASISTENCIAS", v: data.asist.length }, { l: "GUARDIAS", v: data.guard.length }, { l: "ACUARTELAMIENTOS", v: data.acuart.length }, { l: "AMONESTACIONES", v: data.amon.length }, { l: "FELICITACIONES", v: data.feli.length }, { l: "TESORERÍA SALDO MES", v: `$${data.saldo.toLocaleString("es-CL")}` }, { l: "ASIST. ACUARTELAMIENTO", v: `${data.avgAcuart}%` }].map((s) => (<div key={s.l} className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] p-4"><p className="text-[10px] font-black tracking-[0.12em] text-[#6A6A6A]">{s.l}</p><p className="text-[24px] font-black text-[#0A2A5E] mt-1">{s.v}</p></div>))}</div><div className="mt-4 grid md:grid-cols-2 gap-4"><div className="rounded-xl border border-[#E8E0D3] p-4"><h3 className="font-black text-[13px] text-[#0A2A5E]">Emergencias por clave</h3>{data.claves.length === 0 ? <p className="text-[12px] text-[#6A6A6A] mt-2">Sin emergencias en el mes.</p> : <ul className="mt-2 space-y-1">{data.claves.map(([k, n]: any) => <li key={k} className="flex justify-between text-[13px] font-semibold"><span>Clave {k}</span><span className="font-black">{n}</span></li>)}</ul>}</div><div className="rounded-xl border border-[#E8E0D3] p-4"><h3 className="font-black text-[13px] text-[#0A2A5E]">Tesorería del mes</h3><p className="text-[13px] mt-2">Ingresos: <b>${data.ing.toLocaleString("es-CL")}</b></p><p className="text-[13px]">Egresos: <b>${data.egr.toLocaleString("es-CL")}</b></p><p className="text-[13px]">Saldo: <b>${data.saldo.toLocaleString("es-CL")}</b></p></div></div><div className="mt-4"><WhatsappPanel modulo="informe_mensual" titulo={`Informe mensual ${mes}`} texto={resumenTexto} destinatariosDefault="Cuerpo de Bomberos de Tomé" /></div><div className="mt-4"><RankingPanel vols={vols} /></div></div>}</div></div>);
}
function SyncBanner() {
  const [online, setOnline] = useState(typeof navigator !== "undefined" ? navigator.onLine : true);
  const [status, setStatus] = useState<"idle" | "syncing" | "synced" | "error">("idle");
  const [last, setLast] = useState<string | null>(null);
  useEffect(() => { const on = () => setOnline(true); const off = () => { setOnline(false); setStatus("error"); }; window.addEventListener("online", on); window.addEventListener("offline", off); return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); }; }, []);
  const retry = async () => { setStatus("syncing"); try { await apiFetch("records.list", { collection: "credenciales" }); setStatus("synced"); setLast(new Date().toLocaleTimeString("es-CL")); } catch { setStatus("error"); } };
  return (<div className={`border-b px-3 sm:px-6 py-2 flex flex-wrap items-center gap-2 text-[11px] sm:text-[12px] font-bold ${online ? "bg-[#DCFCE7] text-[#166534] border-[#86EFAC]" : "bg-[#FEF9C3] text-[#854D0E] border-[#FDE047]"}`}><span className="inline-flex items-center gap-1.5">{online ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}{online ? "Con señal · Sincronizado" : "Sin señal · Pendiente"}</span><span className="font-semibold">Funciona sin internet: el formulario queda en pantalla y puedes reintentar al volver la señal. No se guarda copia local.</span><button onClick={retry} disabled={status === "syncing"} className="ml-auto px-3 py-1.5 rounded-full bg-[#0F4C4C] text-white font-black text-[11px] disabled:opacity-60">{status === "syncing" ? "Sincronizando…" : "Reintentar sincronización"}</button>{last && <span>Última sincronización: {last}</span>}</div>);
}

// ----- Modal Base -----
function ModalBase({ open, onClose, children, title }: { open: boolean; onClose: ()=>void; children: React.ReactNode; title: string }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto pt-[max(1rem,var(--safe-area-inset-top))] pb-6 px-3 flex items-start justify-center bg-black/55 backdrop-blur-[2px]">
      <div className="min-h-full flex items-center justify-center w-full">
        <div className="w-full max-w-[560px] bg-[#FDFCF8] rounded-[20px] border-[3px] border-[#0F4C4C] shadow-[0_20px_60px_rgba(0,0,0,0.35)] overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 bg-[#0F4C4C] text-white">
            <h3 className="font-black text-[15px] tracking-[0.02em] flex items-center gap-2"><Shield className="w-4 h-4 text-[#C9A227]" />{title}</h3>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center"><X className="w-4 h-4" /></button>
          </div>
          <div className="p-5">{children}</div>
        </div>
      </div>
    </div>
  );
}

// ----- Guardias View -----
function GuardiasView({ vols }: { vols: Vol[] }) {
  const [list, setList] = useState<Rec<Guardia>[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [filterMes, setFilterMes] = useState<string>("todos");
  const [filterMotivo, setFilterMotivo] = useState<string>("todos");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [whatsappTarget, setWhatsappTarget] = useState<Guardia | null>(null);
  const [form, setForm] = useState<Guardia>({
    fecha: new Date().toISOString().slice(0,10),
    hora_inicio: "20:00",
    hora_termino: "08:00",
    motivo: "Preventiva General",
    oficial_a_cargo: "",
    dotacion: 4,
    carro: "B-6",
    observaciones: "",
    estado: "Programada",
  });
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await apiFetch("records.list", { collection: "guardias_preventivas" });
      const recs = (data?.records || []) as any[];
      setList(recs.map((r:any)=>({ id: r.id, value: r.value as Guardia, created_at: r.created_at })));
    } catch {} finally { setLoading(false); }
  };
  useEffect(()=>{ load(); }, []);

  const filtered = useMemo(()=>{
    return list.filter(({value})=>{
      if (filterMes !== "todos") {
        const m = new Date(value.fecha+"T00:00:00").getMonth();
        if (String(m) !== filterMes) return false;
      }
      if (filterMotivo !== "todos" && value.motivo !== filterMotivo) return false;
      return true;
    }).sort((a,b)=> (b.value.fecha||"").localeCompare(a.value.fecha||""));
  }, [list, filterMes, filterMotivo]);

  const handleSave = async () => {
    if (!form.fecha || !form.oficial_a_cargo) { setErrorMsg("Fecha y oficial a cargo son obligatorios"); return; }
    setSaving(true);
    setErrorMsg(null);
    try {
      await apiFetch("records.create", { collection: "guardias_preventivas", value: form });
      await registrarCambio("Guardias Preventivas", "Agregó", `Guardia ${form.fecha} · ${form.motivo} · oficial ${form.oficial_a_cargo}`, form.oficial_a_cargo);
      setShowModal(false);
      setForm(f=>({ ...f, observaciones: "", dotacion: 4 }));
      await load();
    } catch (e:any) { setErrorMsg(e.message||"Error guardando"); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    try { await apiFetch("records.delete", { collection: "guardias_preventivas", id }); setConfirmId(null); await load(); } catch {}
  };

  const exportar = () => {
    exportCSV(`guardias-preventivas-2027-${new Date().toISOString().slice(0,10)}.csv`, filtered.map(r=>r.value), ["fecha","hora_inicio","hora_termino","motivo","oficial_a_cargo","dotacion","carro","observaciones","estado"]);
  };

  return (
    <div className="w-full max-w-[1400px] mx-auto">
      <TurnosAutomaticos vols={vols} />
      <div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow-[0_8px_30px_rgba(15,76,76,0.08)] overflow-hidden">
        <div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#0F4C4C] to-[#2E7D4A] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="font-black text-[20px] sm:text-[24px] leading-tight tracking-tight flex items-center gap-2.5"><Shield className="w-6 h-6 text-[#C9A227]" /> REGISTRO DE GUARDIA PREVENTIVA 2027</h2>
            <p className="text-white/80 text-[12px] mt-1 font-semibold tracking-[0.04em]">Sexta Compañía Menque · Control operativo anual · {list.length} registros</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={exportar} className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 border border-white/20 text-white font-black text-[12px] hover:bg-white/25 transition-colors"><FileDown className="w-4 h-4" /> EXPORTAR EXCEL (CSV)</button><button onClick={() => exportModuleJson(`guardias-preventivas-2027-${new Date().toISOString().slice(0,10)}.json`, filtered.map(r => r.value))} className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 border border-white/20 text-white font-black text-[12px] hover:bg-white/25 transition-colors"><FileDown className="w-4 h-4" /> EXPORTAR JSON</button><BackupButton />
            <button onClick={()=>setShowModal(true)} className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#C9A227] text-black font-black text-[13px] shadow-[0_4px_14px_rgba(0,0,0,0.25)] hover:bg-[#D4AF37] transition-colors"><Plus className="w-4 h-4" /> AGREGAR GUARDIA</button>
          </div>
        </div>

        <div className="px-5 sm:px-7 py-4 bg-[#FBF8F1] border-b border-[#E8E0D3] flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#0F4C4C]" />
            <span className="text-[11px] font-black tracking-[0.12em] text-[#0F4C4C]">FILTROS:</span>
          </div>
          <select value={filterMes} onChange={e=>setFilterMes(e.target.value)} className="px-3 py-2 rounded-full border border-[#0F4C4C]/20 bg-white text-[12px] font-bold outline-none focus:border-[#0F4C4C]">
            <option value="todos">Todos los meses</option>
            {MESES.map((m,i)=><option key={i} value={String(i)}>{m}</option>)}
          </select>
          <select value={filterMotivo} onChange={e=>setFilterMotivo(e.target.value)} className="px-3 py-2 rounded-full border border-[#0F4C4C]/20 bg-white text-[12px] font-bold outline-none focus:border-[#0F4C4C]">
            <option value="todos">Todos los motivos</option>
            {MOTIVOS_GUARDIA.map(m=><option key={m} value={m}>{m}</option>)}
          </select>
          <span className="ml-auto text-[11px] font-bold text-[#6A6A6A]">{filtered.length} / {list.length} guardias</span>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-10 flex flex-col items-center gap-3 text-[#6A6A6A]"><Loader2 className="w-6 h-6 animate-spin text-[#0F4C4C]" /><span className="text-[12px] font-bold">Cargando guardias 2027…</span></div>
          ) : filtered.length===0 ? (
            <div className="p-10 text-center"><p className="text-[13px] font-bold text-[#6A6A6A]">Sin registros para este filtro. Agrega la primera guardia preventiva 2027.</p></div>
          ) : (
            <table className="w-full text-left border-collapse min-w-[900px]">
              <thead>
                <tr className="bg-[#0F4C4C]/5 border-b border-[#E8E0D3] text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]">
                  <th className="px-4 py-3">FECHA</th>
                  <th className="px-4 py-3">HORARIO</th>
                  <th className="px-4 py-3">MOTIVO</th>
                  <th className="px-4 py-3">OFICIAL A CARGO</th>
                  <th className="px-4 py-3">DOTACIÓN</th>
                  <th className="px-4 py-3">CARRO</th>
                  <th className="px-4 py-3">ESTADO</th>
                  <th className="px-4 py-3">OBS</th>
                  <th className="px-4 py-3 text-right">ACC</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(({id,value})=>(
                  <tr key={id} className="border-b border-[#E8E0D3]/70 hover:bg-[#FBF8F1] transition-colors text-[13px]">
                    <td className="px-4 py-3 font-bold mono text-[#0A2A5E]">{formatFecha(value.fecha)}</td>
                    <td className="px-4 py-3"><span className="inline-flex items-center gap-1 font-bold mono text-[12px] bg-white border border-[#E8E0D3] px-2 py-1 rounded-full"><Clock className="w-3 h-3" />{value.hora_inicio}-{value.hora_termino}</span><div className="text-[10px] text-[#6A6A6A] mt-1">{diffHours(value.hora_inicio,value.hora_termino).toFixed(1)}h</div></td>
                    <td className="px-4 py-3"><span className="inline-flex px-2.5 py-1 rounded-full bg-[#2E7D4A]/10 border border-[#2E7D4A]/20 text-[#0F4C4C] font-black text-[11px] uppercase tracking-[0.04em]">{value.motivo}</span></td>
                    <td className="px-4 py-3 font-semibold text-[#1A1A1A] [overflow-wrap:anywhere]">{value.oficial_a_cargo}</td>
                    <td className="px-4 py-3 text-center"><span className="inline-flex w-8 h-8 items-center justify-center rounded-full bg-[#0F4C4C] text-white font-black text-[12px]">{value.dotacion}</span></td>
                    <td className="px-4 py-3"><span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#0A2A5E] text-[#C9A227] font-black text-[11px]"><Truck className="w-3 h-3" />{value.carro}</span></td>
                    <td className="px-4 py-3"><span className={`inline-flex px-2.5 py-1 rounded-full font-black text-[10px] tracking-[0.08em] ${value.estado==="Activa" ? "bg-[#DCFCE7] text-[#166534] border border-[#86EFAC]" : value.estado==="Finalizada" ? "bg-[#E8E0D3] text-[#4A4A4A]" : "bg-[#FEF9C3] text-[#854D0E] border border-[#FDE047]"}`}>{value.estado.toUpperCase()}</span></td>
                    <td className="px-4 py-3 max-w-[180px] truncate text-[12px] text-[#4A4A4A]">{value.observaciones || "—"}</td>
                    <td className="px-4 py-3 text-right"><div className="flex justify-end gap-1.5"><button onClick={()=>setWhatsappTarget(value)} className="px-3 py-1.5 rounded-full bg-[#2E7D4A] text-white font-black text-[11px]">WHATSAPP</button><button onClick={()=>setConfirmId(id)} className="w-7 h-7 rounded-full bg-[#FEE2E2] text-[#991B1B] flex items-center justify-center hover:bg-[#FECACA]"><Trash2 className="w-3.5 h-3.5" /></button></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {whatsappTarget && <div className="mx-5 sm:mx-7 mt-4"><WhatsappPanel modulo="guardias" titulo={`Guardia · ${formatFecha(whatsappTarget.fecha)} · ${whatsappTarget.motivo}`} texto={`GUARDIA PREVENTIVA — SEXTA COMPAÑÍA MENQUE\nFecha: ${formatFecha(whatsappTarget.fecha)}\nHorario: ${whatsappTarget.hora_inicio}-${whatsappTarget.hora_termino}\nMotivo: ${whatsappTarget.motivo}\nOficial a cargo: ${whatsappTarget.oficial_a_cargo}\nDotación: ${whatsappTarget.dotacion} · Carro: ${whatsappTarget.carro}\nObservaciones: ${whatsappTarget.observaciones || "—"}\nPresentarse en el cuartel a la hora indicada.`} destinatariosDefault={whatsappTarget.oficial_a_cargo} /></div>}

        {errorMsg && <div className="mx-5 sm:mx-7 mt-4 p-3 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] text-[12px] font-bold flex items-center justify-between gap-2"><span>{errorMsg}</span><button onClick={()=>setErrorMsg(null)} className="w-6 h-6 rounded-full bg-white/70 flex items-center justify-center"><X className="w-3 h-3" /></button></div>}

        <div className="px-5 sm:px-7 py-4 bg-[#FDFCF8] border-t border-[#E8E0D3] flex flex-wrap gap-3 text-[11px] font-bold text-[#6A6A6A]">
          <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#2E7D4A]" />Guardias registradas: {list.length}</span>
          <span className="inline-flex items-center gap-1.5"><CalendarDays className="w-3.5 h-3.5" />Año 2027 · Sexta Menque</span>
        </div>
      </div>

      {confirmId && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl border border-[#E8E0D3] p-5 max-w-[360px] w-full shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
            <p className="font-black text-[14px] text-[#1A1A1A]">¿Eliminar esta guardia preventiva?</p>
            <p className="text-[12px] text-[#6A6A6A] mt-1">Esta acción no se puede deshacer. Se eliminará del registro 2027.</p>
            <div className="mt-4 flex items-center justify-end gap-2">
              <button onClick={()=>setConfirmId(null)} className="px-4 py-2 rounded-full bg-white border border-[#E8E0D3] text-[12px] font-bold">CANCELAR</button>
              <button onClick={()=>handleDelete(confirmId)} className="px-4 py-2 rounded-full bg-[#A6192E] text-white text-[12px] font-black">ELIMINAR</button>
            </div>
          </div>
        </div>
      )}

      <ModalBase open={showModal} onClose={()=>setShowModal(false)} title="NUEVA GUARDIA PREVENTIVA 2027">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">FECHA*
            <input type="date" value={form.fecha} onChange={e=>setForm(f=>({...f, fecha: e.target.value}))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none focus:border-[#0F4C4C]" />
          </label>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">MOTIVO*
            <select value={form.motivo} onChange={e=>setForm(f=>({...f, motivo: e.target.value}))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none">
              {MOTIVOS_GUARDIA.map(m=><option key={m} value={m}>{m}</option>)}
            </select>
          </label>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">HORA INICIO
            <input type="time" value={form.hora_inicio} onChange={e=>setForm(f=>({...f, hora_inicio: e.target.value}))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none" />
          </label>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">HORA TÉRMINO
            <input type="time" value={form.hora_termino} onChange={e=>setForm(f=>({...f, hora_termino: e.target.value}))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none" />
          </label>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C] sm:col-span-2">OFICIAL A CARGO*
            <select value={form.oficial_a_cargo} onChange={e=>setForm(f=>({...f, oficial_a_cargo: e.target.value}))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none">
              <option value="">Seleccione oficial…</option>
              {vols.map(v=><option key={v.folio} value={v.nombre}>{v.nombre} · {v.cargo || "Voluntario"} ({v.folio})</option>)}
            </select>
          </label>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">DOTACIÓN (N°)
            <input type="number" min={1} max={50} value={form.dotacion} onChange={e=>setForm(f=>({...f, dotacion: Number(e.target.value)||0}))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none" />
          </label>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">CARRO
            <select value={form.carro} onChange={e=>setForm(f=>({...f, carro: e.target.value}))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none">
              {CARROS.map(c=><option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">ESTADO
            <select value={form.estado} onChange={e=>setForm(f=>({...f, estado: e.target.value as any}))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none">
              <option value="Programada">Programada</option>
              <option value="Activa">Activa</option>
              <option value="Finalizada">Finalizada</option>
            </select>
          </label>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C] sm:col-span-2">OBSERVACIONES
            <textarea value={form.observaciones} onChange={e=>setForm(f=>({...f, observaciones: e.target.value}))} rows={3} placeholder="Detalle operativo, sector, prevención…" className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-medium outline-none resize-none" />
          </label>
        </div>
        <div className="mt-6 flex items-center justify-end gap-2">
          <button onClick={()=>setShowModal(false)} className="px-4 py-2.5 rounded-full bg-white border border-[#E8E0D3] text-[#4A4A4A] font-bold text-[12px]">CANCELAR</button>
          <button onClick={handleSave} disabled={saving} className="px-6 py-2.5 rounded-full bg-[#0F4C4C] text-white font-black text-[12px] flex items-center gap-2 disabled:opacity-60">{saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />} GUARDAR GUARDIA</button>
        </div>
      </ModalBase>
    </div>
  );
}

// ----- Acuartelamientos View -----
function AcuartelamientosView({ vols }: { vols: Vol[] }) {
  const [list, setList] = useState<Rec<Acuartelamiento>[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [filterMes, setFilterMes] = useState<string>("todos");
  const [filterMotivo, setFilterMotivo] = useState<string>("todos");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [form, setForm] = useState<Acuartelamiento>({
    fecha: new Date().toISOString().slice(0,10),
    hora_llamado: "20:00",
    motivo_llamado: "Incendio Forestal",
    oficial_a_cargo: "",
    hora_acuartelado: "20:15",
    hora_desacuartelado: "02:00",
    dotacion_presente: 8,
    dotacion_total: 16,
    observaciones: "",
    estado: "Finalizado",
  });
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await apiFetch("records.list", { collection: "acuartelamientos" });
      const recs = (data?.records || []) as any[];
      setList(recs.map((r:any)=>({ id: r.id, value: r.value as Acuartelamiento, created_at: r.created_at })));
    } catch {} finally { setLoading(false); }
  };
  useEffect(()=>{ load(); }, []);

  const filtered = useMemo(()=>{
    return list.filter(({value})=>{
      if (filterMes !== "todos") {
        const m = new Date(value.fecha+"T00:00:00").getMonth();
        if (String(m) !== filterMes) return false;
      }
      if (filterMotivo !== "todos" && value.motivo_llamado !== filterMotivo) return false;
      return true;
    }).sort((a,b)=> (b.value.fecha||"").localeCompare(a.value.fecha||""));
  }, [list, filterMes, filterMotivo]);

  const stats = useMemo(()=>{
    if (!filtered.length) return { total: 0, avg: 0, horas: 0 };
    const total = filtered.length;
    const avg = Math.round(filtered.reduce((acc,{value})=> acc + calcAsistencia(value.dotacion_presente, value.dotacion_total), 0) / total);
    const horas = filtered.reduce((acc,{value})=> acc + diffHours(value.hora_acuartelado, value.hora_desacuartelado), 0);
    return { total, avg, horas };
  }, [filtered]);

  const handleSave = async () => {
    if (!form.fecha || !form.oficial_a_cargo) { setErrorMsg("Fecha y oficial a cargo obligatorios"); return; }
    if (form.dotacion_presente > form.dotacion_total) { setErrorMsg("Presentes no puede ser mayor al total"); return; }
    setSaving(true);
    setErrorMsg(null);
    try {
      await apiFetch("records.create", { collection: "acuartelamientos", value: form });
      await registrarCambio("Acuartelamientos", "Agregó", `Acuartelamiento ${form.fecha} · ${form.motivo_llamado} · oficial ${form.oficial_a_cargo}`, form.oficial_a_cargo);
      setShowModal(false);
      setForm(f=>({ ...f, observaciones: "" }));
      await load();
    } catch (e:any) { setErrorMsg(e.message||"Error"); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    try { await apiFetch("records.delete", { collection: "acuartelamientos", id }); setConfirmId(null); await load(); } catch {}
  };

  const exportar = () => {
    exportCSV(`acuartelamientos-2027-${new Date().toISOString().slice(0,10)}.csv`, filtered.map(r=>({...r.value, porcentaje_asistencia: calcAsistencia(r.value.dotacion_presente, r.value.dotacion_total)+"%", horas: diffHours(r.value.hora_acuartelado, r.value.hora_desacuartelado).toFixed(1)})), ["fecha","hora_llamado","motivo_llamado","oficial_a_cargo","hora_acuartelado","hora_desacuartelado","dotacion_presente","dotacion_total","porcentaje_asistencia","horas","observaciones","estado"]);
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-[16px] border border-[#E8E0D3] p-4 flex items-center gap-3 shadow-[0_4px_16px_rgba(0,0,0,0.05)]">
          <div className="w-12 h-12 rounded-full bg-[#0F4C4C] flex items-center justify-center text-white"><Siren className="w-6 h-6" /></div>
          <div><p className="text-[10px] font-black tracking-[0.14em] text-[#6A6A6A]">TOTAL ACUARTELAMIENTOS</p><p className="text-[26px] font-black leading-none text-[#0A2A5E]">{stats.total}</p><p className="text-[11px] text-[#6A6A6A] mt-1">Año 2027 · filtrados</p></div>
        </div>
        <div className="bg-white rounded-[16px] border border-[#E8E0D3] p-4 flex items-center gap-3 shadow-[0_4px_16px_rgba(0,0,0,0.05)]">
          <div className="w-12 h-12 rounded-full bg-[#2E7D4A] flex items-center justify-center text-white"><BarChart3 className="w-6 h-6" /></div>
          <div><p className="text-[10px] font-black tracking-[0.14em] text-[#6A6A6A]">PROMEDIO ASISTENCIA</p><p className="text-[26px] font-black leading-none" style={{ color: semaforoColor(stats.avg).dot }}>{stats.avg}%</p><div className="mt-2 w-[90px] h-2 rounded-full bg-[#E8E0D3] overflow-hidden"><div className="h-full" style={{ width: `${Math.min(100,stats.avg)}%`, background: semaforoColor(stats.avg).dot }} /></div></div>
        </div>
        <div className="bg-white rounded-[16px] border border-[#E8E0D3] p-4 flex items-center gap-3 shadow-[0_4px_16px_rgba(0,0,0,0.05)]">
          <div className="w-12 h-12 rounded-full bg-[#C9A227] flex items-center justify-center text-black"><Clock className="w-6 h-6" /></div>
          <div><p className="text-[10px] font-black tracking-[0.14em] text-[#6A6A6A]">HORAS TOTALES</p><p className="text-[26px] font-black leading-none text-[#0A2A5E]">{stats.horas.toFixed(1)}h</p><p className="text-[11px] text-[#6A6A6A] mt-1">Suma acuartelado-desacuartelado</p></div>
        </div>
      </div>

      <div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow-[0_8px_30px_rgba(15,76,76,0.08)] overflow-hidden">
        <div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#0A2A5E] to-[#0F4C4C] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="font-black text-[20px] sm:text-[24px] leading-tight tracking-tight flex items-center gap-2.5"><AlertTriangle className="w-6 h-6 text-[#C9A227]" /> REGISTRO DE ACUARTELAMIENTO GENERAL 2027</h2>
            <p className="text-white/80 text-[12px] mt-1 font-semibold">Control de llamados generales · Semáforo asistencia &gt;80% verde · 50-79% amarillo · &lt;50% rojo</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={exportar} className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 border border-white/20 text-white font-black text-[12px] hover:bg-white/25 transition-colors"><FileDown className="w-4 h-4" /> EXPORTAR EXCEL (CSV)</button><button onClick={() => exportModuleJson(`acuartelamientos-2027-${new Date().toISOString().slice(0,10)}.json`, filtered.map(r => r.value))} className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 border border-white/20 text-white font-black text-[12px] hover:bg-white/25 transition-colors"><FileDown className="w-4 h-4" /> EXPORTAR JSON</button><BackupButton />
            <button onClick={()=>setShowModal(true)} className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#C9A227] text-black font-black text-[13px] shadow-[0_4px_14px_rgba(0,0,0,0.25)] hover:bg-[#D4AF37] transition-colors"><Plus className="w-4 h-4" /> AGREGAR ACUARTELAMIENTO</button>
          </div>
        </div>

        <div className="px-5 sm:px-7 py-4 bg-[#FBF8F1] border-b border-[#E8E0D3] flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#0A2A5E]" />
            <span className="text-[11px] font-black tracking-[0.12em] text-[#0A2A5E]">FILTROS:</span>
          </div>
          <select value={filterMes} onChange={e=>setFilterMes(e.target.value)} className="px-3 py-2 rounded-full border border-[#0A2A5E]/20 bg-white text-[12px] font-bold outline-none">
            <option value="todos">Todos los meses</option>
            {MESES.map((m,i)=><option key={i} value={String(i)}>{m}</option>)}
          </select>
          <select value={filterMotivo} onChange={e=>setFilterMotivo(e.target.value)} className="px-3 py-2 rounded-full border border-[#0A2A5E]/20 bg-white text-[12px] font-bold outline-none">
            <option value="todos">Todos los motivos</option>
            {MOTIVOS_ACUARTEL.map(m=><option key={m} value={m}>{m}</option>)}
          </select>
          <div className="ml-auto flex items-center gap-2 text-[10px] font-black">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#166534] border border-[#86EFAC]"><span className="w-2 h-2 rounded-full bg-[#16A34A]" />VERDE &gt;80%</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FEF9C3] text-[#854D0E] border border-[#FDE047]"><span className="w-2 h-2 rounded-full bg-[#EAB308]" />AMARILLO 50-79%</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FEE2E2] text-[#991B1B] border border-[#FCA5A5]"><span className="w-2 h-2 rounded-full bg-[#DC2626]" />ROJO &lt;50%</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-10 flex flex-col items-center gap-3 text-[#6A6A6A]"><Loader2 className="w-6 h-6 animate-spin text-[#0F4C4C]" /><span className="text-[12px] font-bold">Cargando acuartelamientos 2027…</span></div>
          ) : filtered.length===0 ? (
            <div className="p-10 text-center"><p className="text-[13px] font-bold text-[#6A6A6A]">Sin registros. Agrega el primer acuartelamiento general 2027.</p></div>
          ) : (
            <table className="w-full text-left border-collapse min-w-[1050px]">
              <thead>
                <tr className="bg-[#0A2A5E]/5 border-b border-[#E8E0D3] text-[10px] font-black tracking-[0.12em] text-[#0A2A5E]">
                  <th className="px-4 py-3">FECHA / LLAMADO</th>
                  <th className="px-4 py-3">MOTIVO</th>
                  <th className="px-4 py-3">OFICIAL</th>
                  <th className="px-4 py-3">HORARIO ACUARTELADO</th>
                  <th className="px-4 py-3">DOTACIÓN</th>
                  <th className="px-4 py-3">% ASISTENCIA</th>
                  <th className="px-4 py-3">ESTADO</th>
                  <th className="px-4 py-3 text-right">ACC</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(({id,value})=>{
                  const pct = calcAsistencia(value.dotacion_presente, value.dotacion_total);
                  const sem = semaforoColor(pct);
                  return (
                    <tr key={id} className="border-b border-[#E8E0D3]/70 hover:bg-[#FBF8F1] transition-colors text-[13px]">
                      <td className="px-4 py-3">
                        <div className="font-bold mono text-[#0A2A5E]">{formatFecha(value.fecha)}</div>
                        <div className="text-[11px] text-[#6A6A6A] font-semibold flex items-center gap-1 mt-0.5"><Clock className="w-3 h-3" />Llamado {value.hora_llamado}</div>
                      </td>
                      <td className="px-4 py-3"><span className="inline-flex px-2.5 py-1 rounded-full bg-[#A6192E]/10 border border-[#A6192E]/20 text-[#A6192E] font-black text-[11px] uppercase">{value.motivo_llamado}</span></td>
                      <td className="px-4 py-3 font-semibold [overflow-wrap:anywhere] max-w-[160px]">{value.oficial_a_cargo}</td>
                      <td className="px-4 py-3"><span className="font-bold mono text-[12px] bg-white border border-[#E8E0D3] px-2 py-1 rounded-full">{value.hora_acuartelado} → {value.hora_desacuartelado}</span><div className="text-[10px] text-[#6A6A6A] mt-1">{diffHours(value.hora_acuartelado, value.hora_desacuartelado).toFixed(1)}h servicio</div></td>
                      <td className="px-4 py-3 text-center font-bold">{value.dotacion_presente}/{value.dotacion_total}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-[70px] h-2 rounded-full bg-[#E8E0D3] overflow-hidden"><div className="h-full transition-all" style={{ width: `${Math.min(100,pct)}%`, background: sem.dot }} /></div>
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-black text-[11px] border" style={{ background: sem.bg, color: sem.text, borderColor: sem.dot+"55" }}><span className="w-2 h-2 rounded-full" style={{ background: sem.dot }} />{pct}%</span>
                        </div>
                        <div className="text-[9px] font-black tracking-[0.08em] mt-1" style={{ color: sem.dot }}>{sem.label}</div>
                      </td>
                      <td className="px-4 py-3"><span className={`inline-flex px-2.5 py-1 rounded-full font-black text-[10px] tracking-[0.08em] ${value.estado==="Vigente" ? "bg-[#DCFCE7] text-[#166534]" : value.estado==="Finalizado" ? "bg-[#E8E0D3] text-[#4A4A4A]" : "bg-[#FEE2E2] text-[#991B1B]"}`}>{value.estado.toUpperCase()}</span></td>
                      <td className="px-4 py-3 text-right"><button onClick={()=>setConfirmId(id)} className="w-7 h-7 rounded-full bg-[#FEE2E2] text-[#991B1B] flex items-center justify-center hover:bg-[#FECACA] ml-auto"><Trash2 className="w-3.5 h-3.5" /></button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {errorMsg && <div className="mx-5 sm:mx-7 mt-4 p-3 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] text-[12px] font-bold flex items-center justify-between gap-2"><span>{errorMsg}</span><button onClick={()=>setErrorMsg(null)} className="w-6 h-6 rounded-full bg-white/70 flex items-center justify-center"><X className="w-3 h-3" /></button></div>}

        <div className="px-5 sm:px-7 py-4 bg-[#FDFCF8] border-t border-[#E8E0D3] flex flex-wrap gap-3 text-[11px] font-bold text-[#6A6A6A]">
          <span>Registros filtrados: {filtered.length}</span><span>·</span><span>Año operativo 2027</span>
        </div>
      </div>

      {confirmId && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl border border-[#E8E0D3] p-5 max-w-[360px] w-full shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
            <p className="font-black text-[14px] text-[#1A1A1A]">¿Eliminar este acuartelamiento?</p>
            <p className="text-[12px] text-[#6A6A6A] mt-1">Se eliminará del registro de acuartelamientos 2027.</p>
            <div className="mt-4 flex items-center justify-end gap-2">
              <button onClick={()=>setConfirmId(null)} className="px-4 py-2 rounded-full bg-white border border-[#E8E0D3] text-[12px] font-bold">CANCELAR</button>
              <button onClick={()=>handleDelete(confirmId)} className="px-4 py-2 rounded-full bg-[#A6192E] text-white text-[12px] font-black">ELIMINAR</button>
            </div>
          </div>
        </div>
      )}

      <ModalBase open={showModal} onClose={()=>setShowModal(false)} title="NUEVO ACUARTELAMIENTO GENERAL 2027">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0A2A5E]">FECHA*
            <input type="date" value={form.fecha} onChange={e=>setForm(f=>({...f, fecha: e.target.value}))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0A2A5E]/20 bg-white text-[13px] font-semibold outline-none" />
          </label>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0A2A5E]">HORA LLAMADO
            <input type="time" value={form.hora_llamado} onChange={e=>setForm(f=>({...f, hora_llamado: e.target.value}))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0A2A5E]/20 bg-white text-[13px] font-semibold outline-none" />
          </label>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0A2A5E] sm:col-span-2">MOTIVO LLAMADO*
            <select value={form.motivo_llamado} onChange={e=>setForm(f=>({...f, motivo_llamado: e.target.value}))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0A2A5E]/20 bg-white text-[13px] font-semibold outline-none">
              {MOTIVOS_ACUARTEL.map(m=><option key={m} value={m}>{m}</option>)}
            </select>
          </label>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0A2A5E] sm:col-span-2">OFICIAL A CARGO*
            <select value={form.oficial_a_cargo} onChange={e=>setForm(f=>({...f, oficial_a_cargo: e.target.value}))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0A2A5E]/20 bg-white text-[13px] font-semibold outline-none">
              <option value="">Seleccione oficial…</option>
              {vols.map(v=><option key={v.folio} value={v.nombre}>{v.nombre} · {v.cargo || "Voluntario"} ({v.folio})</option>)}
            </select>
          </label>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0A2A5E]">HORA ACUARTELADO
            <input type="time" value={form.hora_acuartelado} onChange={e=>setForm(f=>({...f, hora_acuartelado: e.target.value}))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0A2A5E]/20 bg-white text-[13px] font-semibold outline-none" />
          </label>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0A2A5E]">HORA DESACUARTELADO
            <input type="time" value={form.hora_desacuartelado} onChange={e=>setForm(f=>({...f, hora_desacuartelado: e.target.value}))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0A2A5E]/20 bg-white text-[13px] font-semibold outline-none" />
          </label>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0A2A5E]">DOTACIÓN PRESENTE
            <input type="number" min={0} value={form.dotacion_presente} onChange={e=>setForm(f=>({...f, dotacion_presente: Number(e.target.value)||0}))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0A2A5E]/20 bg-white text-[13px] font-semibold outline-none" />
          </label>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0A2A5E]">DOTACIÓN TOTAL
            <input type="number" min={1} value={form.dotacion_total} onChange={e=>setForm(f=>({...f, dotacion_total: Number(e.target.value)||1}))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0A2A5E]/20 bg-white text-[13px] font-semibold outline-none" />
          </label>
          <div className="sm:col-span-2 bg-[#FBF8F1] border border-[#E8E0D3] rounded-xl p-3 flex items-center justify-between">
            <div><p className="text-[10px] font-black tracking-[0.12em] text-[#6A6A6A]">% ASISTENCIA CALCULADO</p><p className="text-[20px] font-black" style={{ color: semaforoColor(calcAsistencia(form.dotacion_presente, form.dotacion_total)).dot }}>{calcAsistencia(form.dotacion_presente, form.dotacion_total)}%</p></div>
            <span className="px-3 py-1.5 rounded-full font-black text-[11px] border" style={{ background: semaforoColor(calcAsistencia(form.dotacion_presente, form.dotacion_total)).bg, color: semaforoColor(calcAsistencia(form.dotacion_presente, form.dotacion_total)).text, borderColor: semaforoColor(calcAsistencia(form.dotacion_presente, form.dotacion_total)).dot+"55" }}>{semaforoColor(calcAsistencia(form.dotacion_presente, form.dotacion_total)).label}</span>
          </div>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0A2A5E]">ESTADO
            <select value={form.estado} onChange={e=>setForm(f=>({...f, estado: e.target.value as any}))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0A2A5E]/20 bg-white text-[13px] font-semibold outline-none">
              <option value="Vigente">Vigente</option>
              <option value="Finalizado">Finalizado</option>
              <option value="Cancelado">Cancelado</option>
            </select>
          </label>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0A2A5E] sm:col-span-2">OBSERVACIONES
            <textarea value={form.observaciones} onChange={e=>setForm(f=>({...f, observaciones: e.target.value}))} rows={3} placeholder="Orden de Comandancia, sector afectado, material desplegado…" className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0A2A5E]/20 bg-white text-[13px] font-medium outline-none resize-none" />
          </label>
        </div>
        <div className="mt-6 flex items-center justify-end gap-2">
          <button onClick={()=>setShowModal(false)} className="px-4 py-2.5 rounded-full bg-white border border-[#E8E0D3] text-[#4A4A4A] font-bold text-[12px]">CANCELAR</button>
          <button onClick={handleSave} disabled={saving} className="px-6 py-2.5 rounded-full bg-[#0A2A5E] text-white font-black text-[12px] flex items-center gap-2 disabled:opacity-60">{saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Siren className="w-4 h-4" />} GUARDAR ACUARTELAMIENTO</button>
        </div>
      </ModalBase>
    </div>
  );
}

// ----- Amonestaciones View -----
function CartaAmonestacionPreview({ data }: { data: Amonestacion }) {
  const esVoluntaria = ["Guiselle", "Karla", "Diarlen"].some((n) => data.voluntario_nombre.includes(n));
  const vocativo = esVoluntaria ? "voluntaria" : "voluntario";
  const articulo = esVoluntaria ? "la" : "el";
  const esReincidente = data.numero !== "1ra";
  return (
    <article className="bg-white text-black rounded-[4px] border-[3px] border-[#C9A227] shadow-[0_18px_50px_rgba(15,76,76,0.18)] overflow-hidden" style={{ outline: "2px solid #0F4C4C", outlineOffset: "-2px" }}>
      <div className="px-5 sm:px-9 pt-6 pb-4 text-center border-b-[3px] border-[#0F4C4C]">
        <div className="flex items-center justify-center gap-3">
          <div className="w-12 h-12 rounded-full border-[2px] border-[#C9A227] bg-white overflow-hidden shrink-0"><img src={logoCiaNuevoUrl} alt="Logo Cía Menque Tomé" className="w-full h-full object-cover" /></div>
          <div>
            <p className="font-black tracking-[0.06em] text-[13px] sm:text-[17px] leading-tight" style={{ color: NAVY }}>CUERPO DE BOMBEROS DE TOMÉ</p>
            <p className="font-black tracking-[0.06em] text-[12px] sm:text-[15px] leading-tight" style={{ color: NAVY }}>SEXTA COMPAÑÍA — MENQUE</p>
          </div>
          <div className="w-12 h-12 rounded-full border-[2px] border-[#C9A227] bg-white overflow-hidden shrink-0"><img src={logoSextaUrl} alt="Logo Sexta Compañía" className="w-full h-full object-cover" /></div>
        </div>
        <p className="text-[11px] font-bold tracking-[0.14em] text-[#4A4A4A] mt-2">Fund. 20 de enero de 1959 · DISCIPLINA Y TRABAJO · TOMÉ</p>
      </div>

      <div className="px-5 sm:px-9 py-6 sm:py-7">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div>
            <p className="text-[12px] font-bold text-[#4A4A4A]">Menque, {formatFecha(data.fecha_emision || new Date().toISOString().slice(0, 10))}</p>
            <p className="text-[12px] font-bold text-[#4A4A4A] mt-0.5">Amonestación N° {data.numero} · Folio {data.voluntario_folio || "—"}</p>
          </div>
          <div className="shrink-0 px-3 py-1.5 rounded-full bg-[#0F4C4C] text-white text-[11px] font-black tracking-[0.1em] text-center">DOCUMENTO OFICIAL</div>
        </div>

        <h2 className="mt-6 text-center font-black text-[clamp(19px,4.5vw,30px)] leading-[1.05] tracking-tight" style={{ color: NAVY }}>CARTA DE AMONESTACIÓN<br />POR INASISTENCIA</h2>
        <div className="mx-auto mt-3 h-[3px] w-24 bg-[#C9A227]" />

        <div className="mt-6 space-y-3 text-[13px] sm:text-[14px] leading-[1.7] text-[#1A1A1A]">
          <p><b>Señor(a) {data.voluntario_nombre || "—"}</b><br /><span className="text-[#4A4A4A]">{data.cargo || "Voluntario(a)"} · RUT {data.rut || "—"} · Sexta Compañía Menque</span></p>
          <p>Por medio de la presente, se deja constancia que {articulo} {vocativo} <b>{data.voluntario_nombre || "—"}</b> no asistió a <b>{(data.tipo_citacion || "citación").toLowerCase()}</b> del día <b>{formatFecha(data.fecha_citacion)}</b>, correspondiente a <b>{data.detalle_citacion || "—"}</b>, citada para las <b>{data.hora_citacion || "—"}</b> en <b>{data.lugar_citacion || "—"}</b>, sin haber hecho llegar justificación alguna dentro del plazo establecido, incumpliendo lo dispuesto en el Reglamento de Compañía y las citaciones obligatorias.</p>
          <p><b>Motivo de la amonestación:</b> {data.motivo || MOTIVO_AMONESTACION_DEFAULT}.</p>
        </div>

        <div className="mt-5 rounded-xl border border-[#E8E0D3] overflow-hidden">
          <p className="px-4 py-2.5 bg-[#0F4C4C] text-white text-[11px] font-black tracking-[0.14em]">ANTECEDENTES DE LA CITACIÓN INCUMPLIDA</p>
          <dl className="grid sm:grid-cols-2 gap-px bg-[#E8E0D3] text-[12px] sm:text-[13px]">
            {[
              ["Fecha de la citación", formatFecha(data.fecha_citacion)],
              ["Tipo de citación", data.tipo_citacion],
              ["Detalle", data.detalle_citacion],
              ["Hora y lugar", `${data.hora_citacion || "—"} · ${data.lugar_citacion || "—"}`],
              ["N° de amonestación", `${data.numero} amonestación (acumulativa)`],
              ["Sanción / Advertencia", data.sancion],
            ].map(([label, value]) => (
              <div key={label} className="bg-white px-4 py-3"><dt className="text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]">{label.toUpperCase()}</dt><dd className="font-semibold mt-1 [overflow-wrap:anywhere]">{value || "—"}</dd></div>
            ))}
          </dl>
        </div>

        <div className="mt-5 space-y-3 text-[13px] sm:text-[14px] leading-[1.7]">
          {esReincidente ? (
            <p className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-4 py-3"><b>Reincidencia:</b> esta corresponde a la <b>{data.numero} amonestación</b> registrada por inasistencia sin justificación, por lo que se considera antecedente acumulativo en la hoja de vida del voluntario(a).</p>
          ) : (
            <p className="rounded-xl bg-[#FBF8F1] border border-[#E8E0D3] px-4 py-3"><b>Reincidencia:</b> esta corresponde a la <b>1ra amonestación</b> registrada por este motivo.</p>
          )}
          <p><b>Advertencia:</b> la reiteración de inasistencias sin justificación será derivada a <b>Consejo de Disciplina según Reglamento</b>, sin perjuicio de las demás medidas que correspondan.</p>
          <p><b>Descargos:</b> el voluntario(a) podrá presentar sus descargos por escrito dentro de <b>{data.plazo_descargos_dias || 5} días hábiles</b>, contados desde la recepción o notificación de la presente carta.</p>
          {data.firma?.firmado && <p className="rounded-xl bg-[#DCFCE7] border border-[#86EFAC] px-4 py-3"><b>Firma:</b> firmado por {data.firma.firmante} el {formatFecha(data.firma.fecha_firma)}. El trazo se confirma como registro de firma; no se guarda imagen.</p>}
          <p className="text-[#4A4A4A]">Se solicita tomar conocimiento, firmar la recepción y mantener copia en archivo de Compañía.</p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-[1fr_150px] gap-6 items-end">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <p className="font-bold italic text-[13px] leading-tight min-h-[34px] flex items-end justify-center">Guillermo Retamal Vergara</p>
              <div className="h-px bg-black mt-2 mb-1.5" /><p className="text-[10px] font-black tracking-[0.12em]">DIRECTOR</p><p className="text-[10px] text-[#6A6A6A]">Sexta Compañía Menque</p>
            </div>
            <div className="text-center">
              <p className="font-bold italic text-[13px] leading-tight min-h-[34px] flex items-end justify-center">Fredy Wladimir Flores Sandoval</p>
              <div className="h-px bg-black mt-2 mb-1.5" /><p className="text-[10px] font-black tracking-[0.12em]">CAPITÁN</p><p className="text-[10px] text-[#6A6A6A]">Sexta Compañía Menque</p>
            </div>
          </div>
          <div className="mx-auto w-[120px] h-[120px] rounded-full border-[3px] border-[#0F4C4C] flex flex-col items-center justify-center text-center px-2 rotate-[-6deg] opacity-90">
            <Shield className="w-6 h-6 text-[#0F4C4C]" /><p className="text-[9px] font-black tracking-[0.14em] leading-tight mt-1">TIMBRE<br />SEXTA COMPAÑÍA<br />MENQUE</p><p className="text-[8px] font-bold text-[#6A6A6A] mt-1">1959 · TOMÉ</p>
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-dashed border-[#0F4C4C]/40 bg-[#FBF8F1] px-4 py-4">
          <p className="text-[10px] font-black tracking-[0.14em] text-[#0F4C4C]">RECEPCIÓN DEL VOLUNTARIO(A)</p>
          <div className="mt-5 grid sm:grid-cols-2 gap-5">
            <div><div className="h-px bg-black" /><p className="text-[10px] font-bold text-[#4A4A4A] mt-1.5">FIRMA · {data.voluntario_nombre || "—"}</p></div>
            <div className="grid grid-cols-2 gap-4">
              <div><div className="h-px bg-black/30" /><p className="text-[10px] font-bold text-[#4A4A4A] mt-1.5">RUT</p></div>
              <div><div className="h-px bg-black/30" /><p className="text-[10px] font-bold text-[#4A4A4A] mt-1.5">FECHA RECEPCIÓN</p></div>
            </div>
          </div>
          <p className="text-[11px] text-[#6A6A6A] mt-3">La firma acredita recepción, no necesariamente conformidad. Emitida por: <b className="text-black">{data.oficial_emite || "—"}</b>.</p>
        </div>
      </div>
    </article>
  );
}

function AmonestacionesView({ vols }: { vols: Vol[] }) {
  const [list, setList] = useState<Rec<Amonestacion>[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCarta, setShowCarta] = useState(false);
  const [filterVoluntario, setFilterVoluntario] = useState<string>("todos");
  const [filterTipo, setFilterTipo] = useState<string>("todos");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const cartaRef = useRef<HTMLDivElement>(null);
  const historialRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<Amonestacion>({
    voluntario_nombre: "",
    voluntario_folio: "",
    rut: "",
    cargo: "",
    fecha_citacion: new Date().toISOString().slice(0, 10),
    tipo_citacion: "Emergencia",
    detalle_citacion: "",
    hora_citacion: "20:00",
    lugar_citacion: "Cuartel Sexta Compañía, Menque",
    motivo: MOTIVO_AMONESTACION_DEFAULT,
    numero: "1ra",
    sancion: "Amonestación escrita",
    fecha_emision: new Date().toISOString().slice(0, 10),
    oficial_emite: OFICIALES_EMITEN[0],
    plazo_descargos_dias: 5,
    firma: null,
  });

  const load = async () => {
    setLoading(true);
    try {
      const data = await apiFetch("records.list", { collection: "amonestaciones" });
      const recs = (data?.records || []) as any[];
      setList(recs.map((r: any) => ({ id: r.id, value: r.value as Amonestacion, created_at: r.created_at })));
    } catch {} finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const countsByFolio = useMemo(() => {
    const m = new Map<string, number>();
    list.forEach(({ value }) => { if (value.voluntario_folio) m.set(value.voluntario_folio, (m.get(value.voluntario_folio) || 0) + 1); });
    return m;
  }, [list]);

  const filtered = useMemo(() => list.filter(({ value }) => {
    if (filterVoluntario !== "todos" && value.voluntario_folio !== filterVoluntario) return false;
    if (filterTipo !== "todos" && value.tipo_citacion !== filterTipo) return false;
    return true;
  }).sort((a, b) => (b.value.fecha_emision || "").localeCompare(a.value.fecha_emision || "")), [list, filterVoluntario, filterTipo]);

  const handleVoluntario = (folio: string) => {
    const v = vols.find((x) => x.folio === folio);
    if (!v) { setForm((f) => ({ ...f, voluntario_nombre: "", voluntario_folio: "", rut: "", cargo: "" })); return; }
    const prev = countsByFolio.get(folio) || 0;
    const nextNumero = NUMEROS_AMONESTACION[Math.min(prev, 2)];
    setForm((f) => ({ ...f, voluntario_nombre: v.nombre, voluntario_folio: v.folio, rut: v.rut, cargo: v.cargo.trim() ? v.cargo : voluntarioLabel(v), numero: nextNumero }));
  };

  const handleGenerar = () => {
    if (!form.voluntario_nombre || !form.fecha_citacion || !form.detalle_citacion) { setErrorMsg("Selecciona el voluntario, la fecha de la citación y el detalle antes de generar la carta."); return; }
    setErrorMsg(null);
    setShowCarta(true);
    setTimeout(() => cartaRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };

  const handleSave = async () => {
    if (!form.voluntario_nombre || !form.fecha_citacion || !form.detalle_citacion || !form.fecha_emision) { setErrorMsg("Voluntario, fecha de citación, detalle y fecha de emisión son obligatorios."); return; }
    setSaving(true); setErrorMsg(null); setSavedMsg(null);
    try {
      await apiFetch("records.create", { collection: "amonestaciones", value: form });
      await registrarCambio("Amonestaciones", "Agregó", `Amonestación ${form.numero} para ${form.voluntario_nombre} · ${form.tipo_citacion} del ${form.fecha_citacion}`, form.oficial_emite);
      setSavedMsg(`Registro guardado para ${form.voluntario_nombre} · ${form.numero} amonestación.`);
      setShowCarta(true);
      await load();
    } catch (e: any) { setErrorMsg(e.message || "No se pudo guardar el registro."); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    try { await apiFetch("records.delete", { collection: "amonestaciones", id }); setConfirmId(null); await load(); } catch {}
  };

  const handleVerHistorial = () => {
    if (form.voluntario_folio) setFilterVoluntario(form.voluntario_folio);
    setTimeout(() => historialRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };

  const handleVerCartaGuardada = (value: Amonestacion) => {
    setForm({ ...value, plazo_descargos_dias: value.plazo_descargos_dias || 5 });
    setShowCarta(true);
    setTimeout(() => cartaRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };

  const exportar = () => {
    exportCSV(`amonestaciones-${new Date().toISOString().slice(0, 10)}.csv`, filtered.map((r) => r.value), ["voluntario_nombre", "voluntario_folio", "rut", "cargo", "fecha_citacion", "tipo_citacion", "detalle_citacion", "hora_citacion", "lugar_citacion", "motivo", "numero", "sancion", "fecha_emision", "oficial_emite", "plazo_descargos_dias"]);
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-[16px] border border-[#E8E0D3] p-4 flex items-center gap-3 shadow-[0_4px_16px_rgba(0,0,0,0.05)]"><div className="w-12 h-12 rounded-full bg-[#0F4C4C] flex items-center justify-center text-white"><FileText className="w-6 h-6" /></div><div><p className="text-[10px] font-black tracking-[0.14em] text-[#6A6A6A]">AMONESTACIONES REGISTRADAS</p><p className="text-[26px] font-black leading-none text-[#0A2A5E]">{list.length}</p><p className="text-[11px] text-[#6A6A6A] mt-1">Historial acumulado</p></div></div>
        <div className="bg-white rounded-[16px] border border-[#E8E0D3] p-4 flex items-center gap-3 shadow-[0_4px_16px_rgba(0,0,0,0.05)]"><div className="w-12 h-12 rounded-full bg-[#A6192E] flex items-center justify-center text-white"><Users className="w-6 h-6" /></div><div><p className="text-[10px] font-black tracking-[0.14em] text-[#6A6A6A]">VOLUNTARIOS CON AMONESTACIÓN</p><p className="text-[26px] font-black leading-none text-[#0A2A5E]">{countsByFolio.size}</p><p className="text-[11px] text-[#6A6A6A] mt-1">Según registros guardados</p></div></div>
        <div className="bg-white rounded-[16px] border border-[#E8E0D3] p-4 flex items-center gap-3 shadow-[0_4px_16px_rgba(0,0,0,0.05)]"><div className="w-12 h-12 rounded-full bg-[#C9A227] flex items-center justify-center text-black"><AlertTriangle className="w-6 h-6" /></div><div><p className="text-[10px] font-black tracking-[0.14em] text-[#6A6A6A]">3RA AMONESTACIÓN</p><p className="text-[26px] font-black leading-none text-[#0A2A5E]">{list.filter(({ value }) => value.numero === "3ra").length}</p><p className="text-[11px] text-[#6A6A6A] mt-1">Antecedente para Consejo de Disciplina</p></div></div>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-5 items-start">
        <section className="bg-white rounded-[20px] border border-[#E8E0D3] shadow-[0_8px_30px_rgba(15,76,76,0.08)] overflow-hidden">
          <div className="px-5 sm:px-6 py-5 bg-gradient-to-r from-[#0F4C4C] to-[#2E7D4A] text-white">
            <h2 className="font-black text-[20px] leading-tight flex items-center gap-2.5"><ScrollText className="w-6 h-6 text-[#C9A227]" /> NUEVA AMONESTACIÓN</h2>
            <p className="text-white/80 text-[12px] mt-1 font-semibold">Inasistencia sin justificación a citación obligatoria · Sexta Compañía Menque</p>
          </div>
          <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C] sm:col-span-2">VOLUNTARIO AMONESTADO*
              <select value={form.voluntario_folio} onChange={(e) => handleVoluntario(e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none">
                <option value="">Seleccione voluntario…</option>
                {vols.map((v) => <option key={v.folio} value={v.folio}>{v.nombre} · {v.cargo || "Voluntario"} ({v.folio}){countsByFolio.get(v.folio) ? ` · ${countsByFolio.get(v.folio)} guardada(s)` : ""}</option>)}
              </select>
            </label>
            <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">RUT
              <input value={form.rut} onChange={(e) => setForm((f) => ({ ...f, rut: e.target.value }))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold mono outline-none" />
            </label>
            <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">CARGO ACTUAL
              <input value={form.cargo} onChange={(e) => setForm((f) => ({ ...f, cargo: e.target.value }))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none" />
            </label>
            <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">FECHA DE LA CITACIÓN INCUMPLIDA*
              <input type="date" value={form.fecha_citacion} onChange={(e) => setForm((f) => ({ ...f, fecha_citacion: e.target.value }))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none" />
            </label>
            <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">TIPO DE CITACIÓN*
              <select value={form.tipo_citacion} onChange={(e) => setForm((f) => ({ ...f, tipo_citacion: e.target.value }))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none">
                {TIPOS_CITACION.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </label>
            <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C] sm:col-span-2">DETALLE DE LA CITACIÓN*
              <input value={form.detalle_citacion} onChange={(e) => setForm((f) => ({ ...f, detalle_citacion: e.target.value }))} placeholder="Ej. 10-0 Incendio Forestal Menque, Reunión Ordinaria, Ejercicio de Compañía" className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-medium outline-none" />
            </label>
            <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">HORA DE LA CITACIÓN
              <input type="time" value={form.hora_citacion} onChange={(e) => setForm((f) => ({ ...f, hora_citacion: e.target.value }))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none" />
            </label>
            <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">LUGAR DE LA CITACIÓN
              <input value={form.lugar_citacion} onChange={(e) => setForm((f) => ({ ...f, lugar_citacion: e.target.value }))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-medium outline-none" />
            </label>
            <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C] sm:col-span-2">MOTIVO DE AMONESTACIÓN
              <textarea value={form.motivo} onChange={(e) => setForm((f) => ({ ...f, motivo: e.target.value }))} rows={2} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-medium outline-none resize-none" />
            </label>
            <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">NÚMERO DE AMONESTACIÓN
              <select value={form.numero} onChange={(e) => setForm((f) => ({ ...f, numero: e.target.value }))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none">
                {NUMEROS_AMONESTACION.map((n) => <option key={n} value={n}>{n} amonestación</option>)}
              </select>
            </label>
            <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">SANCIÓN / ADVERTENCIA
              <select value={form.sancion} onChange={(e) => setForm((f) => ({ ...f, sancion: e.target.value }))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none">
                {SANCIONES_AMONESTACION.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </label>
            <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">FECHA DE EMISIÓN*
              <input type="date" value={form.fecha_emision} onChange={(e) => setForm((f) => ({ ...f, fecha_emision: e.target.value }))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none" />
            </label>
            <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">OFICIAL QUE EMITE
              <select value={form.oficial_emite} onChange={(e) => setForm((f) => ({ ...f, oficial_emite: e.target.value }))} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none">
                {OFICIALES_EMITEN.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </label>
            <div className="sm:col-span-2"><SignaturePad value={form.firma} onChange={(v) => setForm((f) => ({ ...f, firma: v }))} firmanteDefault={form.voluntario_nombre || ""} label="Firma de la amonestación" /></div>
            <div className="sm:col-span-2 bg-[#FBF8F1] border border-[#E8E0D3] rounded-xl px-3 py-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">PLAZO PARA PRESENTAR DESCARGOS</p>
              <label className="flex items-center gap-2 text-[13px] font-black"><input type="number" min={1} max={30} value={form.plazo_descargos_dias} onChange={(e) => setForm((f) => ({ ...f, plazo_descargos_dias: Number(e.target.value) || 5 }))} className="w-16 px-2 py-1.5 rounded-lg border border-[#0F4C4C]/20 bg-white text-center outline-none" /> días hábiles</label>
            </div>
          </div>
          {errorMsg && <div className="mx-5 sm:mx-6 mb-4 p-3 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] text-[12px] font-bold">{errorMsg}</div>}
          {savedMsg && <div role="status" className="mx-5 sm:mx-6 mb-4 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{savedMsg}</div>}
          <div className="px-5 sm:px-6 pb-6 flex flex-wrap gap-2">
            <button onClick={handleGenerar} className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F4C4C] text-white font-black text-[12px] hover:bg-[#123a3a]"><Eye className="w-4 h-4" /> GENERAR CARTA</button>
            <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C9A227] text-black font-black text-[12px] disabled:opacity-60">{saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} GUARDAR REGISTRO</button>
            <button onClick={handleVerHistorial} className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#E8E0D3] text-[#0F4C4C] font-black text-[12px]"><Users className="w-4 h-4" /> VER HISTORIAL POR VOLUNTARIO</button>
          </div>
          {form.voluntario_folio && <p className="px-5 sm:px-6 pb-5 text-[12px] font-bold text-[#4A4A4A]">Historial guardado de {form.voluntario_nombre}: <span className="text-[#A6192E]">{countsByFolio.get(form.voluntario_folio) || 0} amonestación(es)</span>. El número sugerido es acumulativo.</p>}
        </section>

        <section ref={cartaRef} className="min-w-0">
          <div className="flex items-center justify-between gap-2 mb-3">
            <p className="text-[11px] font-black tracking-[0.16em] text-[#0F4C4C]">VISTA PREVIA · CARTA OFICIAL</p>
            <span className="text-[11px] font-bold text-[#6A6A6A]">{showCarta ? "Generada desde el formulario" : "Completa el formulario y genera la carta"}</span>
          </div>
          {showCarta ? <CartaAmonestacionPreview data={form} /> : (
            <div className="bg-white/70 border border-dashed border-[#0F4C4C]/30 rounded-[16px] p-8 text-center"><FileText className="w-8 h-8 mx-auto text-[#0F4C4C]" /><p className="mt-3 text-[13px] font-bold text-[#4A4A4A]">La carta aparecerá aquí al presionar Generar carta.</p><p className="text-[12px] text-[#6A6A6A] mt-1">Solo se guarda un registro al presionar Guardar registro.</p></div>
          )}
          <div className="mt-4"><WhatsappPanel modulo="amonestaciones" titulo={`Amonestación · ${form.voluntario_nombre || "voluntario"} · ${form.numero}`} texto={`AMONESTACIÓN — SEXTA COMPAÑÍA MENQUE\n${form.voluntario_nombre || "Voluntario(a)"} (${form.voluntario_folio || "—"})\nCitación incumplida: ${form.tipo_citacion} del ${formatFecha(form.fecha_citacion)} · ${form.detalle_citacion || "—"} · ${form.hora_citacion} · ${form.lugar_citacion}\nMotivo: ${form.motivo || MOTIVO_AMONESTACION_DEFAULT}\nN° de amonestación: ${form.numero} · Sanción: ${form.sancion}\nDescargos: ${form.plazo_descargos_dias} días hábiles desde la notificación.\nEmitida por: ${form.oficial_emite}`} destinatariosDefault={form.voluntario_nombre || ""} /></div>
        </section>
      </div>

      <section ref={historialRef} className="bg-white rounded-[20px] border border-[#E8E0D3] shadow-[0_8px_30px_rgba(15,76,76,0.08)] overflow-hidden">
        <div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#0A2A5E] to-[#0F4C4C] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div><h2 className="font-black text-[20px] leading-tight flex items-center gap-2.5"><FileText className="w-6 h-6 text-[#C9A227]" /> HISTORIAL DE AMONESTACIONES</h2><p className="text-white/80 text-[12px] mt-1 font-semibold">Conteo acumulativo por voluntario · {filtered.length} de {list.length} registros</p></div>
          <div className="flex flex-wrap gap-2"><button onClick={exportar} className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 border border-white/20 text-white font-black text-[12px] hover:bg-white/25 self-start sm:self-auto"><FileDown className="w-4 h-4" /> EXPORTAR EXCEL (CSV)</button><button onClick={() => exportModuleJson(`amonestaciones-${new Date().toISOString().slice(0,10)}.json`, filtered.map(r => r.value))} className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 border border-white/20 text-white font-black text-[12px] hover:bg-white/25"><FileDown className="w-4 h-4" /> EXPORTAR JSON</button><BackupButton /></div>
        </div>
        <div className="px-5 sm:px-7 py-4 bg-[#FBF8F1] border-b border-[#E8E0D3] flex flex-wrap items-center gap-3">
          <span className="text-[11px] font-black tracking-[0.12em] text-[#0A2A5E] flex items-center gap-2"><Filter className="w-4 h-4" /> FILTROS:</span>
          <select value={filterVoluntario} onChange={(e) => setFilterVoluntario(e.target.value)} className="px-3 py-2 rounded-full border border-[#0A2A5E]/20 bg-white text-[12px] font-bold outline-none">
            <option value="todos">Todos los voluntarios</option>
            {vols.map((v) => <option key={v.folio} value={v.folio}>{v.nombre} ({v.folio}) · {countsByFolio.get(v.folio) || 0}</option>)}
          </select>
          <select value={filterTipo} onChange={(e) => setFilterTipo(e.target.value)} className="px-3 py-2 rounded-full border border-[#0A2A5E]/20 bg-white text-[12px] font-bold outline-none">
            <option value="todos">Todos los tipos</option>
            {TIPOS_CITACION.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          {filterVoluntario !== "todos" && <button onClick={() => setFilterVoluntario("todos")} className="text-[11px] font-black text-[#A6192E]">LIMPIAR VOLUNTARIO</button>}
        </div>
        <div className="overflow-x-auto">
          {loading ? <div className="p-10 flex flex-col items-center gap-3 text-[#6A6A6A]"><Loader2 className="w-6 h-6 animate-spin text-[#0F4C4C]" /><span className="text-[12px] font-bold">Cargando amonestaciones…</span></div>
          : filtered.length === 0 ? <div className="p-10 text-center"><p className="text-[13px] font-bold text-[#6A6A6A]">Sin registros para este filtro. Genera y guarda la primera amonestación.</p></div>
          : <table className="w-full text-left border-collapse min-w-[980px]"><thead><tr className="bg-[#0A2A5E]/5 border-b border-[#E8E0D3] text-[10px] font-black tracking-[0.12em] text-[#0A2A5E]"><th className="px-4 py-3">EMISIÓN</th><th className="px-4 py-3">VOLUNTARIO</th><th className="px-4 py-3">CITACIÓN</th><th className="px-4 py-3">N°</th><th className="px-4 py-3">SANCIÓN</th><th className="px-4 py-3">EMITE</th><th className="px-4 py-3 text-right">ACC</th></tr></thead><tbody>
            {filtered.map(({ id, value }) => (
              <tr key={id} className="border-b border-[#E8E0D3]/70 hover:bg-[#FBF8F1] text-[13px]">
                <td className="px-4 py-3 font-bold mono text-[#0A2A5E]">{formatFecha(value.fecha_emision)}</td>
                <td className="px-4 py-3"><p className="font-bold [overflow-wrap:anywhere]">{value.voluntario_nombre}</p><p className="text-[11px] text-[#6A6A6A]">{value.voluntario_folio} · {value.cargo} · RUT {value.rut}</p></td>
                <td className="px-4 py-3 max-w-[240px]"><span className="inline-flex px-2.5 py-1 rounded-full bg-[#A6192E]/10 border border-[#A6192E]/20 text-[#A6192E] font-black text-[11px] uppercase">{value.tipo_citacion}</span><p className="text-[12px] text-[#4A4A4A] mt-1.5 [overflow-wrap:anywhere]">{value.detalle_citacion}</p><p className="text-[11px] text-[#6A6A6A]">{formatFecha(value.fecha_citacion)} · {value.hora_citacion} · {value.lugar_citacion}</p></td>
                <td className="px-4 py-3 text-center"><span className="inline-flex w-10 h-10 items-center justify-center rounded-full bg-[#0F4C4C] text-white font-black text-[12px]">{value.numero}</span></td>
                <td className="px-4 py-3 text-[12px] font-semibold max-w-[170px] [overflow-wrap:anywhere]">{value.sancion}</td>
                <td className="px-4 py-3 text-[12px] [overflow-wrap:anywhere] max-w-[150px]">{value.oficial_emite}</td>
                <td className="px-4 py-3"><div className="flex justify-end gap-1.5"><button onClick={() => handleVerCartaGuardada(value)} aria-label={`Ver carta de ${value.voluntario_nombre}`} className="w-8 h-8 rounded-full bg-[#0F4C4C]/10 text-[#0F4C4C] flex items-center justify-center hover:bg-[#0F4C4C]/20"><Eye className="w-4 h-4" /></button><button onClick={() => setConfirmId(id)} aria-label={`Eliminar amonestación de ${value.voluntario_nombre}`} className="w-8 h-8 rounded-full bg-[#FEE2E2] text-[#991B1B] flex items-center justify-center hover:bg-[#FECACA]"><Trash2 className="w-4 h-4" /></button></div></td>
              </tr>
            ))}
          </tbody></table>}
        </div>
      </section>

      {confirmId && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl border border-[#E8E0D3] p-5 max-w-[360px] w-full shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
            <p className="font-black text-[14px]">¿Eliminar esta amonestación?</p>
            <p className="text-[12px] text-[#6A6A6A] mt-1">Se eliminará del historial y del conteo acumulativo del voluntario.</p>
            <div className="mt-4 flex items-center justify-end gap-2">
              <button onClick={() => setConfirmId(null)} className="px-4 py-2 rounded-full bg-white border border-[#E8E0D3] text-[12px] font-bold">CANCELAR</button>
              <button onClick={() => handleDelete(confirmId)} className="px-4 py-2 rounded-full bg-[#A6192E] text-white text-[12px] font-black">ELIMINAR</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ----- Ficha Voluntario View -----
type FichaTab = "datos" | "bomberil" | "historial" | "documentos";
function FichaVoluntarioView({ vols, unifiedPhotos, onVerCredencial }: { vols: Vol[]; unifiedPhotos: Record<string, string>; onVerCredencial: (idx: number) => void }) {
  const [fichas, setFichas] = useState<Rec<FichaVoluntario>[]>([]);
  const [guardias, setGuardias] = useState<Rec<Guardia>[]>([]);
  const [acuartelamientos, setAcuartelamientos] = useState<Rec<Acuartelamiento>[]>([]);
  const [amonestaciones, setAmonestaciones] = useState<Rec<Amonestacion>[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedFolio, setSelectedFolio] = useState("SEXTA-001");
  const [tab, setTab] = useState<FichaTab>("datos");
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<FichaVoluntario | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [newCurso, setNewCurso] = useState("");
  const [newDoc, setNewDoc] = useState<FichaDoc>({ nombre: "", estado: "Vigente", vencimiento: "" });

  const reload = async () => {
    try {
      const [f, g, a, am] = await Promise.all([
        apiFetch("records.list", { collection: "fichas_voluntarios" }),
        apiFetch("records.list", { collection: "guardias_preventivas" }),
        apiFetch("records.list", { collection: "acuartelamientos" }),
        apiFetch("records.list", { collection: "amonestaciones" }),
      ]);
      setFichas(((f?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value as FichaVoluntario, created_at: r.created_at })));
      setGuardias(((g?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value as Guardia, created_at: r.created_at })));
      setAcuartelamientos(((a?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value as Acuartelamiento, created_at: r.created_at })));
      setAmonestaciones(((am?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value as Amonestacion, created_at: r.created_at })));
    } catch {}
  };
  useEffect(() => { (async () => { setLoading(true); await reload(); setLoading(false); })(); }, []);

  const filteredVols = useMemo(() => {
    const q = search.toLowerCase().trim();
    return vols.filter((v) => !q || v.nombre.toLowerCase().includes(q) || v.folio.toLowerCase().includes(q) || v.cargo.toLowerCase().includes(q));
  }, [vols, search]);
  const selIndex = Math.max(0, vols.findIndex((v) => v.folio === selectedFolio));
  const vol = vols[selIndex] || vols[0];
  const saved = fichas.find((r) => r.value?.folio === vol.folio);
  const base = useMemo(() => fichaBase(vol), [vol]);
  const ficha: FichaVoluntario = saved ? { ...base, ...saved.value, folio: vol.folio, cursos: Array.isArray(saved.value?.cursos) ? saved.value.cursos : [], documentos: Array.isArray(saved.value?.documentos) ? saved.value.documentos : [] } : base;
  const shown: FichaVoluntario = editing && draft ? draft : ficha;
  const edad = calcEdad(shown.fechaNacimiento);
  const anios = calcAniosServicio(vol.fechaIngreso);
  const guardiasVol = guardias.filter((r) => r.value?.oficial_a_cargo === vol.nombre);
  const acuartVol = acuartelamientos.filter((r) => r.value?.oficial_a_cargo === vol.nombre);
  const amonVol = amonestaciones.filter((r) => r.value?.voluntario_folio === vol.folio);
  const foto = unifiedPhotos[vol.folio] || PHOTOS[vol.folio];

  const pick = (folio: string) => { setSelectedFolio(folio); setEditing(false); setDraft(null); setMessage(null); setErrorMsg(null); };
  const setDraftField = <K extends keyof FichaVoluntario>(key: K, value: FichaVoluntario[K]) => setDraft((d) => (d ? { ...d, [key]: value } : d));
  const startEdit = () => { setDraft({ ...ficha, cursos: [...ficha.cursos], documentos: ficha.documentos.map((d) => ({ ...d })) }); setEditing(true); setMessage(null); setErrorMsg(null); };
  const cancelEdit = () => { setEditing(false); setDraft(null); setNewCurso(""); };
  const addCurso = () => {
    const c = newCurso.trim();
    if (!c || !draft) return;
    if (!draft.cursos.includes(c)) setDraft({ ...draft, cursos: [...draft.cursos, c] });
    setNewCurso("");
  };
  const removeCurso = (c: string) => setDraft((d) => (d ? { ...d, cursos: d.cursos.filter((x) => x !== c) } : d));
  const addDoc = () => {
    if (!newDoc.nombre.trim() || !draft) return;
    setDraft({ ...draft, documentos: [...draft.documentos, { ...newDoc }] });
    setNewDoc({ nombre: "", estado: "Vigente", vencimiento: "" });
  };
  const removeDoc = (i: number) => setDraft((d) => (d ? { ...d, documentos: d.documentos.filter((_, j) => j !== i) } : d));

  const handleSave = async () => {
    if (!draft) return;
    if (draft.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.correo.trim())) { setErrorMsg("Revisa el correo: debe tener formato nombre@dominio.cl"); return; }
    setSaving(true); setErrorMsg(null); setMessage(null);
    try {
      const payload = { ...draft, folio: vol.folio };
      if (saved) await apiFetch("records.replace", { collection: "fichas_voluntarios", id: saved.id, value: payload });
      else await apiFetch("records.create", { collection: "fichas_voluntarios", value: payload, idempotency_key: `ficha-${vol.folio}-${Date.now()}` });
      await reload();
      setEditing(false); setDraft(null);
      setMessage(`Ficha guardada para ${vol.nombre}.`);
    } catch (e: any) { setErrorMsg(e.message || "No se pudo guardar la ficha."); }
    finally { setSaving(false); }
  };

  const tabs: { id: FichaTab; label: string; icon: React.ReactNode }[] = [
    { id: "datos", label: "Datos", icon: <UserRound className="w-4 h-4" /> },
    { id: "bomberil", label: "Bomberil", icon: <Shield className="w-4 h-4" /> },
    { id: "historial", label: "Historial", icon: <History className="w-4 h-4" /> },
    { id: "documentos", label: "Documentos", icon: <FolderOpen className="w-4 h-4" /> },
  ];
  const asistencia = [
    { label: "Emergencias", pct: shown.asistenciaEmergencias, key: "asistenciaEmergencias" as const },
    { label: "Reuniones", pct: shown.asistenciaReuniones, key: "asistenciaReuniones" as const },
    { label: "Ejercicios", pct: shown.asistenciaEjercicios, key: "asistenciaEjercicios" as const },
  ];

  return (
    <div className="w-full max-w-[1440px] mx-auto space-y-5">
      <div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow-[0_8px_30px_rgba(15,76,76,0.08)] overflow-hidden">
        <div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#0F4C4C] to-[#2E7D4A] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="min-w-0">
            <h1 className="font-black text-[22px] sm:text-[26px] leading-tight tracking-tight flex items-center gap-2.5"><ClipboardList className="w-6 h-6 text-[#C9A227]" /> Ficha Voluntario</h1>
            <p className="text-white/80 text-[12px] mt-1 font-semibold">Ficha completa por voluntario · Datos personales, bomberiles, historial automático y documentos</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-[260px]">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/70" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar por nombre, folio o cargo…" className="w-full pl-9 pr-3 py-2.5 rounded-full bg-white/15 border border-white/25 text-white placeholder:text-white/60 text-[13px] font-semibold outline-none focus:bg-white/20" />
            </div>
            <select value={vol.folio} onChange={(e) => pick(e.target.value)} className="px-4 py-2.5 rounded-full bg-[#C9A227] text-black text-[13px] font-black outline-none cursor-pointer">
              {filteredVols.map((v) => <option key={v.folio} value={v.folio}>{v.nombre} · {v.folio}</option>)}
            </select>
          </div>
        </div>
        {(message || errorMsg) && (
          <div className="px-5 sm:px-7 pt-4">
            {message && <p role="status" className="p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{message}</p>}
            {errorMsg && <p role="alert" className="p-3 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] text-[12px] font-bold">{errorMsg}</p>}
          </div>
        )}
        <div className="px-5 sm:px-7 py-4 flex flex-wrap gap-2 text-[11px] font-bold text-[#6A6A6A]">
          <span>{filteredVols.length} de {vols.length} voluntarios</span><span>·</span><span>{loading ? "Cargando fichas guardadas…" : `${fichas.length} ficha(s) con datos guardados`}</span><span>·</span><span>Los campos vacíos se muestran como — hasta completar la ficha.</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-[300px_minmax(0,1fr)] gap-5 items-start">
        <aside className="bg-white rounded-[20px] border border-[#E8E0D3] shadow-[0_8px_30px_rgba(15,76,76,0.08)] overflow-hidden lg:sticky lg:top-[calc(var(--safe-area-inset-top)+68px)]">
          <div className="bg-[#2E7D4A] p-4 flex flex-col items-center text-center">
            <div className="w-[180px] rounded-[14px] overflow-hidden border-[4px] border-[#C9A227] bg-[#2E7D4A] shadow-[0_8px_24px_rgba(0,0,0,0.25)]" style={{ aspectRatio: "3/4" }}>
              {foto ? <img src={foto} alt={`Foto de ${vol.nombre}`} className="w-full h-full block object-cover" style={{ objectPosition: "50% 50%", margin: "0 auto" }} /> : <div className="w-full h-full flex items-center justify-center"><span className="font-black text-[36px] text-white/90">{initials(vol.nombre)}</span></div>}
            </div>
            <p className="mt-3 text-[10px] font-black tracking-[0.18em] text-white/80">FOTO 3×4 · FONDO #2E7D4A</p>
          </div>
          <div className="p-5 text-center">
            <h2 className="font-black text-[18px] leading-[1.15] text-[#0A2A5E] [overflow-wrap:anywhere]">{vol.nombre}</h2>
            <p className="mt-1 text-[12px] font-bold text-[#4A4A4A]">{vol.folio} · Reg. General {vol.regGeneral || "—"}</p>
            <p className="mt-1 inline-flex px-3 py-1 rounded-full bg-[#0F4C4C] text-white text-[11px] font-black tracking-[0.06em] uppercase">{displayCargoFor(vol) || "Voluntario"}</p>
            <p className="mt-2 inline-flex px-3 py-1 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/40 text-[#7A5A00] text-[11px] font-black">{shown.categoria || "Activo"}</p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="bg-[#FBF8F1] border border-[#E8E0D3] rounded-xl py-2"><p className="text-[18px] font-black leading-none text-[#0A2A5E]">{guardiasVol.length}</p><p className="text-[9px] font-black tracking-[0.08em] text-[#6A6A6A] mt-1">GUARDIAS</p></div>
              <div className="bg-[#FBF8F1] border border-[#E8E0D3] rounded-xl py-2"><p className="text-[18px] font-black leading-none text-[#0A2A5E]">{acuartVol.length}</p><p className="text-[9px] font-black tracking-[0.08em] text-[#6A6A6A] mt-1">ACUART.</p></div>
              <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl py-2"><p className="text-[18px] font-black leading-none text-[#A6192E]">{amonVol.length}</p><p className="text-[9px] font-black tracking-[0.08em] text-[#6A6A6A] mt-1">AMONEST.</p></div>
            </div>
            <div className="mt-4 grid gap-2">
              {editing ? (
                <>
                  <button onClick={handleSave} disabled={saving} className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#2E7D4A] text-white font-black text-[13px] disabled:opacity-60">{saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Guardar ficha</button>
                  <button onClick={cancelEdit} disabled={saving} className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#E8E0D3] text-[#4A4A4A] font-black text-[13px]"><X className="w-4 h-4" /> Cancelar</button>
                </>
              ) : (
                <button onClick={startEdit} className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#0F4C4C] text-white font-black text-[13px]"><Pencil className="w-4 h-4" /> Editar ficha</button>
              )}
              <button onClick={() => onVerCredencial(selIndex)} className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#C9A227] text-black font-black text-[13px]"><BadgeCheck className="w-4 h-4" /> Ver credencial de este voluntario</button>
            </div>
            <p className="mt-3 text-[11px] text-[#6A6A6A] font-semibold leading-snug">Editar abre un borrador. Cancelar descarta los cambios sin guardar.</p>
          </div>
        </aside>

        <section className="min-w-0 bg-white rounded-[20px] border border-[#E8E0D3] shadow-[0_8px_30px_rgba(15,76,76,0.08)] overflow-hidden">
          <div className="flex flex-wrap border-b border-[#E8E0D3] bg-[#FBF8F1]">
            {tabs.map((t) => (
              <button key={t.id} onClick={() => setTab(t.id)} aria-current={tab === t.id ? "page" : undefined} className={`flex items-center gap-1.5 px-4 sm:px-5 py-3.5 text-[12px] sm:text-[13px] font-black border-b-[3px] transition-colors ${tab === t.id ? "text-[#0F4C4C] border-[#C9A227] bg-white" : "text-[#6A6A6A] border-transparent hover:text-[#0F4C4C]"}`}>{t.icon} {t.label}</button>
            ))}
            {editing && <span className="ml-auto self-center px-4 text-[11px] font-black text-[#A6192E]">EDITANDO · BORRADOR SIN GUARDAR</span>}
          </div>

          <div className="p-5 sm:p-6">
            {tab === "datos" && (
              <div>
                <div className="flex items-center gap-2 mb-4"><UserRound className="w-5 h-5 text-[#0F4C4C]" /><h3 className="font-black text-[16px] text-[#0A2A5E]">Datos personales</h3></div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div><span className="block text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]">NOMBRE COMPLETO</span><span className="block mt-1 text-[13px] font-bold [overflow-wrap:anywhere]">{vol.nombre}</span></div>
                  <div><span className="block text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]">RUT</span><span className="block mt-1 text-[13px] font-bold mono">{vol.rut || "—"}</span></div>
                  <FichaField label="FECHA NACIMIENTO" value={shown.fechaNacimiento} editing={editing} type="date" onChange={(v) => setDraftField("fechaNacimiento", v)} />
                  <div><span className="block text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]">EDAD CALCULADA</span><span className="block mt-1 text-[13px] font-bold">{edad !== null ? `${edad} años` : "—"}</span></div>
                  <FichaField label="ESTADO CIVIL" value={shown.estadoCivil} editing={editing} options={ESTADOS_CIVILES} onChange={(v) => setDraftField("estadoCivil", v)} />
                  <FichaField label="DIRECCIÓN" value={shown.direccion} editing={editing} placeholder="Calle, número, sector, Tomé" onChange={(v) => setDraftField("direccion", v)} />
                  <FichaField label="TELÉFONO" value={shown.telefono} editing={editing} type="tel" placeholder="+56 9 …" onChange={(v) => setDraftField("telefono", v)} />
                  <FichaField label="CORREO" value={shown.correo} editing={editing} type="email" placeholder="nombre@dominio.cl" onChange={(v) => setDraftField("correo", v)} />
                  <FichaField label="CONTACTO EMERGENCIA · NOMBRE" value={shown.contactoEmergenciaNombre} editing={editing} placeholder="Nombre del contacto" onChange={(v) => setDraftField("contactoEmergenciaNombre", v)} />
                  <FichaField label="CONTACTO EMERGENCIA · TELÉFONO" value={shown.contactoEmergenciaTelefono} editing={editing} type="tel" placeholder="+56 9 …" onChange={(v) => setDraftField("contactoEmergenciaTelefono", v)} />
                </div>
                <div className="mt-6 flex items-center gap-2"><HeartPulse className="w-5 h-5 text-[#A6192E]" /><h4 className="font-black text-[14px] text-[#0A2A5E]">Salud</h4></div>
                <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <FichaField label="GRUPO SANGUÍNEO" value={shown.grupoSanguineo} editing={editing} mono onChange={(v) => setDraftField("grupoSanguineo", v)} />
                  <FichaField label="ALERGIAS" value={shown.alergias} editing={editing} textarea placeholder="Sin alergias conocidas, o detalle…" onChange={(v) => setDraftField("alergias", v)} />
                  <FichaField label="ENFERMEDADES" value={shown.enfermedades} editing={editing} textarea placeholder="Sin enfermedades registradas…" onChange={(v) => setDraftField("enfermedades", v)} />
                  <FichaField label="MEDICAMENTOS" value={shown.medicamentos} editing={editing} textarea placeholder="Sin medicamentos…" onChange={(v) => setDraftField("medicamentos", v)} />
                </div>
                <div className="mt-4 grid gap-4"><FichaField label="NOTAS" value={shown.notas} editing={editing} textarea placeholder="Notas internas de la ficha…" onChange={(v) => setDraftField("notas", v)} /></div>
                <div className="mt-4">{editing ? <SignaturePad value={draft?.firma} onChange={(v) => setDraftField("firma", v)} firmanteDefault={vol.nombre} label="Firma del voluntario" /> : shown.firma?.firmado ? <p className="p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">Firma: firmado por {shown.firma.firmante} el {formatFecha(shown.firma.fecha_firma)}.</p> : <p className="text-[12px] font-semibold text-[#6A6A6A]">Sin firma registrada en la ficha.</p>}</div>
                <div className="mt-4 flex flex-wrap gap-3 text-[12px] text-[#6A6A6A]"><span className="inline-flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Dirección y contacto de emergencia solo en esta ficha.</span><span className="inline-flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> Teléfono personal distinto del teléfono de cuartel.</span><span className="inline-flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> Correo validado al guardar.</span></div>
              </div>
            )}

            {tab === "bomberil" && (
              <div>
                <div className="flex items-center gap-2 mb-4"><Shield className="w-5 h-5 text-[#0F4C4C]" /><h3 className="font-black text-[16px] text-[#0A2A5E]">Datos bomberiles</h3></div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div><span className="block text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]">FECHA INGRESO</span><span className="block mt-1 text-[13px] font-bold">{vol.fechaIngreso || "—"}</span></div>
                  <div><span className="block text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]">AÑOS SERVICIO (CALCULADO)</span><span className="block mt-1 text-[13px] font-bold">{anios !== null ? `${anios} años` : `${vol.servicioTotal} años (registro)`}</span></div>
                  <div><span className="block text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]">N° REGISTRO GENERAL</span><span className="block mt-1 text-[13px] font-bold mono">{vol.regGeneral || "—"}</span></div>
                  <div><span className="block text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]">FOLIO</span><span className="block mt-1 text-[13px] font-black mono text-[#0F4C4C]">{vol.folio}</span></div>
                  <div><span className="block text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]">CARGO ACTUAL 2027-2028</span><span className="block mt-1 text-[13px] font-bold">{vol.cargo || "Voluntario(a)"}</span></div>
                  <FichaField label="CARGO ANTERIOR" value={shown.cargoAnterior} editing={editing} placeholder="Cargo anterior en la Compañía" onChange={(v) => setDraftField("cargoAnterior", v)} />
                  <FichaField label="CATEGORÍA" value={shown.categoria} editing={editing} options={CATEGORIAS_FICHA} onChange={(v) => setDraftField("categoria", v)} />
                  <FichaField label="LICENCIA DE CONDUCIR · CLASE" value={shown.licenciaClase} editing={editing} options={LICENCIAS} onChange={(v) => setDraftField("licenciaClase", v)} />
                  <FichaField label="ESPECIALIDAD" value={shown.especialidad} editing={editing} options={ESPECIALIDADES} onChange={(v) => setDraftField("especialidad", v)} />
                </div>
                <div className="mt-6"><p className="text-[10px] font-black tracking-[0.12em] text-[#0F4C4C] flex items-center gap-1.5"><GraduationCap className="w-4 h-4" /> CURSOS REALIZADOS · LISTA EDITABLE</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {shown.cursos.length === 0 && <span className="text-[13px] font-semibold text-[#6A6A6A]">Sin cursos registrados.</span>}
                    {shown.cursos.map((c) => (
                      <span key={c} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0F4C4C]/10 border border-[#0F4C4C]/20 text-[#0F4C4C] text-[12px] font-bold">{c}{editing && <button onClick={() => removeCurso(c)} aria-label={`Quitar curso ${c}`} className="w-5 h-5 rounded-full bg-[#A6192E] text-white flex items-center justify-center"><X className="w-3 h-3" /></button>}</span>
                    ))}
                  </div>
                  {editing && (
                    <div className="mt-3 flex gap-2">
                      <input value={newCurso} onChange={(e) => setNewCurso(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addCurso(); } }} placeholder="Ej. BORA, Primeros Auxilios…" className="flex-1 min-w-0 px-3 py-2.5 rounded-xl border border-[#0F4C4C]/25 bg-white text-[13px] font-semibold outline-none" />
                      <button onClick={addCurso} className="shrink-0 px-4 py-2.5 rounded-full bg-[#0F4C4C] text-white font-black text-[12px] flex items-center gap-1"><Plus className="w-4 h-4" /> Agregar</button>
                    </div>
                  )}
                </div>
                <div className="mt-6"><p className="text-[10px] font-black tracking-[0.12em] text-[#0F4C4C] flex items-center gap-1.5"><Shirt className="w-4 h-4" /> TALLA UNIFORME</p>
                  <div className="mt-3 grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <FichaField label="CHAQUETA" value={shown.tallaChaqueta} editing={editing} placeholder="Ej. M / L" onChange={(v) => setDraftField("tallaChaqueta", v)} />
                    <FichaField label="PANTALÓN" value={shown.tallaPantalon} editing={editing} placeholder="Ej. 40 / 42" onChange={(v) => setDraftField("tallaPantalon", v)} />
                    <FichaField label="CALZADO" value={shown.tallaCalzado} editing={editing} placeholder="Ej. 42" onChange={(v) => setDraftField("tallaCalzado", v)} />
                    <FichaField label="CASCO" value={shown.tallaCasco} editing={editing} placeholder="Ej. M / L" onChange={(v) => setDraftField("tallaCasco", v)} />
                  </div>
                </div>
                <div className="mt-6"><CursosObligatoriosPanel vols={vols} /></div>
                <p className="mt-4 text-[12px] text-[#6A6A6A] font-semibold">Categoría sugerida por años de servicio: &gt;15 Honorario de Compañía · &gt;25 Honorario de Cuerpo · &gt;50 Insigne de Chile. Se puede ajustar al editar.</p>
              </div>
            )}

            {tab === "historial" && (
              <div>
                <div className="flex items-center gap-2 mb-4"><History className="w-5 h-5 text-[#0F4C4C]" /><h3 className="font-black text-[16px] text-[#0A2A5E]">Historial automático</h3></div>
                <p className="text-[12px] text-[#6A6A6A] font-semibold">Contadores calculados desde Guardias, Acuartelamientos y Amonestaciones guardados para {vol.nombre}.</p>
                <div className="mt-4"><RankingPanel vols={vols} /></div>
                <div className="mt-4 grid sm:grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-[#E8E0D3] bg-[#FBF8F1] p-4"><p className="text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]">GUARDIAS PREVENTIVAS</p><p className="text-[30px] font-black leading-none text-[#0A2A5E] mt-2">{guardiasVol.length}</p><p className="text-[11px] text-[#6A6A6A] mt-1">Como oficial a cargo</p></div>
                  <div className="rounded-2xl border border-[#E8E0D3] bg-[#FBF8F1] p-4"><p className="text-[10px] font-black tracking-[0.12em] text-[#0A2A5E]">ACUARTELAMIENTOS</p><p className="text-[30px] font-black leading-none text-[#0A2A5E] mt-2">{acuartVol.length}</p><p className="text-[11px] text-[#6A6A6A] mt-1">Como oficial a cargo</p></div>
                  <div className="rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-4"><p className="text-[10px] font-black tracking-[0.12em] text-[#A6192E]">AMONESTACIONES</p><p className="text-[30px] font-black leading-none text-[#A6192E] mt-2">{amonVol.length}</p><p className="text-[11px] text-[#6A6A6A] mt-1">Recibidas y guardadas</p></div>
                </div>
                <div className="mt-6">
                  <p className="text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]">ASISTENCIA (%)</p>
                  <div className="mt-3 grid gap-4">
                    {asistencia.map((a) => (
                      <div key={a.key} className="flex flex-col sm:flex-row sm:items-center gap-2">
                        <span className="w-[130px] shrink-0 text-[12px] font-black text-[#1A1A1A]">{a.label}</span>
                        <div className="flex-1 h-2.5 rounded-full bg-[#E8E0D3] overflow-hidden"><div className="h-full bg-[#2E7D4A] transition-all" style={{ width: `${Math.min(100, Math.max(0, a.pct))}%` }} /></div>
                        {editing ? (
                          <label className="flex items-center gap-1 text-[12px] font-black"><input type="number" min={0} max={100} value={a.pct} onChange={(e) => setDraftField(a.key, Math.min(100, Math.max(0, Number(e.target.value) || 0)))} className="w-16 px-2 py-1.5 rounded-lg border border-[#0F4C4C]/25 text-center outline-none" />%</label>
                        ) : <span className="w-12 text-right text-[13px] font-black text-[#0F4C4C]">{a.pct}%</span>}
                      </div>
                    ))}
                  </div>
                  {editing && <p className="mt-2 text-[11px] text-[#6A6A6A]">Los porcentajes se editan aquí y se guardan con la ficha.</p>}
                </div>
                <div className="mt-6">
                  <p className="text-[10px] font-black tracking-[0.12em] text-[#A6192E]">DETALLE DE AMONESTACIONES</p>
                  {amonVol.length === 0 ? <p className="mt-2 text-[13px] font-semibold text-[#6A6A6A]">Sin amonestaciones registradas para este voluntario.</p> : (
                    <div className="mt-3 overflow-x-auto rounded-xl border border-[#E8E0D3]">
                      <table className="w-full text-left min-w-[560px] text-[12px]"><thead><tr className="bg-[#FBF8F1] text-[10px] font-black tracking-[0.08em] text-[#0F4C4C]"><th className="px-3 py-2">EMISIÓN</th><th className="px-3 py-2">CITACIÓN</th><th className="px-3 py-2">N°</th><th className="px-3 py-2">SANCIÓN</th></tr></thead><tbody>
                        {amonVol.sort((a, b) => (b.value.fecha_emision || "").localeCompare(a.value.fecha_emision || "")).map(({ id, value }) => (
                          <tr key={id} className="border-t border-[#E8E0D3]"><td className="px-3 py-2 font-bold mono">{formatFecha(value.fecha_emision)}</td><td className="px-3 py-2"><span className="font-bold">{value.tipo_citacion}</span><span className="block text-[#6A6A6A] [overflow-wrap:anywhere]">{value.detalle_citacion}</span></td><td className="px-3 py-2 font-black">{value.numero}</td><td className="px-3 py-2 [overflow-wrap:anywhere]">{value.sancion}</td></tr>
                        ))}
                      </tbody></table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {tab === "documentos" && (
              <div>
                <div className="flex items-center gap-2 mb-4"><FolderOpen className="w-5 h-5 text-[#0F4C4C]" /><h3 className="font-black text-[16px] text-[#0A2A5E]">Documentos</h3></div>
                {shown.documentos.length === 0 ? <p className="text-[13px] font-semibold text-[#6A6A6A]">Sin documentos registrados. En edición puedes agregar cédula, licencia, certificados o certificado médico.</p> : (
                  <div className="grid sm:grid-cols-2 gap-3">
                    {shown.documentos.map((d, i) => (
                      <div key={`${d.nombre}-${i}`} className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] p-4 flex items-start justify-between gap-2">
                        <div className="min-w-0"><p className="font-black text-[13px] [overflow-wrap:anywhere]">{d.nombre}</p><p className="text-[12px] text-[#6A6A6A] mt-1">Vencimiento: {d.vencimiento ? formatFecha(d.vencimiento) : "—"}</p><span className={`mt-2 inline-flex px-2.5 py-1 rounded-full text-[10px] font-black ${d.estado === "Vigente" ? "bg-[#DCFCE7] text-[#166534]" : d.estado === "Vencido" ? "bg-[#FEE2E2] text-[#991B1B]" : "bg-[#FEF9C3] text-[#854D0E]"}`}>{d.estado.toUpperCase()}</span></div>
                        {editing && <button onClick={() => removeDoc(i)} aria-label={`Quitar documento ${d.nombre}`} className="w-8 h-8 shrink-0 rounded-full bg-[#FEE2E2] text-[#991B1B] flex items-center justify-center"><Trash2 className="w-4 h-4" /></button>}
                      </div>
                    ))}
                  </div>
                )}
                {editing && (
                  <div className="mt-4 rounded-xl border border-dashed border-[#0F4C4C]/30 bg-[#FBF8F1] p-4 grid sm:grid-cols-3 gap-3">
                    <label className="block text-[11px] font-black text-[#0F4C4C]">DOCUMENTO<input value={newDoc.nombre} onChange={(e) => setNewDoc({ ...newDoc, nombre: e.target.value })} placeholder="Ej. Cédula de identidad" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label>
                    <label className="block text-[11px] font-black text-[#0F4C4C]">ESTADO<select value={newDoc.estado} onChange={(e) => setNewDoc({ ...newDoc, estado: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none">{ESTADOS_DOC.map((s) => <option key={s} value={s}>{s}</option>)}</select></label>
                    <label className="block text-[11px] font-black text-[#0F4C4C]">VENCIMIENTO<input type="date" value={newDoc.vencimiento} onChange={(e) => setNewDoc({ ...newDoc, vencimiento: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label>
                    <button onClick={addDoc} className="sm:col-span-3 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#0F4C4C] text-white font-black text-[12px]"><Plus className="w-4 h-4" /> Agregar documento</button>
                  </div>
                )}
                <p className="mt-4 text-[12px] text-[#6A6A6A]">Los documentos se guardan como datos de la ficha. No se suben archivos.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

// ===== NUEVOS MÓDULOS 2027 — todos persistentes en records API =====
type FieldDef = { key: string; label: string; type?: "text"|"date"|"time"|"number"|"select"|"textarea"|"voluntario"|"carro"|"firma"|"checklist"; options?: string[]; placeholder?: string; required?: boolean; span?: boolean };
function emptyFromFields(fields: FieldDef[]): Record<string, any> {
  const o: Record<string, any> = {};
  fields.forEach(f => { o[f.key] = f.type === "number" ? 0 : f.type === "date" ? new Date().toISOString().slice(0,10) : f.type === "time" ? "20:00" : f.type === "firma" ? null : f.type === "checklist" ? { items: {}, nota: "" } : f.options?.[0] || ""; });
  return o;
}
const ALL_COLLECTIONS = ["credenciales","guardias_preventivas","acuartelamientos","amonestaciones","fichas_voluntarios","asistencias_qr","bitacora_carros","libro_guardia","citaciones_obligatorias","inventario","control_epp","combustible_mantencion","actas_reunion","tesoreria","oficios","hoja_vida","registro_emergencias","visitas_prevencion","postulantes","grifos","felicitaciones","whatsapp_historial","turnos_guardias","cursos_obligatorios","verificaciones_qr","fotos_emergencias","votaciones_compania","votos_compania","central_alarmas","uniformes","mantencion_preventiva","socios_cooperadores","documentos_compania","puntos_criticos","campanas_colectas","hoja_vida_carro_cuartel","respaldos_semanales","historial_cambios"];
async function registrarCambio(modulo: string, accion: "Agregó" | "Editó" | "Eliminó", detalle: string, actor?: string) {
  try {
    await apiFetch("records.create", { collection: "historial_cambios", value: { modulo, accion, detalle: detalle.slice(0, 500), actor: (actor || "").trim() || "Sin nombre registrado", fecha: new Date().toISOString().slice(0, 10), fecha_hora: new Date().toISOString() }, idempotency_key: `hist-${Date.now()}-${Math.random().toString(36).slice(2, 8)}` });
  } catch {}
}
function diasHasta(fecha: string): number | null {
  const d = parseFechaFlexible(fecha);
  if (!d) return null;
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  return Math.round((d.getTime() - hoy.getTime()) / 86400000);
}
function VencChip({ fecha }: { fecha?: string }) {
  if (!fecha) return <span className="text-[12px] font-semibold text-[#6A6A6A]">—</span>;
  const dias = diasHasta(fecha);
  if (dias === null) return <span className="text-[12px] font-semibold">{fecha}</span>;
  const cls = dias < 0 ? "bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]" : dias <= 30 ? "bg-[#FEF9C3] text-[#854D0E] border-[#FDE047]" : "bg-[#DCFCE7] text-[#166534] border-[#86EFAC]";
  const label = dias < 0 ? `VENCIDA · hace ${Math.abs(dias)} día(s)` : dias === 0 ? "VENCE HOY" : `Vence en ${dias} día(s)`;
  return <span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-black border ${cls}`}>{label} · {formatFecha(fecha)}</span>;
}
function BackToHome({ onBack }: { onBack: () => void }) {
  return <button onClick={onBack} className="mb-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#E8E0D3] text-[#0F4C4C] font-black text-[12px] shadow hover:bg-[#FBF8F1]"><Home className="w-4 h-4" /> VOLVER A PORTADA</button>;
}
function addMonthsISO(fecha: string, meses: number): string {
  const d = parseFechaFlexible(fecha);
  if (!d) return fecha;
  d.setMonth(d.getMonth() + meses);
  return d.toISOString().slice(0, 10);
}
async function downloadBackup() {
  const out: Record<string, any[]> = {};
  for (const c of ALL_COLLECTIONS) { try { const d = await apiFetch("records.list", { collection: c }); out[c] = (d?.records || []); } catch { out[c] = []; } }
  const blob = new Blob([JSON.stringify({ exportado: new Date().toISOString(), compania: "Sexta Compañía Menque", colecciones: out }, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = `respaldo-total-sexta-menque-${new Date().toISOString().slice(0, 10)}.json`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function BackupButton({ className }: { className?: string }) {
  const [busy, setBusy] = useState(false);
  return <button onClick={async () => { if (busy) return; setBusy(true); try { await downloadBackup(); } catch {} finally { setBusy(false); } }} disabled={busy} className={className || "flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 border border-white/20 text-white font-black text-[12px] hover:bg-white/25 disabled:opacity-60"}>{busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />} {busy ? "RESPALDANDO…" : "RESPALDO TOTAL"}</button>;
}
function exportModuleJson(filename: string, rows: any[]) {
  const blob = new Blob([JSON.stringify(rows, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function WhatsappPanel({ modulo, titulo, texto, destinatariosDefault }: { modulo: string; titulo: string; texto: string; destinatariosDefault: string }) {
  const [textoMsg, setTextoMsg] = useState(texto);
  const [destinatarios, setDestinatarios] = useState(destinatariosDefault);
  const [fechaEnvio, setFechaEnvio] = useState(new Date().toISOString().slice(0, 10));
  const [historial, setHistorial] = useState<Rec<any>[]>([]);
  const [msg, setMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const areaRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => { setTextoMsg(texto); }, [texto]);
  useEffect(() => { setDestinatarios(destinatariosDefault); }, [destinatariosDefault]);
  const load = async () => { try { const d = await apiFetch("records.list", { collection: "whatsapp_historial" }); setHistorial(((d?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value })).filter((r: any) => r.value?.modulo === modulo)); } catch {} };
  useEffect(() => { load(); }, [modulo]);
  const copiar = () => { const el = areaRef.current; if (!el) return; el.focus(); el.select(); try { document.execCommand("copy"); setMsg("Texto seleccionado para copiar en WhatsApp."); } catch {} };
  const registrar = async () => {
    if (!textoMsg.trim() || !destinatarios.trim()) { setMsg("Completa el mensaje y los destinatarios antes de registrar el envío."); return; }
    setSaving(true); setMsg(null);
    try { await apiFetch("records.create", { collection: "whatsapp_historial", value: { modulo, titulo, texto: textoMsg, destinatarios, fecha_envio: fechaEnvio, fecha_registro: new Date().toISOString() }, idempotency_key: `wa-${modulo}-${Date.now()}` }); setMsg("Envío registrado en el historial de WhatsApp."); await load(); }
    catch (e: any) { setMsg(e.message || "No se pudo registrar el envío."); } finally { setSaving(false); }
  };
  return (
    <div className="bg-white rounded-[20px] border border-[#E8E0D3] p-5 shadow">
      <h3 className="font-black text-[15px] text-[#0A2A5E] flex items-center gap-2"><Send className="w-5 h-5 text-[#2E7D4A]" /> Mensaje WhatsApp listo para copiar · {titulo}</h3>
      <p className="text-[12px] text-[#6A6A6A] mt-1">Edita el texto si hace falta, cópialo en WhatsApp y registra la fecha y los destinatarios. El envío no se hace automáticamente desde aquí.</p>
      <textarea ref={areaRef} value={textoMsg} onChange={(e) => setTextoMsg(e.target.value)} rows={7} className="mt-3 w-full px-4 py-3 rounded-xl border border-[#0F4C4C]/20 bg-[#FBF8F1] text-[13px] font-medium outline-none resize-y" />
      <div className="mt-3 grid sm:grid-cols-2 gap-3">
        <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">DESTINATARIOS<input value={destinatarios} onChange={(e) => setDestinatarios(e.target.value)} placeholder="Nombres, folios o grupo" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label>
        <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">FECHA DE ENVÍO<input type="date" value={fechaEnvio} onChange={(e) => setFechaEnvio(e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button onClick={copiar} className="px-4 py-2.5 rounded-full bg-[#2E7D4A] text-white font-black text-[12px]">COPIAR TEXTO</button>
        <button onClick={registrar} disabled={saving} className="px-4 py-2.5 rounded-full bg-[#0F4C4C] text-white font-black text-[12px] flex items-center gap-2 disabled:opacity-60">{saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />} REGISTRAR ENVÍO</button>
      </div>
      {msg && <p role="status" className="mt-3 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{msg}</p>}
      <div className="mt-4">
        <p className="text-[11px] font-black tracking-[0.12em] text-[#0F4C4C]">HISTORIAL WHATSAPP · {modulo.toUpperCase()} ({historial.length})</p>
        {historial.length === 0 ? <p className="mt-2 text-[12px] font-semibold text-[#6A6A6A]">Sin envíos registrados para este módulo.</p> : (
          <div className="mt-2 space-y-2">{historial.sort((a, b) => String(b.value.fecha_envio || "").localeCompare(String(a.value.fecha_envio || ""))).map(({ id, value }) => (
            <div key={id} className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] px-3 py-2.5"><p className="text-[12px] font-black">{formatFecha(value.fecha_envio)} · {value.titulo || modulo}</p><p className="text-[12px] text-[#4A4A4A] [overflow-wrap:anywhere] mt-0.5">Destinatarios: {value.destinatarios}</p><p className="text-[11px] text-[#6A6A6A] [overflow-wrap:anywhere] mt-1">{value.texto}</p></div>
          ))}</div>
        )}
      </div>
    </div>
  );
}
function GenericCrud({ vols, collection, title, subtitle, icon, accent, fields, searchKeys, filterKey, filterLabel, extraColumns, onBeforeSave, customFooter, autoCode, onBack }: {
  vols: Vol[]; collection: string; title: string; subtitle: string; icon: React.ReactNode; accent: string;
  fields: FieldDef[]; searchKeys: string[]; filterKey?: string; filterLabel?: string;
  extraColumns?: (v: any) => React.ReactNode; onBeforeSave?: (v: any, list: any[]) => any; customFooter?: (list: any[]) => React.ReactNode; autoCode?: { field: string; prefix: string }; onBack?: () => void;
}) {
  const [list, setList] = useState<Rec<any>[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("todos");
  const [form, setForm] = useState<Record<string, any>>(() => emptyFromFields(fields));
  const [actor, setActor] = useState("");
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [detail, setDetail] = useState<any | null>(null);
  const load = async () => { setLoading(true); try { const d = await apiFetch("records.list", { collection }); setList(((d?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value, created_at: r.created_at }))); } catch {} finally { setLoading(false); } };
  useEffect(() => { load(); }, [collection]);
  const filtered = useMemo(() => list.filter(({ value }) => {
    if (filter !== "todos" && filterKey && String(value?.[filterKey] ?? "") !== filter) return false;
    const q = search.toLowerCase().trim(); if (!q) return true;
    return searchKeys.some(k => String(value?.[k] ?? "").toLowerCase().includes(q));
  }).sort((a, b) => String(b.value?.fecha || b.value?.fecha_emision || b.created_at || "").localeCompare(String(a.value?.fecha || a.value?.fecha_emision || a.created_at || ""))), [list, search, filter, filterKey, searchKeys]);
  const filterOptions = useMemo(() => { if (!filterKey) return []; const s = new Set<string>(); list.forEach(({ value }) => { if (value?.[filterKey]) s.add(String(value[filterKey])); }); return [...s].sort(); }, [list, filterKey]);
  const nextCode = (rows: any[]) => { if (!autoCode) return ""; const nums = rows.map((v: any) => { const m = String(v?.[autoCode.field] || "").match(/(\d+)\s*$/); return m ? Number(m[1]) : 0; }); return `${autoCode.prefix}-${String(Math.max(0, ...nums) + 1).padStart(3, "0")}`; };
  const openNew = () => { const base = emptyFromFields(fields); if (autoCode && !base[autoCode.field]) base[autoCode.field] = nextCode(list.map(r => r.value)); if (onBeforeSave) { const adj = onBeforeSave(base, list.map(r => r.value)); if (adj) setForm(adj); else setForm(base); } else setForm(base); setErrorMsg(null); setShowModal(true); };
  const handleSave = async () => {
    for (const f of fields) if (f.required && !String(form[f.key] ?? "").trim()) { setErrorMsg(`${f.label} es obligatorio.`); return; }
    for (const f of fields) if (f.type === "checklist") { const items = form[f.key]?.items || {}; const faltan = CHECKLIST_SALIDA.filter((k) => !items[k]); if (faltan.length) { setErrorMsg(`Checklist incompleto. Falta: ${faltan.join(", ")}. No se puede guardar hasta completar.`); return; } }
    setSaving(true); setErrorMsg(null); setSavedMsg(null);
    try { let payload = { ...form }; if (autoCode && !String(payload[autoCode.field] || "").trim()) payload[autoCode.field] = nextCode(list.map(r => r.value)); if (onBeforeSave) { const adj = onBeforeSave(payload, list.map(r => r.value)); if (adj) payload = adj; } await apiFetch("records.create", { collection, value: payload, idempotency_key: `${collection}-${Date.now()}-${Math.random().toString(36).slice(2,8)}` }); await registrarCambio(title, "Agregó", `Nuevo registro en ${title}: ${Object.values(payload).filter((x) => typeof x === "string" || typeof x === "number").slice(0, 4).join(" · ")}`, actor); setShowModal(false); setSavedMsg("Registro guardado."); await load(); } catch (e: any) { setErrorMsg(e.message || "No se pudo guardar."); } finally { setSaving(false); }
  };
  const handleDelete = async (id: string) => { const rec = list.find((r) => r.id === id); try { await apiFetch("records.delete", { collection, id }); if (rec) await registrarCambio(title, "Eliminó", `Registro eliminado en ${title}: ${Object.values(rec.value || {}).filter((x) => typeof x === "string" || typeof x === "number").slice(0, 4).join(" · ")}`, actor); setConfirmId(null); await load(); } catch {} };
  const exportar = () => { exportCSV(`${collection}-${new Date().toISOString().slice(0,10)}.csv`, filtered.map(r => r.value), fields.map(f => f.key)); };
  const exportarJson = () => { exportModuleJson(`${collection}-${new Date().toISOString().slice(0,10)}.json`, filtered.map(r => r.value)); };
  const setF = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }));
  return (
    <div className="w-full max-w-[1440px] mx-auto space-y-4">
      <div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow-[0_8px_30px_rgba(15,76,76,0.08)] overflow-hidden">
        <div className="px-5 sm:px-7 py-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4" style={{ background: `linear-gradient(to right, ${accent}, #2E7D4A)` }}>
          <div className="min-w-0"><h2 className="font-black text-[20px] sm:text-[24px] leading-tight flex items-center gap-2.5">{icon} {title}</h2><p className="text-white/80 text-[12px] mt-1 font-semibold">{subtitle} · {list.length} registros guardados</p></div>
          <div className="flex flex-wrap gap-2 shrink-0">{onBack && <button onClick={onBack} className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-[#0F4C4C] font-black text-[12px] hover:bg-[#FBF8F1]"><Home className="w-4 h-4" /> VOLVER A PORTADA</button>}<button onClick={exportar} className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 border border-white/20 text-white font-black text-[12px] hover:bg-white/25"><FileDown className="w-4 h-4" /> EXPORTAR EXCEL (CSV)</button><button onClick={exportarJson} className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 border border-white/20 text-white font-black text-[12px] hover:bg-white/25"><FileDown className="w-4 h-4" /> EXPORTAR JSON</button><BackupButton /><button onClick={openNew} className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#C9A227] text-black font-black text-[13px] shadow hover:bg-[#D4AF37]"><Plus className="w-4 h-4" /> AGREGAR</button></div>
        </div>
        <div className="px-5 sm:px-7 py-4 bg-[#FBF8F1] border-b border-[#E8E0D3] flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-[360px]"><Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar…" className="w-full pl-9 pr-3 py-2 rounded-full border border-[#0F4C4C]/20 bg-white text-[12px] font-semibold outline-none" /></div>
          {filterKey && <select value={filter} onChange={e => setFilter(e.target.value)} className="px-3 py-2 rounded-full border border-[#0F4C4C]/20 bg-white text-[12px] font-bold outline-none"><option value="todos">{filterLabel || "Todos"}</option>{filterOptions.map(o => <option key={o} value={o}>{o}</option>)}</select>}
          <span className="ml-auto text-[11px] font-bold text-[#6A6A6A]">{filtered.length} / {list.length}</span>
        </div>
        <div className="overflow-x-auto">
          {loading ? <div className="p-10 flex flex-col items-center gap-3 text-[#6A6A6A]"><Loader2 className="w-6 h-6 animate-spin text-[#0F4C4C]" /><span className="text-[12px] font-bold">Cargando registros…</span></div>
          : filtered.length === 0 ? <div className="p-10 text-center"><p className="text-[13px] font-bold text-[#6A6A6A]">Sin registros. Presiona Agregar para crear el primero.</p></div>
          : <table className="w-full text-left border-collapse min-w-[880px]"><thead><tr className="bg-[#0F4C4C]/5 border-b border-[#E8E0D3] text-[10px] font-black tracking-[0.10em] text-[#0F4C4C]">{fields.slice(0, 6).map(f => <th key={f.key} className="px-4 py-3">{f.label}</th>)}<th className="px-4 py-3">DETALLE</th><th className="px-4 py-3 text-right">ACC</th></tr></thead><tbody>
            {filtered.map(({ id, value }) => (
              <tr key={id} className="border-b border-[#E8E0D3]/70 hover:bg-[#FBF8F1] text-[13px]">
                {fields.slice(0, 6).map(f => <td key={f.key} className="px-4 py-3 font-semibold [overflow-wrap:anywhere] max-w-[180px]">{formatFieldValue(f, value?.[f.key])}</td>)}
                <td className="px-4 py-3">{extraColumns ? extraColumns(value) : <button onClick={() => setDetail(value)} className="px-3 py-1.5 rounded-full bg-[#0F4C4C]/10 text-[#0F4C4C] font-black text-[11px]">VER</button>}</td>
                <td className="px-4 py-3"><div className="flex justify-end gap-1.5"><button onClick={() => setDetail(value)} aria-label="Ver detalle" className="w-8 h-8 rounded-full bg-[#0F4C4C]/10 text-[#0F4C4C] flex items-center justify-center"><Eye className="w-4 h-4" /></button><button onClick={() => setConfirmId(id)} aria-label="Eliminar registro" className="w-8 h-8 rounded-full bg-[#FEE2E2] text-[#991B1B] flex items-center justify-center"><Trash2 className="w-4 h-4" /></button></div></td>
              </tr>))}
          </tbody></table>}
        </div>
        {savedMsg && <p role="status" className="mx-5 sm:mx-7 my-3 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{savedMsg}</p>}
        {errorMsg && <p role="alert" className="mx-5 sm:mx-7 my-3 p-3 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] text-[12px] font-bold">{errorMsg}</p>}
        {customFooter && <div className="px-5 sm:px-7 py-4 border-t border-[#E8E0D3] bg-[#FDFCF8]">{customFooter(filtered.map(r => r.value))}</div>}
      </div>
      {detail && (
        <div className="bg-white rounded-[20px] border border-[#E8E0D3] p-5 sm:p-6 shadow"><div className="flex items-center justify-between gap-2"><h3 className="font-black text-[15px] text-[#0A2A5E]">Detalle del registro</h3><button onClick={() => setDetail(null)} className="w-8 h-8 rounded-full bg-[#E8E0D3] flex items-center justify-center"><X className="w-4 h-4" /></button></div><dl className="mt-4 grid sm:grid-cols-2 gap-3">{fields.map(f => <div key={f.key} className="bg-[#FBF8F1] border border-[#E8E0D3] rounded-xl px-3 py-2.5"><dt className="text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]">{f.label}</dt><dd className="mt-1 text-[13px] font-semibold [overflow-wrap:anywhere]">{formatFieldValue(f, detail?.[f.key])}</dd></div>)}</dl></div>
      )}
      {confirmId && (<div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4"><div className="bg-white rounded-2xl border p-5 max-w-[360px] w-full shadow"><p className="font-black text-[14px]">¿Eliminar este registro?</p><p className="text-[12px] text-[#6A6A6A] mt-1">Se eliminará del registro guardado.</p><div className="mt-4 flex justify-end gap-2"><button onClick={() => setConfirmId(null)} className="px-4 py-2 rounded-full bg-white border text-[12px] font-bold">CANCELAR</button><button onClick={() => handleDelete(confirmId)} className="px-4 py-2 rounded-full bg-[#A6192E] text-white text-[12px] font-black">ELIMINAR</button></div></div></div>)}
      <ModalBase open={showModal} onClose={() => setShowModal(false)} title={`NUEVO · ${title}`}>
        <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C] mb-4">QUIÉN REGISTRA EL CAMBIO (NOMBRE)<input value={actor} onChange={(e) => setActor(e.target.value)} placeholder="Nombre de quien agrega este registro" className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none" /><span className="block mt-1 text-[11px] font-semibold normal-case tracking-normal text-[#6A6A6A]">Queda guardado en Historial de Cambios junto a la fecha y hora.</span></label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {fields.map(f => (
            <label key={f.key} className={`block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C] ${f.span ? "sm:col-span-2" : ""}`}>{f.label}{f.required ? "*" : ""}
              {f.type === "firma" ? <div className="mt-1"><SignaturePad value={form[f.key]} onChange={(v) => setF(f.key, v)} firmanteDefault="" label={f.label} /></div>
              : f.type === "checklist" ? <div className="mt-1"><ChecklistEditor value={form[f.key]} onChange={(v) => setF(f.key, v)} /></div>
              : f.type === "select" ? <select value={String(form[f.key] ?? "")} onChange={e => setF(f.key, e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none">{(f.options || []).map(o => <option key={o} value={o}>{o}</option>)}</select>
              : f.type === "voluntario" ? <select value={String(form[f.key] ?? "")} onChange={e => { const v = vols.find(x => x.folio === e.target.value); setF(f.key, e.target.value); if (v && fields.some(x => x.key === "voluntario_nombre")) setF("voluntario_nombre", v.nombre); if (v && fields.some(x => x.key === "voluntario_folio")) setF("voluntario_folio", v.folio); }} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none"><option value="">Seleccione voluntario…</option>{vols.map(v => <option key={v.folio} value={v.folio}>{v.nombre} ({v.folio})</option>)}</select>
              : f.type === "carro" ? <select value={String(form[f.key] ?? "")} onChange={e => setF(f.key, e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none">{CARROS.map(o => <option key={o} value={o}>{o}</option>)}</select>
              : f.type === "textarea" ? <textarea value={String(form[f.key] ?? "")} onChange={e => setF(f.key, e.target.value)} placeholder={f.placeholder} rows={3} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-medium outline-none resize-none" />
              : <input type={f.type || "text"} value={form[f.key] ?? ""} onChange={e => setF(f.key, f.type === "number" ? (Number(e.target.value) || 0) : e.target.value)} placeholder={f.placeholder} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-[#0F4C4C]/20 bg-white text-[13px] font-semibold outline-none" />}
            </label>))}
        </div>
        <div className="mt-6 flex justify-end gap-2"><button onClick={() => setShowModal(false)} className="px-4 py-2.5 rounded-full bg-white border text-[12px] font-bold">CANCELAR</button><button onClick={handleSave} disabled={saving} className="px-6 py-2.5 rounded-full bg-[#0F4C4C] text-white font-black text-[12px] flex items-center gap-2 disabled:opacity-60">{saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />} GUARDAR</button></div>
      </ModalBase>
    </div>
  );
}
function daysTo(dateStr: string) { if (!dateStr) return null; const d = parseFechaFlexible(dateStr); if (!d) return null; return Math.round((d.getTime() - new Date().getTime()) / 86400000); }
function VencBadge({ fecha }: { fecha: string }) { const d = daysTo(fecha); if (d === null) return <span>—</span>; const cls = d < 0 ? "bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]" : d <= 30 ? "bg-[#FEF9C3] text-[#854D0E] border-[#FDE047]" : "bg-[#DCFCE7] text-[#166534] border-[#86EFAC]"; return <span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-black border ${cls}`}>{d < 0 ? `VENCIDO hace ${Math.abs(d)} días` : d === 0 ? "VENCE HOY" : `Vence en ${d} días`}</span>; }

// 1 CONTROL ASISTENCIA QR
function AsistenciaView({ vols }: { vols: Vol[] }) {
  const [list, setList] = useState<Rec<any>[]>([]); const [loading, setLoading] = useState(true);
  const [folio, setFolio] = useState(""); const [tipo, setTipo] = useState("Emergencia"); const [fecha, setFecha] = useState(new Date().toISOString().slice(0,10)); const [hora, setHora] = useState("20:00");
  const [msg, setMsg] = useState<string | null>(null); const [err, setErr] = useState<string | null>(null); const [saving, setSaving] = useState(false); const [search, setSearch] = useState("");
  const load = async () => { setLoading(true); try { const d = await apiFetch("records.list", { collection: "asistencias_qr" }); setList(((d?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value, created_at: r.created_at }))); } catch {} finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const volPorFolio = vols.find(v => v.folio === folio.trim().toUpperCase());
  const stats = useMemo(() => { const m = new Map<string, any>(); vols.forEach(v => m.set(v.folio, { vol: v, total: 0, Emergencia: 0, Reunión: 0, Ejercicio: 0, Citación: 0 })); list.forEach(({ value }) => { const s = m.get(value.voluntario_folio); if (s) { s.total++; if (s[value.tipo] !== undefined) s[value.tipo]++; } }); return [...m.values()]; }, [list, vols]);
  const registrar = async () => {
    const f = folio.trim().toUpperCase(); if (!volPorFolio) { setErr("Folio no encontrado. Usa SEXTA-001 a SEXTA-016."); return; }
    if (list.some(({ value }) => value.voluntario_folio === f && value.fecha === fecha && value.tipo === tipo)) { setErr("Ese voluntario ya tiene asistencia registrada para esa fecha y tipo."); return; }
    setSaving(true); setErr(null); setMsg(null);
    try {
      await apiFetch("records.create", { collection: "asistencias_qr", value: { voluntario_folio: f, voluntario_nombre: volPorFolio.nombre, fecha, hora, tipo, estado: "Presente" }, idempotency_key: `asist-${f}-${fecha}-${tipo}` });
      // Actualiza % en ficha: presentes / total de jornadas de ese tipo
      try {
        const fichas = await apiFetch("records.list", { collection: "fichas_voluntarios" });
        const recs = (fichas?.records || []) as any[]; const jornadas = new Set(list.filter(({ value }) => value.tipo === tipo).map(({ value }) => value.fecha)); jornadas.add(fecha);
        const presentes = new Set(list.filter(({ value }) => value.tipo === tipo && value.voluntario_folio === f).map(({ value }) => value.fecha)); presentes.add(fecha);
        const pct = jornadas.size ? Math.round((presentes.size / jornadas.size) * 100) : 100;
        const key = tipo === "Emergencia" ? "asistenciaEmergencias" : tipo === "Reunión" ? "asistenciaReuniones" : tipo === "Ejercicio" ? "asistenciaEjercicios" : null;
        if (key) { const existente = recs.find((r: any) => r.value?.folio === f); if (existente) await apiFetch("records.replace", { collection: "fichas_voluntarios", id: existente.id, value: { ...fichaBase(volPorFolio), ...existente.value, [key]: pct } }); else await apiFetch("records.create", { collection: "fichas_voluntarios", value: { ...fichaBase(volPorFolio), [key]: pct } }); }
      } catch {}
      setMsg(`Asistencia registrada: ${volPorFolio.nombre} · ${tipo} · ${formatFecha(fecha)}.`); setFolio(""); await load();
    } catch (e: any) { setErr(e.message || "No se pudo registrar."); } finally { setSaving(false); }
  };
  const eliminar = async (id: string) => { try { await apiFetch("records.delete", { collection: "asistencias_qr", id }); await load(); } catch {} };
  const filtered = list.filter(({ value }) => !search.trim() || String(value.voluntario_nombre).toLowerCase().includes(search.toLowerCase()) || String(value.voluntario_folio).toLowerCase().includes(search.toLowerCase())).sort((a,b)=>String(b.value.fecha).localeCompare(String(a.value.fecha)));
  return (
    <div className="w-full max-w-[1440px] mx-auto space-y-5">
      <div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden">
        <div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#0F4C4C] to-[#2E7D4A] text-white"><h2 className="font-black text-[22px] flex items-center gap-2.5"><QrCode className="w-6 h-6 text-[#C9A227]" /> CONTROL ASISTENCIA QR</h2><p className="text-white/80 text-[12px] mt-1 font-semibold">Escanea o escribe el folio SEXTA-001…SEXTA-016. El registro actualiza el % de asistencia en la ficha del voluntario.</p></div>
        <div className="p-5 sm:p-6 grid md:grid-cols-[1fr_180px_160px_140px_auto] gap-3 items-end">
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">FOLIO / CÓDIGO QR<input value={folio} onChange={e => setFolio(e.target.value.toUpperCase())} placeholder="SEXTA-001" className="mt-1 w-full px-3 py-3 rounded-xl border border-[#0F4C4C]/25 bg-white text-[15px] font-black mono outline-none uppercase" /></label>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">TIPO<select value={tipo} onChange={e => setTipo(e.target.value)} className="mt-1 w-full px-3 py-3 rounded-xl border bg-white text-[13px] font-bold outline-none">{["Emergencia","Reunión","Ejercicio","Citación"].map(t => <option key={t}>{t}</option>)}</select></label>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">FECHA<input type="date" value={fecha} onChange={e => setFecha(e.target.value)} className="mt-1 w-full px-3 py-3 rounded-xl border bg-white text-[13px] font-bold outline-none" /></label>
          <label className="block text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">HORA<input type="time" value={hora} onChange={e => setHora(e.target.value)} className="mt-1 w-full px-3 py-3 rounded-xl border bg-white text-[13px] font-bold outline-none" /></label>
          <button onClick={registrar} disabled={saving} className="px-6 py-3 rounded-full bg-[#C9A227] text-black font-black text-[13px] flex items-center justify-center gap-2 disabled:opacity-60">{saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />} REGISTRAR</button>
        </div>
        {volPorFolio && <p className="px-5 sm:px-7 pb-4 text-[13px] font-bold text-[#0F4C4C]">Voluntario detectado: {volPorFolio.nombre} · {volPorFolio.cargo || "Voluntario"} · {volPorFolio.folio}</p>}
        {err && <p role="alert" className="mx-5 sm:mx-7 mb-4 p-3 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] text-[12px] font-bold">{err}</p>}
        {msg && <p role="status" className="mx-5 sm:mx-7 mb-4 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{msg}</p>}
        <div className="px-5 sm:px-7 pb-4 flex flex-wrap items-center gap-3"><div className="relative flex-1 min-w-[200px] max-w-[340px]"><Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por nombre o folio…" className="w-full pl-9 pr-3 py-2 rounded-full border bg-white text-[12px] font-semibold outline-none" /></div><span className="text-[11px] font-bold text-[#6A6A6A]">{filtered.length} registros · {loading ? "cargando…" : ""}</span></div>
        <div className="overflow-x-auto border-t border-[#E8E0D3]"><table className="w-full text-left min-w-[760px] text-[13px]"><thead><tr className="bg-[#0F4C4C]/5 text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]"><th className="px-4 py-3">FECHA</th><th className="px-4 py-3">VOLUNTARIO</th><th className="px-4 py-3">TIPO</th><th className="px-4 py-3">HORA</th><th className="px-4 py-3">ESTADO</th><th className="px-4 py-3 text-right">ACC</th></tr></thead><tbody>{filtered.map(({ id, value }) => <tr key={id} className="border-b border-[#E8E0D3]/70"><td className="px-4 py-3 font-bold mono">{formatFecha(value.fecha)}</td><td className="px-4 py-3 font-semibold [overflow-wrap:anywhere]">{value.voluntario_nombre}<span className="block text-[11px] text-[#6A6A6A]">{value.voluntario_folio}</span></td><td className="px-4 py-3"><span className="px-2.5 py-1 rounded-full bg-[#2E7D4A]/10 border border-[#2E7D4A]/20 text-[#0F4C4C] font-black text-[11px]">{value.tipo}</span></td><td className="px-4 py-3 mono">{value.hora}</td><td className="px-4 py-3"><span className="px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#166534] font-black text-[11px]">PRESENTE</span></td><td className="px-4 py-3 text-right"><button onClick={() => eliminar(id)} className="w-8 h-8 rounded-full bg-[#FEE2E2] text-[#991B1B] inline-flex items-center justify-center"><Trash2 className="w-4 h-4" /></button></td></tr>)}{!filtered.length && !loading && <tr><td colSpan={6} className="px-4 py-8 text-center text-[#6A6A6A] font-bold">Sin registros. Escanea el primer folio.</td></tr>}</tbody></table></div>
      </div>
      <ReunionQRPanel vols={vols} />
      <div className="bg-white rounded-[20px] border border-[#E8E0D3] p-5 shadow"><h3 className="font-black text-[15px] text-[#0A2A5E]">Resumen por voluntario</h3><div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">{stats.map(s => <div key={s.vol.folio} className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] p-3"><p className="font-black text-[12px] [overflow-wrap:anywhere]">{s.vol.nombre}</p><p className="text-[11px] text-[#6A6A6A]">{s.vol.folio} · Total {s.total}</p><p className="mt-2 text-[11px] font-bold">Emerg. {s.Emergencia} · Reun. {s.Reunión} · Ejerc. {s.Ejercicio} · Cit. {s.Citación}</p></div>)}</div></div>
    </div>
  );
}

// 4 CITACIONES — texto WhatsApp listo
function CitacionesView({ vols }: { vols: Vol[] }) {
  const [list, setList] = useState<Rec<any>[]>([]); const [loading, setLoading] = useState(true); const [showModal, setShowModal] = useState(false); const [search, setSearch] = useState(""); const [detail, setDetail] = useState<any | null>(null); const [saving, setSaving] = useState(false); const [msg, setMsg] = useState<string | null>(null);
  const [form, setForm] = useState<any>({ fecha: new Date().toISOString().slice(0,10), hora: "20:00", lugar: "Cuartel Sexta Compañía, Menque", tipo: "Emergencia", detalle: "", citados: "", estado: "Pendiente", oficial_emite: "Capitán — Fredy Wladimir Flores Sandoval", firma: null });
  const load = async () => { setLoading(true); try { const d = await apiFetch("records.list", { collection: "citaciones_obligatorias" }); setList(((d?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value, created_at: r.created_at }))); } catch {} finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const whatsapp = (v: any) => `CITACIÓN OBLIGATORIA — SEXTA COMPAÑÍA MENQUE\nTipo: ${v.tipo}\nFecha: ${formatFecha(v.fecha)} · Hora: ${v.hora}\nLugar: ${v.lugar}\nDetalle: ${v.detalle}\nCitados: ${v.citados}\nAsistencia obligatoria. Justificar inasistencia dentro del plazo reglamentario.`;
  const save = async () => { if (!form.detalle || !form.citados) { setMsg("Detalle y citados son obligatorios."); return; } setSaving(true); try { await apiFetch("records.create", { collection: "citaciones_obligatorias", value: form, idempotency_key: `cit-${Date.now()}` }); setShowModal(false); setMsg("Citación guardada."); await load(); } catch (e: any) { setMsg(e.message); } finally { setSaving(false); } };
  const del = async (id: string) => { try { await apiFetch("records.delete", { collection: "citaciones_obligatorias", id }); await load(); } catch {} };
  const filtered = list.filter(({ value }) => !search.trim() || JSON.stringify(value).toLowerCase().includes(search.toLowerCase())).sort((a,b)=>String(b.value.fecha).localeCompare(String(a.value.fecha)));
  return (
    <div className="w-full max-w-[1440px] mx-auto space-y-4">
      <div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden">
        <div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#0F4C4C] to-[#2E7D4A] text-white flex flex-col sm:flex-row justify-between gap-4"><div><h2 className="font-black text-[22px] flex items-center gap-2.5"><Megaphone className="w-6 h-6 text-[#C9A227]" /> CITACIÓN OBLIGATORIA</h2><p className="text-white/80 text-[12px] mt-1 font-semibold">Crea la citación, define citados y usa el texto listo para aviso por WhatsApp. · {list.length} citaciones</p></div><div className="flex flex-wrap gap-2"><button onClick={() => exportModuleJson(`citaciones-${new Date().toISOString().slice(0,10)}.json`, filtered.map(r => r.value))} className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 border border-white/20 text-white font-black text-[12px]"><FileDown className="w-4 h-4" /> EXPORTAR JSON</button><button onClick={() => exportCSV(`citaciones-${new Date().toISOString().slice(0,10)}.csv`, filtered.map(r => r.value), ["fecha","hora","lugar","tipo","detalle","citados","estado","oficial_emite"])} className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 border border-white/20 text-white font-black text-[12px]"><FileDown className="w-4 h-4" /> EXPORTAR EXCEL (CSV)</button><BackupButton /><button onClick={() => setShowModal(true)} className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#C9A227] text-black font-black text-[13px] self-start"><Plus className="w-4 h-4" /> AGREGAR CITACIÓN</button></div></div>
        <div className="px-5 sm:px-7 py-4 bg-[#FBF8F1] border-b border-[#E8E0D3] flex gap-3"><div className="relative flex-1 max-w-[360px]"><Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar citación…" className="w-full pl-9 pr-3 py-2 rounded-full border bg-white text-[12px] font-semibold outline-none" /></div></div>
        {msg && <p role="status" className="mx-5 sm:mx-7 my-3 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{msg}</p>}
        <div className="overflow-x-auto"><table className="w-full text-left min-w-[900px] text-[13px]"><thead><tr className="bg-[#0F4C4C]/5 text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]"><th className="px-4 py-3">FECHA / HORA</th><th className="px-4 py-3">TIPO</th><th className="px-4 py-3">DETALLE</th><th className="px-4 py-3">CITADOS</th><th className="px-4 py-3">ESTADO</th><th className="px-4 py-3 text-right">ACC</th></tr></thead><tbody>{filtered.map(({ id, value }) => <tr key={id} className="border-b border-[#E8E0D3]/70"><td className="px-4 py-3 font-bold mono">{formatFecha(value.fecha)} · {value.hora}</td><td className="px-4 py-3"><span className="px-2.5 py-1 rounded-full bg-[#A6192E]/10 text-[#A6192E] font-black text-[11px]">{value.tipo}</span></td><td className="px-4 py-3 font-semibold [overflow-wrap:anywhere] max-w-[220px]">{value.detalle}<span className="block text-[11px] text-[#6A6A6A]">{value.lugar}</span></td><td className="px-4 py-3 [overflow-wrap:anywhere] max-w-[220px] text-[12px]">{value.citados}</td><td className="px-4 py-3"><span className="px-2.5 py-1 rounded-full bg-[#FEF9C3] text-[#854D0E] font-black text-[11px]">{value.estado}</span></td><td className="px-4 py-3"><div className="flex justify-end gap-1.5"><button onClick={() => setDetail(value)} className="px-3 py-1.5 rounded-full bg-[#0F4C4C]/10 text-[#0F4C4C] font-black text-[11px]">WHATSAPP</button><button onClick={() => del(id)} className="w-8 h-8 rounded-full bg-[#FEE2E2] text-[#991B1B] inline-flex items-center justify-center"><Trash2 className="w-4 h-4" /></button></div></td></tr>)}{!filtered.length && !loading && <tr><td colSpan={6} className="px-4 py-8 text-center text-[#6A6A6A] font-bold">Sin citaciones. Crea la primera.</td></tr>}</tbody></table></div>
      </div>
      {detail && <div className="space-y-3"><WhatsappPanel modulo="citaciones" titulo={`Citación · ${detail.tipo} · ${formatFecha(detail.fecha)}`} texto={whatsapp(detail)} destinatariosDefault={detail.citados || ""} /><button onClick={() => setDetail(null)} className="px-4 py-2 rounded-full bg-white border font-bold text-[12px]">CERRAR PANEL WHATSAPP</button></div>}
      <ModalBase open={showModal} onClose={() => setShowModal(false)} title="NUEVA CITACIÓN OBLIGATORIA">
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block text-[11px] font-black text-[#0F4C4C]">FECHA*<input type="date" value={form.fecha} onChange={e => setForm({ ...form, fecha: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label>
          <label className="block text-[11px] font-black text-[#0F4C4C]">HORA*<input type="time" value={form.hora} onChange={e => setForm({ ...form, hora: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label>
          <label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2">LUGAR<input value={form.lugar} onChange={e => setForm({ ...form, lugar: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label>
          <label className="block text-[11px] font-black text-[#0F4C4C]">TIPO<select value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none">{TIPOS_CITACION.map(t => <option key={t}>{t}</option>)}</select></label>
          <label className="block text-[11px] font-black text-[#0F4C4C]">ESTADO<select value={form.estado} onChange={e => setForm({ ...form, estado: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none">{["Pendiente","Visto","Justificado","Inasistencia"].map(t => <option key={t}>{t}</option>)}</select></label>
          <label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2">DETALLE*<input value={form.detalle} onChange={e => setForm({ ...form, detalle: e.target.value })} placeholder="Ej. 10-0 Incendio Forestal Menque" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-medium outline-none" /></label>
          <label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2">LISTA DE CITADOS*<textarea value={form.citados} onChange={e => setForm({ ...form, citados: e.target.value })} placeholder="Escribe nombres o folios separados por coma. Ej. Eduardo Albornoz Gutiérrez (SEXTA-001), Karla Retamal Urrutia (SEXTA-010)" rows={3} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-medium outline-none resize-none" /></label>
          <p className="sm:col-span-2 text-[11px] text-[#6A6A6A] font-semibold">Atajo: {vols.map(v => v.nombre.split(" ")[0]).join(", ")} — escribe los citados en el campo anterior.</p>
          <div className="sm:col-span-2"><SignaturePad value={form.firma} onChange={(v) => setForm({ ...form, firma: v })} firmanteDefault={form.oficial_emite || ""} label="Firma de la citación" /></div>
        </div>
        <div className="mt-6 flex justify-end gap-2"><button onClick={() => setShowModal(false)} className="px-4 py-2.5 rounded-full bg-white border text-[12px] font-bold">CANCELAR</button><button onClick={save} disabled={saving} className="px-6 py-2.5 rounded-full bg-[#0F4C4C] text-white font-black text-[12px] flex items-center gap-2 disabled:opacity-60">{saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />} GUARDAR CITACIÓN</button></div>
      </ModalBase>
    </div>
  );
}

type AlertaItem = { tipo: string; titulo: string; detalle: string; fecha: string; estado: "vencido" | "pronto" | "vigente"; dias: number | null };
function estadoPorDias(dias: number | null): AlertaItem["estado"] { if (dias === null) return "vigente"; if (dias < 0) return "vencido"; if (dias <= 30) return "pronto"; return "vigente"; }
async function loadAlertas(vols: Vol[]): Promise<AlertaItem[]> {
  const out: AlertaItem[] = [];
  try {
    const [fichas, epp, comb, hoja] = await Promise.all([
      apiFetch("records.list", { collection: "fichas_voluntarios" }),
      apiFetch("records.list", { collection: "control_epp" }),
      apiFetch("records.list", { collection: "combustible_mantencion" }),
      apiFetch("records.list", { collection: "hoja_vida" }),
    ]);
    const fichaByFolio = new Map<string, any>(); ((fichas?.records || []) as any[]).forEach((r: any) => { if (r.value?.folio) fichaByFolio.set(r.value.folio, r.value); });
    // Licencias de conducir desde la ficha (sin fecha de vencimiento registrada se muestra como dato por completar, no como vencida)
    vols.forEach((v) => { const f = fichaByFolio.get(v.folio); if (f?.licenciaClase && f.licenciaClase !== "Sin licencia" && f.licenciaClase !== "") out.push({ tipo: "Licencia conducir", titulo: `${v.nombre} · ${f.licenciaClase}`, detalle: `Folio ${v.folio} · Licencia registrada en ficha. Registra el vencimiento en Documentos para activar la alerta por fecha.`, fecha: f.licencia_vencimiento || "", estado: f.licencia_vencimiento ? estadoPorDias(daysTo(f.licencia_vencimiento)) : "vigente", dias: f.licencia_vencimiento ? daysTo(f.licencia_vencimiento) : null }); });
    ((epp?.records || []) as any[]).forEach((r: any) => { const v = r.value || {}; if (v.vencimiento) out.push({ tipo: "EPP", titulo: `EPP · ${v.voluntario_nombre || v.voluntario_folio || "—"}`, detalle: `Casco ${v.casco || "—"} · Chaquetón ${v.chaqueton || "—"} · Botas ${v.botas || "—"}`, fecha: v.vencimiento, estado: estadoPorDias(daysTo(v.vencimiento)), dias: daysTo(v.vencimiento) }); });
    ((comb?.records || []) as any[]).forEach((r: any) => { const v = r.value || {}; if (v.revision_tecnica) out.push({ tipo: "Revisión técnica carro", titulo: `Carro ${v.carro || "—"} · Revisión técnica`, detalle: v.observaciones || "Revisión técnica del carro.", fecha: v.revision_tecnica, estado: estadoPorDias(daysTo(v.revision_tecnica)), dias: daysTo(v.revision_tecnica) }); if (v.proxima_mantencion) out.push({ tipo: "Mantención carro", titulo: `Carro ${v.carro || "—"} · Próxima mantención`, detalle: v.observaciones || "Mantención programada.", fecha: v.proxima_mantencion, estado: estadoPorDias(daysTo(v.proxima_mantencion)), dias: daysTo(v.proxima_mantencion) }); });
    ((hoja?.records || []) as any[]).forEach((r: any) => { const v = r.value || {}; if (v.categoria === "Curso" && v.fecha) { const dias = daysTo(v.fecha); out.push({ tipo: "Curso", titulo: `Curso · ${v.voluntario_nombre || v.voluntario_folio || "—"}`, detalle: v.detalle || "Curso registrado en hoja de vida.", fecha: v.fecha, estado: estadoPorDias(dias), dias }); } });
    // Documentos con vencimiento en fichas
    fichaByFolio.forEach((f: any, folio: string) => { const vol = vols.find((x) => x.folio === folio); (f.documentos || []).forEach((d: any) => { if (d?.vencimiento) out.push({ tipo: "Documento", titulo: `${d.nombre} · ${vol?.nombre || folio}`, detalle: `Documento en ficha · Estado ${d.estado || "—"}`, fecha: d.vencimiento, estado: estadoPorDias(daysTo(d.vencimiento)), dias: daysTo(d.vencimiento) }); }); });
  } catch {}
  // Credenciales: vigencia fija Diciembre 2027 para toda la Compañía
  vols.forEach((v) => { const dias = daysTo("2027-12-31"); out.push({ tipo: "Credencial", titulo: `Credencial · ${v.nombre}`, detalle: `Folio ${v.folio} · Vigente hasta Diciembre 2027.`, fecha: "2027-12-31", estado: estadoPorDias(dias), dias }); });
  return out.sort((a, b) => (a.dias ?? 9999) - (b.dias ?? 9999));
}
function AlertasView({ vols, onOpen }: { vols: Vol[]; onOpen: (v: ViewMode, g: NavGroup) => void }) {
  const [items, setItems] = useState<AlertaItem[]>([]); const [loading, setLoading] = useState(true); const [filtro, setFiltro] = useState<"todas" | AlertaItem["estado"]>("todas");
  useEffect(() => { (async () => { setLoading(true); setItems(await loadAlertas(vols)); setLoading(false); })(); }, [vols]);
  const filtradas = items.filter((i) => filtro === "todas" || i.estado === filtro);
  const n = (e: AlertaItem["estado"]) => items.filter((i) => i.estado === e).length;
  const chip = (e: AlertaItem["estado"]) => e === "vencido" ? "bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]" : e === "pronto" ? "bg-[#FEF9C3] text-[#854D0E] border-[#FDE047]" : "bg-[#DCFCE7] text-[#166534] border-[#86EFAC]";
  return (
    <div className="w-full max-w-[1440px] mx-auto space-y-4">
      <div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden">
        <div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#0F4C4C] to-[#2E7D4A] text-white flex flex-col sm:flex-row justify-between gap-4"><div><h2 className="font-black text-[22px] flex items-center gap-2.5"><AlertTriangle className="w-6 h-6 text-[#C9A227]" /> ALERTAS DE VENCIMIENTO</h2><p className="text-white/80 text-[12px] mt-1 font-semibold">Licencias, EPP, revisión técnica, cursos, documentos y credenciales Dic 2027.</p></div><BackupButton /></div>
        <div className="px-5 sm:px-7 py-4 bg-[#FBF8F1] border-b border-[#E8E0D3] flex flex-wrap gap-2">
          {(["todas", "vencido", "pronto", "vigente"] as const).map((f) => <button key={f} onClick={() => setFiltro(f)} className={`px-4 py-2 rounded-full text-[12px] font-black border ${filtro === f ? "bg-[#0F4C4C] text-white border-[#0F4C4C]" : "bg-white border-[#E8E0D3] text-[#4A4A4A]"}`}>{f === "todas" ? `TODAS (${items.length})` : f === "vencido" ? `VENCIDO (${n("vencido")})` : f === "pronto" ? `VENCE EN 30 DÍAS (${n("pronto")})` : `VIGENTE (${n("vigente")})`}</button>)}
        </div>
        <div className="p-5 sm:p-6">
          {loading ? <p className="text-center text-[13px] font-bold text-[#6A6A6A] flex items-center justify-center gap-2"><Loader2 className="w-5 h-5 animate-spin text-[#0F4C4C]" /> Cargando alertas…</p>
          : filtradas.length === 0 ? <p className="text-center text-[13px] font-bold text-[#6A6A6A]">Sin alertas en este filtro.</p>
          : <div className="grid md:grid-cols-2 gap-3">{filtradas.map((a, i) => (
            <div key={`${a.tipo}-${a.titulo}-${i}`} className="rounded-2xl border border-[#E8E0D3] bg-[#FBF8F1] p-4 flex items-start justify-between gap-3"><div className="min-w-0"><span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-black border ${chip(a.estado)}`}>{a.estado === "vencido" ? "VENCIDO" : a.estado === "pronto" ? "VENCE EN 30 DÍAS" : "VIGENTE"}</span><p className="mt-2 font-black text-[13px] [overflow-wrap:anywhere]">{a.titulo}</p><p className="text-[12px] text-[#4A4A6A] [overflow-wrap:anywhere] mt-0.5">{a.detalle}</p><p className="text-[11px] font-bold text-[#6A6A6A] mt-1">Tipo: {a.tipo}{a.fecha ? ` · Fecha: ${formatFecha(a.fecha)}` : ""}{a.dias !== null ? ` · ${a.dias < 0 ? `vencido hace ${Math.abs(a.dias)} días` : a.dias === 0 ? "vence hoy" : `faltan ${a.dias} días`}` : ""}</p></div><VencBadge fecha={a.fecha} /></div>
          ))}</div>}
        </div>
        <div className="px-5 sm:px-7 py-4 border-t border-[#E8E0D3] flex flex-wrap gap-2"><button onClick={() => onOpen("ficha", "principal")} className="px-4 py-2 rounded-full bg-[#0F4C4C] text-white font-black text-[12px]">IR A FICHA VOLUNTARIO</button><button onClick={() => onOpen("epp", "material")} className="px-4 py-2 rounded-full bg-white border font-black text-[12px]">IR A CONTROL EPP</button><button onClick={() => onOpen("combustible", "material")} className="px-4 py-2 rounded-full bg-white border font-black text-[12px]">IR A COMBUSTIBLE Y MANTENCIÓN</button></div>
      </div>
    </div>
  );
}
type CalEvento = { fecha: string; tipo: string; titulo: string; detalle: string; color: string };
function CalendarioView() {
  const [eventos, setEventos] = useState<CalEvento[]>([]); const [loading, setLoading] = useState(true);
  const [mes, setMes] = useState(() => { const d = new Date(); return d.getFullYear() === 2027 ? d.getMonth() : 0; });
  const [dia, setDia] = useState<string | null>(null);
  useEffect(() => { (async () => { setLoading(true); const ev: CalEvento[] = []; try {
    const [g, cit, act, acu, eme] = await Promise.all([apiFetch("records.list", { collection: "guardias_preventivas" }), apiFetch("records.list", { collection: "citaciones_obligatorias" }), apiFetch("records.list", { collection: "actas_reunion" }), apiFetch("records.list", { collection: "acuartelamientos" }), apiFetch("records.list", { collection: "registro_emergencias" })]);
    ((g?.records || []) as any[]).forEach((r: any) => { const v = r.value || {}; if (v.fecha) ev.push({ fecha: v.fecha, tipo: "Guardia", titulo: `Guardia · ${v.motivo || ""}`, detalle: `${v.hora_inicio || ""}-${v.hora_termino || ""} · ${v.oficial_a_cargo || ""} · Carro ${v.carro || ""} · Dotación ${v.dotacion ?? ""}`, color: "#0F4C4C" }); });
    ((cit?.records || []) as any[]).forEach((r: any) => { const v = r.value || {}; if (!v.fecha) return; const t = v.tipo === "Reunión" ? "Reunión" : v.tipo === "Ejercicio" ? "Ejercicio" : "Citación"; ev.push({ fecha: v.fecha, tipo: t, titulo: `Citación · ${v.tipo || ""}`, detalle: `${v.detalle || ""} · ${v.hora || ""} · ${v.lugar || ""} · Citados: ${v.citados || ""}`, color: t === "Reunión" ? "#0A2A5E" : t === "Ejercicio" ? "#2E7D4A" : "#A6192E" }); });
    ((act?.records || []) as any[]).forEach((r: any) => { const v = r.value || {}; if (v.fecha) ev.push({ fecha: v.fecha, tipo: "Reunión", titulo: `Acta · Reunión ${v.tipo || ""}`, detalle: v.acuerdos || "", color: "#0A2A5E" }); });
    ((acu?.records || []) as any[]).forEach((r: any) => { const v = r.value || {}; if (v.fecha) ev.push({ fecha: v.fecha, tipo: "Acuartelamiento", titulo: `Acuartelamiento · ${v.motivo_llamado || ""}`, detalle: `${v.hora_acuartelado || ""}-${v.hora_desacuartelado || ""} · ${v.oficial_a_cargo || ""} · ${v.dotacion_presente ?? ""}/${v.dotacion_total ?? ""}`, color: "#C9A227" }); });
    ((eme?.records || []) as any[]).forEach((r: any) => { const v = r.value || {}; if (v.fecha) ev.push({ fecha: v.fecha, tipo: "Emergencia", titulo: `Emergencia · ${v.clave || ""}`, detalle: `${v.sector || ""} · Carro ${v.carro || ""} · ${v.observaciones || ""}`, color: "#A6192E" }); });
  } catch {} setEventos(ev); setLoading(false); })(); }, []);
  const primer = new Date(2027, mes, 1); const inicio = (primer.getDay() + 6) % 7; const diasMes = new Date(2027, mes + 1, 0).getDate();
  const porDia = new Map<string, CalEvento[]>(); eventos.forEach((e) => { const arr = porDia.get(e.fecha) || []; arr.push(e); porDia.set(e.fecha, arr); });
  const sel = dia ? (porDia.get(dia) || []) : [];
  const celdas: (number | null)[] = [...Array(inicio).fill(null), ...Array.from({ length: diasMes }, (_, i) => i + 1)];
  return (
    <div className="w-full max-w-[1440px] mx-auto space-y-4">
      <div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden">
        <div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#0F4C4C] to-[#2E7D4A] text-white flex flex-col sm:flex-row justify-between gap-4"><div><h2 className="font-black text-[22px] flex items-center gap-2.5"><CalendarDays className="w-6 h-6 text-[#C9A227]" /> CALENDARIO 2027</h2><p className="text-white/80 text-[12px] mt-1 font-semibold">Guardias, reuniones, ejercicios, citaciones, acuartelamientos y emergencias. Toca un día para ver el detalle.</p></div><BackupButton /></div>
        <div className="px-5 sm:px-7 py-4 bg-[#FBF8F1] border-b border-[#E8E0D3] flex flex-wrap items-center gap-3">
          <button onClick={() => setMes((m) => (m + 11) % 12)} className="px-3 py-2 rounded-full bg-white border font-black text-[12px]">← MES ANTERIOR</button>
          <span className="font-black text-[16px] text-[#0A2A5E]">{MESES[mes]} 2027</span>
          <button onClick={() => setMes((m) => (m + 1) % 12)} className="px-3 py-2 rounded-full bg-white border font-black text-[12px]">MES SIGUIENTE →</button>
          <div className="flex flex-wrap gap-2 ml-auto">{[["Guardia", "#0F4C4C"], ["Reunión", "#0A2A5E"], ["Ejercicio", "#2E7D4A"], ["Citación", "#A6192E"], ["Acuartelamiento", "#C9A227"], ["Emergencia", "#A6192E"]].map(([t, c]) => <span key={t} className="inline-flex items-center gap-1.5 text-[11px] font-black"><span className="w-3 h-3 rounded-full" style={{ background: c }} />{t}</span>)}</div>
        </div>
        {loading ? <p className="p-8 text-center text-[13px] font-bold text-[#6A6A6A]">Cargando calendario 2027…</p> : (
          <div className="p-4 sm:p-6">
            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-black tracking-[0.1em] text-[#6A6A6A]">{["LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB", "DOM"].map((d) => <div key={d} className="py-1">{d}</div>)}</div>
            <div className="grid grid-cols-7 gap-1">{celdas.map((d, i) => { if (d === null) return <div key={`x-${i}`} />; const key = `2027-${String(mes + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`; const evs = porDia.get(key) || []; return (
              <button key={key} onClick={() => setDia(key)} className={`min-h-[52px] sm:min-h-[72px] rounded-xl border p-1.5 text-left transition-colors ${dia === key ? "border-[#C9A227] bg-[#C9A227]/15 ring-2 ring-[#C9A227]/40" : "border-[#E8E0D3] bg-white hover:bg-[#FBF8F1]"}`}><span className="block text-[12px] font-black text-[#0A2A5E]">{d}</span>{evs.slice(0, 3).map((e, j) => <span key={j} className="mt-1 block truncate rounded-full px-1.5 py-0.5 text-[9px] font-black text-white" style={{ background: e.color }}>{e.tipo}</span>)}{evs.length > 3 && <span className="block text-[9px] font-bold text-[#6A6A6A] mt-0.5">+{evs.length - 3} más</span>}</button>
            ); })}</div>
          </div>
        )}
      </div>
      {dia && (
        <div className="bg-white rounded-[20px] border border-[#E8E0D3] p-5 shadow"><div className="flex items-center justify-between gap-2"><h3 className="font-black text-[16px] text-[#0A2A5E]">Detalle · {formatFecha(dia)}</h3><button onClick={() => setDia(null)} className="w-8 h-8 rounded-full bg-[#E8E0D3] flex items-center justify-center"><X className="w-4 h-4" /></button></div>
        {sel.length === 0 ? <p className="mt-3 text-[13px] font-semibold text-[#6A6A6A]">Sin eventos guardados para este día.</p> : <div className="mt-3 grid md:grid-cols-2 gap-3">{sel.map((e, i) => <div key={i} className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] p-4"><span className="inline-flex px-2.5 py-1 rounded-full text-[10px] font-black text-white" style={{ background: e.color }}>{e.tipo.toUpperCase()}</span><p className="mt-2 font-black text-[13px] [overflow-wrap:anywhere]">{e.titulo}</p><p className="text-[12px] text-[#4A4A4A] [overflow-wrap:anywhere] mt-1">{e.detalle}</p></div>)}</div>}
        </div>
      )}
    </div>
  );
}
function BusquedaView({ vols, initialQuery, onOpenFicha }: { vols: Vol[]; initialQuery: string; onOpenFicha: (folio: string) => void }) {
  const [q, setQ] = useState(initialQuery);
  const [data, setData] = useState<Record<string, any[]>>({});
  const [loading, setLoading] = useState(true);
  useEffect(() => { setQ(initialQuery); }, [initialQuery]);
  useEffect(() => { (async () => { setLoading(true); const out: Record<string, any[]> = {}; for (const c of ["fichas_voluntarios", "guardias_preventivas", "amonestaciones", "asistencias_qr", "control_epp", "hoja_vida", "felicitaciones", "bitacora_carros", "citaciones_obligatorias"]) { try { const d = await apiFetch("records.list", { collection: c }); out[c] = (d?.records || []).map((r: any) => r.value); } catch { out[c] = []; } } setData(out); setLoading(false); })(); }, []);
  const norm = q.toLowerCase().trim();
  const matches = useMemo(() => vols.filter((v) => !norm || v.nombre.toLowerCase().includes(norm) || v.folio.toLowerCase().includes(norm) || v.cargo.toLowerCase().includes(norm)), [vols, norm]);
  const has = (row: any, v: Vol) => JSON.stringify(row || {}).toLowerCase().includes(v.nombre.toLowerCase()) || JSON.stringify(row || {}).toLowerCase().includes(v.folio.toLowerCase());
  return (
    <div className="w-full max-w-[1440px] mx-auto space-y-4">
      <div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden">
        <div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#0F4C4C] to-[#2E7D4A] text-white"><h2 className="font-black text-[22px] flex items-center gap-2.5"><Search className="w-6 h-6 text-[#C9A227]" /> BÚSQUEDA GLOBAL</h2><p className="text-white/80 text-[12px] mt-1 font-semibold">Escribe un nombre y mira ficha, guardias, amonestaciones, asistencia, EPP, cursos y felicitaciones en una sola vista.</p></div>
        <div className="p-5 sm:p-6"><div className="relative"><Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Escribe el nombre del voluntario…" autoFocus className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-[#0F4C4C]/25 bg-[#FBF8F1] text-[15px] font-bold outline-none focus:border-[#0F4C4C]" /></div><p className="mt-3 text-[12px] font-bold text-[#6A6A6A]">{loading ? "Cargando registros guardados…" : `${matches.length} voluntario(s) encontrado(s)`}</p></div>
      </div>
      {!norm && <p className="text-center text-[13px] font-bold text-[#6A6A6A]">Escribe un nombre arriba para ver su vista completa.</p>}
      {norm && matches.map((v) => {
        const ficha = (data["fichas_voluntarios"] || []).find((r: any) => r?.folio === v.folio) || {};
        const guardias = (data["guardias_preventivas"] || []).filter((r: any) => has(r, v));
        const amon = (data["amonestaciones"] || []).filter((r: any) => has(r, v));
        const asist = (data["asistencias_qr"] || []).filter((r: any) => has(r, v));
        const epp = (data["control_epp"] || []).filter((r: any) => has(r, v));
        const hoja = (data["hoja_vida"] || []).filter((r: any) => has(r, v));
        const felic = (data["felicitaciones"] || []).filter((r: any) => has(r, v));
        const cursos = [...(ficha.cursos || []), ...hoja.filter((r: any) => r?.categoria === "Curso").map((r: any) => r?.detalle || "")].filter(Boolean);
        return (
          <section key={v.folio} className="bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden">
            <div className="px-5 sm:px-6 py-4 bg-[#0F4C4C] text-white flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-black text-[17px] [overflow-wrap:anywhere]">{v.nombre}</h3><p className="text-[12px] text-white/80 font-semibold">{v.folio} · {v.cargo || "Voluntario(a)"} · Reg. General {v.regGeneral} · Ingreso {v.fechaIngreso}</p></div><button onClick={() => onOpenFicha(v.folio)} className="px-4 py-2 rounded-full bg-[#C9A227] text-black font-black text-[12px]">ABRIR FICHA COMPLETA</button></div>
            <div className="p-5 sm:p-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4 text-[12px]">
              <div className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] p-4"><p className="font-black text-[11px] tracking-[0.12em] text-[#0F4C4C]">FICHA</p><p className="mt-2 font-semibold [overflow-wrap:anywhere]">Categoría: {ficha.categoria || categoriaForServicio(v.servicioTotal)} · Licencia: {ficha.licenciaClase || "—"} · Especialidad: {ficha.especialidad || "—"}</p><p className="mt-1 font-semibold [overflow-wrap:anywhere]">Teléfono: {ficha.telefono || "—"} · Correo: {ficha.correo || "—"}</p><p className="mt-1 font-semibold">Asistencia: Emergencias {ficha.asistenciaEmergencias ?? 0}% · Reuniones {ficha.asistenciaReuniones ?? 0}% · Ejercicios {ficha.asistenciaEjercicios ?? 0}%</p></div>
              <div className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] p-4"><p className="font-black text-[11px] tracking-[0.12em] text-[#0F4C4C]">CURSOS ({cursos.length})</p>{cursos.length ? <ul className="mt-2 space-y-1">{cursos.map((c: string, i: number) => <li key={i} className="font-semibold [overflow-wrap:anywhere]">• {c}</li>)}</ul> : <p className="mt-2 font-semibold text-[#6A6A6A]">Sin cursos registrados.</p>}</div>
              <div className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] p-4"><p className="font-black text-[11px] tracking-[0.12em] text-[#0F4C4C]">EPP ({epp.length})</p>{epp.length ? epp.map((r: any, i: number) => <p key={i} className="mt-2 font-semibold [overflow-wrap:anywhere]">Casco {r.casco} · Chaquetón {r.chaqueton} · Botas {r.botas}{r.vencimiento ? ` · Vence ${formatFecha(r.vencimiento)}` : ""}</p>) : <p className="mt-2 font-semibold text-[#6A6A6A]">Sin registro EPP.</p>}</div>
              <div className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] p-4"><p className="font-black text-[11px] tracking-[0.12em] text-[#0F4C4C]">GUARDIAS COMO OFICIAL ({guardias.length})</p>{guardias.slice(0, 4).map((r: any, i: number) => <p key={i} className="mt-1.5 font-semibold [overflow-wrap:anywhere]">• {formatFecha(r.fecha)} · {r.motivo} · {r.carro}</p>)}{!guardias.length && <p className="mt-2 font-semibold text-[#6A6A6A]">Sin guardias registradas.</p>}</div>
              <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4"><p className="font-black text-[11px] tracking-[0.12em] text-[#A6192E]">AMONESTACIONES ({amon.length})</p>{amon.slice(0, 4).map((r: any, i: number) => <p key={i} className="mt-1.5 font-semibold [overflow-wrap:anywhere]">• {formatFecha(r.fecha_emision)} · {r.numero} · {r.tipo_citacion}</p>)}{!amon.length && <p className="mt-2 font-semibold text-[#6A6A6A]">Sin amonestaciones.</p>}</div>
              <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-4"><p className="font-black text-[11px] tracking-[0.12em] text-[#166534]">FELICITACIONES ({felic.length})</p>{felic.slice(0, 4).map((r: any, i: number) => <p key={i} className="mt-1.5 font-semibold [overflow-wrap:anywhere]">• {formatFecha(r.fecha_emision)} · {r.motivo || r.detalle}</p>)}{!felic.length && <p className="mt-2 font-semibold text-[#6A6A6A]">Sin felicitaciones.</p>}</div>
              <div className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] p-4 md:col-span-2 lg:col-span-3"><p className="font-black text-[11px] tracking-[0.12em] text-[#0F4C4C]">ASISTENCIA REGISTRADA ({asist.length})</p><p className="mt-2 font-semibold [overflow-wrap:anywhere]">{asist.length ? asist.slice(0, 8).map((r: any) => `${formatFecha(r.fecha)} ${r.tipo}`).join(" · ") : "Sin asistencias registradas."}</p><p className="mt-2 font-semibold text-[#6A6A6A]">Hoja de vida: {hoja.length} hito(s) guardado(s).</p></div>
            </div>
          </section>
        );
      })}
      {norm && !matches.length && !loading && <p className="text-center text-[13px] font-bold text-[#6A6A6A]">Sin resultados para “{q}”.</p>}
    </div>
  );
}
const ETAPAS_POSTULANTE = ["Postuló", "Papeles", "Examen", "Entrevista", "Juramento"];
const DOCS_POSTULANTE = [{ key: "cedula", label: "Cédula de identidad" }, { key: "antecedentes", label: "Certificado de antecedentes" }, { key: "medico", label: "Certificado médico" }, { key: "estudios", label: "Certificado de estudios" }, { key: "domicilio", label: "Certificado de domicilio" }];
function PostulantesView({ vols }: { vols: Vol[] }) {
  const [list, setList] = useState<Rec<any>[]>([]); const [loading, setLoading] = useState(true); const [showModal, setShowModal] = useState(false); const [search, setSearch] = useState(""); const [saving, setSaving] = useState(false); const [msg, setMsg] = useState<string | null>(null); const [confirmId, setConfirmId] = useState<string | null>(null);
  const [form, setForm] = useState<any>({ nombre: "", rut: "", tipo: "Aspirante", etapa: "Postuló", estado: "En proceso", fecha: new Date().toISOString().slice(0, 10), observaciones: "", documentos_check: {} as Record<string, boolean>, documentos: "" });
  const load = async () => { setLoading(true); try { const d = await apiFetch("records.list", { collection: "postulantes" }); setList(((d?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value }))); } catch {} finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const progreso = (v: any) => Math.round(((ETAPAS_POSTULANTE.indexOf(v.etapa) + 1) / ETAPAS_POSTULANTE.length) * 100);
  const docsCount = (v: any) => DOCS_POSTULANTE.filter((d) => v.documentos_check?.[d.key]).length;
  const save = async () => { if (!form.nombre.trim()) { setMsg("El nombre del postulante es obligatorio."); return; } setSaving(true); try { await apiFetch("records.create", { collection: "postulantes", value: { ...form, documentos: DOCS_POSTULANTE.filter((d) => form.documentos_check?.[d.key]).map((d) => d.label).join(", ") }, idempotency_key: `post-${Date.now()}` }); setShowModal(false); setMsg("Postulante guardado."); await load(); } catch (e: any) { setMsg(e.message); } finally { setSaving(false); } };
  const avanzar = async (rec: Rec<any>) => { const idx = ETAPAS_POSTULANTE.indexOf(rec.value.etapa); if (idx < 0 || idx >= ETAPAS_POSTULANTE.length - 1) return; const next = { ...rec.value, etapa: ETAPAS_POSTULANTE[idx + 1] }; try { await apiFetch("records.replace", { collection: "postulantes", id: rec.id, value: next }); await load(); } catch {} };
  const del = async (id: string) => { try { await apiFetch("records.delete", { collection: "postulantes", id }); setConfirmId(null); await load(); } catch {} };
  const filtered = list.filter(({ value }) => !search.trim() || JSON.stringify(value).toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="w-full max-w-[1440px] mx-auto space-y-4">
      <div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden">
        <div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#0F4C4C] to-[#2E7D4A] text-white flex flex-col sm:flex-row justify-between gap-4"><div><h2 className="font-black text-[22px] flex items-center gap-2.5"><UserPlus className="w-6 h-6 text-[#C9A227]" /> POSTULANTES · ASPIRANTES / CADETES</h2><p className="text-white/80 text-[12px] mt-1 font-semibold">Etapas: Postuló → Papeles → Examen → Entrevista → Juramento. Barra de progreso y documentos con check por postulante. Compañía con {vols.length} voluntarios.</p></div><div className="flex flex-wrap gap-2"><BackupButton /><button onClick={() => { setForm({ nombre: "", rut: "", tipo: "Aspirante", etapa: "Postuló", estado: "En proceso", fecha: new Date().toISOString().slice(0, 10), observaciones: "", documentos_check: {}, documentos: "" }); setShowModal(true); }} className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#C9A227] text-black font-black text-[13px]"><Plus className="w-4 h-4" /> AGREGAR POSTULANTE</button></div></div>
        <div className="px-5 sm:px-7 py-4 bg-[#FBF8F1] border-b border-[#E8E0D3] flex gap-3"><div className="relative flex-1 max-w-[360px]"><Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar postulante…" className="w-full pl-9 pr-3 py-2 rounded-full border bg-white text-[12px] font-semibold outline-none" /></div><span className="ml-auto text-[11px] font-bold text-[#6A6A6A]">{filtered.length} / {list.length}</span></div>
        {msg && <p role="status" className="mx-5 sm:mx-7 my-3 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{msg}</p>}
        <div className="p-5 sm:p-6 grid md:grid-cols-2 gap-4">
          {loading ? <p className="text-[13px] font-bold text-[#6A6A6A]">Cargando postulantes…</p> : filtered.length === 0 ? <p className="text-[13px] font-bold text-[#6A6A6A]">Sin postulantes. Agrega el primero.</p> : filtered.map(({ id, value }) => (
            <article key={id} className="rounded-2xl border border-[#E8E0D3] bg-[#FBF8F1] p-4">
              <div className="flex items-start justify-between gap-2"><div className="min-w-0"><h3 className="font-black text-[15px] [overflow-wrap:anywhere]">{value.nombre}</h3><p className="text-[12px] text-[#6A6A6A] font-semibold">{value.tipo} · RUT {value.rut || "—"} · Postuló {formatFecha(value.fecha)}</p></div><span className="shrink-0 px-2.5 py-1 rounded-full bg-[#0F4C4C] text-white text-[10px] font-black">{value.estado}</span></div>
              <p className="mt-3 text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">ETAPA: {value.etapa} · {progreso(value)}%</p>
              <div className="mt-1.5 h-2.5 rounded-full bg-[#E8E0D3] overflow-hidden"><div className="h-full bg-[#2E7D4A] transition-all" style={{ width: `${progreso(value)}%` }} /></div>
              <div className="mt-2 flex flex-wrap gap-1">{ETAPAS_POSTULANTE.map((e, i) => <span key={e} className={`px-2 py-0.5 rounded-full text-[10px] font-black ${ETAPAS_POSTULANTE.indexOf(value.etapa) >= i ? "bg-[#2E7D4A] text-white" : "bg-white border text-[#6A6A6A]"}`}>{i + 1}. {e}</span>)}</div>
              <p className="mt-3 text-[11px] font-black tracking-[0.08em] text-[#0F4C4C]">DOCUMENTOS {docsCount(value)}/{DOCS_POSTULANTE.length}</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">{DOCS_POSTULANTE.map((d) => <span key={d.key} className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-bold border ${value.documentos_check?.[d.key] ? "bg-[#DCFCE7] text-[#166534] border-[#86EFAC]" : "bg-white text-[#6A6A6A] border-[#E8E0D3]"}`}>{value.documentos_check?.[d.key] ? <CheckCircle2 className="w-3 h-3" /> : <X className="w-3 h-3" />}{d.label}</span>)}</div>
              {value.observaciones && <p className="mt-2 text-[12px] text-[#4A4A4A] [overflow-wrap:anywhere]">{value.observaciones}</p>}
              <div className="mt-3 flex gap-2"><button onClick={() => avanzar({ id, value })} disabled={value.etapa === "Juramento"} className="px-3 py-2 rounded-full bg-[#0F4C4C] text-white font-black text-[11px] disabled:opacity-50">AVANZAR ETAPA →</button><button onClick={() => setConfirmId(id)} className="px-3 py-2 rounded-full bg-[#FEE2E2] text-[#991B1B] font-black text-[11px] flex items-center gap-1"><Trash2 className="w-3 h-3" /> ELIMINAR</button></div>
            </article>
          ))}
        </div>
      </div>
      {confirmId && <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4"><div className="bg-white rounded-2xl border p-5 max-w-[360px] w-full shadow"><p className="font-black text-[14px]">¿Eliminar este postulante?</p><div className="mt-4 flex justify-end gap-2"><button onClick={() => setConfirmId(null)} className="px-4 py-2 rounded-full bg-white border text-[12px] font-bold">CANCELAR</button><button onClick={() => del(confirmId)} className="px-4 py-2 rounded-full bg-[#A6192E] text-white text-[12px] font-black">ELIMINAR</button></div></div></div>}
      <ModalBase open={showModal} onClose={() => setShowModal(false)} title="NUEVO POSTULANTE">
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2">NOMBRE*<input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} placeholder="Nombre completo" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label>
          <label className="block text-[11px] font-black text-[#0F4C4C]">RUT<input value={form.rut} onChange={(e) => setForm({ ...form, rut: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label>
          <label className="block text-[11px] font-black text-[#0F4C4C]">TIPO<select value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none"><option>Aspirante</option><option>Cadete</option></select></label>
          <label className="block text-[11px] font-black text-[#0F4C4C]">ETAPA<select value={form.etapa} onChange={(e) => setForm({ ...form, etapa: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none">{ETAPAS_POSTULANTE.map((e) => <option key={e}>{e}</option>)}</select></label>
          <label className="block text-[11px] font-black text-[#0F4C4C]">ESTADO<select value={form.estado} onChange={(e) => setForm({ ...form, estado: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none"><option>En proceso</option><option>Aceptado</option><option>Rechazado</option><option>En espera</option></select></label>
          <label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2">FECHA POSTULACIÓN<input type="date" value={form.fecha} onChange={(e) => setForm({ ...form, fecha: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label>
          <div className="sm:col-span-2"><p className="text-[11px] font-black text-[#0F4C4C]">DOCUMENTOS · MARCA LOS ENTREGADOS</p><div className="mt-2 grid gap-2">{DOCS_POSTULANTE.map((d) => <label key={d.key} className="flex items-center gap-2 rounded-xl border bg-white px-3 py-2.5 text-[13px] font-semibold cursor-pointer"><input type="checkbox" checked={!!form.documentos_check?.[d.key]} onChange={(e) => setForm({ ...form, documentos_check: { ...form.documentos_check, [d.key]: e.target.checked } })} className="w-4 h-4 accent-[#0F4C4C]" />{d.label}</label>)}</div></div>
          <label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2">OBSERVACIONES<textarea value={form.observaciones} onChange={(e) => setForm({ ...form, observaciones: e.target.value })} rows={2} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-medium outline-none resize-none" /></label>
        </div>
        <div className="mt-6 flex justify-end gap-2"><button onClick={() => setShowModal(false)} className="px-4 py-2.5 rounded-full bg-white border text-[12px] font-bold">CANCELAR</button><button onClick={save} disabled={saving} className="px-6 py-2.5 rounded-full bg-[#0F4C4C] text-white font-black text-[12px] flex items-center gap-2 disabled:opacity-60">{saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />} GUARDAR POSTULANTE</button></div>
      </ModalBase>
    </div>
  );
}
function FelicitacionesView({ vols }: { vols: Vol[] }) {
  const [list, setList] = useState<Rec<any>[]>([]); const [loading, setLoading] = useState(true); const [showCarta, setShowCarta] = useState(false); const [saving, setSaving] = useState(false); const [msg, setMsg] = useState<string | null>(null); const [err, setErr] = useState<string | null>(null); const [confirmId, setConfirmId] = useState<string | null>(null);
  const [form, setForm] = useState<any>({ voluntario_nombre: "", voluntario_folio: "", rut: "", cargo: "", motivo: "Buena asistencia", detalle: "", fecha_hecho: new Date().toISOString().slice(0, 10), fecha_emision: new Date().toISOString().slice(0, 10), oficial_emite: OFICIALES_EMITEN[0] });
  const load = async () => { setLoading(true); try { const d = await apiFetch("records.list", { collection: "felicitaciones" }); setList(((d?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value }))); } catch {} finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const pick = (folio: string) => { const v = vols.find((x) => x.folio === folio); if (!v) return; setForm((f: any) => ({ ...f, voluntario_nombre: v.nombre, voluntario_folio: v.folio, rut: v.rut, cargo: v.cargo.trim() ? v.cargo : voluntarioLabel(v) })); };
  const save = async () => { if (!form.voluntario_nombre || !form.detalle) { setErr("Selecciona el voluntario y escribe el detalle de la felicitación."); return; } setSaving(true); setErr(null); setMsg(null); try { await apiFetch("records.create", { collection: "felicitaciones", value: form, idempotency_key: `fel-${form.voluntario_folio}-${Date.now()}` }); try { await apiFetch("records.create", { collection: "hoja_vida", value: { voluntario_folio: form.voluntario_folio, voluntario_nombre: form.voluntario_nombre, fecha: form.fecha_emision, categoria: "Felicitación", detalle: `${form.motivo}: ${form.detalle}` }, idempotency_key: `hv-fel-${form.voluntario_folio}-${Date.now()}` }); } catch {} setMsg(`Felicitación guardada para ${form.voluntario_nombre} y registrada en su hoja de vida.`); setShowCarta(true); await load(); } catch (e: any) { setErr(e.message || "No se pudo guardar."); } finally { setSaving(false); } };
  const del = async (id: string) => { try { await apiFetch("records.delete", { collection: "felicitaciones", id }); setConfirmId(null); await load(); } catch {} };
  const exportar = () => { exportCSV(`felicitaciones-${new Date().toISOString().slice(0, 10)}.csv`, list.map((r) => r.value), ["voluntario_nombre", "voluntario_folio", "rut", "cargo", "motivo", "detalle", "fecha_hecho", "fecha_emision", "oficial_emite"]); };
  return (
    <div className="w-full max-w-[1440px] mx-auto space-y-5">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-5 items-start">
        <section className="bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden">
          <div className="px-5 sm:px-6 py-5 bg-gradient-to-r from-[#0F4C4C] to-[#2E7D4A] text-white"><h2 className="font-black text-[20px] flex items-center gap-2.5"><HeartHandshake className="w-6 h-6 text-[#C9A227]" /> NUEVA FELICITACIÓN</h2><p className="text-white/80 text-[12px] mt-1 font-semibold">Constancia positiva por buena asistencia o desempeño. Queda guardada en la hoja de vida del voluntario.</p></div>
          <div className="p-5 sm:p-6 grid sm:grid-cols-2 gap-4">
            <label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2">VOLUNTARIO FELICITADO*<select value={form.voluntario_folio} onChange={(e) => pick(e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none"><option value="">Seleccione voluntario…</option>{vols.map((v) => <option key={v.folio} value={v.folio}>{v.nombre} ({v.folio})</option>)}</select></label>
            <label className="block text-[11px] font-black text-[#0F4C4C]">MOTIVO<select value={form.motivo} onChange={(e) => setForm({ ...form, motivo: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none">{["Buena asistencia", "Desempeño destacado", "Acto de servicio", "Apoyo a la Compañía", "Curso aprobado", "Otro"].map((m) => <option key={m}>{m}</option>)}</select></label>
            <label className="block text-[11px] font-black text-[#0F4C4C]">FECHA DEL HECHO<input type="date" value={form.fecha_hecho} onChange={(e) => setForm({ ...form, fecha_hecho: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label>
            <label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2">DETALLE*<textarea value={form.detalle} onChange={(e) => setForm({ ...form, detalle: e.target.value })} placeholder="Describe la buena asistencia o el desempeño reconocido…" rows={3} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-medium outline-none resize-none" /></label>
            <label className="block text-[11px] font-black text-[#0F4C4C]">FECHA DE EMISIÓN<input type="date" value={form.fecha_emision} onChange={(e) => setForm({ ...form, fecha_emision: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label>
            <label className="block text-[11px] font-black text-[#0F4C4C]">OFICIAL QUE EMITE<select value={form.oficial_emite} onChange={(e) => setForm({ ...form, oficial_emite: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none">{OFICIALES_EMITEN.map((o) => <option key={o}>{o}</option>)}</select></label>
          </div>
          {err && <p role="alert" className="mx-5 sm:mx-6 mb-4 p-3 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] text-[12px] font-bold">{err}</p>}
          {msg && <p role="status" className="mx-5 sm:mx-6 mb-4 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{msg}</p>}
          <div className="px-5 sm:px-6 pb-6 flex flex-wrap gap-2"><button onClick={() => { if (!form.voluntario_nombre || !form.detalle) { setErr("Selecciona el voluntario y escribe el detalle antes de generar la constancia."); return; } setErr(null); setShowCarta(true); }} className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F4C4C] text-white font-black text-[12px]"><Eye className="w-4 h-4" /> GENERAR CONSTANCIA</button><button onClick={save} disabled={saving} className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C9A227] text-black font-black text-[12px] disabled:opacity-60">{saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} GUARDAR FELICITACIÓN</button><button onClick={exportar} className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border font-black text-[12px]"><FileDown className="w-4 h-4" /> EXPORTAR EXCEL (CSV)</button><BackupButton className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0F4C4C] text-white font-black text-[12px]" /></div>
        </section>
        <section className="min-w-0">
          <p className="text-[11px] font-black tracking-[0.16em] text-[#0F4C4C] mb-3">VISTA PREVIA · CONSTANCIA POSITIVA</p>
          {showCarta ? (
            <article className="bg-white text-black rounded-[4px] border-[3px] border-[#C9A227] shadow overflow-hidden" style={{ outline: "2px solid #0F4C4C", outlineOffset: "-2px" }}>
              <div className="px-5 sm:px-9 pt-6 pb-4 text-center border-b-[3px] border-[#0F4C4C]"><p className="font-black tracking-[0.06em] text-[14px] sm:text-[17px] leading-tight" style={{ color: NAVY }}>CUERPO DE BOMBEROS DE TOMÉ</p><p className="font-black tracking-[0.06em] text-[12px] sm:text-[15px] leading-tight" style={{ color: NAVY }}>SEXTA COMPAÑÍA — MENQUE</p><p className="text-[11px] font-bold tracking-[0.14em] text-[#4A4A4A] mt-2">Fund. 20 de enero de 1959 · DISCIPLINA Y TRABAJO · TOMÉ</p></div>
              <div className="px-5 sm:px-9 py-6"><p className="text-[12px] font-bold text-[#4A4A4A]">Menque, {formatFecha(form.fecha_emision)}</p><h2 className="mt-5 text-center font-black text-[clamp(19px,4.5vw,28px)] leading-[1.05]" style={{ color: NAVY }}>CONSTANCIA DE FELICITACIÓN</h2><div className="mx-auto mt-3 h-[3px] w-24 bg-[#C9A227]" /><p className="mt-6 text-[13px] sm:text-[14px] leading-[1.7]">Se deja constancia que <b>{form.voluntario_nombre || "—"}</b>, {form.cargo || "voluntario(a)"}, RUT {form.rut || "—"}, es felicitado(a) por <b>{form.motivo}</b>.</p><p className="mt-3 text-[13px] sm:text-[14px] leading-[1.7]">{form.detalle || "—"}</p><p className="mt-3 text-[13px] sm:text-[14px] leading-[1.7]">Hecho ocurrido el <b>{formatFecha(form.fecha_hecho)}</b>. Esta constancia queda registrada en la hoja de vida del voluntario(a) como antecedente positivo.</p><p className="mt-3 text-[12px] text-[#4A4A4A]">Emitida por: <b className="text-black">{form.oficial_emite}</b>.</p>
              <div className="mt-8 grid grid-cols-2 gap-4"><div className="text-center"><p className="font-bold italic text-[13px]">Guillermo Retamal Vergara</p><div className="h-px bg-black mt-2 mb-1.5" /><p className="text-[10px] font-black tracking-[0.12em]">DIRECTOR</p></div><div className="text-center"><p className="font-bold italic text-[13px]">Fredy Wladimir Flores Sandoval</p><div className="h-px bg-black mt-2 mb-1.5" /><p className="text-[10px] font-black tracking-[0.12em]">CAPITÁN</p></div></div></div>
            </article>
          ) : <div className="bg-white/70 border border-dashed border-[#0F4C4C]/30 rounded-[16px] p-8 text-center"><HeartHandshake className="w-8 h-8 mx-auto text-[#0F4C4C]" /><p className="mt-3 text-[13px] font-bold text-[#4A4A4A]">La constancia aparecerá aquí al presionar Generar constancia.</p></div>}
          <div className="mt-4"><WhatsappPanel modulo="felicitaciones" titulo={`Felicitación · ${form.voluntario_nombre || "voluntario"}`} texto={`FELICITACIÓN — SEXTA COMPAÑÍA MENQUE\n${form.voluntario_nombre || "Voluntario(a)"} es felicitado(a) por ${form.motivo}.\nDetalle: ${form.detalle || "—"}\nFecha del hecho: ${formatFecha(form.fecha_hecho)}.\nGracias por su compromiso con la Compañía.`} destinatariosDefault={form.voluntario_nombre || ""} /></div>
        </section>
      </div>
      <section className="bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden"><div className="px-5 sm:px-7 py-4 bg-[#0F4C4C] text-white flex justify-between gap-3"><h2 className="font-black text-[16px]">HISTORIAL DE FELICITACIONES ({list.length})</h2></div><div className="overflow-x-auto"><table className="w-full text-left min-w-[820px] text-[13px]"><thead><tr className="bg-[#0F4C4C]/5 text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]"><th className="px-4 py-3">EMISIÓN</th><th className="px-4 py-3">VOLUNTARIO</th><th className="px-4 py-3">MOTIVO</th><th className="px-4 py-3">DETALLE</th><th className="px-4 py-3 text-right">ACC</th></tr></thead><tbody>{list.map(({ id, value }) => <tr key={id} className="border-b border-[#E8E0D3]/70"><td className="px-4 py-3 font-bold mono">{formatFecha(value.fecha_emision)}</td><td className="px-4 py-3 font-semibold [overflow-wrap:anywhere]">{value.voluntario_nombre}<span className="block text-[11px] text-[#6A6A6A]">{value.voluntario_folio}</span></td><td className="px-4 py-3"><span className="px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#166534] font-black text-[11px]">{value.motivo}</span></td><td className="px-4 py-3 [overflow-wrap:anywhere] max-w-[260px]">{value.detalle}</td><td className="px-4 py-3 text-right"><button onClick={() => setConfirmId(id)} className="w-8 h-8 rounded-full bg-[#FEE2E2] text-[#991B1B] inline-flex items-center justify-center"><Trash2 className="w-4 h-4" /></button></td></tr>)}{!list.length && !loading && <tr><td colSpan={5} className="px-4 py-8 text-center text-[#6A6A6A] font-bold">Sin felicitaciones. Crea la primera.</td></tr>}</tbody></table></div></section>
      {confirmId && <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4"><div className="bg-white rounded-2xl border p-5 max-w-[360px] w-full shadow"><p className="font-black text-[14px]">¿Eliminar esta felicitación?</p><div className="mt-4 flex justify-end gap-2"><button onClick={() => setConfirmId(null)} className="px-4 py-2 rounded-full bg-white border text-[12px] font-bold">CANCELAR</button><button onClick={() => del(confirmId)} className="px-4 py-2 rounded-full bg-[#A6192E] text-white text-[12px] font-black">ELIMINAR</button></div></div></div>}
    </div>
  );
}
// ----- BANCO DE FOTOS DE EMERGENCIAS -----
// Las fotos no se suben ni se guardan como archivos: el registro guarda emergencia,
// fecha, sector, carro, descripción y autor, y la marca para informe o redes.
// La subida de fotos aún no está disponible.
type FotoEmergencia = {
  emergencia: string; fecha: string; sector: string; carro: string;
  descripcion: string; autor_folio: string; autor_nombre: string;
  para_informe: boolean; para_redes: boolean; foto_disponible: boolean;
};
function BancoFotosView({ vols }: { vols: Vol[] }) {
  const [list, setList] = useState<Rec<FotoEmergencia>[]>([]);
  const [emergencias, setEmergencias] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [fFecha, setFFecha] = useState("");
  const [fSector, setFSector] = useState("todos");
  const [fCarro, setFCarro] = useState("todos");
  const [fClave, setFClave] = useState("todos");
  const [form, setForm] = useState<FotoEmergencia>({ emergencia: "", fecha: new Date().toISOString().slice(0, 10), sector: "", carro: "B-6", descripcion: "", autor_folio: vols[0]?.folio || "", autor_nombre: vols[0]?.nombre || "", para_informe: false, para_redes: false, foto_disponible: false });
  const [emergenciaSel, setEmergenciaSel] = useState("");
  const [emergenciaLibre, setEmergenciaLibre] = useState("");
  const load = async () => {
    setLoading(true);
    try {
      const [f, e] = await Promise.all([apiFetch("records.list", { collection: "fotos_emergencias" }), apiFetch("records.list", { collection: "registro_emergencias" }).catch(() => ({ records: [] }))]);
      setList(((f?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value as FotoEmergencia, created_at: r.created_at })));
      setEmergencias(((e?.records || []) as any[]).map((r: any) => r.value));
    } catch {} finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);
  const sectores = useMemo(() => [...new Set(list.map((r) => String(r.value?.sector || "")))].filter(Boolean).sort(), [list]);
  const claves = useMemo(() => [...new Set(list.map((r) => String(r.value?.emergencia || "")))].filter(Boolean).sort(), [list]);
  const filtered = useMemo(() => list.filter(({ value }) => {
    if (fFecha && String(value.fecha || "") !== fFecha) return false;
    if (fSector !== "todos" && String(value.sector || "") !== fSector) return false;
    if (fCarro !== "todos" && String(value.carro || "") !== fCarro) return false;
    if (fClave !== "todos" && String(value.emergencia || "") !== fClave) return false;
    return true;
  }).sort((a, b) => String(b.value.fecha || "").localeCompare(String(a.value.fecha || ""))), [list, fFecha, fSector, fCarro, fClave]);
  const grouped = useMemo(() => { const m = new Map<string, Rec<FotoEmergencia>[]>(); filtered.forEach((r) => { const k = String(r.value?.emergencia || "Sin emergencia"); m.set(k, [...(m.get(k) || []), r]); }); return [...m.entries()]; }, [filtered]);
  const nInforme = list.filter((r) => r.value?.para_informe).length;
  const nRedes = list.filter((r) => r.value?.para_redes).length;
  const pickEmergencia = (sel: string) => {
    setEmergenciaSel(sel);
    if (!sel) return;
    const em: any = emergencias[Number(sel)];
    if (em) setForm((f) => ({ ...f, emergencia: `${em.clave || ""} · ${em.sector || ""} · ${formatFecha(em.fecha || "")}`.trim(), fecha: em.fecha || f.fecha, sector: em.sector || f.sector, carro: em.carro || f.carro }));
  };
  const save = async () => {
    const emergencia = emergenciaLibre.trim() || form.emergencia.trim();
    if (!emergencia || !form.fecha || !form.sector.trim() || !form.descripcion.trim() || !form.autor_nombre.trim()) { setErr("Emergencia, fecha, sector, descripción corta y autor son obligatorios."); return; }
    setSaving(true); setErr(null); setMsg(null);
    try {
      await apiFetch("records.create", { collection: "fotos_emergencias", value: { ...form, emergencia, sector: form.sector.trim(), descripcion: form.descripcion.trim(), foto_disponible: false }, idempotency_key: `foto-${Date.now()}` });
      setShowModal(false); setEmergenciaSel(""); setEmergenciaLibre("");
      setForm((f) => ({ ...f, descripcion: "", emergencia: "" }));
      setMsg(`Registro guardado: ${emergencia}. La foto se asociará cuando la subida esté disponible.`);
      await load();
    } catch (e: any) { setErr(e.message || "No se pudo guardar."); } finally { setSaving(false); }
  };
  const toggleMarca = async (rec: Rec<FotoEmergencia>, key: "para_informe" | "para_redes") => {
    try { await apiFetch("records.replace", { collection: "fotos_emergencias", id: rec.id, value: { ...rec.value, [key]: !rec.value[key] } }); await load(); } catch {}
  };
  const del = async (id: string) => { try { await apiFetch("records.delete", { collection: "fotos_emergencias", id }); setConfirmId(null); await load(); } catch {} };
  return (
    <div className="w-full max-w-[1440px] mx-auto space-y-4">
      <div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden">
        <div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#0F4C4C] to-[#2E7D4A] text-white flex flex-col sm:flex-row justify-between gap-4">
          <div><h2 className="font-black text-[22px] flex items-center gap-2.5"><span aria-hidden="true" className="text-[26px] leading-none">📸</span> BANCO DE FOTOS EMERGENCIAS</h2><p className="text-white/80 text-[12px] mt-1 font-semibold">Fotos agrupadas por emergencia · {list.length} registros · {nInforme} marcadas para informe · {nRedes} marcadas para redes</p></div>
          <div className="flex flex-wrap gap-2"><button onClick={() => exportModuleJson(`fotos-emergencias-${new Date().toISOString().slice(0, 10)}.json`, filtered.map((r) => r.value))} className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 border border-white/20 text-white font-black text-[12px]"><FileDown className="w-4 h-4" /> EXPORTAR JSON</button><button onClick={() => exportCSV(`fotos-emergencias-${new Date().toISOString().slice(0, 10)}.csv`, filtered.map((r) => r.value), ["emergencia", "fecha", "sector", "carro", "descripcion", "autor_nombre", "para_informe", "para_redes"])} className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 border border-white/20 text-white font-black text-[12px]"><FileDown className="w-4 h-4" /> EXPORTAR EXCEL (CSV)</button><BackupButton /><button onClick={() => setShowModal(true)} className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#C9A227] text-black font-black text-[13px]"><Plus className="w-4 h-4" /> AGREGAR REGISTRO</button></div>
        </div>
        <div className="px-5 sm:px-7 py-4 bg-[#FBF8F1] border-b border-[#E8E0D3] flex flex-wrap items-center gap-3">
          <label className="text-[11px] font-black text-[#0F4C4C]">FECHA<input type="date" value={fFecha} onChange={(e) => setFFecha(e.target.value)} className="ml-2 px-3 py-2 rounded-full border bg-white text-[12px] font-bold outline-none" /></label>
          <select value={fSector} onChange={(e) => setFSector(e.target.value)} className="px-3 py-2 rounded-full border bg-white text-[12px] font-bold outline-none"><option value="todos">Sector: todos</option>{sectores.map((s) => <option key={s}>{s}</option>)}</select>
          <select value={fCarro} onChange={(e) => setFCarro(e.target.value)} className="px-3 py-2 rounded-full border bg-white text-[12px] font-bold outline-none"><option value="todos">Carro: todos</option>{CARROS.map((c) => <option key={c}>{c}</option>)}</select>
          <select value={fClave} onChange={(e) => setFClave(e.target.value)} className="px-3 py-2 rounded-full border bg-white text-[12px] font-bold outline-none"><option value="todos">Emergencia / clave: todas</option>{claves.map((c) => <option key={c}>{c}</option>)}</select>
          {(fFecha || fSector !== "todos" || fCarro !== "todos" || fClave !== "todos") && <button onClick={() => { setFFecha(""); setFSector("todos"); setFCarro("todos"); setFClave("todos"); }} className="text-[11px] font-black text-[#A6192E]">LIMPIAR FILTROS</button>}
          <span className="ml-auto text-[11px] font-bold text-[#6A6A6A]">{filtered.length} / {list.length}</span>
        </div>
        {msg && <p role="status" className="mx-5 sm:mx-7 my-3 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{msg}</p>}
        {err && <p role="alert" className="mx-5 sm:mx-7 my-3 p-3 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] text-[12px] font-bold">{err}</p>}
        <div className="p-5 sm:p-6">
          {loading ? <p className="text-center text-[13px] font-bold text-[#6A6A6A] flex items-center justify-center gap-2"><Loader2 className="w-5 h-5 animate-spin text-[#0F4C4C]" /> Cargando banco de fotos…</p>
          : grouped.length === 0 ? <p className="text-center text-[13px] font-bold text-[#6A6A6A]">Sin registros para este filtro. Agrega el primer registro de foto.</p>
          : <div className="space-y-6">{grouped.map(([emergencia, items]) => (
            <section key={emergencia}>
              <div className="flex flex-wrap items-center gap-2 mb-3"><h3 className="font-black text-[15px] text-[#0A2A5E] [overflow-wrap:anywhere]">{emergencia}</h3><span className="px-2.5 py-1 rounded-full bg-[#0F4C4C] text-white text-[11px] font-black">{items.length} foto(s)</span></div>
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">{items.map(({ id, value }) => (
                <article key={id} className="rounded-[18px] border-2 border-[#E8E0D3] bg-[#FBF8F1] overflow-hidden shadow-sm">
                  <div className="aspect-[16/10] bg-[#0F4C4C]/10 flex flex-col items-center justify-center gap-2 p-4 text-center"><Camera className="w-10 h-10 text-[#0F4C4C]" /><p className="text-[12px] font-black text-[#0F4C4C]">Foto no disponible</p><p className="text-[11px] font-semibold text-[#6A6A6A] leading-snug">La subida de fotos aún no está disponible. Este registro guarda los datos de la foto.</p></div>
                  <div className="p-4">
                    <p className="text-[13px] font-bold leading-snug [overflow-wrap:anywhere]">{value.descripcion || "—"}</p>
                    <p className="mt-2 text-[12px] font-semibold text-[#4A4A4A] flex flex-wrap gap-x-3 gap-y-1"><span className="inline-flex items-center gap-1"><CalendarDays className="w-3.5 h-3.5" />{formatFecha(value.fecha)}</span><span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{value.sector}</span><span className="inline-flex items-center gap-1"><Truck className="w-3.5 h-3.5" />{value.carro}</span></p>
                    <p className="mt-1 text-[12px] text-[#6A6A6A]">Autor: <b className="text-black">{value.autor_nombre || "—"}</b></p>
                    <div className="mt-3 flex flex-wrap gap-1.5">{value.para_informe && <span className="px-2.5 py-1 rounded-full bg-[#C9A227] text-black text-[10px] font-black">SELECCIONADA PARA INFORME</span>}{value.para_redes && <span className="px-2.5 py-1 rounded-full bg-[#2E7D4A] text-white text-[10px] font-black">SELECCIONADA PARA REDES</span>}</div>
                    <div className="mt-3 flex flex-wrap gap-2"><button onClick={() => toggleMarca({ id, value }, "para_informe")} className={`px-3 py-2 rounded-full text-[11px] font-black border ${value.para_informe ? "bg-[#C9A227] text-black border-[#C9A227]" : "bg-white border-[#E8E0D3] text-[#0F4C4C]"}`}>{value.para_informe ? "✓ PARA INFORME" : "USAR PARA INFORME"}</button><button onClick={() => toggleMarca({ id, value }, "para_redes")} className={`px-3 py-2 rounded-full text-[11px] font-black border ${value.para_redes ? "bg-[#2E7D4A] text-white border-[#2E7D4A]" : "bg-white border-[#E8E0D3] text-[#0F4C4C]"}`}>{value.para_redes ? "✓ PARA REDES" : "USAR PARA REDES"}</button><button onClick={() => setConfirmId(id)} aria-label="Eliminar registro de foto" className="ml-auto w-8 h-8 rounded-full bg-[#FEE2E2] text-[#991B1B] flex items-center justify-center"><Trash2 className="w-4 h-4" /></button></div>
                  </div>
                </article>
              ))}</div>
            </section>
          ))}</div>}
        </div>
      </div>
      {confirmId && <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4"><div className="bg-white rounded-2xl border p-5 max-w-[360px] w-full shadow"><p className="font-black text-[14px]">¿Eliminar este registro de foto?</p><p className="text-[12px] text-[#6A6A6A] mt-1">Se eliminará del banco de fotos.</p><div className="mt-4 flex justify-end gap-2"><button onClick={() => setConfirmId(null)} className="px-4 py-2 rounded-full bg-white border text-[12px] font-bold">CANCELAR</button><button onClick={() => del(confirmId)} className="px-4 py-2 rounded-full bg-[#A6192E] text-white text-[12px] font-black">ELIMINAR</button></div></div></div>}
      <ModalBase open={showModal} onClose={() => setShowModal(false)} title="NUEVO REGISTRO · BANCO DE FOTOS">
        <p className="mb-4 p-3 rounded-xl bg-[#FEF9C3] border border-[#FDE047] text-[#854D0E] text-[12px] font-bold">La subida de fotos aún no está disponible. Este formulario guarda emergencia, fecha, sector, carro, descripción y autor; la foto se asociará cuando la subida esté disponible.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2">EMERGENCIA · SELECCIONAR DE REGISTRO EMERGENCIAS<select value={emergenciaSel} onChange={(e) => pickEmergencia(e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none"><option value="">Sin seleccionar…</option>{emergencias.map((em: any, i: number) => <option key={i} value={String(i)}>{em.clave || "Emergencia"} · {em.sector || ""} · {formatFecha(em.fecha || "")}</option>)}</select></label>
          <label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2">O ESCRIBIR CLAVE / EMERGENCIA<input value={emergenciaLibre} onChange={(e) => setEmergenciaLibre(e.target.value)} placeholder="Ej. 10-0 Incendio Forestal Menque" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label>
          <label className="block text-[11px] font-black text-[#0F4C4C]">FECHA*<input type="date" value={form.fecha} onChange={(e) => setForm({ ...form, fecha: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label>
          <label className="block text-[11px] font-black text-[#0F4C4C]">SECTOR*<input value={form.sector} onChange={(e) => setForm({ ...form, sector: e.target.value })} placeholder="Sector o dirección" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label>
          <label className="block text-[11px] font-black text-[#0F4C4C]">CARRO<select value={form.carro} onChange={(e) => setForm({ ...form, carro: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none">{CARROS.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label className="block text-[11px] font-black text-[#0F4C4C]">AUTOR FOTO · VOLUNTARIO<select value={form.autor_folio} onChange={(e) => { const v = vols.find((x) => x.folio === e.target.value); setForm({ ...form, autor_folio: e.target.value, autor_nombre: v?.nombre || "" }); }} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none"><option value="">Seleccione voluntario…</option>{vols.map((v) => <option key={v.folio} value={v.folio}>{v.nombre} ({v.folio})</option>)}</select></label>
          <label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2">DESCRIPCIÓN CORTA*<textarea value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} rows={2} placeholder="Qué muestra la foto…" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-medium outline-none resize-none" /></label>
          <label className="flex items-center gap-2 text-[12px] font-black text-[#0F4C4C]"><input type="checkbox" checked={form.para_informe} onChange={(e) => setForm({ ...form, para_informe: e.target.checked })} className="w-4 h-4" /> Marcar para informe</label>
          <label className="flex items-center gap-2 text-[12px] font-black text-[#0F4C4C]"><input type="checkbox" checked={form.para_redes} onChange={(e) => setForm({ ...form, para_redes: e.target.checked })} className="w-4 h-4" /> Marcar para redes</label>
        </div>
        {err && <p role="alert" className="mt-4 p-3 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] text-[12px] font-bold">{err}</p>}
        <div className="mt-6 flex justify-end gap-2"><button onClick={() => setShowModal(false)} className="px-4 py-2.5 rounded-full bg-white border text-[12px] font-bold">CANCELAR</button><button onClick={save} disabled={saving} className="px-6 py-2.5 rounded-full bg-[#0F4C4C] text-white font-black text-[12px] flex items-center gap-2 disabled:opacity-60">{saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />} GUARDAR REGISTRO</button></div>
      </ModalBase>
    </div>
  );
}

// ----- VOTACIÓN DE COMPAÑÍA -----
type Votacion = { titulo: string; tema: string; descripcion: string; fecha_reunion: string; opciones: string[]; habilitados: string[]; estado: "Abierta" | "Cerrada"; resultado?: { conteo: Record<string, number>; total: number; ganadora: string; fecha_cierre: string; asistentes: string[] } | null };
type Voto = { votacion_id: string; voluntario_folio: string; voluntario_nombre: string; opcion: string; fecha_hora: string };
function VotacionView({ vols }: { vols: Vol[] }) {
  const [votaciones, setVotaciones] = useState<Rec<Votacion>[]>([]);
  const [votos, setVotos] = useState<Rec<Voto>[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [confirmCloseId, setConfirmCloseId] = useState<string | null>(null);
  const [confirmDelId, setConfirmDelId] = useState<string | null>(null);
  const [searchHab, setSearchHab] = useState("");
  const [voteFolio, setVoteFolio] = useState("");
  const [voteOpcion, setVoteOpcion] = useState("");
  const [voting, setVoting] = useState(false);
  const [form, setForm] = useState<{ titulo: string; tema: string; descripcion: string; fecha_reunion: string; opciones: string[]; habilitados: string[] }>({ titulo: "", tema: "", descripcion: "", fecha_reunion: new Date().toISOString().slice(0, 10), opciones: ["Apruebo", "Rechazo", "Abstención"], habilitados: vols.map((v) => v.folio) });
  const load = async () => {
    setLoading(true);
    try {
      const [v, vt] = await Promise.all([apiFetch("records.list", { collection: "votaciones_compania" }), apiFetch("records.list", { collection: "votos_compania" })]);
      setVotaciones(((v?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value as Votacion, created_at: r.created_at })));
      setVotos(((vt?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value as Voto, created_at: r.created_at })));
    } catch {} finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);
  const selected = votaciones.find((r) => r.id === selectedId) || null;
  const votesSel = useMemo(() => votos.filter((r) => r.value?.votacion_id === selectedId).sort((a, b) => String(b.value.fecha_hora || "").localeCompare(String(a.value.fecha_hora || ""))), [votos, selectedId]);
  const habilitadosSel = selected ? (selected.value.habilitados?.length ? selected.value.habilitados : vols.map((v) => v.folio)) : [];
  const yaVotaron = new Set(votesSel.map((r) => r.value.voluntario_folio));
  const pendientes = habilitadosSel.filter((f) => !yaVotaron.has(f));
  const conteo = useMemo(() => { const c: Record<string, number> = {}; (selected?.value.opciones || []).forEach((o) => { c[o] = 0; }); votesSel.forEach((r) => { const o = r.value.opcion; c[o] = (c[o] || 0) + 1; }); return c; }, [votesSel, selected]);
  const totalVotos = votesSel.length;
  const totalHab = habilitadosSel.length;
  const ganadora = Object.entries(conteo).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";
  const createVotacion = async () => {
    const opciones = form.opciones.map((o) => o.trim()).filter(Boolean);
    const unicas = [...new Set(opciones)];
    if (!form.titulo.trim() || !form.fecha_reunion || unicas.length < 2) { setErr("Título, fecha de reunión y al menos 2 opciones distintas son obligatorios."); return; }
    if (!form.habilitados.length) { setErr("Selecciona al menos un voluntario habilitado para votar."); return; }
    setSaving(true); setErr(null); setMsg(null);
    try {
      const data = await apiFetch("records.create", { collection: "votaciones_compania", value: { titulo: form.titulo.trim(), tema: form.tema.trim(), descripcion: form.descripcion.trim(), fecha_reunion: form.fecha_reunion, opciones: unicas, habilitados: form.habilitados, estado: "Abierta", resultado: null }, idempotency_key: `vot-${Date.now()}` });
      setShowModal(false);
      setForm({ titulo: "", tema: "", descripcion: "", fecha_reunion: new Date().toISOString().slice(0, 10), opciones: ["Apruebo", "Rechazo", "Abstención"], habilitados: vols.map((v) => v.folio) });
      setMsg("Votación creada y abierta.");
      if ((data as any)?.id) setSelectedId((data as any).id);
      await load();
    } catch (e: any) { setErr(e.message || "No se pudo crear la votación."); } finally { setSaving(false); }
  };
  const votar = async () => {
    if (!selected || selected.value.estado !== "Abierta") { setErr("Selecciona una votación abierta."); return; }
    const vol = vols.find((v) => v.folio === voteFolio);
    if (!vol || !voteOpcion) { setErr("Selecciona el voluntario y la opción."); return; }
    if (!habilitadosSel.includes(voteFolio)) { setErr("Ese voluntario no está habilitado en esta votación."); return; }
    if (yaVotaron.has(voteFolio)) { setErr(`${vol.nombre} ya votó en esta votación. Cada voluntario puede votar una sola vez.`); return; }
    setVoting(true); setErr(null); setMsg(null);
    try {
      await apiFetch("records.create", { collection: "votos_compania", value: { votacion_id: selected.id, voluntario_folio: vol.folio, voluntario_nombre: vol.nombre, opcion: voteOpcion, fecha_hora: new Date().toISOString() }, idempotency_key: `voto-${selected.id}-${vol.folio}` });
      setMsg(`Voto registrado: ${vol.nombre} · ${voteOpcion}.`);
      setVoteFolio(""); setVoteOpcion("");
      await load();
    } catch (e: any) { setErr(e.message || "No se pudo registrar el voto."); } finally { setVoting(false); }
  };
  const cerrar = async (rec: Rec<Votacion>) => {
    const votes = votos.filter((r) => r.value?.votacion_id === rec.id);
    const c: Record<string, number> = {}; (rec.value.opciones || []).forEach((o) => { c[o] = 0; }); votes.forEach((r) => { c[r.value.opcion] = (c[r.value.opcion] || 0) + 1; });
    const win = Object.entries(c).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";
    const asistentes = votes.map((r) => `${r.value.voluntario_nombre} (${r.value.voluntario_folio}) · ${r.value.opcion}`);
    const hab = rec.value.habilitados?.length ? rec.value.habilitados : vols.map((v) => v.folio);
    const acta = `ACTA AUTOMÁTICA DE VOTACIÓN — SEXTA COMPAÑÍA MENQUE\nVotación: ${rec.value.titulo}\nTema: ${rec.value.tema || "—"}\nDescripción: ${rec.value.descripcion || "—"}\nFecha de reunión: ${formatFecha(rec.value.fecha_reunion)}\nFecha de cierre: ${formatFecha(new Date().toISOString().slice(0, 10))}\nResultado: ${win} con ${c[win] || 0} voto(s) de ${votes.length} votante(s) / ${hab.length} habilitado(s).\nConteo por opción: ${(rec.value.opciones || []).map((o) => `${o}: ${c[o] || 0}`).join(" · ")}\nAsistentes que votaron (${votes.length}): ${asistentes.join("; ") || "—"}\nAcuerdo: se deja constancia del resultado anterior como acuerdo de la reunión.`;
    setSaving(true); setErr(null);
    try {
      await apiFetch("records.replace", { collection: "votaciones_compania", id: rec.id, value: { ...rec.value, estado: "Cerrada", resultado: { conteo: c, total: votes.length, ganadora: win, fecha_cierre: new Date().toISOString().slice(0, 10), asistentes } } });
      await apiFetch("records.create", { collection: "actas_reunion", value: { fecha: rec.value.fecha_reunion, tipo: "Extraordinaria", asistencia: asistentes.join(", "), acuerdos: acta, firmas: "Director / Secretario / Capitán", firma_acta: null }, idempotency_key: `acta-vot-${rec.id}` });
      setConfirmCloseId(null);
      setMsg(`Votación cerrada. Resultado: ${win}. El acta automática quedó guardada en Actas.`);
      await load();
    } catch (e: any) { setErr(e.message || "No se pudo cerrar la votación."); } finally { setSaving(false); }
  };
  const delVotacion = async (id: string) => { try { await apiFetch("records.delete", { collection: "votaciones_compania", id }); if (selectedId === id) setSelectedId(null); setConfirmDelId(null); await load(); } catch {} };
  const habFiltrados = vols.filter((v) => !searchHab.trim() || v.nombre.toLowerCase().includes(searchHab.toLowerCase()) || v.folio.toLowerCase().includes(searchHab.toLowerCase()));
  return (
    <div className="w-full max-w-[1440px] mx-auto space-y-4">
      <div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden">
        <div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#0F4C4C] to-[#2E7D4A] text-white flex flex-col sm:flex-row justify-between gap-4">
          <div><h2 className="font-black text-[22px] flex items-center gap-2.5"><span aria-hidden="true" className="text-[26px] leading-none">🗳️</span> VOTACIÓN COMPAÑÍA</h2><p className="text-white/80 text-[12px] mt-1 font-semibold">Un voto por voluntario · Resultados en vivo · Al cerrar se genera el acta en Actas · {votaciones.length} votaciones</p></div>
          <div className="flex flex-wrap gap-2"><button onClick={() => exportModuleJson(`votaciones-${new Date().toISOString().slice(0, 10)}.json`, votaciones.map((r) => r.value))} className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 border border-white/20 text-white font-black text-[12px]"><FileDown className="w-4 h-4" /> EXPORTAR JSON</button><BackupButton /><button onClick={() => setShowModal(true)} className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#C9A227] text-black font-black text-[13px]"><Plus className="w-4 h-4" /> CREAR VOTACIÓN</button></div>
        </div>
        {msg && <p role="status" className="mx-5 sm:mx-7 my-3 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{msg}</p>}
        {err && <p role="alert" className="mx-5 sm:mx-7 my-3 p-3 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] text-[12px] font-bold">{err}</p>}
        <div className="p-5 sm:p-6 grid lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] gap-5 items-start">
          <section>
            <h3 className="font-black text-[14px] text-[#0A2A5E]">VOTACIONES · HISTORIAL</h3>
            {loading ? <p className="mt-3 text-[12px] font-bold text-[#6A6A6A] flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin text-[#0F4C4C]" /> Cargando votaciones…</p>
            : votaciones.length === 0 ? <p className="mt-3 text-[13px] font-bold text-[#6A6A6A]">Sin votaciones. Crea la primera.</p>
            : <ul className="mt-3 space-y-2">{[...votaciones].sort((a, b) => String(b.value.fecha_reunion || "").localeCompare(String(a.value.fecha_reunion || ""))).map((r) => {
              const vv = votos.filter((x) => x.value?.votacion_id === r.id);
              const hab = r.value.habilitados?.length ? r.value.habilitados.length : vols.length;
              return (<li key={r.id}><button onClick={() => setSelectedId(r.id)} className={`w-full text-left rounded-xl border p-3 ${selectedId === r.id ? "border-[#C9A227] bg-[#C9A227]/10 ring-2 ring-[#C9A227]/40" : "border-[#E8E0D3] bg-[#FBF8F1] hover:border-[#C9A227]/50"}`}><span className="flex items-center justify-between gap-2"><span className="font-black text-[13px] [overflow-wrap:anywhere]">{r.value.titulo}</span><span className={`shrink-0 px-2.5 py-1 rounded-full text-[10px] font-black ${r.value.estado === "Abierta" ? "bg-[#DCFCE7] text-[#166534]" : "bg-[#E8E0D3] text-[#4A4A4A]"}`}>{r.value.estado === "Abierta" ? "ABIERTA" : "CERRADA"}</span></span><span className="block mt-1 text-[12px] text-[#6A6A6A]">{formatFecha(r.value.fecha_reunion)} · {r.value.tema || "—"}</span><span className="block mt-1 text-[12px] font-bold text-[#0F4C4C]">{r.value.estado === "Cerrada" && r.value.resultado ? `Resultado final: ${r.value.resultado.ganadora} · ${r.value.resultado.total}/${hab} votaron` : `${vv.length}/${hab} votaron`}</span></button></li>);
            })}</ul>}
          </section>
          <section className="min-w-0">
            {!selected ? <div className="rounded-2xl border border-dashed border-[#0F4C4C]/30 bg-[#FBF8F1] p-8 text-center"><Vote className="w-8 h-8 mx-auto text-[#0F4C4C]" /><p className="mt-3 text-[13px] font-bold text-[#4A4A4A]">Selecciona una votación del historial para votar y ver resultados en vivo.</p></div>
            : <div>
              <div className="flex flex-wrap items-start justify-between gap-3"><div className="min-w-0"><h3 className="font-black text-[18px] text-[#0A2A5E] leading-tight [overflow-wrap:anywhere]">{selected.value.titulo}</h3><p className="text-[12px] text-[#6A6A6A] mt-1">Tema: {selected.value.tema || "—"} · Reunión: {formatFecha(selected.value.fecha_reunion)} · Estado: <b>{selected.value.estado}</b></p><p className="text-[13px] text-[#4A4A4A] mt-1 [overflow-wrap:anywhere]">{selected.value.descripcion || "—"}</p></div><button onClick={() => setConfirmDelId(selected.id)} className="w-8 h-8 shrink-0 rounded-full bg-[#FEE2E2] text-[#991B1B] flex items-center justify-center"><Trash2 className="w-4 h-4" /></button></div>
              <div className="mt-4 rounded-2xl border border-[#E8E0D3] bg-[#FBF8F1] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-[11px] font-black tracking-[0.12em] text-[#0F4C4C]">RESULTADOS EN VIVO</p><p className="text-[13px] font-black text-[#0A2A5E]">{totalVotos} / {totalHab} votantes · {totalHab ? Math.round((totalVotos / totalHab) * 100) : 0}% de participación</p></div>
                <div className="mt-2 h-3 rounded-full bg-[#E8E0D3] overflow-hidden"><div className="h-full bg-[#2E7D4A] transition-all" style={{ width: `${totalHab ? Math.round((totalVotos / totalHab) * 100) : 0}%` }} /></div>
                <div className="mt-4 space-y-3">{(selected.value.opciones || []).map((op) => { const n = conteo[op] || 0; const pct = totalVotos ? Math.round((n / totalVotos) * 100) : 0; const esGanadora = selected.value.estado === "Cerrada" && selected.value.resultado?.ganadora === op; return (<div key={op}><div className="flex justify-between text-[13px] font-bold"><span className="[overflow-wrap:anywhere]">{op} {esGanadora && <span className="ml-1 px-2 py-0.5 rounded-full bg-[#C9A227] text-black text-[10px] font-black">GANADORA</span>}</span><span>{n} voto(s) · {pct}%</span></div><div className="mt-1 h-3 rounded-full bg-[#E8E0D3] overflow-hidden"><div className="h-full bg-[#0F4C4C] transition-all" style={{ width: `${pct}%` }} /></div></div>); })}</div>
                {selected.value.estado === "Cerrada" && selected.value.resultado && <p className="mt-4 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">Votación cerrada el {formatFecha(selected.value.resultado.fecha_cierre)} · Resultado final: {selected.value.resultado.ganadora} · Acta automática guardada en Actas.</p>}
              </div>
              {selected.value.estado === "Abierta" && <div className="mt-4 rounded-2xl border border-[#E8E0D3] p-4 bg-white"><p className="font-black text-[13px] text-[#0A2A5E]">VOTAR</p><div className="mt-3 grid sm:grid-cols-[1fr_1fr_auto] gap-3 items-end"><label className="block text-[11px] font-black text-[#0F4C4C]">VOLUNTARIO HABILITADO<select value={voteFolio} onChange={(e) => setVoteFolio(e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none"><option value="">Seleccione voluntario…</option>{vols.filter((v) => habilitadosSel.includes(v.folio)).map((v) => <option key={v.folio} value={v.folio} disabled={yaVotaron.has(v.folio)}>{v.nombre} ({v.folio}){yaVotaron.has(v.folio) ? " · YA VOTÓ" : ""}</option>)}</select></label><label className="block text-[11px] font-black text-[#0F4C4C]">OPCIÓN<select value={voteOpcion} onChange={(e) => setVoteOpcion(e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none"><option value="">Seleccione opción…</option>{(selected.value.opciones || []).map((o) => <option key={o}>{o}</option>)}</select></label><button onClick={votar} disabled={voting || !voteFolio || !voteOpcion} className="px-6 py-2.5 rounded-full bg-[#C9A227] text-black font-black text-[12px] disabled:opacity-60 flex items-center gap-2">{voting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Vote className="w-4 h-4" />} VOTAR</button></div><p className="mt-2 text-[11px] font-semibold text-[#6A6A6A]">Cada voluntario puede votar una sola vez en esta votación. El voto queda con fecha, hora y nombre de quién votó.</p><div className="mt-4 flex flex-wrap gap-2"><button onClick={() => setConfirmCloseId(selected.id)} disabled={saving} className="px-5 py-2.5 rounded-full bg-[#A6192E] text-white font-black text-[12px] disabled:opacity-60">CERRAR VOTACIÓN Y GENERAR ACTA</button></div></div>}
              <div className="mt-4 rounded-2xl border border-[#E8E0D3] p-4 bg-white"><p className="font-black text-[13px] text-[#0A2A5E]">VOTOS REGISTRADOS ({votesSel.length})</p>{votesSel.length === 0 ? <p className="mt-2 text-[12px] font-semibold text-[#6A6A6A]">Sin votos todavía.</p> : <ul className="mt-2 space-y-1.5">{votesSel.map((r) => <li key={r.id} className="flex flex-wrap justify-between gap-2 text-[12px] font-semibold border-b border-[#E8E0D3]/60 pb-1.5"><span className="[overflow-wrap:anywhere]">{r.value.voluntario_nombre} ({r.value.voluntario_folio})</span><span>{r.value.opcion} · {new Date(r.value.fecha_hora).toLocaleString("es-CL")}</span></li>)}</ul>}<p className="mt-3 text-[12px] font-semibold text-[#6A6A6A]">Pendientes por votar ({pendientes.length}): {pendientes.map((f) => vols.find((v) => v.folio === f)?.nombre || f).join(", ") || "—"}</p></div>
            </div>}
          </section>
        </div>
      </div>
      {confirmCloseId && <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4"><div className="bg-white rounded-2xl border p-5 max-w-[400px] w-full shadow"><p className="font-black text-[14px]">¿Cerrar esta votación?</p><p className="text-[12px] text-[#6A6A6A] mt-1">Se guardará el resultado final y se generará el acta automática en Actas. Después del cierre no se puede votar.</p><div className="mt-4 flex justify-end gap-2"><button onClick={() => setConfirmCloseId(null)} className="px-4 py-2 rounded-full bg-white border text-[12px] font-bold">CANCELAR</button><button onClick={() => { const rec = votaciones.find((r) => r.id === confirmCloseId); if (rec) cerrar(rec); }} disabled={saving} className="px-4 py-2 rounded-full bg-[#A6192E] text-white text-[12px] font-black disabled:opacity-60">CERRAR Y GENERAR ACTA</button></div></div></div>}
      {confirmDelId && <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4"><div className="bg-white rounded-2xl border p-5 max-w-[360px] w-full shadow"><p className="font-black text-[14px]">¿Eliminar esta votación?</p><p className="text-[12px] text-[#6A6A6A] mt-1">Se eliminará del historial de votaciones.</p><div className="mt-4 flex justify-end gap-2"><button onClick={() => setConfirmDelId(null)} className="px-4 py-2 rounded-full bg-white border text-[12px] font-bold">CANCELAR</button><button onClick={() => delVotacion(confirmDelId)} className="px-4 py-2 rounded-full bg-[#A6192E] text-white text-[12px] font-black">ELIMINAR</button></div></div></div>}
      <ModalBase open={showModal} onClose={() => setShowModal(false)} title="CREAR VOTACIÓN DE COMPAÑÍA">
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2">TÍTULO*<input value={form.titulo} onChange={(e) => setForm({ ...form, titulo: e.target.value })} placeholder="Ej. Aprobación de compra de material" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label>
          <label className="block text-[11px] font-black text-[#0F4C4C]">TEMA<input value={form.tema} onChange={(e) => setForm({ ...form, tema: e.target.value })} placeholder="Ej. Tesorería, Material, Reglamento" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label>
          <label className="block text-[11px] font-black text-[#0F4C4C]">FECHA REUNIÓN*<input type="date" value={form.fecha_reunion} onChange={(e) => setForm({ ...form, fecha_reunion: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label>
          <label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2">DESCRIPCIÓN<textarea value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} rows={2} placeholder="Qué se vota y por qué…" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-medium outline-none resize-none" /></label>
          <div className="sm:col-span-2"><p className="text-[11px] font-black text-[#0F4C4C]">OPCIONES (AL MENOS 2)</p><div className="mt-2 space-y-2">{form.opciones.map((op, i) => <div key={i} className="flex gap-2"><input value={op} onChange={(e) => setForm({ ...form, opciones: form.opciones.map((x, j) => j === i ? e.target.value : x) })} placeholder={`Opción ${i + 1}`} className="flex-1 min-w-0 px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" />{form.opciones.length > 2 && <button onClick={() => setForm({ ...form, opciones: form.opciones.filter((_, j) => j !== i) })} aria-label={`Quitar opción ${op}`} className="w-10 h-10 shrink-0 rounded-full bg-[#FEE2E2] text-[#991B1B] flex items-center justify-center"><X className="w-4 h-4" /></button>}</div>)}</div><button onClick={() => setForm({ ...form, opciones: [...form.opciones, ""] })} className="mt-2 px-4 py-2 rounded-full bg-white border text-[11px] font-black flex items-center gap-1"><Plus className="w-3.5 h-3.5" /> AGREGAR OPCIÓN</button><button onClick={() => setForm({ ...form, opciones: ["Apruebo", "Rechazo", "Abstención"] })} className="ml-2 mt-2 px-4 py-2 rounded-full bg-[#0F4C4C]/10 text-[#0F4C4C] text-[11px] font-black">USAR APRUEBO / RECHAZO / ABSTENCIÓN</button></div>
          <div className="sm:col-span-2"><p className="text-[11px] font-black text-[#0F4C4C]">VOLUNTARIOS HABILITADOS PARA VOTAR ({form.habilitados.length} / {vols.length})</p><div className="relative mt-2"><Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" /><input value={searchHab} onChange={(e) => setSearchHab(e.target.value)} placeholder="Buscar voluntario…" className="w-full pl-9 pr-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></div><div className="mt-2 flex gap-2"><button onClick={() => setForm({ ...form, habilitados: vols.map((v) => v.folio) })} className="px-3 py-1.5 rounded-full bg-[#0F4C4C] text-white text-[11px] font-black">TODOS</button><button onClick={() => setForm({ ...form, habilitados: [] })} className="px-3 py-1.5 rounded-full bg-white border text-[11px] font-black">NINGUNO</button></div><div className="mt-2 max-h-[180px] overflow-y-auto rounded-xl border border-[#E8E0D3] p-2 space-y-1">{habFiltrados.map((v) => <label key={v.folio} className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-[#FBF8F1] text-[13px] font-semibold cursor-pointer"><input type="checkbox" checked={form.habilitados.includes(v.folio)} onChange={(e) => setForm({ ...form, habilitados: e.target.checked ? [...form.habilitados, v.folio] : form.habilitados.filter((f) => f !== v.folio) })} className="w-4 h-4 accent-[#0F4C4C]" />{v.nombre} ({v.folio})</label>)}</div></div>
        </div>
        {err && <p role="alert" className="mt-4 p-3 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] text-[12px] font-bold">{err}</p>}
        <div className="mt-6 flex justify-end gap-2"><button onClick={() => setShowModal(false)} className="px-4 py-2.5 rounded-full bg-white border text-[12px] font-bold">CANCELAR</button><button onClick={createVotacion} disabled={saving} className="px-6 py-2.5 rounded-full bg-[#0F4C4C] text-white font-black text-[12px] flex items-center gap-2 disabled:opacity-60">{saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Vote className="w-4 h-4" />} CREAR VOTACIÓN</button></div>
      </ModalBase>
    </div>
  );
}

// ===== MÓDULOS NUEVOS — GESTIÓN TOTAL =====
// ===== NUEVO: PWA + PUSH + QR CUARTEL + PORTAL VECINOS + DONACIONES + PANEL MANDO + FIRMA/TIMBRE + REUNIÓN QR =====
function playPushBeep() { try { const AC = (window as any).AudioContext || (window as any).webkitAudioContext; if (!AC) return; const ctx = new AC(); [0, 0.22].forEach((t, i) => { const o = ctx.createOscillator(); const g = ctx.createGain(); o.type = "sine"; o.frequency.value = i === 0 ? 880 : 1174; o.connect(g); g.connect(ctx.destination); g.gain.setValueAtTime(0.0001, ctx.currentTime + t); g.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.18); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.2); }); } catch {} }
function SextaStamp({ folio, fecha }: { folio: string; fecha: string }) {
  return (<div className="mx-auto w-[190px] h-[190px] shrink-0"><svg viewBox="0 0 200 200" className="w-full h-full" role="img" aria-label={`Timbre Sexta 6, folio ${folio}, fecha ${fecha}`}><defs><path id="stamp-circle-sexta" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" /></defs><circle cx="100" cy="100" r="96" fill="none" stroke="#0F4C4C" strokeWidth="4" /><circle cx="100" cy="100" r="62" fill="none" stroke="#0F4C4C" strokeWidth="2" /><text fill="#0F4C4C" fontSize="15.5" fontWeight="900" letterSpacing="1.5"><textPath href="#stamp-circle-sexta">CUERPO BOMBEROS TOMÉ • SEXTA MENQUE •</textPath></text><text x="100" y="88" textAnchor="middle" fill="#0F4C4C" fontSize="22" fontWeight="900">SEXTA 6</text><text x="100" y="112" textAnchor="middle" fill="#0F4C4C" fontSize="11" fontWeight="800">MENQUE · 1959</text><text x="100" y="132" textAnchor="middle" fill="#0F4C4C" fontSize="10" fontWeight="700">FOLIO {folio || "—"}</text><text x="100" y="148" textAnchor="middle" fill="#0F4C4C" fontSize="10" fontWeight="700">{fecha ? formatFecha(fecha) : "—"}</text></svg></div>);
}
function AvisarDotacionPanel({ vols }: { vols: Vol[] }) {
  const [list, setList] = useState<Rec<any>[]>([]); const [mensaje, setMensaje] = useState("Emergencia activa: presentarse en el cuartel."); const [sel, setSel] = useState<string[]>(vols.map((v) => v.folio)); const [saving, setSaving] = useState(false); const [msg, setMsg] = useState<string | null>(null); const [sim, setSim] = useState<any | null>(null); const [lector, setLector] = useState<Record<string, string>>({});
  const load = async () => { try { const d = await apiFetch("records.list", { collection: "notificaciones_dotacion" }); setList(((d?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value, created_at: r.created_at })).sort((a: any, b: any) => String(b.value.fecha_hora || "").localeCompare(String(a.value.fecha_hora || "")))); } catch {} };
  useEffect(() => { load(); }, []);
  const toggle = (f: string) => setSel((s) => s.includes(f) ? s.filter((x) => x !== f) : [...s, f]);
  const avisar = async () => { if (!mensaje.trim() || sel.length === 0) { setMsg("Escribe el mensaje y elige al menos un voluntario."); return; } setSaving(true); setMsg(null); try { const ahora = new Date(); const payload = { mensaje: mensaje.trim(), destinatarios: sel, fecha: ahora.toISOString().slice(0, 10), hora: ahora.toTimeString().slice(0, 5), fecha_hora: ahora.toISOString(), lecturas: [] as any[] }; await apiFetch("records.create", { collection: "notificaciones_dotacion", value: payload, idempotency_key: `push-${payload.fecha_hora}-${sel.length}` }); setSim(payload); playPushBeep(); setMsg(`Notificación registrada y simulada para ${sel.length} voluntario(s).`); await load(); } catch (e: any) { setMsg(e.message || "No se pudo registrar."); } finally { setSaving(false); } };
  const confirmarLectura = async (rec: Rec<any>) => { const f = lector[rec.id]; if (!f) return; if ((rec.value.lecturas || []).some((l: any) => l.folio === f)) return; try { const ahora = new Date(); await apiFetch("records.replace", { collection: "notificaciones_dotacion", id: rec.id, value: { ...rec.value, lecturas: [...(rec.value.lecturas || []), { folio: f, nombre: vols.find((v) => v.folio === f)?.nombre || f, hora: ahora.toTimeString().slice(0, 5), fecha_hora: ahora.toISOString() }] } }); await load(); } catch {} };
  return (<section className="mt-5 bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden"><div className="px-5 py-4 bg-[#0F4C4C] text-white"><h3 className="font-black text-[16px] flex items-center gap-2"><Megaphone className="w-5 h-5 text-[#C9A227]" /> AVISAR A DOTACIÓN · NOTIFICACIÓN PUSH</h3><p className="text-white/80 text-[12px] mt-1">Simulación push en pantalla + sonido. Queda registrada con hora, destinatarios y lectura.</p></div><div className="p-5"><label className="block text-[11px] font-black text-[#0F4C4C]">MENSAJE<textarea value={mensaje} onChange={(e) => setMensaje(e.target.value)} rows={2} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-medium outline-none resize-none" /></label><p className="mt-3 text-[11px] font-black text-[#0F4C4C]">DOTACIÓN A NOTIFICAR ({sel.length}/{vols.length})</p><div className="mt-2 flex flex-wrap gap-2"><button onClick={() => setSel(vols.map((v) => v.folio))} className="px-3 py-1.5 rounded-full bg-[#0F4C4C] text-white text-[11px] font-black">TODOS</button><button onClick={() => setSel([])} className="px-3 py-1.5 rounded-full bg-white border text-[11px] font-black">NINGUNO</button></div><div className="mt-2 grid sm:grid-cols-2 gap-2 max-h-[180px] overflow-y-auto pr-1">{vols.map((v) => <label key={v.folio} className="flex items-center gap-2 px-3 py-2 rounded-xl border text-[12px] font-bold cursor-pointer"><input type="checkbox" checked={sel.includes(v.folio)} onChange={() => toggle(v.folio)} className="w-4 h-4 accent-[#0F4C4C]" />{v.nombre} ({v.folio})</label>)}</div><button onClick={avisar} disabled={saving} className="mt-4 px-6 py-3 rounded-full bg-[#A6192E] text-white font-black text-[13px] disabled:opacity-60 flex items-center gap-2"><Siren className="w-4 h-4" /> {saving ? "AVISANDO…" : "AVISAR A DOTACIÓN"}</button>{msg && <p role="status" className="mt-3 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{msg}</p>}{sim && <div role="alert" className="mt-3 flex items-start gap-3 rounded-xl border-2 border-[#A6192E] bg-[#FEF2F2] p-4"><Siren className="w-6 h-6 text-[#A6192E] shrink-0 animate-pulse" /><div><p className="font-black text-[13px] text-[#991B1B]">SIMULACIÓN PUSH · SEXTA MENQUE</p><p className="text-[13px] font-semibold mt-1 [overflow-wrap:anywhere]">{sim.mensaje}</p><p className="text-[11px] text-[#6A6A6A] mt-1">Hora: {sim.hora} · {formatFecha(sim.fecha)} · {sim.destinatarios.length} voluntario(s) · Sonido reproducido.</p><button onClick={() => setSim(null)} className="mt-2 px-3 py-1.5 rounded-full bg-white border text-[11px] font-black">CERRAR AVISO</button></div></div>}<div className="mt-5"><h4 className="font-black text-[13px] text-[#0A2A5E]">NOTIFICACIONES ENVIADAS ({list.length})</h4>{list.length === 0 ? <p className="mt-2 text-[12px] font-bold text-[#6A6A6A]">Sin notificaciones todavía.</p> : <ul className="mt-2 space-y-3">{list.map((r) => { const lect = r.value.lecturas || []; return (<li key={r.id} className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] p-3"><p className="font-bold text-[13px] [overflow-wrap:anywhere]">{r.value.mensaje}</p><p className="text-[11px] text-[#6A6A6A] mt-1">Enviada {formatFecha(r.value.fecha)} · {r.value.hora} · Notificados: {(r.value.destinatarios || []).length} · Lecturas confirmadas: {lect.length}</p><p className="text-[11px] text-[#4A4A4A] mt-1 [overflow-wrap:anywhere]">Notificados: {(r.value.destinatarios || []).map((f: string) => vols.find((v) => v.folio === f)?.nombre || f).join(", ")}</p>{lect.length > 0 && <p className="text-[11px] text-[#166534] font-bold mt-1 [overflow-wrap:anywhere]">Leído por: {lect.map((l: any) => `${l.nombre} (${l.hora})`).join(", ")}</p>}<div className="mt-2 flex flex-wrap gap-2"><select value={lector[r.id] || ""} onChange={(e) => setLector((s) => ({ ...s, [r.id]: e.target.value }))} className="px-3 py-2 rounded-full border bg-white text-[12px] font-bold outline-none"><option value="">¿Quién confirma lectura?</option>{vols.map((v) => <option key={v.folio} value={v.folio} disabled={lect.some((l: any) => l.folio === v.folio)}>{v.nombre}{lect.some((l: any) => l.folio === v.folio) ? " · YA LEYÓ" : ""}</option>)}</select><button onClick={() => confirmarLectura(r)} disabled={!lector[r.id]} className="px-4 py-2 rounded-full bg-[#2E7D4A] text-white font-black text-[11px] disabled:opacity-60">CONFIRMO LECTURA</button></div></li>); })}</ul>}</div></div></section>);
}
function AvisosVecinosList() { const [list, setList] = useState<Rec<any>[]>([]); useEffect(() => { (async () => { try { const d = await apiFetch("records.list", { collection: "avisos_vecinos" }); setList(((d?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value, created_at: r.created_at })).sort((a: any, b: any) => String(b.value.fecha_hora || "").localeCompare(String(a.value.fecha_hora || "")))); } catch {} })(); }, []); return (<section className="mt-5 bg-white rounded-[20px] border border-[#E8E0D3] shadow p-5"><h3 className="font-black text-[16px] text-[#0A2A5E] flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-[#A6192E]" /> AVISOS VECINOS ({list.length})</h3><p className="text-[12px] text-[#6A6A6A] mt-1">Avisos enviados desde Portal Vecinos. Cada uno también crea una alerta en Central de Alarmas.</p>{list.length === 0 ? <p className="mt-3 text-[12px] font-bold text-[#6A6A6A]">Sin avisos de vecinos todavía.</p> : <ul className="mt-3 space-y-2">{list.map((r) => (<li key={r.id} className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] p-3"><p className="font-black text-[13px] [overflow-wrap:anywhere]">{r.value.tipo} · {r.value.ubicacion}</p><p className="text-[12px] text-[#4A4A4A] mt-1 [overflow-wrap:anywhere]">{r.value.descripcion || "—"}</p><p className="text-[11px] text-[#6A6A6A] mt-1">Vecino: {r.value.nombre_vecino} · Teléfono: {r.value.telefono} · {formatFecha(r.value.fecha)} · {r.value.hora}</p></li>))}</ul>}</section>); }
function QRCuartelView({ vols }: { vols: Vol[] }) { const [list, setList] = useState<Rec<any>[]>([]); const [folio, setFolio] = useState(""); const [msg, setMsg] = useState<string | null>(null); const [saving, setSaving] = useState(false); const hoy = new Date().toISOString().slice(0, 10); const load = async () => { try { const d = await apiFetch("records.list", { collection: "entradas_cuartel" }); setList(((d?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value, created_at: r.created_at }))); } catch {} }; useEffect(() => { load(); }, []); const hoyList = list.filter((r) => String(r.value.fecha) === hoy).sort((a, b) => String(b.value.hora || "").localeCompare(String(a.value.hora || ""))); const registrar = async () => { const v = vols.find((x) => x.folio === folio.trim().toUpperCase()); if (!v) { setMsg("Elige un voluntario válido."); return; } setSaving(true); try { const ahora = new Date(); await apiFetch("records.create", { collection: "entradas_cuartel", value: { voluntario_folio: v.folio, voluntario_nombre: v.nombre, fecha: ahora.toISOString().slice(0, 10), hora: ahora.toTimeString().slice(0, 8), tipo: "Llegada", origen: "QR Cuartel" }, idempotency_key: `entrada-${v.folio}-${ahora.toISOString().slice(0, 16)}` }); setMsg(`Entrada registrada: ${v.nombre} · ${ahora.toTimeString().slice(0, 8)}.`); await load(); } catch (e: any) { setMsg(e.message || "No se pudo registrar."); } finally { setSaving(false); } }; return (<div className="w-full max-w-[1440px] mx-auto space-y-5"><div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden"><div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#0F4C4C] to-[#2E7D4A] text-white"><h2 className="font-black text-[22px] flex items-center gap-2.5"><QrCode className="w-6 h-6 text-[#C9A227]" /> QR CUARTEL</h2><p className="text-white/80 text-[12px] mt-1 font-semibold">Imprime este QR y pégalo en la puerta del cuartel. Al escanear, el voluntario registra su llegada con hora exacta.</p></div><div className="p-5 sm:p-6 grid md:grid-cols-[280px_minmax(0,1fr)] gap-5 items-start"><div className="mx-auto text-center"><div className="bg-white border-4 border-[#0F4C4C] rounded-[18px] p-4 inline-block"><QRCanvas text="SEXTA-CUARTEL | ENTRADA | SEXTA COMPAÑÍA MENQUE" size={220} /></div><p className="mt-3 font-black text-[15px] text-[#0A2A5E]">ESCANEA AL LLEGAR</p><p className="text-[12px] text-[#6A6A6A] font-semibold">Sexta Compañía · Menque · Tomé</p></div><div><h3 className="font-black text-[16px] text-[#0A2A5E]">Simular escaneo del QR</h3><p className="text-[12px] text-[#6A6A6A] mt-1">El escaneo real abre esta vista; elige tu folio para registrar la llegada.</p><div className="mt-3 flex flex-wrap gap-2"><select value={folio} onChange={(e) => setFolio(e.target.value)} className="flex-1 min-w-[200px] px-3 py-3 rounded-xl border bg-white text-[13px] font-bold outline-none"><option value="">Elige voluntario…</option>{vols.map((v) => <option key={v.folio} value={v.folio}>{v.nombre} ({v.folio})</option>)}</select><button onClick={registrar} disabled={saving || !folio} className="px-6 py-3 rounded-full bg-[#2E7D4A] text-white font-black text-[13px] disabled:opacity-60">{saving ? "REGISTRANDO…" : "REGISTRAR MI LLEGADA"}</button></div>{msg && <p role="status" className="mt-3 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{msg}</p>}<div className="mt-5"><h4 className="font-black text-[14px] text-[#0A2A5E]">Entradas de hoy · {formatFecha(hoy)} ({hoyList.length})</h4>{hoyList.length === 0 ? <p className="mt-2 text-[12px] font-bold text-[#6A6A6A]">Sin entradas hoy.</p> : <ul className="mt-2 space-y-2">{hoyList.map((r) => (<li key={r.id} className="flex flex-wrap justify-between gap-2 rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] px-3 py-2.5 text-[13px] font-bold"><span className="[overflow-wrap:anywhere]">{r.value.voluntario_nombre} ({r.value.voluntario_folio})</span><span className="mono">Llegada · {r.value.hora}</span></li>))}</ul>}</div></div></div></div></div>); }
function PortalVecinosView() { const [campanas, setCampanas] = useState<any[]>([]); const [actividades, setActividades] = useState<any[]>([]); const [form, setForm] = useState({ nombre_vecino: "", telefono: "", tipo: "Humo", ubicacion: "", descripcion: "" }); const [saving, setSaving] = useState(false); const [msg, setMsg] = useState<string | null>(null); const [err, setErr] = useState<string | null>(null); useEffect(() => { (async () => { try { const [c, a] = await Promise.all([apiFetch("records.list", { collection: "campanas_colectas" }), apiFetch("records.list", { collection: "visitas_prevencion" })]); setCampanas(((c?.records || []) as any[]).map((r: any) => r.value)); setActividades(((a?.records || []) as any[]).map((r: any) => r.value)); } catch {} })(); }, []); const setF = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v })); const enviar = async () => { if (!form.nombre_vecino.trim() || !form.telefono.trim() || !form.ubicacion.trim()) { setErr("Nombre, teléfono y ubicación son obligatorios."); return; } setSaving(true); setErr(null); setMsg(null); try { const ahora = new Date(); const base = { ...form, fecha: ahora.toISOString().slice(0, 10), hora: ahora.toTimeString().slice(0, 5), fecha_hora: ahora.toISOString(), estado: "Pendiente" }; await apiFetch("records.create", { collection: "avisos_vecinos", value: base, idempotency_key: `aviso-vecino-${base.fecha_hora}` }); await apiFetch("records.create", { collection: "central_alarmas", value: { fecha: base.fecha, hora_aviso: base.hora, clave: "Aviso vecino", sector: base.ubicacion, direccion: base.ubicacion, quien_aviso: `${base.nombre_vecino} (${base.telefono})`, quien_registra: "Portal Vecinos", carro: "B-6", hora_salida: "", hora_llegada: "", estado: "Activa", observaciones: `Aviso vecino · ${base.tipo}: ${base.descripcion}`, confirmados: [] }, idempotency_key: `alarma-vecino-${base.fecha_hora}` }); setMsg("Aviso enviado. Quedó registrado en Central de Alarmas y en Avisos Vecinos."); setForm({ nombre_vecino: "", telefono: "", tipo: "Humo", ubicacion: "", descripcion: "" }); } catch (e: any) { setErr(e.message || "No se pudo enviar el aviso."); } finally { setSaving(false); } }; return (<div className="w-full max-w-[1100px] mx-auto space-y-5"><div className="rounded-[20px] overflow-hidden border border-[#E8E0D3] bg-white shadow"><div className="px-5 sm:px-7 py-6 bg-gradient-to-r from-[#0F4C4C] to-[#2E7D4A] text-white text-center"><p className="text-[11px] font-black tracking-[0.18em] text-[#C9A227]">PORTAL VECINOS · VISTA PÚBLICA</p><h2 className="font-black text-[26px] sm:text-[32px] leading-tight mt-2">Sexta Compañía · Menque</h2><p className="text-white/85 text-[13px] mt-1 font-semibold">Información pública para vecinos de Menque y Tomé.</p></div><div className="p-5 sm:p-6 grid sm:grid-cols-2 gap-4"><div className="rounded-xl border-2 border-[#A6192E] bg-[#FEF2F2] p-4 text-center"><p className="text-[11px] font-black tracking-[0.14em] text-[#991B1B]">TELÉFONO EMERGENCIA</p><p className="font-black text-[34px] text-[#A6192E] leading-none mt-2">132</p><p className="text-[12px] font-bold text-[#4A4A4A] mt-1">Bomberos de Chile · Emergencias</p></div><div className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] p-4"><p className="text-[11px] font-black tracking-[0.14em] text-[#0F4C4C]">UBICACIÓN CUARTEL</p><p className="font-black text-[16px] mt-2">Cuartel Sexta Compañía</p><p className="text-[13px] text-[#4A4A4A]">Menque · Tomé</p><p className="text-[11px] text-[#6A6A6A] mt-1">Esta vista pública no muestra datos internos de la Compañía.</p></div></div><div className="px-5 sm:px-6 pb-5 grid md:grid-cols-2 gap-4"><div><h3 className="font-black text-[15px] text-[#0A2A5E]">Campañas vigentes</h3>{campanas.length === 0 ? <p className="text-[12px] text-[#6A6A6A] mt-2 font-semibold">Sin campañas publicadas en este momento.</p> : <ul className="mt-2 space-y-2">{campanas.slice(0, 6).map((c: any, i: number) => (<li key={i} className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] px-3 py-2.5 text-[13px]"><b>{c.nombre}</b> · {formatFecha(c.fecha)} · Recaudado ${Number(c.monto_recaudado || 0).toLocaleString("es-CL")}</li>))}</ul>}</div><div><h3 className="font-black text-[15px] text-[#0A2A5E]">Actividades y prevención</h3>{actividades.length === 0 ? <p className="text-[12px] text-[#6A6A6A] mt-2 font-semibold">Sin actividades publicadas en este momento.</p> : <ul className="mt-2 space-y-2">{actividades.slice(0, 6).map((a: any, i: number) => (<li key={i} className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] px-3 py-2.5 text-[13px]"><b>{a.tipo}</b> · {a.lugar} · {formatFecha(a.fecha)}</li>))}</ul>}</div></div></div><div className="rounded-[20px] border border-[#E8E0D3] bg-white shadow p-5 sm:p-6"><h3 className="font-black text-[18px] text-[#0A2A5E] flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-[#A6192E]" /> AVISO A VECINOS · AVISAR A BOMBEROS</h3><p className="text-[12px] text-[#6A6A6A] mt-1">Si hay una emergencia, llama primero al 132. Este formulario deja el aviso registrado en Central de Alarmas.</p><div className="mt-4 grid sm:grid-cols-2 gap-4"><label className="block text-[11px] font-black text-[#0F4C4C]">NOMBRE VECINO*<input value={form.nombre_vecino} onChange={(e) => setF("nombre_vecino", e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C]">TELÉFONO*<input value={form.telefono} onChange={(e) => setF("telefono", e.target.value)} placeholder="+56 9 …" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C]">TIPO*<select value={form.tipo} onChange={(e) => setF("tipo", e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none">{["Humo", "Árbol caído", "Persona atrapada", "Otro"].map((t) => <option key={t}>{t}</option>)}</select></label><label className="block text-[11px] font-black text-[#0F4C4C]">UBICACIÓN*<input value={form.ubicacion} onChange={(e) => setF("ubicacion", e.target.value)} placeholder="Calle, número y referencia" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2">DESCRIPCIÓN<textarea value={form.descripcion} onChange={(e) => setF("descripcion", e.target.value)} rows={3} placeholder="Qué está pasando, desde cuándo, riesgos…" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-medium outline-none resize-none" /></label></div>{err && <p role="alert" className="mt-3 p-3 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] text-[12px] font-bold">{err}</p>}{msg && <p role="status" className="mt-3 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{msg}</p>}<button onClick={enviar} disabled={saving} className="mt-4 px-6 py-3 rounded-full bg-[#A6192E] text-white font-black text-[13px] disabled:opacity-60">{saving ? "ENVIANDO…" : "ENVIAR AVISO"}</button></div></div>); }
function DonacionesView() { const [list, setList] = useState<Rec<any>[]>([]); const [loading, setLoading] = useState(true); const [form, setForm] = useState({ donante: "", monto: "", fecha: new Date().toISOString().slice(0, 10), medio: "Transferencia", detalle: "" }); const [saving, setSaving] = useState(false); const [msg, setMsg] = useState<string | null>(null); const [err, setErr] = useState<string | null>(null); const load = async () => { setLoading(true); try { const d = await apiFetch("records.list", { collection: "donaciones_linea" }); setList(((d?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value, created_at: r.created_at })).sort((a: any, b: any) => String(b.value.fecha || "").localeCompare(String(a.value.fecha || "")))); } catch {} finally { setLoading(false); } }; useEffect(() => { load(); }, []); const total = list.reduce((a, r) => a + (Number(r.value.monto) || 0), 0); const nextComp = () => { const max = list.reduce((a, r) => { const m = /DON-(\d+)/.exec(String(r.value.comprobante || "")); return Math.max(a, m ? Number(m[1]) : 0); }, 0); return `DON-${String(max + 1).padStart(3, "0")}`; }; const save = async () => { if (!form.donante.trim() || !form.monto || Number(form.monto) <= 0) { setErr("Donante y monto mayor a 0 son obligatorios."); return; } setSaving(true); setErr(null); setMsg(null); try { const comp = nextComp(); await apiFetch("records.create", { collection: "donaciones_linea", value: { donante: form.donante.trim(), monto: Number(form.monto), fecha: form.fecha, medio: form.medio, comprobante: comp, detalle: form.detalle }, idempotency_key: `don-${comp}` }); setMsg(`Donación registrada. Comprobante ${comp}.`); setForm({ donante: "", monto: "", fecha: new Date().toISOString().slice(0, 10), medio: "Transferencia", detalle: "" }); await load(); } catch (e: any) { setErr(e.message || "No se pudo guardar."); } finally { setSaving(false); } }; const del = async (id: string) => { try { await apiFetch("records.delete", { collection: "donaciones_linea", id }); await load(); } catch {} }; return (<div className="w-full max-w-[1440px] mx-auto space-y-5"><div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden"><div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#0F4C4C] to-[#2E7D4A] text-white flex flex-col sm:flex-row justify-between gap-3"><div><h2 className="font-black text-[22px] flex items-center gap-2.5"><HeartHandshake className="w-6 h-6 text-[#C9A227]" /> DONACIONES EN LÍNEA</h2><p className="text-white/80 text-[12px] mt-1 font-semibold">Comprobante correlativo automático · Total donado ${total.toLocaleString("es-CL")} · {list.length} donación(es)</p></div><span className="self-start px-4 py-2 rounded-full bg-[#C9A227] text-black font-black text-[12px]">PRÓXIMO COMPROBANTE: {nextComp()}</span></div><div className="p-5 sm:p-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"><label className="block text-[11px] font-black text-[#0F4C4C]">DONANTE*<input value={form.donante} onChange={(e) => setForm({ ...form, donante: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C]">MONTO ($)*<input type="number" min={1} value={form.monto} onChange={(e) => setForm({ ...form, monto: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C]">FECHA*<input type="date" value={form.fecha} onChange={(e) => setForm({ ...form, fecha: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C]">MEDIO*<select value={form.medio} onChange={(e) => setForm({ ...form, medio: e.target.value })} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none"><option>Efectivo</option><option>Transferencia</option></select></label><label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2 lg:col-span-3">DETALLE / DESTINO<textarea value={form.detalle} onChange={(e) => setForm({ ...form, detalle: e.target.value })} rows={1} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-medium outline-none resize-none" /></label><button onClick={save} disabled={saving} className="px-6 py-3 rounded-full bg-[#C9A227] text-black font-black text-[13px] disabled:opacity-60">{saving ? "GUARDANDO…" : "REGISTRAR DONACIÓN"}</button></div>{err && <p role="alert" className="mx-5 sm:mx-6 mb-4 p-3 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] text-[12px] font-bold">{err}</p>}{msg && <p role="status" className="mx-5 sm:mx-6 mb-4 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{msg}</p>}<div className="overflow-x-auto border-t border-[#E8E0D3]"><table className="w-full text-left min-w-[760px] text-[13px]"><thead><tr className="bg-[#0F4C4C]/5 text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]"><th className="px-4 py-3">COMPROBANTE</th><th className="px-4 py-3">DONANTE</th><th className="px-4 py-3">FECHA</th><th className="px-4 py-3">MEDIO</th><th className="px-4 py-3">MONTO</th><th className="px-4 py-3 text-right">ACC</th></tr></thead><tbody>{loading ? <tr><td colSpan={6} className="px-4 py-6 text-center font-bold text-[#6A6A6A]">Cargando…</td></tr> : list.length === 0 ? <tr><td colSpan={6} className="px-4 py-6 text-center font-bold text-[#6A6A6A]">Sin donaciones todavía.</td></tr> : list.map((r) => (<tr key={r.id} className="border-t border-[#E8E0D3]"><td className="px-4 py-3 font-black mono text-[#0A2A5E]">{r.value.comprobante}</td><td className="px-4 py-3 font-semibold [overflow-wrap:anywhere]">{r.value.donante}<span className="block text-[11px] text-[#6A6A6A]">{r.value.detalle || ""}</span></td><td className="px-4 py-3">{formatFecha(r.value.fecha)}</td><td className="px-4 py-3">{r.value.medio}</td><td className="px-4 py-3 font-black">${Number(r.value.monto || 0).toLocaleString("es-CL")}</td><td className="px-4 py-3 text-right"><button onClick={() => del(r.id)} className="w-8 h-8 rounded-full bg-[#FEE2E2] text-[#991B1B] inline-flex items-center justify-center"><Trash2 className="w-4 h-4" /></button></td></tr>))}</tbody></table></div></div></div>); }
function PanelMandoView({ vols }: { vols: Vol[] }) { const [data, setData] = useState<any>(null); const [loading, setLoading] = useState(true); useEffect(() => { (async () => { try { const cols = ["tesoreria", "documentos_compania", "central_alarmas", "registro_emergencias", "asistencias_qr", "combustible_mantencion", "guardias_preventivas"]; const res = await Promise.all(cols.map((c) => apiFetch("records.list", { collection: c }).catch(() => ({ records: [] })))); const by = (i: number) => ((res[i]?.records || []) as any[]).map((r: any) => r.value); const tes = by(0); const ing = tes.filter((v: any) => v.tipo === "Ingreso").reduce((a: number, v: any) => a + (Number(v.monto) || 0), 0); const egr = tes.filter((v: any) => v.tipo === "Egreso").reduce((a: number, v: any) => a + (Number(v.monto) || 0), 0); const mes = new Date().toISOString().slice(0, 7); const docs = by(1); const vencidos = docs.filter((v: any) => v.estado === "Vencido" || (diasHasta(v.vencimiento) ?? 999) < 0); const alarmas = by(2); const emerg = by(3).sort((a: any, b: any) => String(b.fecha || "").localeCompare(String(a.fecha || ""))).slice(0, 5); const asistMes = by(4).filter((v: any) => String(v.fecha || "").startsWith(mes)).length; const comb = by(5); const carros = CARROS.filter((c) => c !== "Otro").map((c) => { const rec = comb.filter((v: any) => v.carro === c).sort((a: any, b: any) => String(b.fecha || "").localeCompare(String(a.fecha || "")))[0]; const venc = rec && (diasHasta(rec.revision_tecnica) ?? 999) < 0; return { carro: c, estado: !rec ? "Sin registro" : venc ? "Revisión vencida" : "Operativo" }; }); setData({ saldo: ing - egr, ing, egr, vencidos, activas: alarmas.filter((v: any) => v.estado === "Activa").length, emerg, asistMes, carros, guardias: by(6).length }); } catch {} finally { setLoading(false); } })(); }, []); if (loading) return <p className="p-6 font-bold text-[#6A6A6A]">Cargando Panel Mando…</p>; return (<div className="w-full max-w-[1440px] mx-auto space-y-4"><div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden"><div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#0A2A5E] to-[#0F4C4C] text-white"><h2 className="font-black text-[22px] flex items-center gap-2.5"><BarChart3 className="w-6 h-6 text-[#C9A227]" /> PANEL MANDO · DIRECTOR Y CAPITÁN</h2><p className="text-white/80 text-[12px] mt-1 font-semibold">Solo vista resumen en una pantalla. Los cambios se hacen en cada módulo.</p></div><div className="p-5 sm:p-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">{[{ l: "PERSONAL ACTIVOS", v: vols.length }, { l: "CARROS OPERATIVOS", v: `${data.carros.filter((c: any) => c.estado === "Operativo").length} / ${data.carros.length}` }, { l: "SALDO TESORERÍA", v: `$${data.saldo.toLocaleString("es-CL")}` }, { l: "DOCUMENTOS VENCIDOS", v: data.vencidos.length }, { l: "ALERTAS ACTIVAS", v: data.activas }, { l: "ASISTENCIA MES", v: data.asistMes }, { l: "GUARDIAS 2027", v: data.guardias }, { l: "INGRESOS − EGRESOS", v: `$${data.ing.toLocaleString("es-CL")} − $${data.egr.toLocaleString("es-CL")}` }].map((s) => (<div key={s.l} className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] p-4"><p className="text-[10px] font-black tracking-[0.12em] text-[#6A6A6A]">{s.l}</p><p className="text-[24px] font-black text-[#0A2A5E] mt-1">{s.v}</p></div>))}</div><div className="px-5 sm:px-6 pb-5 grid md:grid-cols-3 gap-4"><div className="rounded-xl border border-[#E8E0D3] p-4"><h3 className="font-black text-[13px] text-[#0A2A5E]">Carros</h3><ul className="mt-2 space-y-1 text-[13px] font-semibold">{data.carros.map((c: any) => <li key={c.carro} className="flex justify-between"><span>{c.carro}</span><span className={c.estado === "Operativo" ? "text-[#166534]" : "text-[#991B1B]"}>{c.estado}</span></li>)}</ul></div><div className="rounded-xl border border-[#E8E0D3] p-4"><h3 className="font-black text-[13px] text-[#0A2A5E]">Documentos vencidos</h3>{data.vencidos.length === 0 ? <p className="text-[12px] text-[#6A6A6A] mt-2">Sin documentos vencidos.</p> : <ul className="mt-2 space-y-1 text-[13px] font-semibold">{data.vencidos.map((v: any, i: number) => <li key={i}>{v.nombre} · {formatFecha(v.vencimiento)}</li>)}</ul>}</div><div className="rounded-xl border border-[#E8E0D3] p-4"><h3 className="font-black text-[13px] text-[#0A2A5E]">Últimas emergencias</h3>{data.emerg.length === 0 ? <p className="text-[12px] text-[#6A6A6A] mt-2">Sin emergencias registradas.</p> : <ul className="mt-2 space-y-1 text-[13px] font-semibold">{data.emerg.map((v: any, i: number) => <li key={i}>{formatFecha(v.fecha)} · {v.clave} · {v.sector}</li>)}</ul>}</div></div></div></div>); }
function FirmaTimbrePanel() { const [oficios, setOficios] = useState<Rec<any>[]>([]); const [firmados, setFirmados] = useState<Rec<any>[]>([]); const [selId, setSelId] = useState(""); const [firma, setFirma] = useState<FirmaMeta | null>(null); const [saving, setSaving] = useState(false); const [msg, setMsg] = useState<string | null>(null); const load = async () => { try { const [o, f] = await Promise.all([apiFetch("records.list", { collection: "oficios" }), apiFetch("records.list", { collection: "oficios_constancias" })]); setOficios(((o?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value, created_at: r.created_at }))); setFirmados(((f?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value, created_at: r.created_at }))); } catch {} }; useEffect(() => { load(); }, []); const sel = oficios.find((r) => r.id === selId); const guardar = async () => { if (!sel) { setMsg("Elige un oficio."); return; } if (!firma?.firmado) { setMsg("Confirma la firma digital antes de guardar."); return; } setSaving(true); try { await apiFetch("records.create", { collection: "oficios_constancias", value: { oficio_id: sel.id, correlativo: sel.value.correlativo, destino: sel.value.destino, asunto: sel.value.asunto, fecha: sel.value.fecha, firma, timbre: "CUERPO BOMBEROS TOMÉ · SEXTA MENQUE", estado: "Listo para entregar", fecha_firma: new Date().toISOString().slice(0, 10) }, idempotency_key: `oficio-firma-${sel.id}` }); setMsg(`Oficio ${sel.value.correlativo} firmado y timbrado. Listo para entregar.`); setFirma(null); await load(); } catch (e: any) { setMsg(e.message || "No se pudo guardar."); } finally { setSaving(false); } }; return (<div className="w-full max-w-[1100px] mx-auto space-y-5"><div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow p-5 sm:p-6"><h2 className="font-black text-[20px] text-[#0A2A5E] flex items-center gap-2"><Send className="w-6 h-6 text-[#C9A227]" /> OFICIOS Y CONSTANCIAS · FIRMA Y TIMBRE</h2><p className="text-[12px] text-[#6A6A6A] mt-1">Elige un oficio guardado, firma digitalmente y aplica el timbre Sexta 6.</p><label className="block mt-4 text-[11px] font-black text-[#0F4C4C]">OFICIO GUARDADO<select value={selId} onChange={(e) => { setSelId(e.target.value); setFirma(null); }} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none"><option value="">Elige un oficio…</option>{oficios.map((r) => <option key={r.id} value={r.id}>N° {r.value.correlativo} · {r.value.destino} · {r.value.asunto} · {formatFecha(r.value.fecha)}</option>)}</select></label>{sel && <div className="mt-4 grid md:grid-cols-2 gap-4 items-start"><div><SignaturePad value={firma} onChange={setFirma} firmanteDefault="Guillermo Retamal Vergara" label="Firma digital del documento" /><button onClick={guardar} disabled={saving} className="mt-3 px-6 py-3 rounded-full bg-[#0F4C4C] text-white font-black text-[12px] disabled:opacity-60">{saving ? "GUARDANDO…" : "GUARDAR FIRMA + TIMBRE · LISTO PARA ENTREGAR"}</button>{msg && <p role="status" className="mt-3 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{msg}</p>}</div><div className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] p-4 text-center"><SextaStamp folio={String(sel.value.correlativo || "—")} fecha={String(sel.value.fecha || "")} /><p className="mt-2 font-black text-[13px] [overflow-wrap:anywhere]">Oficio N° {sel.value.correlativo} · {sel.value.destino}</p><p className="text-[12px] text-[#4A4A4A] [overflow-wrap:anywhere]">{sel.value.asunto}</p><p className="mt-2 inline-flex px-3 py-1 rounded-full bg-[#C9A227] text-black font-black text-[11px]">TIMBRE SEXTA 6 APLICADO EN VISTA PREVIA</p></div></div>}</div><div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow p-5"><h3 className="font-black text-[15px] text-[#0A2A5E]">Documentos firmados y timbrados ({firmados.length})</h3>{firmados.length === 0 ? <p className="mt-2 text-[12px] font-bold text-[#6A6A6A]">Sin documentos firmados todavía.</p> : <ul className="mt-3 space-y-2">{firmados.map((r) => (<li key={r.id} className="flex flex-wrap justify-between gap-2 rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] px-3 py-2.5 text-[13px] font-bold"><span className="[overflow-wrap:anywhere]">Oficio N° {r.value.correlativo} · {r.value.destino} · {r.value.asunto}</span><span className="text-[#166534]">✓ {r.value.estado} · {formatFecha(r.value.fecha_firma)}</span></li>))}</ul>}</div></div>); }
function ReunionQRPanel({ vols }: { vols: Vol[] }) { const [titulo, setTitulo] = useState("Reunión Ordinaria"); const [fecha, setFecha] = useState(new Date().toISOString().slice(0, 10)); const [folio, setFolio] = useState(""); const [msg, setMsg] = useState<string | null>(null); const [saving, setSaving] = useState(false); const [list, setList] = useState<Rec<any>[]>([]); const load = async () => { try { const d = await apiFetch("records.list", { collection: "asistencias_qr" }); setList(((d?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value, created_at: r.created_at })).filter((r: any) => r.value.tipo === "Reunión" && String(r.value.fecha) === fecha)); } catch {} }; useEffect(() => { load(); }, [fecha]); const registrar = async () => { const v = vols.find((x) => x.folio === folio.trim().toUpperCase()); if (!v) { setMsg("Elige un voluntario válido."); return; } setSaving(true); try { const ahora = new Date(); await apiFetch("records.create", { collection: "asistencias_qr", value: { voluntario_folio: v.folio, voluntario_nombre: v.nombre, fecha, hora: ahora.toTimeString().slice(0, 5), tipo: "Reunión", reunion: titulo, estado: "Presente" }, idempotency_key: `reunion-${v.folio}-${fecha}-${titulo}` }); setMsg(`Asistencia a reunión registrada: ${v.nombre} · ${ahora.toTimeString().slice(0, 5)}.`); await load(); } catch (e: any) { setMsg(e.message || "No se pudo registrar."); } finally { setSaving(false); } }; return (<section className="bg-white rounded-[20px] border border-[#E8E0D3] shadow p-5"><h3 className="font-black text-[16px] text-[#0A2A5E] flex items-center gap-2"><QrCode className="w-5 h-5 text-[#0F4C4C]" /> ASISTENCIA QR · MODO REUNIÓN</h3><p className="text-[12px] text-[#6A6A6A] mt-1">Sin pasar lista manual: el voluntario escanea el QR de la reunión y queda registrado con hora.</p><div className="mt-4 grid md:grid-cols-[220px_minmax(0,1fr)] gap-4 items-start"><div className="text-center"><div className="inline-block bg-white border-4 border-[#0F4C4C] rounded-[16px] p-3"><QRCanvas text={`REUNION | ${titulo} | ${fecha} | SEXTA MENQUE`} size={160} /></div><p className="mt-2 font-black text-[12px]">QR REUNIÓN · {formatFecha(fecha)}</p></div><div><div className="grid sm:grid-cols-2 gap-3"><label className="block text-[11px] font-black text-[#0F4C4C]">REUNIÓN<input value={titulo} onChange={(e) => setTitulo(e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C]">FECHA<input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label></div><div className="mt-3 flex flex-wrap gap-2"><select value={folio} onChange={(e) => setFolio(e.target.value)} className="flex-1 min-w-[200px] px-3 py-2.5 rounded-xl border bg-white text-[13px] font-bold outline-none"><option value="">Elige voluntario (simular escaneo)…</option>{vols.map((v) => <option key={v.folio} value={v.folio}>{v.nombre} ({v.folio})</option>)}</select><button onClick={registrar} disabled={saving || !folio} className="px-5 py-2.5 rounded-full bg-[#0F4C4C] text-white font-black text-[12px] disabled:opacity-60">REGISTRAR EN REUNIÓN</button></div>{msg && <p role="status" className="mt-3 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{msg}</p>}<h4 className="mt-4 font-black text-[13px] text-[#0A2A5E]">Listado asistencia reunión · {formatFecha(fecha)} ({list.length})</h4>{list.length === 0 ? <p className="mt-1 text-[12px] font-bold text-[#6A6A6A]">Sin asistencia registrada para esta reunión.</p> : <ul className="mt-2 space-y-1">{list.map((r) => (<li key={r.id} className="flex justify-between gap-2 text-[13px] font-semibold border-b border-[#E8E0D3] pb-1"><span className="[overflow-wrap:anywhere]">{r.value.voluntario_nombre} ({r.value.voluntario_folio})</span><span className="mono">{r.value.hora}</span></li>))}</ul>}</div></div></section>); }
function CentralAlarmasView({ vols, onBack }: { vols: Vol[]; onBack: () => void }) {
  const [list, setList] = useState<Rec<any>[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [confirmFolio, setConfirmFolio] = useState<Record<string, string>>({});
  const [confirmando, setConfirmando] = useState<string | null>(null);
  const hoy = new Date().toISOString().slice(0, 10);
  const ahora = new Date().toTimeString().slice(0, 5);
  const [form, setForm] = useState<any>({ fecha: hoy, hora_aviso: ahora, clave: "10-0", sector: "", direccion: "", quien_aviso: "", quien_registra: "", carro: "B-6", hora_salida: "", hora_llegada: "", estado: "Activa", observaciones: "", confirmados: [] as string[] });
  const load = async () => { setLoading(true); try { const d = await apiFetch("records.list", { collection: "central_alarmas" }); setList(((d?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value, created_at: r.created_at }))); } catch {} finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const setF = (k: string, v: any) => setForm((f: any) => ({ ...f, [k]: v }));
  const toggleConfirm = (folio: string) => setForm((f: any) => ({ ...f, confirmados: f.confirmados.includes(folio) ? f.confirmados.filter((x: string) => x !== folio) : [...f.confirmados, folio] }));
  const minutosEntre = (a: string, b: string) => { if (!a || !b) return 0; const [h1, m1] = a.split(":").map(Number); const [h2, m2] = b.split(":").map(Number); let d = (h2 * 60 + m2) - (h1 * 60 + m1); if (d < 0) d += 1440; return d; };
  const save = async () => {
    if (!form.fecha || !form.clave || !form.sector.trim() || !form.direccion.trim() || !form.quien_aviso.trim()) { setErr("Fecha, clave, sector, dirección y quién avisó son obligatorios."); return; }
    setSaving(true); setErr(null); setMsg(null);
    try {
      const payload = { ...form, confirmados: form.confirmados };
      await apiFetch("records.create", { collection: "central_alarmas", value: payload, idempotency_key: `alarma-${form.fecha}-${form.hora_aviso}-${Math.random().toString(36).slice(2, 6)}` });
      const nombresConfirmados = form.confirmados.map((f: string) => vols.find((v) => v.folio === f)?.nombre || f).join(", ") || "Sin confirmaciones todavía";
      await apiFetch("records.create", { collection: "registro_emergencias", value: { fecha: form.fecha, clave: form.clave, sector: `${form.sector} · ${form.direccion}`, carro: form.carro, dotacion: form.confirmados.length, tiempo_respuesta: form.hora_salida ? minutosEntre(form.hora_aviso, form.hora_salida) : 0, observaciones: `Aviso de ${form.quien_aviso} a las ${form.hora_aviso}. Salida ${form.hora_salida || "—"} · Llegada ${form.hora_llegada || "—"}. Dotación que confirmó: ${nombresConfirmados}. ${form.observaciones || ""}` }, idempotency_key: `alarma-emerg-${form.fecha}-${form.hora_aviso}-${Math.random().toString(36).slice(2, 6)}` });
      await registrarCambio("Central de Alarmas", "Agregó", `Alarma ${form.clave} · ${form.sector} · ${form.direccion} · aviso de ${form.quien_aviso} · ${form.confirmados.length} confirmaron`, form.quien_registra);
      setShowModal(false); setMsg("Alarma activada y registrada. También quedó guardada en Registro Emergencias."); await load();
    } catch (e: any) { setErr(e.message || "No se pudo guardar la alarma."); } finally { setSaving(false); }
  };
  const confirmar = async (rec: Rec<any>) => {
    const folio = confirmFolio[rec.id]; if (!folio) return;
    const actuales: string[] = Array.isArray(rec.value.confirmados) ? rec.value.confirmados : [];
    if (actuales.includes(folio)) { setErr("Ese voluntario ya confirmó asistencia en esta alarma."); return; }
    setConfirmando(rec.id); setErr(null);
    try { const nuevo = { ...rec.value, confirmados: [...actuales, folio] }; await apiFetch("records.replace", { collection: "central_alarmas", id: rec.id, value: nuevo }); await registrarCambio("Central de Alarmas", "Editó", `Confirmó asistencia ${vols.find((v) => v.folio === folio)?.nombre || folio} en alarma ${rec.value.clave} · ${rec.value.sector}`, rec.value.quien_registra); await load(); } catch (e: any) { setErr(e.message || "No se pudo confirmar."); } finally { setConfirmando(null); }
  };
  const del = async (rec: Rec<any>) => { try { await apiFetch("records.delete", { collection: "central_alarmas", id: rec.id }); await registrarCambio("Central de Alarmas", "Eliminó", `Alarma eliminada ${rec.value.clave} · ${rec.value.sector} · ${rec.value.direccion}`, rec.value.quien_registra); await load(); } catch {} };
  const activas = list.filter((r) => r.value.estado === "Activa");
  return (<div className="w-full max-w-[1440px] mx-auto"><BackToHome onBack={onBack} /><div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden"><div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#A6192E] to-[#0F4C4C] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4"><div><h2 className="font-black text-[22px] flex items-center gap-2.5"><Siren className="w-6 h-6 text-[#C9A227]" /> CENTRAL DE ALARMAS</h2><p className="text-white/80 text-[12px] mt-1 font-semibold">Alarmas activas: {activas.length} · Total registrado: {list.length} · Cada alarma se guarda también en Registro Emergencias.</p></div><button onClick={() => { setForm({ fecha: hoy, hora_aviso: new Date().toTimeString().slice(0, 5), clave: "10-0", sector: "", direccion: "", quien_aviso: "", quien_registra: "", carro: "B-6", hora_salida: "", hora_llegada: "", estado: "Activa", observaciones: "", confirmados: [] }); setShowModal(true); }} className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C9A227] text-black font-black text-[14px] tracking-[0.06em] shadow"><Siren className="w-5 h-5 animate-pulse" /> EMERGENCIA</button></div>{msg && <p role="status" className="mx-5 sm:mx-7 mt-4 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{msg}</p>}{err && <p role="alert" className="mx-5 sm:mx-7 mt-4 p-3 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] text-[12px] font-bold">{err}</p>}<div className="p-5 sm:p-6">{loading ? <p className="text-[12px] font-bold text-[#6A6A6A]">Cargando alarmas…</p> : list.length === 0 ? <p className="text-[13px] font-bold text-[#6A6A6A]">Sin alarmas registradas. Activa EMERGENCIA para registrar la primera.</p> : <div className="space-y-3">{[...list].sort((a, b) => String(b.value.fecha || "").localeCompare(String(a.value.fecha || ""))).map((rec) => { const v = rec.value; const conf: string[] = Array.isArray(v.confirmados) ? v.confirmados : []; return (<article key={rec.id} className="rounded-2xl border border-[#E8E0D3] bg-[#FBF8F1] p-4"><div className="flex flex-wrap items-start justify-between gap-2"><div className="min-w-0"><p className="font-black text-[15px] text-[#0A2A5E] [overflow-wrap:anywhere]">{v.clave} · {v.sector} · {v.direccion}</p><p className="text-[12px] text-[#4A4A4A] mt-0.5">Aviso {formatFecha(v.fecha)} {v.hora_aviso} · Avisó: {v.quien_aviso} · Carro {v.carro}</p><p className="text-[12px] text-[#4A4A4A]">Salida {v.hora_salida || "—"} · Llegada {v.hora_llegada || "—"} · Dotación que confirmó: {conf.length}</p></div><span className={`px-3 py-1 rounded-full text-[11px] font-black ${v.estado === "Activa" ? "bg-[#FEE2E2] text-[#991B1B]" : v.estado === "Atendida" ? "bg-[#DCFCE7] text-[#166534]" : "bg-[#E8E0D3] text-[#4A4A4A]"}`}>{String(v.estado || "").toUpperCase()}</span></div>{conf.length > 0 && <p className="mt-2 text-[12px] font-semibold text-[#0F4C4C] [overflow-wrap:anywhere]">Confirmaron: {conf.map((f) => vols.find((x) => x.folio === f)?.nombre || f).join(", ")}</p>}{v.observaciones && <p className="mt-1 text-[12px] text-[#4A4A4A] [overflow-wrap:anywhere]">{v.observaciones}</p>}<div className="mt-3 flex flex-wrap items-center gap-2"><select value={confirmFolio[rec.id] || ""} onChange={(e) => setConfirmFolio((s) => ({ ...s, [rec.id]: e.target.value }))} className="px-3 py-2 rounded-full border bg-white text-[12px] font-bold outline-none"><option value="">¿Quién confirma asistencia?</option>{vols.map((x) => <option key={x.folio} value={x.folio} disabled={conf.includes(x.folio)}>{x.nombre} ({x.folio}){conf.includes(x.folio) ? " · YA CONFIRMÓ" : ""}</option>)}</select><button onClick={() => confirmar(rec)} disabled={!confirmFolio[rec.id] || confirmando === rec.id} className="px-4 py-2 rounded-full bg-[#2E7D4A] text-white font-black text-[12px] disabled:opacity-60">{confirmando === rec.id ? "Confirmando…" : "CONFIRMO"}</button><button onClick={() => del(rec)} className="ml-auto w-8 h-8 rounded-full bg-[#FEE2E2] text-[#991B1B] inline-flex items-center justify-center"><Trash2 className="w-4 h-4" /></button></div></article>); })}</div>}</div></div><AvisarDotacionPanel vols={vols} /><AvisosVecinosList /><ModalBase open={showModal} onClose={() => setShowModal(false)} title="ACTIVAR EMERGENCIA"><div className="grid sm:grid-cols-2 gap-4"><label className="block text-[11px] font-black text-[#0F4C4C]">FECHA AVISO*<input type="date" value={form.fecha} onChange={(e) => setF("fecha", e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C]">HORA AVISO*<input type="time" value={form.hora_aviso} onChange={(e) => setF("hora_aviso", e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C]">CLAVE*<select value={form.clave} onChange={(e) => setF("clave", e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none">{["10-0", "10-2", "10-3", "10-4", "10-5", "10-6", "10-12", "Otra"].map((c) => <option key={c}>{c}</option>)}</select></label><label className="block text-[11px] font-black text-[#0F4C4C]">CARRO<select value={form.carro} onChange={(e) => setF("carro", e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none">{CARROS.map((c) => <option key={c}>{c}</option>)}</select></label><label className="block text-[11px] font-black text-[#0F4C4C]">SECTOR*<input value={form.sector} onChange={(e) => setF("sector", e.target.value)} placeholder="Menque, Tomé…" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C]">DIRECCIÓN*<input value={form.direccion} onChange={(e) => setF("direccion", e.target.value)} placeholder="Calle y número / referencia" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2">QUIÉN AVISÓ*<input value={form.quien_aviso} onChange={(e) => setF("quien_aviso", e.target.value)} placeholder="Nombre de quien llamó o avisó" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C]">HORA SALIDA<input type="time" value={form.hora_salida} onChange={(e) => setF("hora_salida", e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C]">HORA LLEGADA<input type="time" value={form.hora_llegada} onChange={(e) => setF("hora_llegada", e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><label className="block text-[11px] font-black text-[#0F4C4C]">ESTADO<select value={form.estado} onChange={(e) => setF("estado", e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none"><option>Activa</option><option>Atendida</option><option>Cancelada</option></select></label><label className="block text-[11px] font-black text-[#0F4C4C]">QUIÉN REGISTRA<input value={form.quien_registra} onChange={(e) => setF("quien_registra", e.target.value)} placeholder="Nombre de quien registra" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><div className="sm:col-span-2"><p className="text-[11px] font-black text-[#0F4C4C]">DOTACIÓN QUE CONFIRMA ASISTENCIA · {form.confirmados.length} CONFIRMADO(S)</p><div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[220px] overflow-y-auto pr-1">{vols.map((x) => { const on = form.confirmados.includes(x.folio); return (<button key={x.folio} type="button" onClick={() => toggleConfirm(x.folio)} className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-left text-[12px] font-bold ${on ? "bg-[#DCFCE7] border-[#86EFAC] text-[#166534]" : "bg-white border-[#E8E0D3]"}`}><span className="[overflow-wrap:anywhere]">{x.nombre} ({x.folio})</span><span>{on ? "✓ CONFIRMO" : "Confirmo"}</span></button>); })}</div></div><label className="block text-[11px] font-black text-[#0F4C4C] sm:col-span-2">OBSERVACIONES<textarea value={form.observaciones} onChange={(e) => setF("observaciones", e.target.value)} rows={2} className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-white text-[13px] font-medium outline-none resize-none" /></label></div><div className="mt-6 flex justify-end gap-2"><button onClick={() => setShowModal(false)} className="px-4 py-2.5 rounded-full bg-white border text-[12px] font-bold">CANCELAR</button><button onClick={save} disabled={saving} className="px-6 py-2.5 rounded-full bg-[#A6192E] text-white font-black text-[12px] disabled:opacity-60">{saving ? "Activando…" : "ACTIVAR Y REGISTRAR EMERGENCIA"}</button></div></ModalBase></div>);
}
function HistorialCarroAnual({ onBack }: { onBack?: () => void }) {
  const [bitacora, setBitacora] = useState<any[]>([]);
  const [comb, setComb] = useState<any[]>([]);
  const [anio, setAnio] = useState("2027");
  const [loading, setLoading] = useState(true);
  useEffect(() => { (async () => { try { const [b, c] = await Promise.all([apiFetch("records.list", { collection: "bitacora_carros" }), apiFetch("records.list", { collection: "combustible_mantencion" })]); setBitacora(((b?.records || []) as any[]).map((r: any) => r.value)); setComb(((c?.records || []) as any[]).map((r: any) => r.value)); } catch {} finally { setLoading(false); } })(); }, []);
  const rows = useMemo(() => {
    const m = new Map<string, { carro: string; salidas: number; km: number; litros: number; monto: number; mantenciones: number }>();
    bitacora.filter((v) => String(v.fecha || "").startsWith(anio)).forEach((v) => { const k = String(v.carro || "Sin carro"); const r = m.get(k) || { carro: k, salidas: 0, km: 0, litros: 0, monto: 0, mantenciones: 0 }; r.salidas += 1; r.km += Number(v.km) || 0; m.set(k, r); });
    comb.filter((v) => String(v.fecha || "").startsWith(anio)).forEach((v) => { const k = String(v.carro || "Sin carro"); const r = m.get(k) || { carro: k, salidas: 0, km: 0, litros: 0, monto: 0, mantenciones: 0 }; r.litros += Number(v.litros) || 0; r.monto += Number(v.monto) || 0; r.mantenciones += 1; if (Number(v.km)) r.km = Math.max(r.km, Number(v.km)); m.set(k, r); });
    return [...m.values()].sort((a, b) => b.salidas - a.salidas);
  }, [bitacora, comb, anio]);
  const tot = rows.reduce((a, r) => ({ salidas: a.salidas + r.salidas, km: a.km + r.km, litros: a.litros + r.litros, monto: a.monto + r.monto, mantenciones: a.mantenciones + r.mantenciones }), { salidas: 0, km: 0, litros: 0, monto: 0, mantenciones: 0 });
  return (<div className="bg-white rounded-[20px] border border-[#E8E0D3] p-5 shadow mt-4">{onBack && <BackToHome onBack={onBack} />}<div className="flex flex-wrap items-end justify-between gap-3"><div><h3 className="font-black text-[17px] text-[#0A2A5E] flex items-center gap-2"><Truck className="w-5 h-5 text-[#C9A227]" /> Historial carro por año · Vista anual</h3><p className="text-[12px] text-[#6A6A6A] mt-1">Se calcula desde Bitácora Carros (salidas y km) y Combustible y Mantención (litros, monto y mantenciones).</p></div><label className="block text-[11px] font-black text-[#0F4C4C]">AÑO<select value={anio} onChange={(e) => setAnio(e.target.value)} className="mt-1 px-3 py-2.5 rounded-xl border bg-white text-[13px] font-bold outline-none">{["2027", "2026", "2028"].map((a) => <option key={a}>{a}</option>)}</select></label></div><div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-3">{[{ l: "TOTAL SALIDAS", v: tot.salidas }, { l: "KM TOTAL", v: tot.km.toLocaleString("es-CL") }, { l: "LITROS", v: tot.litros.toLocaleString("es-CL") }, { l: "MONTO", v: `$${tot.monto.toLocaleString("es-CL")}` }, { l: "MANTENCIONES", v: tot.mantenciones }].map((s) => <div key={s.l} className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] p-3"><p className="text-[10px] font-black tracking-[0.12em] text-[#6A6A6A]">{s.l}</p><p className="text-[20px] font-black text-[#0A2A5E] mt-1">{s.v}</p></div>)}</div>{loading ? <p className="mt-4 text-[12px] font-bold text-[#6A6A6A]">Cargando historial anual…</p> : rows.length === 0 ? <p className="mt-4 text-[12px] font-bold text-[#6A6A6A]">Sin salidas ni combustible registrados en {anio}.</p> : <div className="mt-4 overflow-x-auto"><table className="w-full text-left min-w-[720px] text-[13px]"><thead><tr className="bg-[#0F4C4C]/5 text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]"><th className="px-3 py-2">CARRO</th><th className="px-3 py-2">SALIDAS</th><th className="px-3 py-2">KM</th><th className="px-3 py-2">LITROS</th><th className="px-3 py-2">MONTO</th><th className="px-3 py-2">MANTENCIONES</th></tr></thead><tbody>{rows.map((r) => <tr key={r.carro} className="border-t border-[#E8E0D3]"><td className="px-3 py-2 font-black">{r.carro}</td><td className="px-3 py-2">{r.salidas}</td><td className="px-3 py-2">{r.km.toLocaleString("es-CL")}</td><td className="px-3 py-2">{r.litros.toLocaleString("es-CL")}</td><td className="px-3 py-2">${r.monto.toLocaleString("es-CL")}</td><td className="px-3 py-2">{r.mantenciones}</td></tr>)}</tbody></table></div>}<button onClick={() => exportModuleJson(`historial-carro-anual-${anio}.json`, rows)} className="mt-4 px-4 py-2.5 rounded-full bg-[#0F4C4C] text-white font-black text-[12px]">EXPORTAR RESUMEN ANUAL JSON</button></div>);
}
function RespaldoView({ onBack }: { onBack: () => void }) {
  const [list, setList] = useState<Rec<any>[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [actor, setActor] = useState("");
  const load = async () => { setLoading(true); try { const d = await apiFetch("records.list", { collection: "respaldos_semanales" }); setList(((d?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value, created_at: r.created_at }))); } catch {} finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const ultimo = [...list].sort((a, b) => String(b.value.fecha || "").localeCompare(String(a.value.fecha || "")))[0];
  const diasSin = ultimo ? -(diasHasta(ultimo.value.fecha) || 0) : null;
  const vencido = diasSin === null || diasSin > 7;
  const hacerRespaldo = async () => {
    setBusy(true); setErr(null); setMsg(null);
    try { await downloadBackup(); await apiFetch("records.create", { collection: "respaldos_semanales", value: { fecha: new Date().toISOString().slice(0, 10), hora: new Date().toTimeString().slice(0, 5), tipo: "Semanal", detalle: "Respaldo total JSON descargado", actor: actor.trim() || "Sin nombre registrado" }, idempotency_key: `respaldo-${new Date().toISOString().slice(0, 10)}-${Math.random().toString(36).slice(2, 6)}` }); await registrarCambio("Respaldo Semanal", "Agregó", `Respaldo semanal realizado el ${new Date().toISOString().slice(0, 10)}`, actor); setMsg("Respaldo semanal descargado y fecha registrada."); await load(); } catch (e: any) { setErr(e.message || "No se pudo realizar el respaldo."); } finally { setBusy(false); }
  };
  const descargarSolo = async () => { setBusy(true); try { await downloadBackup(); setMsg("JSON total descargado (sin registrar fecha de respaldo)."); } catch { setErr("No se pudo descargar el respaldo."); } finally { setBusy(false); } };
  return (<div className="w-full max-w-[1440px] mx-auto"><BackToHome onBack={onBack} /><div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden"><div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#0F4C4C] to-[#2E7D4A] text-white"><h2 className="font-black text-[22px] flex items-center gap-2.5"><Download className="w-6 h-6 text-[#C9A227]" /> RESPALDO AUTOMÁTICO SEMANAL</h2><p className="text-white/80 text-[12px] mt-1 font-semibold">El respaldo descarga el JSON total de todos los módulos y deja registrada su fecha.</p></div><div className="p-5 sm:p-6">{vencido ? <p role="alert" className="p-4 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] text-[13px] font-black flex items-center gap-2"><AlertTriangle className="w-5 h-5 shrink-0" /> {diasSin === null ? "Sin respaldo registrado todavía. Realiza el primer respaldo semanal." : `Han pasado ${diasSin} días sin respaldo. Realiza el respaldo semanal ahora.`}</p> : <p className="p-4 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[13px] font-black flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> Respaldo al día: último respaldo hace {diasSin} día(s).</p>}<div className="mt-4 grid sm:grid-cols-3 gap-3"><div className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] p-4"><p className="text-[10px] font-black tracking-[0.12em] text-[#6A6A6A]">ÚLTIMO RESPALDO</p><p className="text-[18px] font-black text-[#0A2A5E] mt-1">{ultimo ? `${formatFecha(ultimo.value.fecha)} · ${ultimo.value.hora || ""}` : "—"}</p></div><div className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] p-4"><p className="text-[10px] font-black tracking-[0.12em] text-[#6A6A6A]">DÍAS SIN RESPALDO</p><p className="text-[18px] font-black text-[#0A2A5E] mt-1">{diasSin === null ? "—" : diasSin}</p></div><div className="rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] p-4"><p className="text-[10px] font-black tracking-[0.12em] text-[#6A6A6A]">RESPALDOS REGISTRADOS</p><p className="text-[18px] font-black text-[#0A2A5E] mt-1">{list.length}</p></div></div><div className="mt-4 flex flex-wrap gap-2 items-end"><label className="block text-[11px] font-black text-[#0F4C4C]">QUIÉN REALIZA EL RESPALDO<input value={actor} onChange={(e) => setActor(e.target.value)} placeholder="Nombre de quien respalda" className="mt-1 w-full sm:w-[240px] px-3 py-2.5 rounded-xl border bg-white text-[13px] font-semibold outline-none" /></label><button onClick={hacerRespaldo} disabled={busy} className="px-6 py-2.5 rounded-full bg-[#C9A227] text-black font-black text-[12px] disabled:opacity-60 flex items-center gap-2">{busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />} RESPALDO SEMANAL</button><button onClick={descargarSolo} disabled={busy} className="px-5 py-2.5 rounded-full bg-[#0F4C4C] text-white font-black text-[12px] disabled:opacity-60">DESCARGAR JSON TOTAL</button></div>{msg && <p role="status" className="mt-4 p-3 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-[12px] font-bold">{msg}</p>}{err && <p role="alert" className="mt-4 p-3 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] text-[12px] font-bold">{err}</p>}<div className="mt-5"><p className="text-[11px] font-black tracking-[0.12em] text-[#0F4C4C]">HISTORIAL DE RESPALDOS</p>{loading ? <p className="mt-2 text-[12px] font-bold text-[#6A6A6A]">Cargando…</p> : list.length === 0 ? <p className="mt-2 text-[12px] font-bold text-[#6A6A6A]">Sin respaldos registrados.</p> : <ul className="mt-2 space-y-2">{[...list].sort((a, b) => String(b.value.fecha || "").localeCompare(String(a.value.fecha || ""))).map((r) => <li key={r.id} className="flex flex-wrap justify-between gap-2 rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] px-3 py-2.5 text-[12px] font-semibold"><span>{formatFecha(r.value.fecha)} · {r.value.hora || "—"} · {r.value.tipo}</span><span className="text-[#6A6A6A]">Por: {r.value.actor || "—"}</span></li>)}</ul>}</div></div></div></div>);
}
function HistorialCambiosView({ onBack }: { onBack: () => void }) {
  const [list, setList] = useState<Rec<any>[]>([]);
  const [loading, setLoading] = useState(true);
  const [modulo, setModulo] = useState("todos");
  const [fecha, setFecha] = useState("");
  const [accion, setAccion] = useState("todas");
  useEffect(() => { (async () => { try { const d = await apiFetch("records.list", { collection: "historial_cambios" }); setList(((d?.records || []) as any[]).map((r: any) => ({ id: r.id, value: r.value, created_at: r.created_at }))); } catch {} finally { setLoading(false); } })(); }, []);
  const modulos = useMemo(() => [...new Set(list.map((r) => String(r.value?.modulo || "Sin módulo")))].sort(), [list]);
  const filtered = list.filter((r) => { if (modulo !== "todos" && String(r.value?.modulo) !== modulo) return false; if (accion !== "todas" && String(r.value?.accion) !== accion) return false; if (fecha && String(r.value?.fecha || "") !== fecha) return false; return true; }).sort((a, b) => String(b.value?.fecha_hora || "").localeCompare(String(a.value?.fecha_hora || "")));
  return (<div className="w-full max-w-[1440px] mx-auto"><BackToHome onBack={onBack} /><div className="bg-white rounded-[20px] border border-[#E8E0D3] shadow overflow-hidden"><div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#0F4C4C] to-[#2E7D4A] text-white flex flex-col sm:flex-row justify-between gap-4"><div><h2 className="font-black text-[22px] flex items-center gap-2.5"><History className="w-6 h-6 text-[#C9A227]" /> HISTORIAL DE CAMBIOS</h2><p className="text-white/80 text-[12px] mt-1 font-semibold">Registro automático: quién agregó, editó o eliminó, qué cambió y cuándo. {filtered.length} de {list.length} registros.</p></div><button onClick={() => exportModuleJson(`historial-cambios-${new Date().toISOString().slice(0, 10)}.json`, filtered.map((r) => r.value))} className="px-4 py-2.5 rounded-full bg-white/15 border border-white/20 text-white font-black text-[12px] self-start">EXPORTAR JSON</button></div><div className="px-5 sm:px-7 py-4 bg-[#FBF8F1] border-b border-[#E8E0D3] flex flex-wrap gap-2 items-center"><select value={modulo} onChange={(e) => setModulo(e.target.value)} className="px-3 py-2 rounded-full border bg-white text-[12px] font-bold outline-none"><option value="todos">Todos los módulos</option>{modulos.map((m) => <option key={m}>{m}</option>)}</select><select value={accion} onChange={(e) => setAccion(e.target.value)} className="px-3 py-2 rounded-full border bg-white text-[12px] font-bold outline-none"><option value="todas">Todas las acciones</option><option>Agregó</option><option>Editó</option><option>Eliminó</option></select><label className="flex items-center gap-2 text-[12px] font-bold">Fecha<input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} className="px-3 py-2 rounded-full border bg-white text-[12px] font-bold outline-none" /></label>{fecha && <button onClick={() => setFecha("")} className="text-[11px] font-black text-[#A6192E]">LIMPIAR FECHA</button>}</div>{loading ? <p className="p-6 text-[12px] font-bold text-[#6A6A6A]">Cargando historial…</p> : filtered.length === 0 ? <p className="p-6 text-[13px] font-bold text-[#6A6A6A]">Sin cambios registrados para este filtro. Los cambios nuevos aparecen aquí automáticamente.</p> : <div className="overflow-x-auto"><table className="w-full text-left min-w-[820px] text-[13px]"><thead><tr className="bg-[#0F4C4C]/5 text-[10px] font-black tracking-[0.12em] text-[#0F4C4C]"><th className="px-4 py-3">FECHA / HORA</th><th className="px-4 py-3">MÓDULO</th><th className="px-4 py-3">ACCIÓN</th><th className="px-4 py-3">QUIÉN</th><th className="px-4 py-3">QUÉ CAMBIÓ</th></tr></thead><tbody>{filtered.map((r) => <tr key={r.id} className="border-t border-[#E8E0D3]"><td className="px-4 py-3 font-bold mono">{r.value.fecha_hora ? new Date(r.value.fecha_hora).toLocaleString("es-CL") : formatFecha(r.value.fecha)}</td><td className="px-4 py-3 font-bold">{r.value.modulo}</td><td className="px-4 py-3"><span className={`px-2.5 py-1 rounded-full text-[11px] font-black ${r.value.accion === "Eliminó" ? "bg-[#FEE2E2] text-[#991B1B]" : r.value.accion === "Editó" ? "bg-[#FEF9C3] text-[#854D0E]" : "bg-[#DCFCE7] text-[#166534]"}`}>{r.value.accion}</span></td><td className="px-4 py-3 font-semibold [overflow-wrap:anywhere]">{r.value.actor}</td><td className="px-4 py-3 [overflow-wrap:anywhere]">{r.value.detalle}</td></tr>)}</tbody></table></div>}</div></div>);
}
function PortadaView({ vols, counts, onOpen, onGlobalSearch }: { vols: Vol[]; counts: { guardias: number | null; acuartelamientos: number | null; emergencias: number | null; asistenciaMes: string; saldoTesoreria: number | null; carrosOperativos: number | null; alertasVencidas: number | null; alertasProntas: number | null }; onOpen: (v: ViewMode, g: NavGroup) => void; onGlobalSearch?: (q: string) => void }) {
  const modules: { view: ViewMode; group: NavGroup; icon: React.ReactNode; name: string; desc: string }[] = [
    { view: "credenciales", group: "principal", icon: <IdCard className="w-6 h-6" />, name: "Credenciales", desc: "Ver y descargar credenciales SEXTA-001 a SEXTA-016." },
    { view: "afiche", group: "principal", icon: <Flag className="w-6 h-6" />, name: "Oficialidad 2027-2028", desc: "Afiche de la parte administrativa y operativa." },
    { view: "ficha", group: "principal", icon: <UserRound className="w-6 h-6" />, name: "Ficha Voluntario", desc: "Ficha personal por cada voluntario." },
    { view: "guardias", group: "operativo", icon: <Shield className="w-6 h-6" />, name: "Guardias Preventivas 2027", desc: "Registro y control de guardias preventivas." },
    { view: "acuartelamientos", group: "operativo", icon: <Siren className="w-6 h-6" />, name: "Acuartelamiento General 2027", desc: "Llamados generales y asistencia con semáforo." },
    { view: "amonestaciones", group: "administrativa", icon: <ScrollText className="w-6 h-6" />, name: "Amonestaciones", desc: "Carta por inasistencia a citación obligatoria." },
    { view: "asistencia", group: "operativo", icon: <QrCode className="w-6 h-6" />, name: "Asistencia QR", desc: "Control de asistencia por folio y tipo." },
    { view: "bitacora", group: "operativo", icon: <Truck className="w-6 h-6" />, name: "Bitácora Carros", desc: "Salidas y llegadas por carro." },
    { view: "libro_guardia", group: "operativo", icon: <BookOpen className="w-6 h-6" />, name: "Libro de Guardia", desc: "Registro diario de guardia y novedades." },
    { view: "citaciones", group: "operativo", icon: <Megaphone className="w-6 h-6" />, name: "Citación Obligatoria", desc: "Citaciones con texto listo para aviso." },
    { view: "emergencias", group: "operativo", icon: <Flame className="w-6 h-6" />, name: "Emergencias", desc: "Registro de emergencias atendidas." },
    { view: "inventario", group: "material", icon: <Package className="w-6 h-6" />, name: "Inventario", desc: "Material menor y mayor de la Compañía." },
    { view: "epp", group: "material", icon: <HardHat className="w-6 h-6" />, name: "Control EPP", desc: "Equipo de protección personal por voluntario." },
    { view: "combustible", group: "material", icon: <Fuel className="w-6 h-6" />, name: "Combustible y Mantención", desc: "Combustible, mantención y revisión por carro." },
    { view: "actas", group: "administrativa", icon: <FileText className="w-6 h-6" />, name: "Actas de Reunión", desc: "Actas, acuerdos y firmas de reunión." },
    { view: "tesoreria", group: "administrativa", icon: <Wallet className="w-6 h-6" />, name: "Tesorería", desc: "Ingresos, egresos y saldo de tesorería." },
    { view: "oficios", group: "administrativa", icon: <Send className="w-6 h-6" />, name: "Oficios", desc: "Oficios enviados y recibidos con correlativo." },
    { view: "hoja_vida", group: "administrativa", icon: <ClipboardList className="w-6 h-6" />, name: "Hoja de Vida", desc: "Historial cronológico por voluntario." },
    { view: "visitas", group: "comunidad", icon: <HeartHandshake className="w-6 h-6" />, name: "Visitas y Prevención", desc: "Charlas, simulacros y prevención comunitaria." },
    { view: "postulantes", group: "administrativa", icon: <UserPlus className="w-6 h-6" />, name: "Postulantes Aspirantes / Cadetes", desc: "Postulación, etapa y documentos de aspirantes." },
    { view: "alertas", group: "principal", icon: <AlertTriangle className="w-6 h-6" />, name: "Alertas de Vencimiento", desc: "Licencias, EPP, revisión técnica, cursos y credenciales Dic 2027." },
    { view: "calendario", group: "principal", icon: <CalendarDays className="w-6 h-6" />, name: "Calendario 2027", desc: "Guardias, reuniones, ejercicios y citaciones por día." },
    { view: "busqueda", group: "principal", icon: <Search className="w-6 h-6" />, name: "Búsqueda Global", desc: "Un voluntario, toda su información en una sola vista." },
    { view: "grifos", group: "material", icon: <MapPin className="w-6 h-6" />, name: "Registro Grifos", desc: "Ubicación, sector, estado y última revisión por grifo." },
    { view: "mapa_grifos", group: "material", icon: <MapPin className="w-6 h-6" />, name: "Mapa Grifos y Sectores", desc: "Lista y panel por sector: calle, punto de agua, calle sin salida y riesgo." },
    { view: "informe_mensual", group: "principal", icon: <FileText className="w-6 h-6" />, name: "Informe Mensual", desc: "Informe automático del mes para entregar al Cuerpo." },
    { view: "felicitaciones", group: "administrativa", icon: <HeartHandshake className="w-6 h-6" />, name: "Felicitaciones y Reconocimientos", desc: "Constancia positiva que queda en la hoja de vida." },
    { view: "banco_fotos", group: "operativo", icon: <span aria-hidden="true" className="text-[22px] leading-none">📸</span>, name: "Banco de Fotos", desc: "Fotos de emergencias agrupadas por emergencia, con marca para informe o redes." },
    { view: "votacion", group: "administrativa", icon: <span aria-hidden="true" className="text-[22px] leading-none">🗳️</span>, name: "Votación Compañía", desc: "Votaciones de compañía con resultados en vivo y acta automática al cerrar." },
    { view: "central_alarmas", group: "operativo", icon: <Siren className="w-6 h-6" />, name: "Central de Alarmas", desc: "Botón EMERGENCIA, aviso, confirmación de dotación y conexión con Registro Emergencias." },
    { view: "qr_cuartel", group: "operativo", icon: <QrCode className="w-6 h-6" />, name: "QR Cuartel", desc: "QR grande para la puerta del cuartel: registra la llegada con hora exacta." },
    { view: "portal_vecinos", group: "comunidad", icon: <Home className="w-6 h-6" />, name: "Portal Vecinos", desc: "Vista pública: teléfono de emergencia, campañas, actividades y aviso a vecinos." },
    { view: "panel_mando", group: "principal", icon: <BarChart3 className="w-6 h-6" />, name: "Panel Mando", desc: "Resumen en una pantalla para Director y Capitán." },
    { view: "donaciones", group: "administrativa", icon: <HeartHandshake className="w-6 h-6" />, name: "Donaciones en Línea", desc: "Donante, monto, medio, comprobante correlativo y total donado." },
    { view: "oficios_constancias", group: "administrativa", icon: <Send className="w-6 h-6" />, name: "Oficios y Constancias", desc: "Firma digital y timbre Sexta 6, listo para entregar." },
    { view: "uniformes", group: "material", icon: <Shirt className="w-6 h-6" />, name: "Control Uniformes por Talla", desc: "Chaquetón, pantalón, casco y botas: talla, stock, asignado y alerta de stock bajo." },
    { view: "mantencion_preventiva", group: "material", icon: <HardHat className="w-6 h-6" />, name: "Mantención Preventiva", desc: "Manguera, ERA, pitón, escala y motosierra: frecuencia, próxima revisión y alertas." },
    { view: "socios", group: "administrativa", icon: <Wallet className="w-6 h-6" />, name: "Cuotas y Socios Cooperadores", desc: "Socio, RUT, cuota, estado Al día / Debe, fecha de pago, recibo y saldo mensual." },
    { view: "documentos_cia", group: "administrativa", icon: <FolderOpen className="w-6 h-6" />, name: "Documentos Compañía", desc: "Personalidad jurídica, estatutos, seguro y revisión del cuartel con alerta de vencimiento." },
    { view: "puntos_criticos", group: "comunidad", icon: <MapPin className="w-6 h-6" />, name: "Vecinos y Puntos Críticos", desc: "Adulto mayor solo, electrodependiente, bodega de combustible y colegios por prioridad." },
    { view: "campanas", group: "administrativa", icon: <Megaphone className="w-6 h-6" />, name: "Campañas y Colectas", desc: "Rifa, bingo y colecta: talonario, quién vendió, recaudado, gasto y saldo automático." },
    { view: "hoja_vida_carro", group: "material", icon: <Truck className="w-6 h-6" />, name: "Hoja de Vida Carro / Cuartel", desc: "Por carro o cuartel: reparaciones, mejoras y donaciones con fecha y monto." },
    { view: "respaldo", group: "principal", icon: <Download className="w-6 h-6" />, name: "Respaldo Automático Semanal", desc: "Respaldo semanal, fecha del último respaldo y aviso si pasan más de 7 días." },
    { view: "historial_cambios", group: "principal", icon: <History className="w-6 h-6" />, name: "Historial de Cambios", desc: "Quién agregó, editó o eliminó, qué cambió y cuándo, con filtro por módulo y fecha." },
  ];
  const [globalQ, setGlobalQ] = useState("");
  const [showInstall, setShowInstall] = useState(false);
  const summary = [
    { label: "VOLUNTARIOS ACTIVOS", value: vols.length, icon: <Users className="w-5 h-5" /> },
    { label: "% ASISTENCIA MES", value: counts.asistenciaMes, icon: <CheckCircle2 className="w-5 h-5" /> },
    { label: "GUARDIAS 2027", value: counts.guardias ?? "—", icon: <Shield className="w-5 h-5" /> },
    { label: "ACUARTELAMIENTOS", value: counts.acuartelamientos ?? "—", icon: <Siren className="w-5 h-5" /> },
    { label: "SALDO TESORERÍA", value: counts.saldoTesoreria === null ? "—" : `$${counts.saldoTesoreria.toLocaleString("es-CL")}`, icon: <Wallet className="w-5 h-5" /> },
    { label: "CARROS OPERATIVOS", value: counts.carrosOperativos ?? "—", icon: <Truck className="w-5 h-5" /> },
  ];
  return (
    <div className="w-full overflow-x-clip" style={{ background: "#0f4c4c", backgroundImage: "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), radial-gradient(rgba(212,175,55,0.08) 1px, transparent 1px)", backgroundSize: "22px 22px, 34px 34px", backgroundPosition: "0 0, 11px 17px" }}>
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 pt-14 sm:pt-16 pb-10 sm:pb-14 text-center text-white" style={{ boxSizing: "border-box" }}>
        <div className="flex items-end justify-center gap-4 sm:gap-6">
          <div className="w-[74px] h-[74px] sm:w-[96px] sm:h-[96px] rounded-full border-[3px] border-[#D4AF37] bg-white overflow-hidden shrink-0 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
            <img src={logoCiaNuevoUrl} alt="Logo Bomberos de Chile" className="w-full h-full object-cover block" />
          </div>
          <div className="w-[132px] h-[132px] sm:w-[180px] sm:h-[180px] rounded-full border-4 border-[#D4AF37] bg-white overflow-hidden shrink-0 shadow-[0_16px_40px_rgba(0,0,0,0.4)]">
            <img src={logoSextaUrl} alt="Logo Sexta 6 Menque" className="w-full h-full object-cover block" />
          </div>
          <div className="w-[74px] h-[74px] sm:w-[96px] sm:h-[96px] rounded-full border-[3px] border-[#D4AF37] bg-white overflow-hidden shrink-0 shadow-[0_10px_30px_rgba(0,0,0,0.35)] hidden sm:block">
            <img src={logoCiaNuevoUrl} alt="Logo Bomberos de Chile" className="w-full h-full object-cover block" />
          </div>
        </div>
        <span className="mt-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37] text-black font-black text-[11px] sm:text-[12px] tracking-[0.18em]"><CalendarDays className="w-4 h-4" /> AÑO 2027-2028</span>
        <h1 className="mt-4 font-black leading-[1.08] tracking-[-0.02em] text-[clamp(26px,6.5vw,64px)] py-2 px-1 text-center [word-break:normal] break-words">CUERPO DE BOMBEROS<br className="sm:hidden" /> DE TOMÉ</h1>
        <p className="mt-3 font-black tracking-[0.14em] text-[#D4AF37] text-[clamp(15px,3.5vw,26px)]">SEXTA COMPAÑÍA - MENQUE</p>
        <p className="mt-3 text-white/85 font-semibold text-[13px] sm:text-[16px]">Fundada el 20 de enero de 1959 - Abnegación y Constancia</p>
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 max-w-[1200px] mx-auto text-center items-stretch">
          {summary.map((s) => (
            <div key={s.label} className="rounded-2xl border border-white/20 bg-white/10 px-3 py-4 flex items-center justify-center gap-2.5 h-full min-h-[84px]" style={{ boxSizing: "border-box" }}>
              <span className="w-10 h-10 shrink-0 rounded-full bg-[#D4AF37] text-black flex items-center justify-center">{s.icon}</span>
              <span className="min-w-0 flex-1 text-center"><span className="block font-black leading-none text-[clamp(18px,5vw,30px)] [overflow-wrap:anywhere]">{s.value}</span><span className="block mt-1.5 text-[7px] min-[400px]:text-[8px] sm:text-[10px] font-black tracking-[0.02em] sm:tracking-[0.08em] leading-snug text-white/75 whitespace-nowrap text-center">{s.label}</span></span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[12px] font-bold text-white/70">Resumen calculado desde los registros guardados: asistencia del mes, guardias, acuartelamientos, saldo de tesorería y carros operativos.</p>
        <div className="mt-5 max-w-[760px] mx-auto">
          <form onSubmit={(e) => { e.preventDefault(); if (onGlobalSearch) onGlobalSearch(globalQ); }} className="flex gap-2 bg-white rounded-full p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
            <div className="relative flex-1 min-w-0"><Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" /><input value={globalQ} onChange={(e) => setGlobalQ(e.target.value)} placeholder="Búsqueda global: escribe el nombre del voluntario…" className="w-full pl-10 pr-3 py-2.5 rounded-full bg-transparent text-[14px] font-bold text-black placeholder:text-neutral-500 outline-none" /></div>
            <button type="submit" className="shrink-0 px-5 py-2.5 rounded-full bg-[#C9A227] text-black font-black text-[13px]">BUSCAR</button>
          </form>
          <p className="mt-2 text-[11px] font-bold text-white/70">Muestra ficha, guardias, amonestaciones, asistencia, EPP y cursos de ese voluntario en una sola vista.</p>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <button onClick={() => onOpen("central_alarmas", "operativo")} className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#A6192E] text-white font-black text-[14px] sm:text-[16px] tracking-[0.08em] border-2 border-[#C9A227] shadow-[0_10px_30px_rgba(166,25,46,0.45)] hover:bg-[#8B0000]"><Siren className="w-5 h-5 animate-pulse" /> EMERGENCIA</button>
          <button onClick={() => onOpen("alertas", "principal")} className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#A6192E] text-white font-black text-[12px] border border-white/20"><AlertTriangle className="w-4 h-4" /> ALERTAS: {counts.alertasVencidas ?? "—"} VENCIDAS · {counts.alertasProntas ?? "—"} VENCEN EN 30 DÍAS</button>
          <button onClick={() => onOpen("calendario", "principal")} className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/15 text-white font-black text-[12px] border border-white/20"><CalendarDays className="w-4 h-4" /> CALENDARIO 2027</button>
          <button onClick={() => setShowInstall((s) => !s)} className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#C9A227] text-black font-black text-[12px] border border-[#C9A227]">Instalar App</button>
          <BackupButton />
          {showInstall && (<div className="w-full max-w-[640px] mx-auto mt-2 rounded-2xl bg-white text-black p-4 text-left shadow-[0_10px_30px_rgba(0,0,0,0.3)]"><p className="font-black text-[13px] text-[#0A2A5E]">Cómo instalar la app en tu pantalla de inicio</p><p className="mt-2 text-[13px] font-semibold"><b>En Android:</b> menú del navegador &gt; Agregar a pantalla principal.</p><p className="mt-1 text-[13px] font-semibold"><b>En iPhone:</b> Compartir &gt; Agregar a pantalla de inicio.</p><button onClick={() => setShowInstall(false)} className="mt-3 px-4 py-2 rounded-full bg-[#0F4C4C] text-white font-black text-[12px]">CERRAR</button></div>)}
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 pb-12 sm:pb-16">
        <div className="flex items-center justify-center gap-3 mb-5">
          <span className="h-px w-10 sm:w-16 bg-[#D4AF37]/60" />
          <h2 className="font-black text-white tracking-[0.18em] text-[13px] sm:text-[16px] text-center">MÓDULOS SEXTA COMPAÑÍA</h2>
          <span className="h-px w-10 sm:w-16 bg-[#D4AF37]/60" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 items-stretch">
          {modules.map((m, i) => (
            <button key={m.view} onClick={() => onOpen(m.view, m.group)} className="group w-full h-full min-h-[132px] flex flex-col rounded-[20px] bg-white p-4 sm:p-5 text-left shadow-[0_10px_30px_rgba(0,0,0,0.25)] border-2 border-transparent hover:border-[#D4AF37] hover:-translate-y-0.5 transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D4AF37]" style={{ boxSizing: "border-box" }}>
              <span className="flex items-start justify-between gap-2">
                <span className="w-12 h-12 rounded-2xl bg-[#0f4c4c] text-[#D4AF37] flex items-center justify-center shrink-0 group-hover:bg-[#2E7D4A] transition-colors">{m.icon}</span>
                <span className="text-[11px] font-black text-[#0f4c4c]/40 mono">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <span className="block mt-3 font-black text-[16px] sm:text-[17px] leading-tight text-[#0A2A5E] [word-break:normal] break-words">{m.name}</span>
              <span className="block mt-1 text-[12px] leading-snug font-semibold text-[#4A4A4A]">{m.desc}</span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-black tracking-[0.1em] text-[#0f4c4c]">ABRIR MÓDULO <span aria-hidden="true">→</span></span>
            </button>
          ))}
        </div>
        <div className="mt-8 max-w-[1200px] mx-auto"><RankingPanel vols={vols} /></div>
        <p className="mt-8 text-center text-[11px] font-bold tracking-[0.12em] text-white/70">SEXTA COMPAÑÍA MENQUE · CUERPO DE BOMBEROS DE TOMÉ · DISCIPLINA Y TRABAJO</p>
      </div>
    </div>
  );
}

export default function App() {
  const [vols, setVols] = useState<Vol[]>(INITIAL);
  const [selected, setSelected] = useState(13);
  const [search, setSearch] = useState("");
  const [copyMode, setCopyMode] = useState<CopyMode>("cargo");
  const [view, setView] = useState<ViewMode>("portada");
  const [navGroup, setNavGroup] = useState<"principal" | "operativo" | "material" | "administrativa" | "comunidad">("principal");
  const [homeCounts, setHomeCounts] = useState<{ guardias: number | null; acuartelamientos: number | null; emergencias: number | null; asistenciaMes: string; saldoTesoreria: number | null; carrosOperativos: number | null; alertasVencidas: number | null; alertasProntas: number | null }>({ guardias: null, acuartelamientos: null, emergencias: null, asistenciaMes: "—", saldoTesoreria: null, carrosOperativos: null, alertasVencidas: null, alertasProntas: null });
  const [globalQuery, setGlobalQuery] = useState("");
  useEffect(() => { try { const p = new URLSearchParams(window.location.search); if (p.get("vista") === "central_alarmas") { setView("central_alarmas"); setNavGroup("operativo"); } document.title = "Sexta Menque"; } catch {} }, []);
  useEffect(() => {
    (async () => {
      try {
        const [g, a, e, asist, tes, comb] = await Promise.all([
          apiFetch("records.list", { collection: "guardias_preventivas" }),
          apiFetch("records.list", { collection: "acuartelamientos" }),
          apiFetch("records.list", { collection: "registro_emergencias" }),
          apiFetch("records.list", { collection: "asistencias_qr" }),
          apiFetch("records.list", { collection: "tesoreria" }),
          apiFetch("records.list", { collection: "combustible_mantencion" }),
        ]);
        const mesActual = new Date().toISOString().slice(0, 7);
        const asistMes = ((asist?.records || []) as any[]).map((r: any) => r.value).filter((v: any) => String(v?.fecha || "").startsWith(mesActual));
        const jornadas = new Set(asistMes.map((v: any) => v?.fecha));
        const asistenciaMes = jornadas.size ? `${Math.min(100, Math.round((asistMes.length / (vols.length * jornadas.size)) * 100))}%` : "—";
        const tesVals = ((tes?.records || []) as any[]).map((r: any) => r.value);
        const saldoTesoreria = tesVals.reduce((acc: number, v: any) => acc + (v?.tipo === "Ingreso" ? (Number(v.monto) || 0) : -(Number(v.monto) || 0)), 0);
        const porCarro = new Map<string, string>(); ((comb?.records || []) as any[]).forEach((r: any) => { const v = r.value || {}; if (v.carro) { const prev = porCarro.get(v.carro); if (!prev || String(v.fecha || "") > prev) porCarro.set(v.carro, String(v.fecha || "")); } });
        const combVals = ((comb?.records || []) as any[]).map((r: any) => r.value);
        const ultimos: Record<string, any> = {}; combVals.forEach((v: any) => { if (v?.carro && (!ultimos[v.carro] || String(v.fecha || "") > String(ultimos[v.carro].fecha || ""))) ultimos[v.carro] = v; });
        const carrosOperativos = Object.values(ultimos).filter((v: any) => !v.revision_tecnica || (daysTo(v.revision_tecnica) ?? 0) >= 0).length;
        const alertas = await loadAlertas(vols);
        setHomeCounts({ guardias: (g?.records || []).length, acuartelamientos: (a?.records || []).length, emergencias: (e?.records || []).length, asistenciaMes, saldoTesoreria, carrosOperativos, alertasVencidas: alertas.filter((x) => x.estado === "vencido").length, alertasProntas: alertas.filter((x) => x.estado === "pronto").length });
      } catch {}
    })();
  }, [vols]);
  const goView = (v: ViewMode, g: typeof navGroup) => { setView(v); setNavGroup(g); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">("idle");
  const [downloading, setDownloading] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadMessage, setDownloadMessage] = useState("");
  const recordIds = useRef<Record<number, string>>({});
  const timer = useRef<any>(null);

  const [unifiedPhotos, setUnifiedPhotos] = useState<Record<string, string>>({});
  const cur = vols[selected];

  useEffect(() => {
    let active = true;
    Object.entries(PHOTOS).forEach(([folio, src]) => {
      unifyPhotoBackground(src).then((unified) => {
        if (active && unified !== src) setUnifiedPhotos((prev) => (prev[folio] === unified ? prev : { ...prev, [folio]: unified }));
      }).catch(() => {});
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const data = await apiFetch("records.list", { collection: "credenciales" });
        const recs = data?.records || [];
        if (!recs.length) return;
        setVols(prev => {
          const next = [...prev];
          const byFolio = new Map(prev.map((v,i)=>[v.folio,i]));
          recs.forEach((r:any)=>{
            const folio = typeof r.value?.folio === "string" ? r.value.folio : null;
            const idx = folio ? byFolio.get(folio) : (typeof r.value?.volIndex === "number" ? r.value.volIndex : undefined);
            if (typeof idx !== "number" || !next[idx]) return;
            recordIds.current[idx]=r.id;
            const val=r.value||{};
            next[idx]={...next[idx],
              telefonoEmergencia: typeof val.telefonoEmergencia === "string" ? val.telefonoEmergencia : typeof val.telefono === "string" ? val.telefono : next[idx].telefonoEmergencia,
              grupoSanguineo: typeof val.grupoSanguineo === "string" ? val.grupoSanguineo : typeof val.grupo === "string" ? val.grupo : next[idx].grupoSanguineo,
              rut: typeof val.rut === "string" && val.rut ? val.rut : next[idx].rut,
              regGeneral: typeof val.regGeneral === "string" && val.regGeneral ? val.regGeneral : next[idx].regGeneral,
              fechaIngreso: typeof val.fechaIngreso === "string" && val.fechaIngreso ? val.fechaIngreso : next[idx].fechaIngreso,
            };
          });
          return next;
        });
      } catch {}
    })();
  }, []);

  const persist = async (idx:number, value:Vol) => {
    setSaveState("saving");
    const payload = { volIndex: idx, ...value };
    try {
      const existing = recordIds.current[idx];
      if (existing) {
        await apiFetch("records.replace", { collection:"credenciales", id: existing, value: payload });
      } else {
        const data = await apiFetch("records.create", { collection:"credenciales", value: payload });
        if ((data as any)?.id) recordIds.current[idx]=(data as any).id;
      }
      setSaveState("saved"); setTimeout(()=>setSaveState("idle"), 1800);
    } catch { setSaveState("idle"); }
  };

  const updateField = (field: keyof Vol, val: string) => {
    const next = vols.map((v,i)=> i===selected ? {...v, [field]: val} : v);
    setVols(next);
    const snap = next[selected]; const idx = selected;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(()=>persist(idx,snap), 650);
  };

  const filtered = useMemo(()=>{
    const q = search.toLowerCase().trim();
    return vols.map((v,i)=>({v,i})).filter(({v})=>!q || v.nombre.toLowerCase().includes(q) || v.folio.toLowerCase().includes(q) || v.cargo.toLowerCase().includes(q));
  }, [vols, search]);

  const curLabel = voluntarioLabel(cur);
  const displayCargo = copyMode === "voluntario" ? curLabel : undefined;
  const curHonorario = computeHonorario(cur);
  const cargoFor = (item: Vol) => copyMode === "voluntario" ? voluntarioLabel(item) : undefined;
  const handleDownloadOne = async (item: Vol) => {
    if (downloading) return;
    setDownloading(item.folio); setDownloadMessage("");
    try { await downloadCredentialPng(item, cargoFor(item)); setDownloadMessage(`Descargada: ${slugFileName(item)}`); }
    catch { setDownloadMessage("No se pudo descargar la credencial. Inténtalo de nuevo."); }
    finally { setDownloading(null); }
  };
  const handleDownloadAll = async () => {
    if (downloading) return;
    setDownloading("all"); setDownloadProgress(0); setDownloadMessage("");
    try {
      for (let i = 0; i < vols.length; i++) {
        setDownloadProgress(i + 1);
        await downloadCredentialPng(vols[i], cargoFor(vols[i]));
        await new Promise((r) => setTimeout(r, 300));
      }
      setDownloadMessage(`Descargadas las ${vols.length} credenciales, una por una.`);
    } catch { setDownloadMessage("No se pudo completar la descarga de todas. Las ya descargadas quedan guardadas."); }
    finally { setDownloading(null); setDownloadProgress(0); }
  };

  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", minHeight: "100vh", background: "#F6F3EF" }} className="w-full overflow-x-clip">
      <header data-safe-area-sticky-top style={{ top: "var(--safe-area-inset-top)" }} className="sticky z-20 border-b-[3px] bg-[#1A1A1A] text-white">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2.5" style={{ boxSizing: "border-box" }}>
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-[2px] border-[#C9A227] bg-white overflow-hidden shrink-0">
              <img src={logoCiaNuevoUrl} alt="Sexta Menque" className="w-full h-full object-cover" />
            </div>
            <div className="min-w-0 hidden sm:block">
              <p className="font-black text-[13px] leading-tight [overflow-wrap:anywhere]">Sexta Compañía — Menque 2027</p>
              <p className="text-[10px] tracking-[0.16em] font-bold text-[#C9A227]">DISCIPLINA Y TRABAJO · 1959</p>
            </div>
            <p className="sm:hidden font-black text-[12px] leading-tight">Sexta Menque 2027</p>
          </div>

          <div className="flex items-center gap-1.5 w-full sm:w-auto order-3 sm:order-none mt-2 sm:mt-0 flex-nowrap overflow-x-auto pb-1 sm:pb-0 [&>button]:shrink-0">
            {view!=="portada" && <button onClick={()=>goView("portada", "principal")} className="px-2.5 sm:px-3.5 py-2 rounded-full text-[11px] sm:text-[12px] font-black tracking-[0.02em] border transition-all flex items-center gap-1 bg-[#C9A227] text-black border-[#C9A227] hover:bg-[#D4AF37]"><Home className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Volver a Portada</button>}
            <button onClick={()=>{ if (view==="portal_vecinos") { goView("portada", "principal"); } else { goView("portal_vecinos", "comunidad"); } }} className="px-2.5 sm:px-3.5 py-2 rounded-full text-[11px] sm:text-[12px] font-black tracking-[0.02em] border bg-[#2E7D4A] text-white border-[#2E7D4A] hover:bg-[#25703F]">{view==="portal_vecinos" ? "Cambiar a Vista Interna" : "Cambiar a Vista Vecinos"}</button>
            <button onClick={()=>setView("credenciales")} className={`px-2.5 sm:px-3.5 py-2 rounded-full text-[11px] sm:text-[12px] font-black tracking-[0.02em] border transition-all ${view==="credenciales" ? "bg-[#C9A227] text-black border-[#C9A227]" : "bg-white/10 text-white border-white/15 hover:bg-white/15"}`}>Credenciales</button>
            <button onClick={()=>setView("afiche")} className={`px-2.5 sm:px-3.5 py-2 rounded-full text-[11px] sm:text-[12px] font-black tracking-[0.02em] border transition-all flex items-center gap-1 ${view==="afiche" ? "bg-[#A6192E] text-white border-[#A6192E] shadow-[0_4px_12px_rgba(166,25,46,0.3)]" : "bg-white/10 text-white border-white/15 hover:bg-white/15"}`}><Flag className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Afiche</button>
            <button onClick={()=>setView("guardias")} className={`px-2.5 sm:px-3.5 py-2 rounded-full text-[11px] sm:text-[12px] font-black tracking-[0.02em] border transition-all flex items-center gap-1 ${view==="guardias" ? "bg-[#0F4C4C] text-white border-[#2E7D4A] shadow-[0_4px_12px_rgba(15,76,76,0.3)]" : "bg-white/10 text-white border-white/15 hover:bg-white/15"}`}><Shield className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Guardias 2027</button>
            <button onClick={()=>setView("acuartelamientos")} className={`px-2.5 sm:px-3.5 py-2 rounded-full text-[11px] sm:text-[12px] font-black tracking-[0.02em] border transition-all flex items-center gap-1 ${view==="acuartelamientos" ? "bg-[#0A2A5E] text-white border-[#C9A227]/30 shadow-[0_4px_12px_rgba(10,42,94,0.3)]" : "bg-white/10 text-white border-white/15 hover:bg-white/15"}`}><Siren className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Acuartelamientos 2027</button>
            <button onClick={()=>setView("amonestaciones")} className={`px-2.5 sm:px-3.5 py-2 rounded-full text-[11px] sm:text-[12px] font-black tracking-[0.02em] border transition-all flex items-center gap-1 ${view==="amonestaciones" ? "bg-[#0F4C4C] text-white border-[#C9A227] shadow-[0_4px_12px_rgba(15,76,76,0.3)]" : "bg-white/10 text-white border-white/15 hover:bg-white/15"}`}><FileText className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Amonestaciones</button>
            <button onClick={()=>setView("ficha")} className={`px-2.5 sm:px-3.5 py-2 rounded-full text-[11px] sm:text-[12px] font-black tracking-[0.02em] border transition-all flex items-center gap-1 ${view==="ficha" ? "bg-[#2E7D4A] text-white border-[#C9A227] shadow-[0_4px_12px_rgba(46,125,74,0.35)]" : "bg-white/10 text-white border-white/15 hover:bg-white/15"}`}><UserRound className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Ficha Voluntario</button>
          </div>

          <div className="hidden xl:flex items-center gap-2 text-[11px] font-bold">
            {view==="credenciales" && (
              <>
                <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10">{cur.folio}</span>
                <span className="px-2.5 py-1 rounded-full bg-[#C9A227] text-black">{displayCargoFor(cur, displayCargo)}</span>
                {curHonorario && <span className="px-2.5 py-1 rounded-full bg-[#0F4C4C] text-white border border-white/10">{curHonorario}</span>}
              </>
            )}
            {view==="afiche" && <span className="px-2.5 py-1 rounded-full bg-[#0A2A5E] border border-[#C9A227]/30 text-[#C9A227]">OFICIALIDAD 2027-2028 · 9 CARGOS</span>}
            {view==="guardias" && <span className="px-2.5 py-1 rounded-full bg-[#0F4C4C] border border-[#2E7D4A]/30 text-[#C9A227]">GUARDIAS PREVENTIVAS · 2027</span>}
            {view==="acuartelamientos" && <span className="px-2.5 py-1 rounded-full bg-[#0A2A5E] border border-[#C9A227]/30 text-[#C9A227]">ACUARTELAMIENTO GENERAL · 2027</span>}
            {view==="amonestaciones" && <span className="px-2.5 py-1 rounded-full bg-[#0F4C4C] border border-[#C9A227]/30 text-[#C9A227]">CARTA DE AMONESTACIÓN · INASISTENCIA</span>}
            {view==="ficha" && <span className="px-2.5 py-1 rounded-full bg-[#2E7D4A] border border-[#C9A227]/30 text-white">FICHA PERSONAL · 16 VOLUNTARIOS</span>}
          </div>
        </div>
      </header>
      <SyncBanner />

      <nav aria-label="Grupos de módulos" className="bg-[#0F4C4C] text-white border-b-[3px] border-[#C9A227] mt-3">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2.5 flex flex-nowrap items-center gap-1.5 overflow-x-auto [&>button]:shrink-0" style={{ boxSizing: "border-box" }}>
          {([
            { id: "principal", label: "Principal" },
            { id: "operativo", label: "Operativo" },
            { id: "material", label: "Material" },
            { id: "administrativa", label: "Administrativa" },
            { id: "comunidad", label: "Comunidad" },
          ] as const).map(g => (
            <button key={g.id} onClick={() => setNavGroup(g.id)} aria-current={navGroup === g.id ? "true" : undefined} className={`px-3 py-2 rounded-full text-[11px] sm:text-[12px] font-black tracking-[0.02em] border ${navGroup === g.id ? "bg-[#C9A227] text-black border-[#C9A227]" : "bg-white/10 text-white border-white/15 hover:bg-white/20"}`}>{g.label.toUpperCase()}</button>
          ))}
          <span className="hidden md:inline ml-2 text-[11px] font-bold text-white/70">Grupo activo: {navGroup.toUpperCase()} · elige un módulo abajo</span>
        </div>
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 pb-3 pt-1 flex flex-nowrap items-center gap-1.5 overflow-x-auto [&>button]:shrink-0" style={{ boxSizing: "border-box" }}>
          {navGroup === "principal" && (<>
            <button onClick={() => goView("portada", "principal")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "portada" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Portada</button>
            <button onClick={() => goView("alertas", "principal")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "alertas" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Alertas</button>
            <button onClick={() => goView("calendario", "principal")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "calendario" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Calendario 2027</button>
            <button onClick={() => goView("busqueda", "principal")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "busqueda" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Búsqueda Global</button>
            <button onClick={() => goView("credenciales", "principal")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "credenciales" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Credenciales</button>
            <button onClick={() => goView("afiche", "principal")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "afiche" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Oficialidad 2027-2028</button>
            <button onClick={() => goView("ficha", "principal")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "ficha" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Ficha Voluntario</button>
            <button onClick={() => goView("informe_mensual", "principal")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "informe_mensual" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Informe Mensual</button>
            <button onClick={() => goView("panel_mando", "principal")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "panel_mando" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Panel Mando</button>
            <button onClick={() => goView("mapa_grifos", "principal")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "mapa_grifos" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Mapa Grifos</button>
            <button onClick={() => goView("respaldo", "principal")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "respaldo" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Respaldo Semanal</button>
            <button onClick={() => goView("historial_cambios", "principal")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "historial_cambios" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Historial Cambios</button>
          </>)}
          {navGroup === "operativo" && (<>
            <button onClick={() => goView("guardias", "operativo")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "guardias" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Guardias Preventivas</button>
            <button onClick={() => goView("acuartelamientos", "operativo")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "acuartelamientos" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Acuartelamientos</button>
            <button onClick={() => goView("asistencia", "operativo")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "asistencia" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Asistencia QR</button>
            <button onClick={() => goView("bitacora", "operativo")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "bitacora" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Bitácora Carros</button>
            <button onClick={() => goView("libro_guardia", "operativo")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "libro_guardia" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Libro Guardia</button>
            <button onClick={() => goView("citaciones", "operativo")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "citaciones" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Citación Obligatoria</button>
            <button onClick={() => goView("emergencias", "operativo")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "emergencias" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Registro Emergencias</button>
            <button onClick={() => goView("banco_fotos", "operativo")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "banco_fotos" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Banco de Fotos</button>
            <button onClick={() => goView("central_alarmas", "operativo")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "central_alarmas" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Central de Alarmas</button>
            <button onClick={() => goView("qr_cuartel", "operativo")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "qr_cuartel" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>QR Cuartel</button>
          </>)}
          {navGroup === "material" && (<>
            <button onClick={() => goView("inventario", "material")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "inventario" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Inventario</button>
            <button onClick={() => goView("epp", "material")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "epp" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Control EPP</button>
            <button onClick={() => goView("combustible", "material")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "combustible" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Combustible y Mantención</button>
            <button onClick={() => goView("grifos", "material")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "grifos" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Grifos</button>
            <button onClick={() => goView("uniformes", "material")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "uniformes" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Uniformes por Talla</button>
            <button onClick={() => goView("mantencion_preventiva", "material")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "mantencion_preventiva" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Mantención Preventiva</button>
            <button onClick={() => goView("hoja_vida_carro", "material")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "hoja_vida_carro" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Hoja Vida Carro / Cuartel</button>
          </>)}
          {navGroup === "administrativa" && (<>
            <button onClick={() => goView("amonestaciones", "administrativa")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "amonestaciones" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Amonestaciones</button>
            <button onClick={() => goView("actas", "administrativa")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "actas" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Actas Reunión</button>
            <button onClick={() => goView("tesoreria", "administrativa")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "tesoreria" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Tesorería</button>
            <button onClick={() => goView("oficios", "administrativa")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "oficios" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Oficios</button>
            <button onClick={() => goView("hoja_vida", "administrativa")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "hoja_vida" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Hoja de Vida</button>
            <button onClick={() => goView("postulantes", "administrativa")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "postulantes" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Postulantes</button>
            <button onClick={() => goView("felicitaciones", "administrativa")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "felicitaciones" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Felicitaciones</button>
            <button onClick={() => goView("votacion", "administrativa")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "votacion" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Votación Compañía</button>
            <button onClick={() => goView("socios", "administrativa")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "socios" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Socios Cooperadores</button>
            <button onClick={() => goView("documentos_cia", "administrativa")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "documentos_cia" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Documentos Compañía</button>
            <button onClick={() => goView("campanas", "administrativa")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "campanas" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Campañas y Colectas</button>
            <button onClick={() => goView("donaciones", "administrativa")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "donaciones" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Donaciones</button>
            <button onClick={() => goView("oficios_constancias", "administrativa")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "oficios_constancias" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Oficios y Constancias</button>
          </>)}
          {navGroup === "comunidad" && (<>
            <button onClick={() => goView("visitas", "comunidad")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "visitas" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Visitas y Prevención</button>
            <button onClick={() => goView("afiche", "comunidad")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "afiche" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Afiche Oficialidad</button>
            <button onClick={() => goView("puntos_criticos", "comunidad")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "puntos_criticos" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Vecinos y Puntos Críticos</button>
            <button onClick={() => goView("portal_vecinos", "comunidad")} className={`px-3 py-1.5 rounded-full text-[11px] font-black border ${view === "portal_vecinos" ? "bg-white text-[#0F4C4C] border-white" : "bg-transparent text-white border-white/25"}`}>Portal Vecinos</button>
          </>)}
        </div>
      </nav>

      {view==="portada" && (
        <main>
          <PortadaView vols={vols} counts={homeCounts} onOpen={(v, g) => goView(v, g)} onGlobalSearch={(q) => { setGlobalQuery(q); goView("busqueda", "principal"); }} />
        </main>
      )}
      {view==="alertas" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><AlertasView vols={vols} onOpen={(v, g) => goView(v, g)} /></main>)}
      {view==="calendario" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><CalendarioView /></main>)}
      {view==="busqueda" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><BusquedaView vols={vols} initialQuery={globalQuery} onOpenFicha={(folio) => { const idx = vols.findIndex((v) => v.folio === folio); if (idx >= 0) setSelected(idx); goView("ficha", "principal"); }} /></main>)}
      {view==="felicitaciones" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><FelicitacionesView vols={vols} /></main>)}

      {view==="credenciales" && (
        <>
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 pt-4 flex flex-wrap items-center justify-end gap-2">
            <button onClick={() => handleDownloadOne(cur)} disabled={!!downloading} className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#E8E0D3] text-[13px] font-black shadow-sm disabled:opacity-60">
              {downloading === cur.folio ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />} Descargar
            </button>
            <button onClick={handleDownloadAll} disabled={!!downloading} className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#A6192E] text-white text-[13px] font-black shadow-[0_4px_12px_rgba(166,25,46,0.28)] disabled:opacity-60">
              {downloading === "all" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />} {downloading === "all" ? `Descargando ${downloadProgress}/16…` : "Descargar todas"}
            </button>
          </div>
          {downloadMessage && <p role="status" className="max-w-[1440px] mx-auto px-3 sm:px-6 pt-2 text-right text-[12px] font-bold text-[#0b3d2e] [overflow-wrap:anywhere]">{downloadMessage}</p>}

          <main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-5 grid lg:grid-cols-[340px_minmax(0,1fr)] gap-5 items-start">
            <aside className="space-y-4 lg:sticky lg:top-[calc(var(--safe-area-inset-top)+68px)]">
              <div className="bg-white rounded-2xl border border-[#E8E0D3] p-4 shadow-[0_4px_18px_rgba(0,0,0,0.06)]">
                <div className="flex items-start justify-between gap-2">
                  <h1 className="font-black text-[clamp(15px,4.2vw,18px)] leading-[1.15] [overflow-wrap:anywhere] break-words" style={{ overflowWrap: "anywhere" as any }}>{cur.nombre}</h1>
                  {saveState !== "idle" && <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-[#dfeee8] text-[#0b3d2e] border border-[#0b3d2e]/20">{saveState==="saving"?"Guardando…":"Guardado"}</span>}
                </div>
                <p className="text-[12px] text-[#4A4A4A] font-semibold mt-1 leading-snug">Cuerpo de Bomberos de Tomé · Vigente hasta Diciembre 2027 · Director Guillermo Retamal · Capitán Fredy Flores</p>

                <div className="mt-4 flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
                    <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar nombre, folio o cargo…" className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E8E0D3] bg-[#FBF8F1] text-[13px] font-semibold outline-none focus:border-[#C9A227] focus:bg-white" />
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-[10px] font-black tracking-[0.18em] text-[#4A4A4A] mb-2">VERSIÓN CREDENCIAL</p>
                  <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-[#F6F3EF] border border-[#E8E0D3]">
                    {[
                      { id:"cargo" as CopyMode, label:"Con cargo", icon: <BadgeCheck className="w-4 h-4" /> },
                      { id:"voluntario" as CopyMode, label: curLabel === "VOLUNTARIA" ? "Solo Voluntaria" : "Solo Voluntario", icon: <Users className="w-4 h-4" /> },
                    ].map(o=>(
                      <button key={o.id} onClick={()=>setCopyMode(o.id)} className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full text-[12px] font-black border transition-all duration-200 ${copyMode===o.id ? "bg-[#A6192E] text-white border-[#A6192E] shadow-[0_4px_12px_rgba(166,25,46,0.28)]" : "bg-white text-[#1A1A1A] border-[#E8E0D3] hover:border-[#C9A227]"}`}>
                        {o.icon} {o.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-[11px] text-[#6A6A6A] mt-2 leading-snug">Fondo unificado #2E7D4A sólido. {curHonorario ? `Barra honorario: ${curHonorario}` : "Sin barra inferior."}</p>
                </div>

                <div className="mt-4 rounded-xl border border-[#E8E0D3] overflow-hidden bg-white">
                  {filtered.map(({v,i})=>{
                    const h = computeHonorario(v);
                    return (
                      <div key={i} className={`w-full flex items-stretch ${i===selected ? "bg-[#A6192E] text-white" : "bg-white"}`}>
                        <button onClick={()=>setSelected(i)} className={`flex-1 min-w-0 text-left px-3 py-2.5 flex gap-2.5 items-start transition-all duration-200 ${i===selected ? "bg-[#A6192E] text-white" : "bg-white hover:bg-[#FBF8F1]"}`}>
                          <span className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center font-black text-[11px] mt-0.5 ${i===selected ? "bg-white text-[#A6192E]" : "bg-[#1A1A1A] text-[#C9A227]"}`}>{initials(v.nombre)}</span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[12px] font-bold leading-tight [overflow-wrap:anywhere] break-words" style={{ overflowWrap: "anywhere" as any }}>{v.nombre}</span>
                            <span className={`block text-[10px] mt-0.5 [overflow-wrap:anywhere] ${i===selected ? "text-white/80" : "text-[#6A6A6A]"}`} style={{ overflowWrap: "anywhere" as any }}>{v.folio} · {displayCargoFor(v)} {h ? `· ${h}` : ""}</span>
                          </span>
                        </button>
                        <button onClick={() => handleDownloadOne(v)} disabled={!!downloading} aria-label={`Descargar credencial de ${v.nombre}`} title={`Descargar credencial de ${v.nombre}`} className={`shrink-0 px-2.5 flex items-center justify-center disabled:opacity-60 ${i===selected ? "text-white" : "text-[#A6192E]"}`}>
                          {downloading === v.folio ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                        </button>
                      </div>
                    );
                  })}
                  {!filtered.length && <p className="p-4 text-[12px] text-[#6A6A6A]">Sin resultados.</p>}
                </div>

                <div className="mt-4 bg-[#FBF8F1] border border-[#E8E0D3] rounded-xl p-3 space-y-3">
                  <p className="text-[10px] font-black tracking-[0.14em] text-[#0A2A5E]">DATOS EDITABLES REVERSO</p>
                  <div className="bg-white rounded-lg border border-[#E8E0D3] px-2.5 py-2">
                    <p className="text-[10px] font-black tracking-[0.12em] text-[#4A4A4A]">HONORARIO AUTO</p>
                    <p className="text-[12px] font-bold text-black mt-1">{curHonorario ? curHonorario : "— (menos de 16 años, sin barra)"}</p>
                    <p className="text-[10px] text-[#6A6A6A] mt-1 leading-snug">Cálculo: {cur.servicioTotal} años totales · &gt;15 Cía, &gt;25 Cuerpo, &gt;50 Insigne.</p>
                  </div>
                  <label className="block text-[11px] font-bold">Tel. Emergencia Cuartel
                    <input value={cur.telefonoEmergencia} onChange={e=>updateField("telefonoEmergencia", e.target.value)} placeholder="—" className="mt-1 w-full bg-white border border-[#E8E0D3] rounded-lg px-2.5 py-2 text-[12px] mono outline-none focus:border-[#0F4C4C]" />
                  </label>
                  <label className="block text-[11px] font-bold">Grupo Sanguíneo
                    <input value={cur.grupoSanguineo} onChange={e=>updateField("grupoSanguineo", e.target.value)} placeholder="—" className="mt-1 w-full bg-white border border-[#E8E0D3] rounded-lg px-2.5 py-2 text-[12px] mono outline-none focus:border-[#0F4C4C]" />
                  </label>
                </div>
              </div>
            </aside>

            <section className="min-w-0 space-y-5">
              <div className="flex flex-col lg:flex-row gap-5 items-start justify-center transition-all duration-300 ease-out" style={{ minWidth: 0 }}>
                <div className="flex-1 min-w-0 max-w-[560px] w-full mx-auto lg:mx-0 transition-all duration-300 ease-out hover:-translate-y-1">
                  <Frente v={cur} displayCargo={displayCargo} photoSrc={unifiedPhotos[cur.folio]} />
                </div>
                <div className="flex-1 min-w-0 max-w-[380px] w-full mx-auto lg:mx-0 transition-all duration-300 ease-out hover:-translate-y-1">
                  <Reverso v={cur} displayCargo={displayCargo} />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button onClick={() => handleDownloadOne(cur)} disabled={!!downloading} className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#A6192E] text-white text-[13px] font-black shadow-[0_4px_12px_rgba(166,25,46,0.28)] disabled:opacity-60">
                  {downloading === cur.folio ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />} Descargar
                </button>
                <span className="text-[12px] font-bold text-[#4A4A4A] [overflow-wrap:anywhere]">Archivo: {slugFileName(cur)}</span>
              </div>

              <div className="bg-white border border-[#E8E0D3] rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
                <p className="text-[10px] font-black tracking-[0.18em] text-[#6A6A6A]">QR CODIFICADO</p>
                <p className="mono text-[11px] leading-relaxed mt-2 bg-[#FBF8F1] border border-dashed border-[#E8E0D3] rounded-lg p-3 [overflow-wrap:anywhere] [word-break:break-all]">{encoded(cur, displayCargo)}</p>
              </div>
              <div className="mt-4"><VerificacionQR vols={vols} unifiedPhotos={unifiedPhotos} /></div>
            </section>
          </main>
        </>
      )}

      {view==="afiche" && (
        <main className="max-w-[2400px] mx-auto px-3 sm:px-6 py-6">
          <OficialidadAficheView vols={vols} unifiedPhotos={unifiedPhotos} />
          <p className="text-center mt-8 text-[11px] text-[#6A6A6A] mono">Afiche Oficialidad 2027-2028 · 2400px ancho para portada Facebook · Fotos con borde dorado #C9A227 + fondo sólido #2E7D4A · SEXTA COMPAÑÍA MENQUE · Fundada 20 enero 1959</p>
        </main>
      )}

      {view==="guardias" && (
        <main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6">
          <GuardiasView vols={vols} />
        </main>
      )}

      {view==="acuartelamientos" && (
        <main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6">
          <AcuartelamientosView vols={vols} />
        </main>
      )}

      {view==="amonestaciones" && (
        <main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6">
          <AmonestacionesView vols={vols} />
        </main>
      )}

      {view==="ficha" && (
        <main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6">
          <FichaVoluntarioView vols={vols} unifiedPhotos={unifiedPhotos} onVerCredencial={(idx) => { setSelected(idx); setView("credenciales"); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
        </main>
      )}
      {view==="asistencia" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><AsistenciaView vols={vols} /></main>)}
      {view==="citaciones" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><CitacionesView vols={vols} /></main>)}
      {view==="bitacora" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GenericCrud vols={vols} onBack={() => goView("portada", "principal")} collection="bitacora_carros" title="BITÁCORA CARROS" subtitle="Salidas y llegadas por carro · Sexta Menque" icon={<Truck className="w-6 h-6 text-[#C9A227]" />} accent="#0F4C4C" filterKey="carro" filterLabel="Filtrar por carro" searchKeys={["carro","conductor","operador","novedades","fecha"]} fields={[{key:"fecha",label:"FECHA",type:"date",required:true},{key:"carro",label:"CARRO",type:"carro",required:true},{key:"salida",label:"SALIDA",type:"time",required:true},{key:"llegada",label:"LLEGADA",type:"time",required:true},{key:"conductor",label:"CONDUCTOR",type:"text",required:true,placeholder:"Nombre del conductor"},{key:"operador",label:"OPERADOR",type:"text",placeholder:"Nombre del operador"},{key:"combustible",label:"COMBUSTIBLE",type:"text",placeholder:"Ej. Lleno, 3/4, 1/2"},{key:"km",label:"KM",type:"number"},{key:"novedades",label:"NOVEDADES",type:"textarea",span:true,placeholder:"Novedades de la salida…"},{key:"checklist_salida",label:"CHECKLIST SALIDA",type:"checklist",span:true}]} /><HistorialCarroAnual /></main>)}
      {view==="libro_guardia" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GenericCrud vols={vols} collection="libro_guardia" title="LIBRO GUARDIA / NOVEDADES" subtitle="Registro diario de guardia y novedades" icon={<BookOpen className="w-6 h-6 text-[#C9A227]" />} accent="#0F4C4C" filterKey="turno" filterLabel="Filtrar por turno" searchKeys={["oficial_guardia","novedades","fecha","turno"]} fields={[{key:"fecha",label:"FECHA",type:"date",required:true},{key:"turno",label:"TURNO",type:"select",options:["Día","Noche","24 horas","Fin de semana"],required:true},{key:"oficial_guardia",label:"OFICIAL DE GUARDIA",type:"text",required:true,placeholder:"Oficial a cargo de la guardia"},{key:"dotacion",label:"DOTACIÓN",type:"number"},{key:"novedades",label:"NOVEDADES",type:"textarea",span:true,required:true,placeholder:"Novedades del turno, visitas, llamados…"},{key:"pendientes",label:"PENDIENTES",type:"textarea",span:true,placeholder:"Pendientes para el próximo turno…"}]} /></main>)}
      {view==="inventario" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GenericCrud vols={vols} collection="inventario" title="INVENTARIO" subtitle="Material menor y mayor · código SEXTA-XXX automático · estado y mantención" icon={<Package className="w-6 h-6 text-[#C9A227]" />} accent="#0F4C4C" filterKey="estado" filterLabel="Filtrar por estado" searchKeys={["codigo","nombre","ubicacion","tipo","estado"]} autoCode={{ field: "codigo", prefix: "SEXTA" }} fields={[{key:"codigo",label:"CÓDIGO",type:"text",required:true,placeholder:"SEXTA-001 · se asigna automático"},{key:"nombre",label:"NOMBRE",type:"text",required:true,placeholder:"Ej. Pitón, Manguera 50mm"},{key:"tipo",label:"TIPO",type:"select",options:["Material menor","Material mayor"],required:true},{key:"cantidad",label:"CANTIDAD",type:"number",required:true},{key:"estado",label:"ESTADO",type:"select",options:["Bueno","Malo","En Reparación"],required:true},{key:"fecha_mantencion",label:"FECHA MANTENCIÓN",type:"date"},{key:"ubicacion",label:"UBICACIÓN",type:"text",placeholder:"Ej. Sala de máquinas, Bodega"}]} /></main>)}
      {view==="epp" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GenericCrud vols={vols} collection="control_epp" title="CONTROL EPP" subtitle="Equipo de protección personal por voluntario" icon={<HardHat className="w-6 h-6 text-[#C9A227]" />} accent="#2E7D4A" filterKey="voluntario_folio" filterLabel="Filtrar por voluntario" searchKeys={["voluntario_nombre","voluntario_folio","casco","chaqueton"]} fields={[{key:"voluntario_folio",label:"VOLUNTARIO",type:"voluntario",required:true},{key:"voluntario_nombre",label:"NOMBRE VOLUNTARIO",type:"text",placeholder:"Se completa al elegir folio"},{key:"casco",label:"CASCO",type:"select",options:["Entregado","Pendiente","En Reparación"]},{key:"chaqueton",label:"CHAQUETÓN",type:"select",options:["Entregado","Pendiente","En Reparación"]},{key:"pantalon",label:"PANTALÓN",type:"select",options:["Entregado","Pendiente","En Reparación"]},{key:"botas",label:"BOTAS",type:"select",options:["Entregado","Pendiente","En Reparación"]},{key:"fecha_entrega",label:"FECHA ENTREGA",type:"date",required:true},{key:"vencimiento",label:"VENCIMIENTO",type:"date"},{key:"talla",label:"TALLA",type:"text",placeholder:"Ej. M / L / 42"},{key:"firma_entrega",label:"FIRMA ENTREGA EPP",type:"firma",span:true}]} extraColumns={(v) => <VencBadge fecha={v.vencimiento} />} /></main>)}
      {view==="combustible" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GenericCrud vols={vols} collection="combustible_mantencion" title="COMBUSTIBLE Y MANTENCIÓN" subtitle="Por carro · alerta de vencimiento de revisión técnica y próxima mantención" icon={<Fuel className="w-6 h-6 text-[#C9A227]" />} accent="#0A2A5E" filterKey="carro" filterLabel="Filtrar por carro" searchKeys={["carro","observaciones","fecha"]} fields={[{key:"fecha",label:"FECHA",type:"date",required:true},{key:"carro",label:"CARRO",type:"carro",required:true},{key:"litros",label:"LITROS",type:"number"},{key:"monto",label:"MONTO ($)",type:"number"},{key:"km",label:"KM",type:"number"},{key:"proxima_mantencion",label:"PRÓXIMA MANTENCIÓN",type:"date"},{key:"revision_tecnica",label:"REVISIÓN TÉCNICA",type:"date"},{key:"observaciones",label:"OBSERVACIONES",type:"textarea",span:true,placeholder:"Mantención realizada, repuestos, alerta…"}]} extraColumns={(v) => <div className="flex flex-col gap-1"><span className="text-[11px] font-bold">Rev. técnica:</span><VencBadge fecha={v.revision_tecnica} /><span className="text-[11px] font-bold mt-1">Próx. mantención:</span><VencBadge fecha={v.proxima_mantencion} /></div>} /></main>)}
      {view==="actas" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GenericCrud vols={vols} collection="actas_reunion" title="ACTAS REUNIÓN" subtitle="Ordinaria / Extraordinaria · acuerdos y firmas" icon={<FileText className="w-6 h-6 text-[#C9A227]" />} accent="#0F4C4C" filterKey="tipo" filterLabel="Filtrar por tipo" searchKeys={["tipo","acuerdos","asistencia","fecha"]} fields={[{key:"fecha",label:"FECHA",type:"date",required:true},{key:"tipo",label:"TIPO",type:"select",options:["Ordinaria","Extraordinaria"],required:true},{key:"asistencia",label:"ASISTENCIA",type:"textarea",span:true,placeholder:"Voluntarios presentes, separados por coma…"},{key:"acuerdos",label:"TABLA / ACUERDOS",type:"textarea",span:true,required:true,placeholder:"1. …\n2. …"},{key:"firma_director",label:"FIRMA DIRECTOR · GUILLERMO RETAMAL VERGARA",type:"firma",span:true},{key:"firma_secretario",label:"FIRMA SECRETARIO · MIGUEL PALMA GONZÁLEZ",type:"firma",span:true},{key:"firma_capitan",label:"FIRMA CAPITÁN · FREDY FLORES SANDOVAL",type:"firma",span:true}]}
        customFooter={(vals) => <p className="text-[12px] font-bold text-[#4A4A4A]">Firmas de acta: Director Guillermo Retamal Vergara · Secretario Miguel Palma González · Capitán Fredy Flores Sandoval. {vals.length} acta(s) en el filtro actual.</p>} /></main>)}
      {view==="tesoreria" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GenericCrud vols={vols} collection="tesoreria" title="TESORERÍA" subtitle="Ingresos / egresos · cuotas · saldo automático" icon={<Wallet className="w-6 h-6 text-[#C9A227]" />} accent="#0F4C4C" filterKey="tipo" filterLabel="Filtrar por tipo" searchKeys={["detalle","tipo","fecha"]} fields={[{key:"fecha",label:"FECHA",type:"date",required:true},{key:"tipo",label:"TIPO",type:"select",options:["Ingreso","Egreso"],required:true},{key:"categoria",label:"CATEGORÍA",type:"select",options:["Cuota","Donación","Combustible","Mantención","Material","Otro"]},{key:"monto",label:"MONTO ($)",type:"number",required:true},{key:"detalle",label:"DETALLE",type:"textarea",span:true,required:true,placeholder:"Detalle del ingreso o egreso…"}]}
        customFooter={(vals) => { const ing = vals.filter((v: any) => v.tipo === "Ingreso").reduce((a: number, v: any) => a + (Number(v.monto) || 0), 0); const egr = vals.filter((v: any) => v.tipo === "Egreso").reduce((a: number, v: any) => a + (Number(v.monto) || 0), 0); const mes = new Date().toISOString().slice(0, 7); const mesVals = vals.filter((v: any) => String(v.fecha || "").startsWith(mes)); const mesIng = mesVals.filter((v: any) => v.tipo === "Ingreso").reduce((a: number, v: any) => a + (Number(v.monto) || 0), 0); const mesEgr = mesVals.filter((v: any) => v.tipo === "Egreso").reduce((a: number, v: any) => a + (Number(v.monto) || 0), 0); return (<div className="flex flex-wrap gap-4 text-[13px] font-black"><span className="px-3 py-2 rounded-full bg-[#DCFCE7] text-[#166534]">SALDO (filtro): ${(ing - egr).toLocaleString("es-CL")}</span><span className="px-3 py-2 rounded-full bg-white border">Ingresos: ${ing.toLocaleString("es-CL")}</span><span className="px-3 py-2 rounded-full bg-white border">Egresos: ${egr.toLocaleString("es-CL")}</span><span className="px-3 py-2 rounded-full bg-[#C9A227]/20 border border-[#C9A227]">Rendición mes actual: ingresos ${mesIng.toLocaleString("es-CL")} · egresos ${mesEgr.toLocaleString("es-CL")} · saldo ${(mesIng - mesEgr).toLocaleString("es-CL")}</span></div>); }} /></main>)}
      {view==="oficios" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GenericCrud vols={vols} collection="oficios" title="OFICIOS" subtitle="Correlativo automático · enviados y recibidos" icon={<Send className="w-6 h-6 text-[#C9A227]" />} accent="#0A2A5E" filterKey="tipo" filterLabel="Filtrar por tipo" searchKeys={["destino","asunto","correlativo"]} fields={[{key:"correlativo",label:"CORRELATIVO",type:"number",required:true},{key:"fecha",label:"FECHA",type:"date",required:true},{key:"tipo",label:"TIPO",type:"select",options:["Enviado","Recibido"],required:true},{key:"destino",label:"DESTINO / ORIGEN",type:"text",required:true,placeholder:"Ej. Cuerpo de Bomberos de Tomé"},{key:"asunto",label:"ASUNTO",type:"textarea",span:true,required:true,placeholder:"Asunto del oficio…"}]} onBeforeSave={(v, list) => { if (!v.correlativo || Number(v.correlativo) === 0) { const max = list.reduce((a: number, x: any) => Math.max(a, Number(x.correlativo) || 0), 0); return { ...v, correlativo: max + 1 }; } return v; }} /></main>)}
      {view==="hoja_vida" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GenericCrud vols={vols} collection="hoja_vida" title="HOJA DE VIDA" subtitle="Por voluntario · historial cronológico" icon={<IdCard className="w-6 h-6 text-[#C9A227]" />} accent="#0F4C4C" filterKey="voluntario_folio" filterLabel="Filtrar por voluntario" searchKeys={["voluntario_nombre","detalle","categoria","fecha"]} fields={[{key:"voluntario_folio",label:"VOLUNTARIO",type:"voluntario",required:true},{key:"voluntario_nombre",label:"NOMBRE VOLUNTARIO",type:"text",placeholder:"Se completa al elegir folio"},{key:"fecha",label:"FECHA",type:"date",required:true},{key:"categoria",label:"CATEGORÍA",type:"select",options:["Curso","Ascenso","Felicitación","Sanción","Otro"],required:true},{key:"detalle",label:"DETALLE",type:"textarea",span:true,required:true,placeholder:"Detalle del hito en la hoja de vida…"}]} customFooter={() => <CursosObligatoriosPanel vols={vols} />} /></main>)}
      {view==="emergencias" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GenericCrud vols={vols} collection="registro_emergencias" title="REGISTRO EMERGENCIAS" subtitle="Claves 10-0, 10-2 y otras · tiempo de respuesta" icon={<Flame className="w-6 h-6 text-[#C9A227]" />} accent="#A6192E" filterKey="clave" filterLabel="Filtrar por clave" searchKeys={["sector","clave","carro","observaciones","fecha"]} fields={[{key:"fecha",label:"FECHA",type:"date",required:true},{key:"clave",label:"CLAVE",type:"select",options:["10-0","10-2","10-3","10-4","10-5","10-6","10-12","Otra"],required:true},{key:"sector",label:"SECTOR",type:"text",required:true,placeholder:"Sector o dirección"},{key:"carro",label:"CARRO",type:"carro",required:true},{key:"dotacion",label:"DOTACIÓN",type:"number"},{key:"tiempo_respuesta",label:"TIEMPO RESPUESTA (min)",type:"number"},{key:"observaciones",label:"OBSERVACIONES",type:"textarea",span:true,placeholder:"Observaciones del servicio…"}]} /></main>)}
      {view==="visitas" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GenericCrud vols={vols} collection="visitas_prevencion" title="VISITAS Y PREVENCIÓN" subtitle="Charlas, simulacros y revisión de grifos" icon={<HeartHandshake className="w-6 h-6 text-[#C9A227]" />} accent="#2E7D4A" filterKey="tipo" filterLabel="Filtrar por tipo" searchKeys={["lugar","encargado","tipo","fecha"]} fields={[{key:"fecha",label:"FECHA",type:"date",required:true},{key:"tipo",label:"TIPO",type:"select",options:["Charla colegio","Simulacro","Revisión grifos","Visita comunitaria","Otro"],required:true},{key:"lugar",label:"LUGAR",type:"text",required:true,placeholder:"Colegio, sector o dirección"},{key:"encargado",label:"ENCARGADO",type:"text",required:true,placeholder:"Voluntario encargado"},{key:"asistentes",label:"ASISTENTES",type:"number"},{key:"observaciones",label:"OBSERVACIONES",type:"textarea",span:true,placeholder:"Detalle de la actividad…"}]} /></main>)}
      {view==="postulantes" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><PostulantesView vols={vols} /></main>)}
      {view==="mapa_grifos" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GrifosMapaView vols={vols} /></main>)}
      {view==="informe_mensual" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><InformeMensualView vols={vols} /></main>)}
      {view==="banco_fotos" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><BancoFotosView vols={vols} /></main>)}
      {view==="votacion" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><VotacionView vols={vols} /></main>)}
      {view==="central_alarmas" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><CentralAlarmasView vols={vols} onBack={() => goView("portada", "principal")} /></main>)}
      {view==="uniformes" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GenericCrud vols={vols} onBack={() => goView("portada", "principal")} collection="uniformes" title="CONTROL UNIFORMES POR TALLA" subtitle="Chaquetón, pantalón, casco y botas · talla, stock, asignado y alerta de stock bajo" icon={<Shirt className="w-6 h-6 text-[#C9A227]" />} accent="#0F4C4C" filterKey="item" filterLabel="Filtrar por ítem" searchKeys={["item","talla","voluntario_nombre","observaciones"]} fields={[{key:"item",label:"ÍTEM",type:"select",options:["Chaquetón","Pantalón","Casco","Botas"],required:true},{key:"talla",label:"TALLA",type:"select",options:["S","M","L","XL","34","36","38","40","42","44","46"],required:true},{key:"stock",label:"STOCK",type:"number",required:true},{key:"voluntario_folio",label:"ASIGNADO A",type:"voluntario"},{key:"voluntario_nombre",label:"NOMBRE ASIGNADO",type:"text",placeholder:"Se completa al elegir voluntario"},{key:"observaciones",label:"OBSERVACIONES",type:"textarea",span:true,placeholder:"Estado, entrega, reposición…"}]} extraColumns={(v) => <span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-black border ${Number(v.stock) <= 2 ? "bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]" : "bg-[#DCFCE7] text-[#166534] border-[#86EFAC]"}`}>{Number(v.stock) <= 2 ? "⚠ STOCK BAJO" : "STOCK OK"} · {v.stock}</span>} customFooter={(vals) => { const bajos = vals.filter((v) => Number(v.stock) <= 2); return <p className="text-[12px] font-bold text-[#4A4A4A]">{bajos.length > 0 ? `⚠ Alerta stock bajo en ${bajos.length} registro(s): ${bajos.map((v) => `${v.item} talla ${v.talla} (stock ${v.stock})`).join(", ")}.` : "Sin alertas de stock bajo: todos los ítems tienen más de 2 unidades."} Stock total: {vals.reduce((a, v) => a + (Number(v.stock) || 0), 0)} unidades.</p>; }} /></main>)}
      {view==="mantencion_preventiva" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GenericCrud vols={vols} onBack={() => goView("portada", "principal")} collection="mantencion_preventiva" title="MANTENCIÓN PREVENTIVA" subtitle="Manguera, ERA, pitón, escala y motosierra · frecuencia, próxima revisión y alertas" icon={<HardHat className="w-6 h-6 text-[#C9A227]" />} accent="#2E7D4A" filterKey="material" filterLabel="Filtrar por material" searchKeys={["material","observaciones"]} fields={[{key:"material",label:"MATERIAL",type:"select",options:["Manguera","ERA","Pitón","Escala","Motosierra","Otro"],required:true},{key:"frecuencia",label:"FRECUENCIA",type:"select",options:["3 meses","6 meses","12 meses"],required:true},{key:"ultima_revision",label:"ÚLTIMA REVISIÓN",type:"date",required:true},{key:"proxima_revision",label:"PRÓXIMA REVISIÓN",type:"date",required:true},{key:"observaciones",label:"OBSERVACIONES",type:"textarea",span:true,placeholder:"Qué se revisó, repuestos, estado…"}]} onBeforeSave={(v) => ({ ...v, proxima_revision: addMonthsISO(v.ultima_revision, parseInt(String(v.frecuencia)) || 0) })} extraColumns={(v) => <VencChip fecha={v.proxima_revision} />} customFooter={(vals) => { const ven = vals.filter((v) => (diasHasta(v.proxima_revision) ?? 999) < 0); const prox = vals.filter((v) => { const d = diasHasta(v.proxima_revision); return d !== null && d >= 0 && d <= 30; }); return <p className="text-[12px] font-bold text-[#4A4A4A]">{ven.length > 0 ? `🔴 Vencida(s): ${ven.map((v) => `${v.material} (${formatFecha(v.proxima_revision)})`).join(", ")} · ` : ""}{prox.length > 0 ? `🟡 Próxima(s) en 30 días: ${prox.map((v) => `${v.material} (${formatFecha(v.proxima_revision)})`).join(", ")}.` : "Sin mantenciones vencidas ni próximas en 30 días."} La próxima revisión se calcula sola: última revisión + frecuencia.</p>; }} /></main>)}
      {view==="socios" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GenericCrud vols={vols} onBack={() => goView("portada", "principal")} collection="socios_cooperadores" title="CUOTAS Y SOCIOS COOPERADORES" subtitle="Socio, RUT, cuota, estado Al día / Debe, fecha de pago, recibo correlativo y saldo mensual" icon={<Wallet className="w-6 h-6 text-[#C9A227]" />} accent="#0F4C4C" filterKey="estado" filterLabel="Filtrar por estado" searchKeys={["nombre","rut","recibo"]} autoCode={{ field: "recibo", prefix: "REC" }} fields={[{key:"nombre",label:"NOMBRE SOCIO",type:"text",required:true,placeholder:"Nombre completo del socio"},{key:"rut",label:"RUT",type:"text",required:true},{key:"monto_cuota",label:"MONTO CUOTA ($)",type:"number",required:true},{key:"estado",label:"ESTADO",type:"select",options:["Al día","Debe"],required:true},{key:"fecha_pago",label:"FECHA PAGO",type:"date",required:true},{key:"recibo",label:"RECIBO CORRELATIVO",type:"text",required:true,placeholder:"REC-001 · se asigna automático"},{key:"observaciones",label:"OBSERVACIONES",type:"textarea",span:true,placeholder:"Cuota mensual, atraso, acuerdo…"}]} extraColumns={(v) => <span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-black ${v.estado === "Al día" ? "bg-[#DCFCE7] text-[#166534]" : "bg-[#FEE2E2] text-[#991B1B]"}`}>{String(v.estado || "").toUpperCase()}</span>} customFooter={(vals) => { const mes = new Date().toISOString().slice(0, 7); const delMes = vals.filter((v) => String(v.fecha_pago || "").startsWith(mes)); const recaudado = delMes.filter((v) => v.estado === "Al día").reduce((a, v) => a + (Number(v.monto_cuota) || 0), 0); const debe = vals.filter((v) => v.estado === "Debe").reduce((a, v) => a + (Number(v.monto_cuota) || 0), 0); return <p className="text-[12px] font-bold text-[#4A4A4A]">Saldo mensual ({mes}): recaudado Al día ${recaudado.toLocaleString("es-CL")} · Total pendiente (Debe) ${debe.toLocaleString("es-CL")} · Socios registrados: {vals.length}.</p>; }} /></main>)}
      {view==="documentos_cia" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GenericCrud vols={vols} onBack={() => goView("portada", "principal")} collection="documentos_compania" title="DOCUMENTOS COMPAÑÍA" subtitle="Personalidad jurídica, estatutos, seguro y revisión del cuartel · alerta de vencimiento" icon={<FolderOpen className="w-6 h-6 text-[#C9A227]" />} accent="#0A2A5E" filterKey="estado" filterLabel="Filtrar por estado" searchKeys={["nombre","observaciones"]} fields={[{key:"nombre",label:"DOCUMENTO",type:"select",options:["Personalidad jurídica","Estatutos","Seguro","Revisión cuartel","Otro"],required:true},{key:"fecha_emision",label:"FECHA EMISIÓN",type:"date",required:true},{key:"vencimiento",label:"VENCIMIENTO",type:"date",required:true},{key:"estado",label:"ESTADO",type:"select",options:["Vigente","Vencido"],required:true},{key:"observaciones",label:"OBSERVACIONES",type:"textarea",span:true,placeholder:"Entidad, archivo, renovación…"}]} extraColumns={(v) => <VencChip fecha={v.vencimiento} />} customFooter={(vals) => { const ven = vals.filter((v) => v.estado === "Vencido" || (diasHasta(v.vencimiento) ?? 999) < 0); return <p className="text-[12px] font-bold text-[#4A4A4A]">{ven.length > 0 ? `🔴 Alerta: ${ven.length} documento(s) vencido(s): ${ven.map((v) => v.nombre).join(", ")}.` : "Sin documentos vencidos."} Total: {vals.length} documento(s).</p>; }} /></main>)}
      {view==="puntos_criticos" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GenericCrud vols={vols} onBack={() => goView("portada", "principal")} collection="puntos_criticos" title="VECINOS Y PUNTOS CRÍTICOS" subtitle="Adulto mayor solo, electrodependiente, bodega de combustible y colegios · prioridad Alta / Media" icon={<MapPin className="w-6 h-6 text-[#C9A227]" />} accent="#A6192E" filterKey="prioridad" filterLabel="Filtrar por prioridad" searchKeys={["direccion","sector","contacto","tipo","observaciones"]} fields={[{key:"tipo",label:"TIPO",type:"select",options:["Adulto mayor solo","Electrodependiente","Bodega combustible","Colegio","Otro"],required:true},{key:"direccion",label:"DIRECCIÓN",type:"text",required:true,placeholder:"Calle y número"},{key:"sector",label:"SECTOR",type:"text",required:true,placeholder:"Menque, Tomé…"},{key:"contacto",label:"CONTACTO",type:"text",required:true,placeholder:"Nombre y teléfono de contacto"},{key:"prioridad",label:"PRIORIDAD",type:"select",options:["Alta","Media"],required:true},{key:"observaciones",label:"OBSERVACIONES",type:"textarea",span:true,placeholder:"Acceso, riesgos, indicaciones para la dotación…"}]} extraColumns={(v) => <span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-black ${v.prioridad === "Alta" ? "bg-[#FEE2E2] text-[#991B1B]" : "bg-[#FEF9C3] text-[#854D0E]"}`}>PRIORIDAD {String(v.prioridad || "").toUpperCase()}</span>} customFooter={(vals) => <p className="text-[12px] font-bold text-[#4A4A4A]">Prioridad Alta: {vals.filter((v) => v.prioridad === "Alta").length} · Media: {vals.filter((v) => v.prioridad === "Media").length} · Total: {vals.length} punto(s) crítico(s).</p>} /></main>)}
      {view==="campanas" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GenericCrud vols={vols} onBack={() => goView("portada", "principal")} collection="campanas_colectas" title="CAMPAÑAS Y COLECTAS" subtitle="Rifa, bingo y colecta · saldo automático: recaudado − gasto, igual que en Tesorería" icon={<Megaphone className="w-6 h-6 text-[#C9A227]" />} accent="#0F4C4C" filterKey="nombre" filterLabel="Filtrar por campaña" searchKeys={["nombre","talonario","quien_vendio"]} fields={[{key:"nombre",label:"CAMPAÑA",type:"select",options:["Rifa","Bingo","Colecta","Otro"],required:true},{key:"talonario",label:"TALONARIO",type:"text",required:true,placeholder:"N° de talonario"},{key:"quien_vendio",label:"QUIÉN VENDIÓ",type:"text",required:true,placeholder:"Voluntario o socio que vendió"},{key:"monto_recaudado",label:"MONTO RECAUDADO ($)",type:"number",required:true},{key:"gasto",label:"GASTO ($)",type:"number",required:true},{key:"saldo",label:"SALDO AUTOMÁTICO ($)",type:"number"},{key:"fecha",label:"FECHA",type:"date",required:true}]} onBeforeSave={(v) => ({ ...v, saldo: (Number(v.monto_recaudado) || 0) - (Number(v.gasto) || 0) })} extraColumns={(v) => <span className="font-black text-[13px] text-[#0A2A5E]">${(Number(v.saldo) || 0).toLocaleString("es-CL")}</span>} customFooter={(vals) => { const rec = vals.reduce((a, v) => a + (Number(v.monto_recaudado) || 0), 0); const gas = vals.reduce((a, v) => a + (Number(v.gasto) || 0), 0); const sal = vals.reduce((a, v) => a + (Number(v.saldo) || 0), 0); return <p className="text-[12px] font-bold text-[#4A4A4A]">Totales: recaudado ${rec.toLocaleString("es-CL")} − gasto ${gas.toLocaleString("es-CL")} = saldo ${sal.toLocaleString("es-CL")} (mismo cálculo automático que Tesorería).</p>; }} /></main>)}
      {view==="hoja_vida_carro" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GenericCrud vols={vols} onBack={() => goView("portada", "principal")} collection="hoja_vida_carro_cuartel" title="HOJA DE VIDA CARRO / CUARTEL" subtitle="Por carro o cuartel: reparaciones, mejoras y donaciones con fecha y monto" icon={<Truck className="w-6 h-6 text-[#C9A227]" />} accent="#0A2A5E" filterKey="carro" filterLabel="Filtrar por carro" searchKeys={["cuartel","tipo_registro","detalle"]} fields={[{key:"tipo_destino",label:"DESTINO",type:"select",options:["Carro","Cuartel"],required:true},{key:"carro",label:"CARRO",type:"carro",required:true},{key:"cuartel",label:"CUARTEL / SECTOR",type:"text",placeholder:"Cuartel Menque u otro sector"},{key:"tipo_registro",label:"TIPO",type:"select",options:["Reparación","Mejora","Donación","Otro"],required:true},{key:"fecha",label:"FECHA",type:"date",required:true},{key:"monto",label:"MONTO ($)",type:"number",required:true},{key:"detalle",label:"DETALLE",type:"textarea",span:true,required:true,placeholder:"Qué se reparó, mejoró o donó…"}]} customFooter={(vals) => <p className="text-[12px] font-bold text-[#4A4A4A]">Reparaciones: {vals.filter((v) => v.tipo_registro === "Reparación").length} · Mejoras: {vals.filter((v) => v.tipo_registro === "Mejora").length} · Donaciones: {vals.filter((v) => v.tipo_registro === "Donación").length} · Monto total: ${vals.reduce((a, v) => a + (Number(v.monto) || 0), 0).toLocaleString("es-CL")}.</p>} /></main>)}
      {view==="respaldo" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><RespaldoView onBack={() => goView("portada", "principal")} /></main>)}
      {view==="historial_cambios" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><HistorialCambiosView onBack={() => goView("portada", "principal")} /></main>)}
      {view==="qr_cuartel" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><QRCuartelView vols={vols} /></main>)}
      {view==="portal_vecinos" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><PortalVecinosView /></main>)}
      {view==="panel_mando" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><PanelMandoView vols={vols} /></main>)}
      {view==="donaciones" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><DonacionesView /></main>)}
      {view==="oficios_constancias" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><FirmaTimbrePanel /></main>)}
      {view==="grifos" && (<main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6"><GenericCrud vols={vols} collection="grifos" title="REGISTRO GRIFOS" subtitle="Ubicación, sector, estado y última revisión · mapa texto por sector" icon={<MapPin className="w-6 h-6 text-[#C9A227]" />} accent="#2E7D4A" filterKey="estado" filterLabel="Filtrar por estado" searchKeys={["ubicacion","sector","encargado","estado"]} fields={[{key:"ubicacion",label:"UBICACIÓN",type:"text",required:true,placeholder:"Ej. Av. Menque frente al cuartel"},{key:"sector",label:"SECTOR",type:"text",required:true,placeholder:"Ej. Menque Centro"},{key:"estado",label:"ESTADO",type:"select",options:["Bueno","Malo"],required:true},{key:"ultima_revision",label:"ÚLTIMA REVISIÓN",type:"date",required:true},{key:"encargado",label:"ENCARGADO",type:"text",required:true,placeholder:"Voluntario encargado"},{key:"mapa_sector",label:"MAPA TEXTO SECTOR",type:"textarea",span:true,placeholder:"Describe la ubicación en el sector: esquina, referencia, sentido…"},{key:"observaciones",label:"OBSERVACIONES",type:"textarea",span:true,placeholder:"Presión, tapa, daños, mantención…"}]} extraColumns={(v) => <span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-black border ${v.estado === "Bueno" ? "bg-[#DCFCE7] text-[#166534] border-[#86EFAC]" : "bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]"}`}>{String(v.estado || "—").toUpperCase()}</span>} /></main>)}
    </div>
  );
}
