import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";
import { applyMarco2, emptyState, marco1State } from "../src/storage/local-db.ts";

test("mantém a identidade, o cache local e a sincronização", async () => {
  const [page, layout, storage, cloud] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../src/storage/local-db.ts", import.meta.url), "utf8"),
    readFile(new URL("../src/storage/cloud-sync.ts", import.meta.url), "utf8"),
  ]);

  assert.match(layout, /lang="pt-BR"/);
  assert.match(layout, /Central Kadett 94/);
  assert.match(page, /Fala, piloto/);
  assert.match(page, /BORA PRA GARAGEM/);
  assert.match(page, /EXPORTAR BACKUP/);
  assert.match(page, /Tudo sincronizado na nuvem/);
  assert.match(page, /LibraryView/);
  assert.match(page, /HistoryView/);

  assert.match(storage, /indexedDB\.open/);
  assert.match(storage, /fuelType: "Gasolina"/);
  assert.match(storage, /currentMileage: 539000/);
  assert.match(storage, /Fumaça azulada/);
  assert.match(storage, /GM Argenta/);
  assert.match(storage, /library:/);
  assert.match(storage, /timeline:/);
  assert.match(storage, /Marco 1/);
  assert.match(storage, /Bateria Zetta 60 Ah/);
  assert.match(storage, /R\$ 1\.339,81/);
  assert.match(storage, /svc-compras-pos-marco1/);
  assert.match(storage, /media:/);
  assert.match(storage, /\/marco-1\/etiqueta-oleo-gm\.jpeg/);
  assert.match(storage, /SAE 15W-40/);
  assert.match(storage, /Peso bruto total 1\.515 kg/);
  assert.doesNotMatch(storage, /nota-documento-pecas\.jpeg/);

  assert.match(cloud, /userAppState/);
  assert.match(cloud, /normalizeState/);
  assert.match(cloud, /runTransaction/);
  assert.match(cloud, /mergeSeededById/);
  assert.match(cloud, /marco1State\.media/);
});

test("está preparado para Vercel e Firebase", async () => {
  const [pkgText, vercelText, rules] = await Promise.all([
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../vercel.json", import.meta.url), "utf8"),
    readFile(new URL("../firestore.rules", import.meta.url), "utf8"),
  ]);

  const pkg = JSON.parse(pkgText);
  const vercel = JSON.parse(vercelText);

  assert.equal(pkg.scripts.dev, "next dev");
  assert.equal(pkg.scripts.build, "next build");
  assert.equal(vercel.framework, "nextjs");
  assert.match(pkg.dependencies.firebase, /^\^12\./);
  assert.match(rules, /request\.auth\.uid == userId/);
  assert.match(rules, /userAppState/);
});

