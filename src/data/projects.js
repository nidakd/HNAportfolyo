export const projects = [
  {
    title: 'NDA Trading',
    tag: 'Algorithmic Decision Engine · In development',
    desc: 'An asynchronous, event-driven decision core for crypto futures (Binance USDT-M). A genetic strategy factory evolves strategies from 34 indicators and puts every candidate through a nine-test anti-overfitting pipeline (holdout, Monte Carlo, cost stress). Two independent backtesting engines model fees, slippage, funding and liquidation; candidates are forward-tested in shadow mode and run with real orders on Binance testnet. A read-only monitoring dashboard with a FastAPI backend and a multi-page React + TypeScript frontend shows bots, trades, the strategy factory and tests. About 29,700 lines of Python and 717 pytest tests.',
    stack: 'Python · FastAPI · NumPy · PostgreSQL · SQLAlchemy · React · TypeScript · pytest',
    links: [
      { text: 'Private repository' }
    ]
  },
  {
    title: 'Site Yönetim',
    tag: 'Multi-tenant dues and accounting platform for residential sites',
    desc: 'A multi-tenant SaaS for site, apartment and management-company dues, collections and accounting. Tenant isolation is enforced twice: in the application layer and with PostgreSQL row-level security. An immutable double-entry ledger with period locking, a tamper-proof audit trail, 2FA, and a resident portal with SMS login. Money logic lives in a framework-independent domain layer, backed by pytest and hypothesis tests that guarantee no cent is lost in allocation. Evolved from my earlier Streamlit prototype.',
    stack: 'Python · Django · PostgreSQL (RLS) · HTMX · Alpine.js · Tailwind CSS · pytest',
    links: [
      { text: 'View Project ->', url: 'https://github.com/nidakd/site-yonetim' }
    ]
  },
  {
    title: 'GDG on Campus AİBÜ',
    tag: 'Community website & admin panel · Live',
    desc: 'The official website and management panel of the Google Developer Group at Bolu Abant İzzet Baysal University. Members can browse events, register and check in with QR codes, apply for membership and explore the project showcase and workshop resources, while the core team manages events, applications and announcements from a role-based admin panel. Events are synced automatically from the GDG Community platform, and access control is enforced with Supabase row-level security policies.',
    stack: 'Next.js · TypeScript · Tailwind CSS · Supabase (RLS) · GSAP · Vercel',
    links: [
      { text: 'Visit Website ->', url: 'https://gdgoncampusaibu.vercel.app' }
    ]
  },
  {
    title: 'Product Stock Management',
    tag: 'Capstone project · Web Build Program',
    desc: 'A full-stack inventory application with CRUD operations, search, validation, logging and automatic database setup, exposing a Swagger-documented REST API.',
    stack: 'ASP.NET Core Web API · Entity Framework Core · React · PostgreSQL',
    links: [
      { text: 'View Project ->', url: 'https://github.com/nidakd/product-stock-api' }
    ]
  }
];
