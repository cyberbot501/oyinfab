"use client";

import { GarmentSelector } from "@/components/studio/GarmentSelector";
import { MannequinCanvas } from "@/components/studio/MannequinCanvas";
import { StudioSummaryBar } from "@/components/studio/StudioSummaryBar";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useCart } from "@/hooks/useCart";
import { useStudio } from "@/hooks/useStudio";

export default function StudioPage() {
  const {
    cap,
    outerwear,
    top,
    bottom,
    shoes,
    setCap,
    setOuterwear,
    setTop,
    setBottom,
    setShoes,
    updateSlotFabric,
    totalPrice,
    buildOutfit,
    saveStudioOutfit,
  } = useStudio();

  const { addItem } = useCart();

  async function handleSaveLook(name: string, notes?: string) {
    const outfit = buildOutfit(name, notes);
    await saveStudioOutfit(outfit);
  }

  function handleAddLookToCart(name: string, notes?: string) {
    const outfit = buildOutfit(name, notes);
    addItem({
      productId: outfit.id,
      name: `Custom Look: ${outfit.name}`,
      subtitle: `${outfit.top.fabric} • Studio Bespoke`,
      price: outfit.totalPrice,
      size: "L",
      colorName: outfit.top.colorName,
      colorHex: outfit.outerwear?.colorHex ?? outfit.top.colorHex,
      accentHex: "#bd6f4d",
      garmentType: outfit.outerwear ? "jacket" : "hoodie",
      quantity: 1,
      customOutfit: outfit,
    });
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-6 py-10 lg:px-10">
      <SectionHeader
        title="Build your look"
        subtitle="Choose your pieces, colors, and fabrics. Preview your combination, then save it or add it to your bag."
        ctaLabel="Saved Looks"
        ctaHref="/account"
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <MannequinCanvas
            cap={cap}
            outerwear={outerwear}
            top={top}
            bottom={bottom}
            shoes={shoes}
          />
        </div>
        <div className="lg:col-span-7">
          <GarmentSelector
            cap={cap}
            outerwear={outerwear}
            top={top}
            bottom={bottom}
            shoes={shoes}
            onSelectCap={setCap}
            onSelectOuterwear={setOuterwear}
            onSelectTop={setTop}
            onSelectBottom={setBottom}
            onSelectShoes={setShoes}
            onChangeFabric={updateSlotFabric}
          />
        </div>
      </div>

      <StudioSummaryBar
        totalPrice={totalPrice}
        items={[cap, outerwear, top, bottom, shoes]}
        onSaveLook={handleSaveLook}
        onAddLookToCart={handleAddLookToCart}
      />
    </div>
  );
}
