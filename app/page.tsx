export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      padding: "30px 16px",
      background: "#f4f7fb"
    }}>
      <div style={{
        maxWidth: "900px",
        margin: "0 auto"
      }}>
        <h1 style={{ color: "#123b70" }}>
          DeynMaareeye Somalia
        </h1>

        <p>Ku soo dhowow nidaamka maaraynta deymaha.</p>

        <section style={{
          background: "white",
          padding: "24px",
          borderRadius: "12px",
          marginTop: "25px"
        }}>
          <h2>Dashboard</h2>
          <p>Halkan waxaad ka maamuli doontaa ganacsiyada, macaamiisha iyo deymaha.</p>
        </section>

        <section style={{
          background: "white",
          padding: "24px",
          borderRadius: "12px",
          marginTop: "16px"
        }}>
          <h3>Maamulka</h3>
          <p>Super Admin: Adiga</p>
          <p>Luqadaha: Somali / English</p>
        </section>
      </div>
    </main>
  );
}
