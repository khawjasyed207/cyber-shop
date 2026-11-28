const SUPABASE_URL = "https://epyjtihbrbahspxlybmj.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_n3LK2u-Xr9pk_i_oT1vgGA_xTm2Z5mp";

const statusMessage = document.getElementById("admin-status");
const usersList = document.getElementById("users-list");

async function loadUsers() {
  statusMessage.textContent = "Checking admin access…";
  usersList.replaceChildren();

  try {
    const { createClient } = await import(
      "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm"
    );
    const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

    const { data: { session }, error: sessionError } =
      await supabase.auth.getSession();

    if (sessionError || !session) {
      statusMessage.textContent = "Please sign in on the homepage first.";
      return;
    }

    const { data, error } = await supabase.functions.invoke("manage-users", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    });

    if (error) {
      switch (error.context?.status) {
        case 401:
          statusMessage.textContent = "Your session could not be verified. Please sign in again.";
          break;
        case 403:
          statusMessage.textContent = "This account does not have admin access.";
          break;
        default:
          statusMessage.textContent = "Could not load accounts. Check the manage-users logs in Supabase.";
      }
      return;
    }

    for (const account of data.users) {
      const row = usersList.insertRow();
      row.insertCell().textContent = account.email ?? "—";
      row.insertCell().textContent = account.createdAt
        ? new Date(account.createdAt).toLocaleDateString("en-IE")
        : "—";
      row.insertCell().textContent = account.confirmed ? "Confirmed" : "Pending";
      row.insertCell().textContent = "—";
    }

    statusMessage.textContent = `Showing ${data.users.length} account(s).`;
  } catch {
    statusMessage.textContent = "Could not connect to Supabase. Check your project settings and reload.";
  }
}

loadUsers();