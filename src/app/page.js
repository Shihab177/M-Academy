import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <section className="bg-gray-800 min-h-screen w-full">
      <nav className="h-20 w-full bg-gray-300">
        <p className={`pt-6 text-center`}>
          <Link href="/dashboard">login dashboard</Link>
        </p>
      </nav>
      <main>
        You can automatically self-host any Google Font. Fonts are included
        stored as static assets and served from the same domain as your
        deployment, meaning no requests are sent to Google by the browser when
        the user visits your site. To start using a Google Font, import your
        chosen font from next/font/google:
      </main>
    </section>
  );
};

export default page;
