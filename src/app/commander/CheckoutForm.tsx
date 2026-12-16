'use client';

import { useState, type FormEvent } from 'react';
import { PRODUCTS, formatPrice } from '@/data/products';
import { currentPrice, orderDraft } from '@/data/checkout';
import styles from './checkout.module.css';

export default function CheckoutForm({ article }: { article?: string }) {
  const [slug, setSlug] = useState(PRODUCTS.some(p => p.slug === article) ? article! : '');
  const [error, setError] = useState(false);
  const product = PRODUCTS.find(p => p.slug === slug);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const draft = product && orderDraft(product, new FormData(event.currentTarget));
    if (!draft) { setError(true); return; }
    setError(false);
    window.location.assign(draft);
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <label>Article<select value={slug} onChange={e => { setSlug(e.target.value); setError(false); }} required>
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
          <label>Quantité<input name="quantite" type="number" min="1" max="20" defaultValue="1" required /></label>
        </div>
      )}
      <h2>Coordonnées de livraison</h2>
      <div className={styles.fields}>
        <label>Nom complet<input name="nom" autoComplete="name" maxLength={100} required /></label>
        <label>Téléphone<input name="telephone" type="tel" autoComplete="tel" maxLength={24} required /></label>
        <label>Ville<input name="ville" autoComplete="address-level2" maxLength={80} required /></label>
        <label>Quartier<input name="quartier" autoComplete="address-level3" maxLength={100} required /></label>
      </div>
      <label>Adresse ou point de repère<input name="adresse" autoComplete="street-address" maxLength={180} required /></label>
      <label>Précisions de livraison (facultatif)<textarea name="note" rows={2} maxLength={240} /></label>
      <p className={styles.note}>Vos coordonnées sont ajoutées au message WhatsApp. Vérifiez-le avant de l’envoyer. AURA BRAND confirmera la livraison et le paiement avec vous. Aucun paiement sur le site.</p>
      {error && <p role="alert">Vérifiez les champs et saisissez un numéro de téléphone valide.</p>}
      <button type="submit" className="button button--solid">Commander via WhatsApp</button>
    </form>
  );
}
