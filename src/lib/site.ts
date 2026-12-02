export const REPO = "https://github.com/cobaltdb/cobaltdb";
export const VERSION = "0.7.0";
export const RELEASE_URL = `${REPO}/releases/tag/v${VERSION}`;
export const SOURCE = `${REPO}/blob/v${VERSION}`;
export const INSTALL = `go get github.com/cobaltdb/cobaltdb@v${VERSION}`;
export const embeddedCode = `package main

import (
    "context"
    "fmt"
    "log"

    "github.com/cobaltdb/cobaltdb/pkg/engine"
)

func main() {
    db, err := engine.Open(":memory:", nil)
    if err != nil { log.Fatal(err) }
    defer db.Close()

    ctx := context.Background()
    _, err = db.Exec(ctx,
        "CREATE TABLE IF NOT EXISTS greetings (message TEXT)")
    if err != nil { log.Fatal(err) }

    _, err = db.Exec(ctx,
        "INSERT INTO greetings VALUES (?)", "Hello, CobaltDB!")
    if err != nil { log.Fatal(err) }

    rows, err := db.Query(ctx, "SELECT * FROM greetings")
    if err != nil { log.Fatal(err) }
    defer rows.Close()
    for rows.Next() {
        var message string
        if err := rows.Scan(&message); err != nil { log.Fatal(err) }
        fmt.Println(message)
    }
}`;
export const heroGoCode = `db, err := engine.Open("app.db", nil)
if err != nil { log.Fatal(err) }
defer db.Close()

ctx := context.Background()
rows, err := db.Query(ctx,
    "SELECT name FROM projects WHERE stars > ?", 100)
if err != nil { log.Fatal(err) }
defer rows.Close()`;
export const serverCode = `# Build the server from source
git clone --branch v${VERSION} --depth 1 https://github.com/cobaltdb/cobaltdb.git
cd cobaltdb
go build -o cobaltdb-server ./cmd/cobaltdb-server

# Local development: choose a strong admin password
export COBALTDB_ADMIN_PASSWORD='Choose-A-Strong-Password-1!'
./cobaltdb-server -mysql-addr 127.0.0.1:3307 -data ./data -multi-database

# Connect in another terminal
mysql -h 127.0.0.1 -P 3307 -u admin -p`;

export const docPages = [
  {
    slug: "getting-started",
    title: "Getting started",
    group: "Start here",
    description: "Install CobaltDB and run your first SQL query in Go.",
  },
  {
    slug: "sql",
    title: "SQL & JSON",
    group: "Build",
    description:
      "Tables, indexes, parameterized queries, JSON and transactions.",
  },
  {
    slug: "architecture",
    title: "Architecture",
    group: "Build",
    description:
      "Explore disk-paged B+trees, bounded memory and crash recovery.",
  },
  {
    slug: "server",
    title: "Server & clients",
    group: "Deploy",
    description: "Connect MySQL 8.4 clients and ORMs to the standalone server.",
  },
  {
    slug: "production",
    title: "Production guide",
    group: "Deploy",
    description:
      "Plan TLS, security, backups, observability and deployment boundaries.",
  },
] as const;

export const searchItems = [
  ...docPages.map((p) => ({
    title: p.title,
    description: p.description,
    href: `/docs/${p.slug}/`,
  })),
  {
    title: "Performance benchmarks",
    description:
      "Paged storage, memory measurements and benchmark methodology.",
    href: "/#benchmarks",
  },
  {
    title: "Features",
    description: "SQL, transactions, encryption and a pure Go runtime.",
    href: "/#features",
  },
  {
    title: "Brand assets",
    description: "Download the CobaltDB SVG logo and icon.",
    href: "/brand/",
  },
];
