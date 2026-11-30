const SUPABASE_URL = "https://epyjtihbrbahspxlybmj.supabase.co";
const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_n3LK2u-Xr9pk_i_oT1vgGA_xTm2Z5mp";

const statusMessage = document.getElementById("admin-status");
const controls = document.getElementById("admin-controls");
const usersList = document.getElementById("users-list");
const createForm = document.getElementById("create-user-form");
const createButton = document.getElementById("create-user-button");
const loadMoreButton = document.getElementById("load-more-users");

let supabase;
let signedInUserId;
let nextPage = null;
let busy = false;

async function manageUsers(body) {
  const { data, error } = await supabase.functions.invoke("manage-users", {
    method: "POST",
    body,
  });

  if (!error) return data;

  const response = error.context;
  const status = response?.status;

  if (status === 401 || status === 403) {
    controls.hidden = true;
    usersList.replaceChildren();

    throw new Error(
      status === 401
        ? "Your session could not be verified. Sign in again from the homepage."
        : "This account does not have admin access.",
    );
  }

  const details = response instanceof Response
    ? await response.json().catch(() => null)
    : null;

  throw new Error(details?.error || "Could not complete the request. Try again.");
}

function addUserRow(account) {
  const row = usersList.insertRow();
  row.insertCell().textContent = account.username || "—";
  row.insertCell().textContent = account.email || "—";

  const actions = row.insertCell();

  if (account.id === signedInUserId) {
    actions.textContent = "Current admin";
    return;
  }

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "admin-button";
  deleteButton.textContent = "Delete";
  deleteButton.setAttribute("aria-label", `Delete ${account.email || account.id}`);
  deleteButton.addEventListener("click", () => deleteUser(account));
  actions.append(deleteButton);
}

async function loadUsers(page = 1) {
  const data = await manageUsers({ action: "list", page });

  if (!Array.isArray(data?.users)) {
    throw new Error("The function returned an invalid user list.");
  }

  if (page === 1) usersList.replaceChildren();

  for (const account of data.users) {
    addUserRow(account);
  }

  nextPage = Number.isSafeInteger(data.nextPage) && data.nextPage > page
    ? data.nextPage
    : null;

  loadMoreButton.hidden = nextPage === null;
  controls.hidden = false;
  statusMessage.textContent = usersList.rows.length
    ? `Showing ${usersList.rows.length} account(s).`
    : "No user accounts found.";
}

function setBusy(value) {
  busy = value;
  createButton.disabled = value;
  loadMoreButton.disabled = value;

  for (const button of usersList.querySelectorAll("button")) {
    button.disabled = value;
  }
}

async function runAction(action) {
  if (busy) return;

  setBusy(true);

  try {
    await action();
  } catch (error) {
    statusMessage.textContent = error.message;
  } finally {
    setBusy(false);
  }
}

async function refreshAfterChange(message) {
  try {
    await loadUsers();
    statusMessage.textContent = `${message} ${statusMessage.textContent}`;
  } catch (error) {
    usersList.replaceChildren();
    loadMoreButton.hidden = true;
    statusMessage.textContent =
      `${message} Could not refresh the directory. Reload the page. ${error.message}`;
  }
}

async function deleteUser(account) {
  if (busy) return;

  const label = account.email || account.username || account.id;
  if (!window.confirm(`Permanently delete ${label}?`)) return;

  await runAction(async () => {
    statusMessage.textContent = "Deleting account…";
    await manageUsers({ action: "delete", userId: account.id });
    await refreshAfterChange("Account deleted.");
  });
}

createForm.addEventListener("submit", (event) => {
  event.preventDefault();

  void runAction(async () => {
    const fields = new FormData(createForm);

    statusMessage.textContent = "Creating account…";

    await manageUsers({
      action: "create",
      username: String(fields.get("username") ?? "").trim(),
      email: String(fields.get("email") ?? "").trim(),
      password: String(fields.get("password") ?? ""),
    });

    createForm.reset();
    await refreshAfterChange("Account created.");
  });
});

loadMoreButton.addEventListener("click", () => {
  if (nextPage !== null) {
    void runAction(() => loadUsers(nextPage));
  }
});

async function initialize() {
  try {
    const { createClient } = await import(
      "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm"
    );

    supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

    const { data: { session }, error } = await supabase.auth.getSession();

    if (error || !session) {
      statusMessage.textContent = "Please sign in on the homepage first.";
      return;
    }

    signedInUserId = session.user.id;
    await runAction(() => loadUsers());
  } catch {
    statusMessage.textContent =
      "Could not connect to Supabase. Reload the page and try again.";
  }
}

void initialize();