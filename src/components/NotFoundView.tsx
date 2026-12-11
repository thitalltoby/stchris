import Link from 'next/link';
import { PageHead } from './site/PageHead';

/** Shown for any address that does not exist. Points people back to the things they can do here. */
export function NotFoundView() {
  return (
    <div className="np">
      <PageHead eyebrow="Page not found" title="We could not find that page." lead="The address may have changed, or the item may no longer be listed. Browse the catalogue, or send us what you need and we will find it.">
        <div className="row" style={{ marginTop: 32 }}>
          <Link href="/catalogue" className="btn o">Browse the catalogue</Link>
          <Link href="/quote" className="btn g">Request a quotation</Link>
          <Link href="/" className="btn g">Home</Link>
        </div>
      </PageHead>
      <section style={{ padding: '0 0 60px' }} />
    </div>
  );
}
