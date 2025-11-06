import { ImageWithFallback } from "./figma/ImageWithFallback";

const galleryImages = [
  {
    url: "https://images.unsplash.com/photo-1725813961320-151288b4c4db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJ0aWFsJTIwYXJ0cyUyMHRyYWluaW5nfGVufDF8fHx8MTc2MjM2NjY4OHww&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Martial Arts Training",
    size: "large",
  },
  {
    url: "https://images.unsplash.com/photo-1651707999616-be901bcc97fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3hpbmclMjBneW0lMjB3b3Jrb3V0fGVufDF8fHx8MTc2MjMwNzAxMXww&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Boxing Gym Workout",
    size: "medium",
  },
  {
    url: "https://images.unsplash.com/photo-1608583252022-09323426b8b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYXJhdGUlMjBkb2pvfGVufDF8fHx8MTc2MjM2NjkyOHww&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Karate Dojo",
    size: "medium",
  },
  {
    url: "https://images.unsplash.com/photo-1550759807-50dc0b381a1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJ0aWFsJTIwYXJ0cyUyMGluc3RydWN0b3J8ZW58MXx8fHwxNzYyMjk3OTUyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Martial Arts Instructor",
    size: "large",
  },
  {
    url: "https://images.unsplash.com/photo-1686133368810-24f662f65cad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWNrYm94aW5nJTIwdHJhaW5pbmd8ZW58MXx8fHwxNzYyMzY2OTMzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Kickboxing Training",
    size: "medium",
  },
  {
    url: "https://images.unsplash.com/photo-1599677100002-bc1b29f4a02a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqaXUlMjBqaXRzdSUyMHNwYXJyaW5nfGVufDF8fHx8MTc2MjM2NjkzM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Jiu Jitsu Sparring",
    size: "medium",
  },
];

export function PhotoGallery() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl text-gray-900 mb-4">
            <span className="text-red-600">Nossa</span> Galeria
          </h2>
          <p className="text-gray-600 text-lg">
            Experiencie a energia e dedicação na Iron Fist MMA
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-lg group cursor-pointer shadow-sm hover:shadow-md transition-shadow ${
                image.size === "large" ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <ImageWithFallback
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                style={{ minHeight: image.size === "large" ? "500px" : "250px" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white text-lg">{image.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">
            Junte-se a nossa comunidade de lutadore e transforme sua vida
          </p>
          <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-md transition-colors">
            Veja Mais Fotos
          </button>
        </div>
      </div>
    </div>
  );
}
