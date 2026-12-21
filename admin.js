const c = window.XIGSAN_CONFIG;

const sb = c
  ? supabase.createClient(c.supabaseUrl, c.supabaseAnonKey)
  : null;

const login = document.getElementById("login");
const dash = document.getElementById("dash");
const msg = document.getElementById("loginStatus");

async function load() {
  const status = document.getElementById("dashStatus");
  const table = document.getElementById("apps");

  status.textContent = "Loading applications...";

  const { data, error } = await sb
    .from("applications")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    status.textContent = "Error: " + error.message;
    return;
  }

  status.textContent = `${data.length} application(s)`;

  table.innerHTML = `
    <tr>
      <th>Name</th>
      <th>Email</th>
      <th>Experience</th>
      <th>Interest</th>
      <th>Message</th>
      <th>Status</th>
      <th>Actions</th>
    </tr>
  `;

  data.forEach(a => {
    const tr = document.createElement("tr");

    [
      a.full_name,
      a.email,
      a.experience,
      a.interest || "",
      a.message || "",
      a.status
    ].forEach(value => {
      const td = document.createElement("td");
      td.style.padding = "12px";
      td.textContent = value || "";
      tr.appendChild(td);
    });

    const actions = document.createElement("td");
    actions.style.padding = "12px";

    if (a.status !== "accepted" && a.status !== "declined") {
      const approve = document.createElement("button");
      approve.textContent = "Approve";
      approve.style.marginRight = "8px";
      approve.onclick = () => updateStatus(a.id, "accepted");

      const reject = document.createElement("button");
      reject.textContent = "Reject";
      reject.onclick = () => updateStatus(a.id, "declined");

      actions.append(approve, reject);
    } else {
      actions.textContent = "Completed";
    }

    tr.appendChild(actions);
    table.appendChild(tr);
  });
}

async function updateStatus(id, newStatus) {
  const answer = confirm(
    `Are you sure you want to ${newStatus} this application?`
  );

  if (!answer) return;

  const { error } = await sb
    .from("applications")
    .update({ status: newStatus })
    .eq("id", id);

  if (error) {
    alert("Could not update application: " + error.message);
    return;
  }

  alert(`Application ${newStatus} successfully!`);
  await load();
}

document.getElementById("loginForm").addEventListener("submit", async e => {
  e.preventDefault();

  if (!sb) {
    msg.textContent = "Supabase configuration is missing.";
    return;
  }

  const f = new FormData(e.currentTarget);

  const { error } = await sb.auth.signInWithPassword({
    email: f.get("email"),
    password: f.get("password")
  });

  if (error) {
    msg.textContent = error.message;
    return;
  }

  login.hidden = true;
  dash.hidden = false;

  await load();
});

document.getElementById("logout").onclick = async () => {
  await sb.auth.signOut();
  dash.hidden = true;
  login.hidden = false;
};
