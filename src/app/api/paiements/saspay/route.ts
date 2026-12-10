// Webhook SasPay, adresse en service depuis le 10/12/2026 : https://<domaine>/api/paiements/saspay
// (à déclarer dans le tableau de bord SasPay, mode Live, événement `transaction.success`).
// Même traitement que l'ancienne adresse /api/billetterie/saspay-webhook, gardée le temps de la bascule :
// signature vérifiée, paiement revérifié auprès de SasPay, émission idempotente des billets.
export { GET, HEAD, POST } from "../../billetterie/saspay-webhook/route";
