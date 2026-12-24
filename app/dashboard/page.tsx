import { Suspense } from "react";
import { UserButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

const css = `
.dash { min-height:100vh; background:#eef4f3; color:#12302e; padding:32px 16px; font-family:system-ui,sans-serif; }
.wrap { max-width:720px; margin:0 auto; }
.banner { background:#0f5e59; color:#fff; border-radius:24px; padding:28px; display:flex; gap:20px; align-items:center; flex-wrap:wrap; }
.photo { width:88px; height:88px; border-radius:50%; border:4px solid #ffc857; object-fit:cover; }
.banner h1 { font-size:32px; font-weight:700; margin:0; overflow-wrap:anywhere; }
.banner p { margin:4px 0 0; opacity:.85; }
.menu { margin-left:auto; }
.grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(260px,1fr)); gap:16px; margin-top:16px; }
.card { background:#fff; border-radius:16px; padding:22px; }
.card h2 { font-size:18px; font-weight:700; margin:0 0 8px; }
.row { padding:10px 0; border-top:1px solid #dde8e6; }
.row span { display:block; font-size:13px; color:#5b7471; }
.row strong { overflow-wrap:anywhere; }
`;

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function formatDate(time: number) {
  return new Date(time).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

async function UserInfo() {
  const user = await currentUser();

  if (!user) redirect("/");

  const name = user.firstName || user.username || "there";
  const email = user.primaryEmailAddress?.emailAddress || "Not added";
  const verified = user.primaryEmailAddress?.verification?.status === "verified";

  return (
    <div className="wrap">
      <header className="banner">
        <img className="photo" src={user.imageUrl} alt="Your photo" />
        <div>
          <h1>Hello, {name} 👋</h1>
          <p>Good to see you again.</p>
        </div>
        <div className="menu">
          <UserButton />
        </div>
      </header>

      <div className="grid">
        <section className="card">
          <h2>Your profile</h2>
          <Row label="Full name" value={user.fullName || "Not added yet"} />
          <Row label="Username" value={user.username || "Not added yet"} />
          <Row label="Email" value={email} />
        </section>

        <section className="card">
          <h2>Your account</h2>
          <Row label="Email status" value={verified ? "✅ Verified" : "Not verified"} />
          <Row label="Joined on" value={formatDate(user.createdAt)} />
          <Row label="Last login" value={user.lastSignInAt ? formatDate(user.lastSignInAt) : "Just now"} />
        </section>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <main className="dash">
      <style>{css}</style>
      <Suspense fallback={<p>Loading...</p>}>
        <UserInfo />
      </Suspense>
    </main>
  );
}