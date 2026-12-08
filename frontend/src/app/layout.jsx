import "bootstrap/dist/css/bootstrap.min.css";
import "../index.css";
import Providers from "./providers";

export const metadata = {
  title: "Iqra FYP System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Same wrapper as the original Vite index.html — the global CSS
            (index.css and several page stylesheets) is written around it. */}
        <div id="root">
          <Providers>{children}</Providers>
        </div>
      </body>
    </html>
  );
}
