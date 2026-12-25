import { useCallback, useEffect, useRef, useState } from "react";
import { onAuthStateChanged, signOut as firebaseSignOut } from "firebase/auth";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import Portfolio from "./components/Portfolio";
import Capabilities from "./components/Capabilities";
import TrackRecord from "./components/TrackRecord";
import About from "./components/About";
import Contact from "./components/Contact";
import Inbox from "./components/Inbox";
import Footer from "./components/Footer";
import Lightbox from "./components/Lightbox";
import { firebaseAuth, firebaseConfigured } from "./lib/firebase";
import content from "./content.json";

const { galleryItems, categoryNames, filters, copy, clients } = content;

function App() {
  const [language, setLanguage] = useState("en");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [pathname, setPathname] = useState(window.location.pathname);
  const [authState, setAuthState] = useState({
    status: firebaseConfigured ? "checking" : "unconfigured",
    user: null,
    reason: ""
  });
  const dialogRef = useRef(null);
  const text = copy[language];
  const inboxAuthenticated = authState.status === "authorized";
  const visibleItems = galleryItems
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => selectedCategory === "all" || item[3] === selectedCategory);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = text.pageTitle;
    document.querySelector('meta[name="description"]').content = text.pageDescription;
  }, [language, text]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (lightboxItem && !dialog.open) dialog.showModal();
    if (!lightboxItem && dialog.open) dialog.close();
  }, [lightboxItem]);

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (!firebaseAuth) return undefined;

    let active = true;
    let generation = 0;
    const unsubscribe = onAuthStateChanged(firebaseAuth, async user => {
      const currentGeneration = ++generation;
      if (!user) {
        if (active) setAuthState({ status: "signed-out", user: null, reason: "" });
        return;
      }

      if (active) setAuthState({ status: "checking", user, reason: "" });

      try {
        const idToken = await user.getIdToken();
        const response = await fetch("/api/auth/session", {
          headers: { Authorization: `Bearer ${idToken}` },
          cache: "no-store"
        });
        const result = await response.json();
        if (!active || currentGeneration !== generation) return;

        if (response.status === 401) {
          await firebaseSignOut(firebaseAuth);
          return;
        }
        if (response.status === 403) {
          setAuthState({ status: "denied", user, reason: result.reason || "" });
          return;
        }
        if (!response.ok) throw new Error(result.error || "Could not verify account access.");

        setAuthState({ status: "authorized", user, reason: "" });
      } catch (error) {
        if (active && currentGeneration === generation) {
          console.error("Could not verify company inbox access:", error instanceof Error ? error.name : "Unknown error");
          setAuthState({ status: "error", user, reason: "" });
        }
      }
    }, error => {
      if (active) {
        console.error("Firebase account state failed:", error instanceof Error ? error.name : "Unknown error");
        setAuthState({ status: "error", user: null, reason: "" });
      }
    });

    return () => {
      active = false;
      generation++;
      unsubscribe();
    };
  }, []);

  const handleInboxSignOut = useCallback(() => {
    if (firebaseAuth) return firebaseSignOut(firebaseAuth);
  }, []);

  const route = pathname.replace(/\/+$/, "") || "/";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  const toggleLanguage = () => setLanguage(current => current === "en" ? "ar" : "en");

  const handleNavigation = event => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return;

    const anchor = event.target instanceof Element ? event.target.closest("a") : null;
    if (!anchor || anchor.target || anchor.hasAttribute("download")) return;

    const destination = new URL(anchor.href);
    const routes = ["/", "/collections", "/about", "/contact", "/inbox"];
    if (destination.origin !== window.location.origin || !routes.includes(destination.pathname)) return;

    event.preventDefault();
    setMenuOpen(false);
    if (destination.pathname !== pathname) {
      window.history.pushState({}, "", destination.pathname);
      setPathname(destination.pathname);
    }
  };

  return (
    <div className="m-0 bg-paper font-sans text-ink" onClick={handleNavigation}>
      <Header text={text} language={language} menuOpen={menuOpen} setMenuOpen={setMenuOpen} toggleLanguage={toggleLanguage} inboxAuthenticated={inboxAuthenticated} />
      <main>
        {route === "/" && (
          <>
            <Hero text={text} />
            <Highlights text={text} />
            <Capabilities text={text} />
          </>
        )}
        {route === "/collections" && (
          <Portfolio text={text} language={language} categoryNames={categoryNames} filters={filters} visibleItems={visibleItems} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} setLightboxItem={setLightboxItem} />
        )}
        {route === "/about" && (
          <>
            <About text={text} />
            <TrackRecord text={text} clients={clients} />
          </>
        )}
        {route === "/contact" && <Contact text={text} />}
        {route === "/inbox" && <Inbox language={language} authState={authState} onSignOut={handleInboxSignOut} />}
      </main>
      <Footer text={text} inboxAuthenticated={inboxAuthenticated} />
      <Lightbox text={text} language={language} lightboxItem={lightboxItem} dialogRef={dialogRef} setLightboxItem={setLightboxItem} />
    </div>
  );
}

export default App;