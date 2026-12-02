import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/study/PageTitle";
import { Card } from "@/components/ui/card";
import { useState } from "react";

export const Route = createFileRoute("/atlas")({
  head: () => ({
    meta: [
      { title: "Rocha Firme — atlas" },
      { name: "description", content: "Estudo para a prova de Geologia." },
      { property: "og:title", content: "Rocha Firme — atlas" },
      { property: "og:description", content: "Estudo para a prova de Geologia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

// Lista de imagens das aulas
const images = [
  { id: 1, src: "/imagens/WhatsApp Image 2026-12-01 at 21.09.57.jpeg", alt: "Imagem da aula 1" },
  { id: 2, src: "/imagens/WhatsApp Image 2026-12-01 at 21.10.16.jpeg", alt: "Imagem da aula 2" },
  { id: 3, src: "/imagens/WhatsApp Image 2026-12-01 at 21.11.07.jpeg", alt: "Imagem da aula 3" },
  { id: 4, src: "/imagens/WhatsApp Image 2026-12-01 at 21.11.08.jpeg", alt: "Imagem da aula 4" },
  { id: 5, src: "/imagens/WhatsApp Image 2026-12-01 at 21.11.18.jpeg", alt: "Imagem da aula 5" },
  { id: 6, src: "/imagens/WhatsApp Image 2026-12-01 at 21.11.19.jpeg", alt: "Imagem da aula 6" },
  { id: 7, src: "/imagens/WhatsApp Image 2026-12-01 at 21.11.35.jpeg", alt: "Imagem da aula 7" },
  { id: 8, src: "/imagens/WhatsApp Image 2026-12-01 at 21.11.37.jpeg", alt: "Imagem da aula 8" },
  { id: 9, src: "/imagens/WhatsApp Image 2026-12-01 at 21.11.38.jpeg", alt: "Imagem da aula 9" },
  { id: 10, src: "/imagens/WhatsApp Image 2026-12-01 at 21.11.40.jpeg", alt: "Imagem da aula 10" },
  { id: 11, src: "/imagens/WhatsApp Image 2026-12-01 at 21.11.42.jpeg", alt: "Imagem da aula 11" },
  { id: 12, src: "/imagens/WhatsApp Image 2026-12-01 at 21.11.44.jpeg", alt: "Imagem da aula 12" },
  { id: 13, src: "/imagens/WhatsApp Image 2026-12-01 at 21.11.49.jpeg", alt: "Imagem da aula 13" },
  { id: 14, src: "/imagens/WhatsApp Image 2026-12-01 at 21.12.05.jpeg", alt: "Imagem da aula 14" },
  { id: 15, src: "/imagens/WhatsApp Image 2026-12-01 at 21.12.57.jpeg", alt: "Imagem da aula 15" },
  { id: 16, src: "/imagens/WhatsApp Image 2026-12-01 at 21.12.58.jpeg", alt: "Imagem da aula 16" },
  { id: 17, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.03.jpeg", alt: "Imagem da aula 17" },
  { id: 18, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.04.jpeg", alt: "Imagem da aula 18" },
  { id: 19, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.08.jpeg", alt: "Imagem da aula 19" },
  { id: 20, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.09.jpeg", alt: "Imagem da aula 20" },
  { id: 21, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.18.jpeg", alt: "Imagem da aula 21" },
  { id: 22, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.19.jpeg", alt: "Imagem da aula 22" },
  { id: 23, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.20.jpeg", alt: "Imagem da aula 23" },
  { id: 24, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.22.jpeg", alt: "Imagem da aula 24" },
  { id: 25, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.26.jpeg", alt: "Imagem da aula 25" },
  { id: 26, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.27.jpeg", alt: "Imagem da aula 26" },
  { id: 27, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.28.jpeg", alt: "Imagem da aula 27" },
  { id: 28, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.29.jpeg", alt: "Imagem da aula 28" },
  { id: 29, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.30.jpeg", alt: "Imagem da aula 29" },
  { id: 30, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.33.jpeg", alt: "Imagem da aula 30" },
  { id: 31, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.34.jpeg", alt: "Imagem da aula 31" },
  { id: 32, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.35.jpeg", alt: "Imagem da aula 32" },
  { id: 33, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.36.jpeg", alt: "Imagem da aula 33" },
  { id: 34, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.37.jpeg", alt: "Imagem da aula 34" },
  { id: 35, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.39.jpeg", alt: "Imagem da aula 35" },
  { id: 36, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.42.jpeg", alt: "Imagem da aula 36" },
  { id: 37, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.45.jpeg", alt: "Imagem da aula 37" },
  { id: 38, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.46.jpeg", alt: "Imagem da aula 38" },
  { id: 39, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.49.jpeg", alt: "Imagem da aula 39" },
  { id: 40, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.52.jpeg", alt: "Imagem da aula 40" },
  { id: 41, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.53.jpeg", alt: "Imagem da aula 41" },
  { id: 42, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.54.jpeg", alt: "Imagem da aula 42" },
  { id: 43, src: "/imagens/WhatsApp Image 2026-12-01 at 21.13.55.jpeg", alt: "Imagem da aula 43" },
  { id: 44, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.31.jpeg", alt: "Imagem da aula 44" },
  { id: 45, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.32.jpeg", alt: "Imagem da aula 45" },
  { id: 46, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.33.jpeg", alt: "Imagem da aula 46" },
  { id: 47, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.34.jpeg", alt: "Imagem da aula 47" },
  { id: 48, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.35.jpeg", alt: "Imagem da aula 48" },
  { id: 49, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.36.jpeg", alt: "Imagem da aula 49" },
  { id: 50, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.37.jpeg", alt: "Imagem da aula 50" },
  { id: 51, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.39.jpeg", alt: "Imagem da aula 51" },
  { id: 52, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.41.jpeg", alt: "Imagem da aula 52" },
  { id: 53, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.42.jpeg", alt: "Imagem da aula 53" },
  { id: 54, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.43.jpeg", alt: "Imagem da aula 54" },
  { id: 55, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.44.jpeg", alt: "Imagem da aula 55" },
  { id: 56, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.45.jpeg", alt: "Imagem da aula 56" },
  { id: 57, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.46.jpeg", alt: "Imagem da aula 57" },
  { id: 58, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.47.jpeg", alt: "Imagem da aula 58" },
  { id: 59, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.48.jpeg", alt: "Imagem da aula 59" },
  { id: 60, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.49.jpeg", alt: "Imagem da aula 60" },
  { id: 61, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.50.jpeg", alt: "Imagem da aula 61" },
  { id: 62, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.51.jpeg", alt: "Imagem da aula 62" },
  { id: 63, src: "/imagens/WhatsApp Image 2026-12-01 at 22.35.52.jpeg", alt: "Imagem da aula 63" },
];

function Page() {
  const [selectedImage, setSelectedImage] = useState<typeof images[0] | null>(null);

  return (
    <div>
      <PageTitle kicker="Atlas visual" title="Imagens das aulas">
        {images.length} fotos dos slides para estudo visual dos minerais e rochas.
      </PageTitle>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((image) => (
          <Card
            key={image.id}
            className="overflow-hidden cursor-pointer hover:border-primary transition-colors"
            onClick={() => setSelectedImage(image)}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-48 object-cover"
              loading="lazy"
            />
          </Card>
        ))}
      </div>

      {/* Modal para imagem ampliada */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage.src}
            alt={selectedImage.alt}
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
