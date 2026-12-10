import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { isValidWebhookSignature } from "@/lib/ticketing/saspay";
import { confirmSaspayTransaction } from "@/lib/ticketing/sales";

const bodySchema = z.object({
  event: z.string().min(1).max(64),
  data: z.object({ id: z.string().min(1).max(64) }).passthrough().optional(),
});

// Webhook SasPay (à créer dans le tableau de bord SasPay, événement `transaction.success`, URL
// https://<domaine>/api/billetterie/saspay-webhook ; son `signing_secret` va dans SASPAY_WEBHOOK_SECRET).
// Seule voie d'émission des billets SasPay (la page de retour n'affiche qu'un statut). Ordre des contrôles :
//   1. signature HMAC SHA-256 de `${X-Webhook-Timestamp}.${corps brut}`, horodatage à ±5 min, temps constant ;
//   2. revérification du paiement (GET /payments/{id}/verify/ → SUCCESS) et rapprochement par la session de la commande ;
//   3. `mark_order_paid`, idempotent : un webhook rejoué ne crée jamais de second jeu de billets.
// 2xx arrête les relances de SasPay (5 tentatives sur 2 h) ; 5xx les déclenche (base ou API indisponible).
// Contrôle d'URL du tableau de bord SasPay à la création d'un webhook : il exige une réponse 2xx. Toute requête
// qui ne peut rien déclencher (GET/HEAD, POST sans signature, ou événement autre que `transaction.success` dont la
// signature ne correspond pas, par ex. un test signé avec un secret pas encore reporté sur Vercel) reçoit 200 sans
// aucun traitement. Seul un `transaction.success` à la signature valide peut mener à une émission de billets.
export function GET(request: NextRequest) {
  log(request, "GET", null, 200);
  return NextResponse.json({ ok: true });
}

export function HEAD(request: NextRequest) {
  log(request, "HEAD", null, 200);
  return new NextResponse(null, { status: 200 });
}

export async function POST(request: NextRequest) {
  // Corps brut : la signature porte sur les octets reçus, jamais sur un JSON re-sérialisé
  const raw = await request.text();
  const event = eventName(raw);
  const signature = request.headers.get("x-webhook-signature");
  if (!isValidWebhookSignature(raw, signature, request.headers.get("x-webhook-timestamp"))) {
    const status = signature && event === "transaction.success" ? 401 : 200;
    log(request, "POST signature invalide", event, status);
    if (status === 401) return NextResponse.json({ ok: false }, { status });
    return NextResponse.json({ ok: true, ignored: true });
  }
  log(request, "POST signé", event, 200);

  let json: unknown = null;
  try {
    json = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });

  // webhook.test, transaction.failed, settlement.*… : rien à émettre. Un échec laisse la commande en attente
  // (l'acheteur peut réessayer sur la page SasPay tant que la réservation tient).
  if (parsed.data.event !== "transaction.success" || !parsed.data.data) return NextResponse.json({ ok: true });

  const result = await confirmSaspayTransaction(parsed.data.data.id);
  if (result === "unavailable") return NextResponse.json({ ok: false }, { status: 503 });
  return NextResponse.json({ ok: true });
}

/** Nom de l'événement (corps non vérifié : sert seulement au journal et au choix 200/401) */
function eventName(raw: string): string | null {
  try {
    const parsed = JSON.parse(raw) as { event?: unknown } | null;
    return typeof parsed?.event === "string" ? parsed.event.slice(0, 64) : null;
  } catch {
    return null;
  }
}

/** Journal d'un appel, sans corps, sans signature ni secret */
function log(request: NextRequest, kind: string, event: string | null, status: number) {
  console.info(
    "[saspay-webhook]",
    kind,
    request.nextUrl.pathname,
    event ?? "-",
    status,
    request.headers.get("x-webhook-signature") ? "sig" : "no-sig",
    request.headers.get("x-webhook-timestamp") ? "ts" : "no-ts",
    (request.headers.get("user-agent") ?? "-").slice(0, 80),
  );
}
