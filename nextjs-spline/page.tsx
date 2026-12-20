import AthaIconSplineScene from "./AthaIconSplineScene";

export default function AthaIconPage() {
  // Replace with your published Spline URL after uploading assets/brochure/*.jpg to Spline AI:
  const SPLINE_SCENE_URL =
    "https://prod.spline.design/YOUR_SCENE_ID/scene.splinecode";

  return (
    <main className="min-h-screen bg-[#0F151B] text-[#F6F2EA]">
      <header className="fixed left-0 right-0 top-0 z-40 flex items-center justify-between px-8 py-5">
        <div className="font-serif text-xl tracking-[0.2em]">ĀTHA ICON</div>
        <div className="text-[11px] uppercase tracking-[0.2em] text-[#C9A864]">
          3 &amp; 4 BHK · Shops
        </div>
      </header>

      <AthaIconSplineScene sceneUrl={SPLINE_SCENE_URL} cameraName="Camera" />
    </main>
  );
}
