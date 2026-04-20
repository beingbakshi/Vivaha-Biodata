import html2canvas from "html2canvas";
import jsPDF from "jspdf";

/**
 * html2canvas (v1) cannot parse some modern CSS color functions.
 * Walk the cloned DOM and replace unsupported values with
 * browser-resolved rgb() equivalents (or a safe fallback).
 */
function sanitizeColors(root: HTMLElement) {
  const UNSUPPORTED = /(okl[a-z]*|color\()/i;
  const PROPS = [
    "color",
    "backgroundColor",
    "borderTopColor",
    "borderRightColor",
    "borderBottomColor",
    "borderLeftColor",
    "outlineColor",
    "fill",
    "stroke",
    "boxShadow",
    "textShadow",
    "filter",
    "backgroundImage",
  ] as const;

  const all = root.querySelectorAll<HTMLElement>("*");
  const nodes: HTMLElement[] = [root, ...Array.from(all)];

  for (const el of nodes) {
    const computed = window.getComputedStyle(el);
    for (const prop of PROPS) {
      const value = computed.getPropertyValue(prop as string);
      if (value && UNSUPPORTED.test(value)) {
        if (prop === "backgroundImage" || prop === "boxShadow" || prop === "textShadow" || prop === "filter") {
          (el.style as unknown as Record<string, string>)[prop] = "none";
        } else {
          // Force browser-resolved color token to maximize html2canvas compatibility.
          (el.style as unknown as Record<string, string>)[prop] =
            computed.getPropertyValue(prop as string) || "#000000";
        }
      }
    }
  }
}

function inlineResolvedStyles(sourceRoot: HTMLElement, targetRoot: HTMLElement) {
  const sourceNodes = [sourceRoot, ...Array.from(sourceRoot.querySelectorAll<HTMLElement>("*"))];
  const targetNodes = [targetRoot, ...Array.from(targetRoot.querySelectorAll<HTMLElement>("*"))];
  const count = Math.min(sourceNodes.length, targetNodes.length);

  for (let i = 0; i < count; i++) {
    const source = sourceNodes[i];
    const target = targetNodes[i];
    const computed = window.getComputedStyle(source);

    for (const prop of computed) {
      if (prop.startsWith("--")) continue;
      const value = computed.getPropertyValue(prop);
      if (!value) continue;
      if (/(okl[a-z]*|color\()/i.test(value)) continue;
      target.style.setProperty(prop, value, computed.getPropertyPriority(prop));
    }

    // Export clone should be independent from utility classes/custom props.
    target.removeAttribute("class");
    target.style.setProperty("animation", "none");
    target.style.setProperty("transition", "none");
  }
}

async function renderWithFallback(clone: HTMLElement) {
  const attempts: Parameters<typeof html2canvas>[1][] = [
    {
      scale: 2,
      backgroundColor: "#ffffff",
      useCORS: true,
      logging: false,
      windowWidth: clone.scrollWidth,
      windowHeight: clone.scrollHeight,
      onclone: (_doc, clonedNode) => {
        sanitizeColors(clonedNode as HTMLElement);
      },
    },
    {
      scale: 2,
      backgroundColor: "#ffffff",
      useCORS: true,
      foreignObjectRendering: true,
      logging: false,
      windowWidth: clone.scrollWidth,
      windowHeight: clone.scrollHeight,
    },
    {
      scale: 1.5,
      backgroundColor: "#ffffff",
      useCORS: true,
      allowTaint: true,
      logging: false,
      windowWidth: clone.scrollWidth,
      windowHeight: clone.scrollHeight,
    },
  ];

  let lastError: unknown;
  for (const options of attempts) {
    try {
      return await html2canvas(clone, options);
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError instanceof Error ? lastError : new Error("Failed to render preview");
}

/**
 * Take a snapshot of `node` at full A4 resolution, ignoring any CSS transforms
 * applied to it for preview scaling. Renders into an off-DOM clone so the
 * user's preview is never disturbed.
 */
async function snapshot(node: HTMLElement) {
  // Find the actual `.biodata-page` element (the A4 sheet) inside the wrapper.
  const page = (node.querySelector(".biodata-page") as HTMLElement) ?? node;

  // Clone OFF-SCREEN with no transform so html2canvas captures full size.
  const wrapper = document.createElement("div");
  wrapper.style.position = "fixed";
  wrapper.style.left = "-10000px";
  wrapper.style.top = "0";
  wrapper.style.zIndex = "-1";
  wrapper.style.background = "#ffffff";
  wrapper.style.transform = "none";
  wrapper.style.pointerEvents = "none";

  const clone = page.cloneNode(true) as HTMLElement;
  inlineResolvedStyles(page, clone);
  sanitizeColors(clone);
  clone.style.transform = "none";
  clone.style.margin = "0";
  clone.style.boxShadow = "none";
  wrapper.appendChild(clone);
  document.body.appendChild(wrapper);

  // Wait one frame so layout settles + images decode.
  await new Promise((r) => requestAnimationFrame(() => r(null)));
  if ("fonts" in document) {
    await document.fonts.ready;
  }
  const imgs = Array.from(clone.querySelectorAll("img"));
  await Promise.all(
    imgs.map((img) =>
      img.complete
        ? Promise.resolve()
        : new Promise<void>((res) => {
            img.onload = () => res();
            img.onerror = () => res();
          }),
    ),
  );

  try {
    const canvas = await renderWithFallback(clone);
    return canvas;
  } finally {
    document.body.removeChild(wrapper);
  }
}

export async function downloadPDF(node: HTMLElement, filename = "biodata.pdf") {
  const canvas = await snapshot(node);
  const imgData = canvas.toDataURL("image/jpeg", 0.92);
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  const imgH = (canvas.height * pageW) / canvas.width;

  if (imgH <= pageH + 1) {
    pdf.addImage(imgData, "JPEG", 0, 0, pageW, imgH, undefined, "FAST");
  } else {
    let position = 0;
    let remaining = imgH;
    while (remaining > 0) {
      pdf.addImage(imgData, "JPEG", 0, position, pageW, imgH, undefined, "FAST");
      remaining -= pageH;
      position -= pageH;
      if (remaining > 0) pdf.addPage();
    }
  }
  pdf.save(filename);
}

export async function downloadPNG(node: HTMLElement, filename = "biodata.png") {
  const canvas = await snapshot(node);
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((result) => resolve(result), "image/png"),
  );
  if (!blob) {
    throw new Error("Failed to generate PNG");
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function shareWhatsApp(name: string) {
  const text = encodeURIComponent(
    `Hello! Please find ${name || "my"} marriage biodata attached. Created with Vivaha BiodataMaker.`,
  );
  window.open(`https://wa.me/?text=${text}`, "_blank");
}
