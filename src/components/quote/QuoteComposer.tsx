import DirectionIcon from '../ui/DirectionIcon';
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { instagram } from '../../data/content';
import { buildQuoteMessage, parseQuote } from './quote';
import './quote.css';

// CARZONE_WHATSAPP_V1
const whatsappNumber = '905528527619';

function MessageEditor({
  initialMessage,
  query,
  vehicleReady,
}: {
  initialMessage: string;
  query: string;
  vehicleReady: boolean;
}) {
  const [message, setMessage] = useState(initialMessage);

  return (
    <section className="cz-composer" aria-labelledby="quote-preview-title">
      <p className="cz-kicker">CARZONE İLE İLETİŞİME GEÇİN</p>

      <h2 id="quote-preview-title">
        {vehicleReady
          ? 'Teklif mesajınız hazır.'
          : 'Talebinizi birlikte netleştirelim.'}
      </h2>

      <p>
        Mesajınızı kontrol edip düzenleyin.
        Gönder düğmesi Carzone WhatsApp sohbetini açar.
      </p>

      <form
        action={'https://wa.me/' + whatsappNumber}
        method="get"
        target="_blank"
        rel="noopener noreferrer"
      >
        <label htmlFor="quote-preview">Mesajınız</label>

        <textarea
          id="quote-preview"
          name="text"
          rows={11}
          value={message}
          onChange={event => setMessage(event.target.value)}
          aria-describedby="whatsapp-send-help"
          required
        />

        <div className="cz-actions">
          <button
            type="submit"
            className="button-primary"
            disabled={!message.trim()}
          >
            Gönder <DirectionIcon direction="external"/>
          </button>

          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="cz-outline-link"
          >
            Instagram’ı Aç <DirectionIcon direction="external"/>
          </a>
        </div>
      </form>

      <p id="whatsapp-send-help" className="cz-copy-status">
        Mesajınız WhatsApp’ta hazır açılır.
        Son gönderimi WhatsApp içinde onaylayabilirsiniz.
      </p>

      <Link className="cz-text-link" to={'/teklif?' + query}>
        Araç ve talep bilgilerini düzenle <DirectionIcon direction="right"/>
      </Link>
    </section>
  );
}

export default function QuoteComposer() {
  const [params] = useSearchParams();
  const draft = parseQuote(params);
  const query = params.toString();

  return (
    <MessageEditor
      key={query}
      query={query}
      initialMessage={buildQuoteMessage(draft)}
      vehicleReady={Boolean(draft.brand && draft.model)}
    />
  );
}
