const SUPABASE_URL = "https://epyjtihbrbahspxlybmj.supabase.co";
const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_n3LK2u-Xr9pk_i_oT1vgGA_xTm2Z5mp";

const form = document.getElementById("login-form");
const emailInput = document.getElementById("login-email");
const passwordInput = document.getElementById("login-password");
const button = document.getElementById("login-button");
const message = document.getElementById("login-message");

async function setupLogin() {
  try {
    const { createClient } = await import(
      "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm"
    );
    const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const email = emailInput.value.trim();
      const password = passwordInput.value;

      if (!/^[^\s@]+@[^\s@]+$/.test(email)) {
        message.textContent = "Enter a valid email address.";
        emailInput.focus();
        return;
      }

      if (!password) {
        message.textContent = "Enter your password.";
        passwordInput.focus();
        return;
      }

      button.disabled = true;
      message.textContent = "Signing in…";

      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error || !data?.session) {
          message.textContent = "Unable to sign in. Check your email and password.";
          return;
        }

        message.textContent = "Checking account access…";

        const { error: adminError } = await supabase.functions.invoke(
          "manage-users",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${data.session.access_token}`,
            },
            body: { action: "list", page: 1 },
          },
        );

        if (!adminError) {
          window.location.assign("./admin.html");
          return;
        }

        if (adminError.context?.status === 403) {
          window.location.assign("./catalogue.html#catalogue");
          return;
        }

        message.textContent =
          "Signed in, but could not verify your access. Please try again.";
      } catch {
        message.textContent = "Sign-in is unavailable. Please try again.";
      } finally {
        button.disabled = false;
      }
    });

    message.textContent = "";
    button.disabled = false;
  } catch {
    message.textContent =
      "Sign-in could not load. Check your Supabase settings and reload.";
  }
}

setupLogin();
