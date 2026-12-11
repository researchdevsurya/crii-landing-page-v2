import { useState, useEffect, useCallback, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import CRILoaderIcon from "./pages/CRILoaderIcon";

const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsConditions = lazy(() => import("./pages/TermsConditions"));
const DubaiHomePage = lazy(() => import("./pages/Dubai/DubaiHomePage"));
const MainPage = lazy(() => import("./pages/V2/MainPage"));
const DeviceShowcase = lazy(() => import("./pages/V2/DeviceShowcase"));
const CinematicScrollGallery = lazy(
  () => import("./pages/V2/CinematicScrollGallery"),
);
const PhotoWallScroll = lazy(() => import("./pages/V2/PhotoWallScroll"));
const AudienceSection = lazy(() => import("./pages/V2/AudienceSection"));
const AppleScrollSection = lazy(() => import("./pages/V2/AppleScrollSection"));
const StudentPathwaysHero = lazy(
  () => import("./pages/V2/StudentPathwaysHero"),
);
const ExploreBeforeYouDecide = lazy(() => import("./pages/V2/ZeroCostSection"));
const RegisterForEvents = lazy(
  () => import("./pages/V2/RegisterForEvents/RegisterForEvents"),
);
const CriEventConsent = lazy(
  () => import("./pages/V2/RegisterForEvents/CriEventConsent"),
);

function PageLoader({ overlay = false }) {
  return (
    <div
      className={
        overlay
          ? "fixed inset-0 z-[9999] flex min-h-[100dvh] w-full items-center justify-center bg-white"
          : "flex min-h-[100dvh] w-full items-center justify-center bg-white"
      }
    >
      <CRILoaderIcon className="w-28 sm:w-36 h-auto" />
    </div>
  );
}

function RouteReadyNotifier({ onMounted }) {
  useEffect(() => {
    onMounted();
  }, [onMounted]);
  return null;
}

export default function App() {
  const [routeMounted, setRouteMounted] = useState(false);
  const [loading, setLoading] = useState(true);

  const handleRouteMounted = useCallback(() => {
    setRouteMounted(true);
  }, []);

  useEffect(() => {
    AOS.init({
      once: false,
      mirror: true,
      duration: 800,
      offset: 50,
      easing: "ease-out-cubic",
    });
  }, []);

  useEffect(() => {
    if (!routeMounted) return;

    let cancelled = false;
    const cleanups = [];

    const finishLoading = () => {
      if (cancelled) return;
      cancelled = true;
      setLoading(false);
      requestAnimationFrame(() => AOS.refresh());
    };

    const waitForWindowLoad =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise((resolve) => {
            const onLoad = () => resolve();
            window.addEventListener("load", onLoad, { once: true });
            cleanups.push(() => window.removeEventListener("load", onLoad));
          });

    const waitForFonts = document.fonts?.ready || Promise.resolve();

    const waitForEagerImages = new Promise((resolve) => {
      const rafId = requestAnimationFrame(() => {
        const pendingImgs = Array.from(document.images).filter(
          (img) => img.loading !== "lazy" && !img.complete,
        );
        if (pendingImgs.length === 0) {
          resolve();
          return;
        }
        let remaining = pendingImgs.length;
        const onSettled = () => {
          remaining -= 1;
          if (remaining <= 0) resolve();
        };
        pendingImgs.forEach((img) => {
          img.addEventListener("load", onSettled, { once: true });
          img.addEventListener("error", onSettled, { once: true });
          cleanups.push(() => {
            img.removeEventListener("load", onSettled);
            img.removeEventListener("error", onSettled);
          });
        });
      });
      cleanups.push(() => cancelAnimationFrame(rafId));
    });

    // Safety fallback so a stalled network resource cannot block reveal forever
    const fallbackTimer = setTimeout(finishLoading, 8000);
    cleanups.push(() => clearTimeout(fallbackTimer));

    Promise.all([waitForWindowLoad, waitForFonts, waitForEagerImages]).then(
      finishLoading,
    );

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
    };
  }, [routeMounted]);

  // Play videos only when they enter the viewport and pause when they leave
  useEffect(() => {
    if (loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            const playPromise = video.play();
            if (playPromise !== undefined) {
              playPromise.catch(() => {});
            }
          } else {
            video.pause();
          }
        });
      },
      {
        threshold: 0.15, // Starts playing when 15% visible in viewport
      },
    );

    const observeAllVideos = () => {
      const videos = document.querySelectorAll("video");
      videos.forEach((video) => {
        if (!video.dataset.inviewObserved) {
          video.dataset.inviewObserved = "true";
          video.muted = true;
          video.setAttribute("playsinline", "");
          observer.observe(video);
        }
      });
    };

    observeAllVideos();

    // Observe dynamically mounted videos (e.g., page navigation, lazy-loaded components)
    const mutationObserver = new MutationObserver(() => {
      observeAllVideos();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [loading]);

  return (
    <BrowserRouter>
      {loading && <PageLoader overlay />}
      <div className="w-full min-h-screen flex flex-col bg-white relative">
        <Header />
        <div className="flex-grow">
          <Suspense fallback={<PageLoader />}>
            <RouteReadyNotifier onMounted={handleRouteMounted} />
            <Routes>
              {/* <Route path="/" element={<HomePage />} /> */}
              <Route path="/" element={<MainPage />} />
              {/* <Route path="/fet" element={<DeviceShowcase />} /> */}
              <Route
                path="/loader"
                element={
                  <>
                    <br />
                    <br />
                    <br />
                    <br />
                    <CRILoaderIcon />
                  </>
                }
              />

              {/* <Route path="/scroll" element={<CinematicScrollGallery />} /> */}
              {/* <Route path="/audience" element={<AudienceSection />} /> */}
              {/* <Route path="/apple" element={<AppleScrollSection />} /> */}
              {/* <Route path="/wall" element={<PhotoWallScroll />} /> */}
              {/* <Route path="/pathways" element={<StudentPathwaysHero />} /> */}
              {/* <Route path="/explore" element={<ExploreBeforeYouDecide />} /> */}

              {/* <Route path="/apply" element={<ApplyPage />} /> */}
              <Route path="/apply" element={<RegisterForEvents />} />
              {/* <Route path="/cri_event_concent" element={<CriEventConsent />} /> */}
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsConditions />} />
              <Route path="/dubai" element={<DubaiHomePage />} />
            </Routes>
          </Suspense>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
