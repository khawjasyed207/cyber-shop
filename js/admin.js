<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Admin Dashboard | Cyber Hardware Lab</title>
  <link rel="stylesheet" href="./css/styles.css">
  <script type="module" src="./js/admin.js"></script>

  <style>
    .admin-hero {
      padding: clamp(2.5rem, 7vw, 5rem) 0;
    }

    .admin-hero .hero-title {
      font-size: clamp(2.3rem, 6vw, 4rem);
    }

    .admin-main {
      padding-block: 2rem 4rem;
    }

    .admin-card {
      overflow: hidden;
      border: 1px solid #dce5f2;
      border-radius: 1rem;
      background: #fff;
      box-shadow: 0 12px 36px rgb(13 29 53 / 8%);
      color: #10213d;
    }

    .admin-card-header {
      padding: clamp(1rem, 3vw, 1.75rem);
    }

    .admin-status {
      margin: 0.75rem 0 0;
      padding: 0.75rem 1rem;
      border-left: 3px solid #0891b2;
      border-radius: 0.375rem;
      background: #eef7ff;
    }

    .admin-table-wrap {
      overflow-x: auto;
    }

    .admin-table {
      width: 100%;
      min-width: 34rem;
      border-collapse: collapse;
      text-align: left;
    }

    .admin-table th,
    .admin-table td {
      padding: 0.875rem 1rem;
      border-top: 1px solid #e3eaf4;
    }

    .admin-table th {
      background: #f1f6fc;
      font-size: 0.875rem;
    }

    .admin-table tbody tr:hover {
      background: #f6faff;
    }
  </style>
</head>
<body>
  <div class="hero-shell">
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand-link" href="./index.html">Cyber Hardware Lab</a>
        <a class="header-cta" href="./catalogue.html#catalogue">
          Back to catalogue
        </a>
      </div>
    </header>

    <section class="admin-hero" aria-labelledby="admin-title">
      <div class="container">
        <h1 id="admin-title" class="hero-title">Admin Dashboard</h1>
        <p class="hero-subtitle">View accounts registered with Cyber Hardware Lab.</p>
      </div>
    </section>
  </div>

  <main class="container admin-main">
    <section class="admin-card" aria-labelledby="users-heading">
      <div class="admin-card-header">
        <h2 id="users-heading" class="section-title">User accounts</h2>
        <p id="admin-status" class="admin-status" role="status">
          Checking admin access…
        </p>
      </div>

      <div class="admin-table-wrap"
           role="region"
           aria-label="User accounts table"
           tabindex="0">
        <table class="admin-table">
          <thead>
            <tr>
              <th scope="col">Email</th>
              <th scope="col">Created</th>
              <th scope="col">Status</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody id="users-list"></tbody>
        </table>
      </div>
    </section>
  </main>
</body>
</html>