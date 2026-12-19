import { identity as db } from "../server/auth.mjs";
const [action, id] = process.argv.slice(2);
if (action === "list")
  console.table(
    db
      .prepare(
        "select i.id,i.name,i.provider,a.id is not null as admin from identities i left join admins a on i.id=a.id",
      )
      .all(),
  );
else if (
  ["grant", "revoke"].includes(action) &&
  id &&
  db.prepare("select 1 from identities where id=?").get(id)
) {
  db.prepare(
    action === "grant"
      ? "INSERT OR IGNORE INTO admins VALUES(?)"
      : "DELETE FROM admins WHERE id=?",
  ).run(id);
  console.log("Admin role updated", action, id);
} else {
  console.error("node tools/admin.mjs list | grant ID | revoke ID");
  process.exitCode = 1;
}
