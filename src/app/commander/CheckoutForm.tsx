'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { PRODUCTS, formatPrice } from '@/data/products';
import { FIELD_LIMITS, currentPrice, orderDraft, orderTotal, readOrder } from '@/data/checkout';
import styles from './checkout.module.css';

const INVALID = 'Vérifiez les champs et saisissez un numéro de téléphone valide.';
const UNAVAILABLE =
  'Le paiement en ligne ne répond pas. Réessayez, ou choisissez la commande par WhatsApp.';

export default function CheckoutForm({ article, onlinePayment }: {
  article?: string;
  /** Faux tant que les clés PayDunya ne sont pas configurées. */
  onlinePayment: boolean;
}) {
  const [slug, setSlug] = useState(PRODUCTS.some(p => p.slug === article) ? article! : '');
  const [quantity, setQuantity] = useState('1');
  const [method, setMethod] = useState<'online' | 'whatsapp'>(onlinePayment ? 'online' : 'whatsapp');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const product = PRODUCTS.find(p => p.slug === slug);
  const count = Number(quantity);
  const total = product && Number.isInteger(count) && count >= 1 && count <= 20
    ? orderTotal(product, count) : null;

  // Le bouton « précédent » du navigateur peut restaurer la page telle quelle,
  // bouton encore bloqué sur « Redirection ».
  useEffect(() => {
    const reset = () => setBusy(false);
    window.addEventListener('pageshow', reset);
    return () => window.removeEventListener('pageshow', reset);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    const order = readOrder(data);
    if (!order) { setError(INVALID); return; }
    setError('');
    if (method === 'whatsapp') { window.location.assign(orderDraft(order)); return; }

    setBusy(true);
    try {
      const response = await fetch('/api/paiement', { method: 'POST', body: data });
      const { url } = await response.json();
      if (!response.ok || !url) throw new Error();
      window.location.assign(url);
    } catch {
      setError(UNAVAILABLE);
      setBusy(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <label>Article<select name="article" value={slug} onChange={e => { setSlug(e.target.value); setQuantity('1'); setError(''); }} required>
        <option value="" disabled>Choisir un article</option>
        {PRODUCTS.map(p => <option key={p.slug} value={p.slug}>{p.name} · {formatPrice(currentPrice(p))}</option>)}
      </select></label>
      {product && (
        <div className={styles.fields} key={product.slug}>
          <label>Taille<select name="taille" defaultValue="" required>
            <option value="" disabled>Choisir</option>
            {product.sizes.map(size => <option key={size}>{size}</option>)}
          </select></label>
          <label>Couleur<select name="couleur" defaultValue="" required>
            <option value="" disabled>Choisir</option>
            {product.colors.map(({ name }) => <option key={name}>{name}</option>)}
          </select></label>
          <label>Quantité<input name="quantite" type="number" min="1" max="20" value={quantity} onChange={e => setQuantity(e.target.value)} required /></label>
        </div>
      )}
      <h2>Coordonnées de livraison</h2>
      <div className={styles.fields}>
        <label>Nom complet<input name="nom" autoComplete="name" maxLength={FIELD_LIMITS.nom} required /></label>
        <label>Téléphone<input name="telephone" type="tel" autoComplete="tel" maxLength={FIELD_LIMITS.telephone} required /></label>
        <label>Ville<input name="ville" autoComplete="address-level2" maxLength={FIELD_LIMITS.ville} required /></label>
        <label>Quartier<input name="quartier" autoComplete="address-level3" maxLength={FIELD_LIMITS.quartier} required /></label>
      </div>
      <label>Adresse ou point de repère<input name="adresse" autoComplete="street-address" maxLength={FIELD_LIMITS.adresse} required /></label>
      <label>Précisions de livraison (facultatif)<textarea name="note" rows={2} maxLength={FIELD_LIMITS.note} /></label>

      {onlinePayment && (
        <fieldset className={styles.methods}>
          <legend>Paiement</legend>
          <label className={styles.method}>
            <input type="radio" name="paiement" checked={method === 'online'} onChange={() => setMethod('online')} />
            <span><strong>Payer maintenant</strong><small>Mobile Money ou carte, via PayDunya</small></span>
          </label>
          <label className={styles.method}>
            <input type="radio" name="paiement" checked={method === 'whatsapp'} onChange={() => setMethod('whatsapp')} />
            <span><strong>Payer à la livraison</strong><small>Commande confirmée sur WhatsApp</small></span>
          </label>
        </fieldset>
      )}

      {total !== null && (
        <p className={styles.total}><span>Total, hors livraison</span><strong>{formatPrice(total)}</strong></p>
      )}
      <p className={styles.note}>
        {method === 'online'
          ? 'Vous serez redirigé vers la page sécurisée de PayDunya. Les frais de livraison sont à convenir ensuite avec AURA BRAND.'
          : 'Vos coordonnées sont ajoutées au message WhatsApp. Vérifiez-le avant de l’envoyer. AURA BRAND confirmera la livraison et le paiement avec vous.'}
      </p>
      {error && <p role="alert">{error}</p>}
      <button type="submit" className="button button--solid" disabled={busy}>
        {method === 'whatsapp' ? 'Commander via WhatsApp'
          : busy ? 'Redirection…'
          : total !== null ? `Payer ${formatPrice(total)}` : 'Payer'}
      </button>
    </form>
  );
}
