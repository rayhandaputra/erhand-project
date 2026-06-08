import { useEffect, useState } from "react";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
  useRouteError,
  Link,
} from "react-router";
import { Toaster } from "sonner";
import Lenis from "@studio-freight/lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlobalFeedback } from "./components/shared/widgets/GlobalFeedback";
import { GlobalLoader } from "./components/shared/widgets/GlobalLoader";
import { RouteGuard } from "./components/shared/widgets/RouteGuard";
import { useUIStore } from "./components/shared/store/ui";
import { AlertCircle, ArrowLeft, RefreshCcw } from "lucide-react";
import { Button } from "./components/shared/components/Button";

import "./index.css";

export function Layout({ children }: { children: React.ReactNode }) {
  const { theme } = useUIStore();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setIsHydrated(true));

    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    // Apply theme
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    // Sync ScrollTrigger with Lenis
    gsap.registerPlugin(ScrollTrigger);
    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="antialiased font-sans bg-background text-foreground selection:bg-primary/10 selection:text-primary transition-colors duration-300">
        <div className={!isHydrated ? "opacity-0" : "opacity-100 transition-opacity duration-500"}>
          <RouteGuard>
            {children}
          </RouteGuard>
        </div>
        <GlobalLoader />
        <GlobalFeedback />
        <Toaster position="top-right" expand={false} richColors />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary() {
  const error = useRouteError();
  let title = "Application Error";
  let message = "Something went wrong. Our team has been notified.";

  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      title = "404 - Not Found";
      message = "The page you are looking for doesn't exist or has been moved.";
    } else if (error.status === 401) {
      title = "401 - Unauthorized";
      message = "You don't have permission to view this page.";
    }
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <div className="min-h-screen bg-[#FBFBFB] dark:bg-zinc-950 flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        <div className="w-20 h-20 bg-red-50 dark:bg-red-500/10 rounded-3xl flex items-center justify-center mx-auto mb-8">
          <AlertCircle className="w-10 h-10 text-red-500" />
        </div>
        
        <h1 className="text-4xl font-bold tracking-tight mb-4 text-zinc-900 dark:text-white">
          {title}
        </h1>
        
        <p className="text-lg text-zinc-500 dark:text-zinc-400 mb-10 leading-relaxed">
          {message}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            onClick={() => window.location.reload()}
            className="w-full sm:w-auto gap-2 bg-zinc-900 dark:bg-white dark:text-zinc-950"
          >
            <RefreshCcw className="w-4 h-4" />
            Try Again
          </Button>
          
          <Link to="/" className="w-full sm:w-auto">
            <Button variant="outline" className="w-full gap-2 border-zinc-200 dark:border-zinc-800">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </div>

        {process.env.NODE_ENV === "development" && error instanceof Error && (
          <div className="mt-12 text-left bg-zinc-100 dark:bg-zinc-900 rounded-2xl p-6 overflow-hidden">
            <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Debug Information</p>
            <pre className="text-[11px] font-mono text-zinc-600 dark:text-zinc-300 overflow-x-auto">
              {error.stack}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
