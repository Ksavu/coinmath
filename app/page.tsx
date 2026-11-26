import Link from "next/link";
import { TOOLS } from "@/lib/tools";

export default function Home() {
  return (
    <>
      <h1>Free crypto calculators</h1>
      <p className="lead">Fast, accurate and private — everything runs in your browser. No signup, no wallet connect.</p>
      <div className="tools">
        {TOOLS.map((t) =>
          t.live ? (
            <Link key={t.href} href={t.href} className="tool">
              <h3>{t.name}</h3>
              <p>{t.desc}</p>
            </Link>
          ) : (
            <div key={t.href} className="tool soon">
              <h3>
                {t.name}
                <span className="badge">soon</span>
              </h3>
              <p>{t.desc}</p>
            </div>
          )
        )}
      </div>
    </>
  );
}