test("usa destaques vermelhos e silhueta personalizada do Kadett", async () => {
  const [page, css, svg, favicon, appIcon] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../public/kadett-outline.svg", import.meta.url), "utf8"),
    readFile(new URL("../public/favicon.svg", import.meta.url), "utf8"),
    readFile(new URL("../app/icon.svg", import.meta.url), "utf8"),
  ]);

  assert.match(css, /--accent:#ff4d5e/);
  assert.match(css, /kadett-outline\.svg/);
  assert.match(css, /color:#eef4ef/);
  assert.match(page, /KADETT GLS \/\/ CONTORNO OEM/);
  assert.match(page, /import Image from "next\/image"/);
  assert.match(page, /Fotos e evidências/);
  assert.match(css, /media-grid/);
  assert.match(svg, /Contorno vetorial de Chevrolet Kadett/);
  assert.match(favicon, /kadett-outline\.svg/);
  assert.match(favicon, /#ff4d5e/);
  assert.match(favicon, /K94/);
  assert.match(appIcon, /Central Kadett 94/);
  assert.match(appIcon, /#ff4d5e/);
  assert.doesNotMatch(css + favicon + appIcon, /#39ff14|#b7ff32|#7dff66/i);
  assert.doesNotMatch(page, /car-body/);
  assert.doesNotMatch(css, /#f16a2d/);
  assert.doesNotMatch(favicon, /#2E9EFF/);
});

test("publica o acervo visual seguro do Marco 1", async () => {
  const mediaFiles = [
    "../public/marco-1/roda-original-gm.jpeg",
    "../public/marco-1/kadett-noite-frontal.jpeg",
    "../public/marco-1/kadett-garagem-frente.jpeg",
    "../public/marco-1/bateria-zetta-60ah.jpeg",
    "../public/marco-1/plaqueta-pesos.jpeg",
    "../public/marco-1/plaqueta-arrefecimento.jpeg",
    "../public/marco-1/etiqueta-oleo-gm.jpeg",
  ];

  const sizes = await Promise.all(mediaFiles.map((file) => stat(new URL(file, import.meta.url))));
  for (const size of sizes) {
    assert.ok(size.size > 1000);
  }
});

test("consolida o Marco 2 preservando registros e evitando despesas duplicadas", () => {
  const manualOil = {
    ...marco1State.services[0], id: "manual-oil", date: "2026-11-28",
    description: "Óleo ACDelco", total: 150.02,
  };
  const manualSensor = {
    ...marco1State.services[0], id: "manual-sensor", date: "2026-11-29",
    description: "Sensor de temperatura do painel", total: 42.06,
  };
  const previous = {
    ...marco1State,
    vehicle: { ...marco1State.vehicle, currentMileage: 540000, mileageUpdatedAt: "2026-12-01" },
    services: [...marco1State.services, manualOil, manualSensor],
  };

  const updated = applyMarco2(previous);
  assert.equal(updated.vehicle, previous.vehicle);
  assert.ok(updated.services.includes(manualOil));
  assert.ok(updated.services.includes(manualSensor));
  assert.equal(updated.services.find(({ id }) => id === "svc-marco2-oleo-filtro").total, 27);
  assert.equal(updated.services.some(({ id }) => id === "svc-marco2-sensor-painel"), false);
  assert.equal(updated.services.reduce((cents, item) => cents + Math.round(item.total * 100), 0), 166305);
  assert.equal(updated.issues.find(({ id }) => id === "diag-marcador-temperatura").status, "Resolvida");
  assert.equal(updated.issues.find(({ id }) => id === "diag-arrefecimento").status, "Aberta");
  assert.equal(applyMarco2(updated), updated);
  assert.equal(emptyState.vehicle.currentMileage, 539000);

  const oil = emptyState.components.find(({ id }) => id === "part-marco2-oleo-motor");
  assert.equal(oil.installedAtMileage + oil.expectedLifeKm, 546000);
  assert.equal(oil.installedAt, "2026-11-28");
  assert.equal(oil.expectedLifeMonths, 6);
  assert.match(oil.intervalSource, /28\/05\/2027/);
});
test("aplica a revisão às garagens já migradas preservando os lançamentos", () => {
  const previous = {
    ...emptyState,
    timeline: emptyState.timeline.filter(({ id }) => id !== "hist-marco-2-revisao"),
    library: emptyState.library.filter(({ id }) => id !== "lib-marco-2-revisao"),
    issues: [
      ...emptyState.issues,
      { id: "custom-id", title: "Marcha lenta com falha intermitente", description: "Nota do proprietário", status: "Aberta" },
    ],
  };
  const revised = applyMarco2(previous);
  const idle = revised.issues.find(({ id }) => id === "custom-id");
  assert.equal(idle.status, "Resolvida");
  assert.match(idle.description, /Nota do proprietário/);
  assert.equal(revised.issues.find(({ id }) => id === "diag-marco2-injecao-carga").status, "Aberta");
  assert.equal(revised.components.find(({ id }) => id === "part-velas").manufacturer, "Bosch");
  assert.equal(revised.components.find(({ id }) => id === "part-placa-iluminacao").condition, "Instalada com falha");
  assert.equal(revised.services, previous.services);
  assert.equal(applyMarco2(revised), revised);
});