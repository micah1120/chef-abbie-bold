import { useLayoutEffect, useState } from "react";
import LoadingOverlay from "@/components/home/LoadingOverlay";
import EditorialHero from "@/components/home/EditorialHero";
import CredentialsStrip from "@/components/home/CredentialsStrip";
import SignatureServices from "@/components/home/SignatureServices";
import PlatesGallery from "@/components/home/PlatesGallery";
import CtaBand from "@/components/home/CtaBand";

export default function Home() {
  const [ready, setReady] = useState(false);

  // the page must open at the top, never at a restored scroll position
  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, [ready]);

  return (
    <>
      <LoadingOverlay onReveal={() => setReady(true)} />
      {ready && (
        <>
          <EditorialHero />
          <CredentialsStrip />
          <SignatureServices />
          <PlatesGallery />
          <CtaBand />
        </>
      )}
    </>
  );
}