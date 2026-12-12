'use client';

import { useTranslation } from 'react-i18next';
import {
  CoverTitle,
  CoverPhoto,
  CatalogAction,
  CollectionIndex,
  type OpenAction,
} from '@shop/storefront/shared/ui/molecules/proposal-cover';
import { StoreMap } from '@shop/storefront/shared/ui/molecules/store-map';

export function Hero({ onOpen }: { onOpen: OpenAction }) {
  const { t: t } = useTranslation('directions');
  const { t: art } = useTranslation('artwork');

  return (
    <section className="proposal-hero visit-cover">
      <div className="visit-scene">
        <CoverPhoto design="in-store" />
        <div className="address-sign">
          <small className="eyebrow">{t('wholesaleGoods')}</small>
          <CoverTitle design="in-store" />
          <strong>{art('pickupLocation')}</strong>
        </div>
      </div>
      <StoreMap />
      <div className="wide-index">
        <CollectionIndex onOpen={onOpen} />
      </div>
      <div className="store-hours">
        <h2>{t('hours')}</h2>
        <p>{art('openingHours')}</p>
        <div className="cover-actions">
          <button type="button" onClick={() => onOpen('quick')} className="proposal-button">
            {art('directions')}
          </button>
          <CatalogAction />
        </div>
      </div>
    </section>
  );
}
