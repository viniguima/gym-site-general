import { Button } from "./ui/button";
import { ArrowRight, Award, Users, Dumbbell } from "lucide-react";

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="home" className="relative min-h-screen flex items-center bg-gray-50 overflow-hidden pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1725813961320-151288b4c4db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJ0aWFsJTIwYXJ0cyUyMHRyYWluaW5nfGVufDF8fHx8MTc2MjM2NjY4OHww&ixlib=rb-4.1.0&q=80&w=1080')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-red-50 border border-red-200 px-4 py-2 rounded-full mb-6">
              <span className="text-red-600 text-sm uppercase tracking-wider">
                Forge Seu Espírito de Lutador
              </span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl text-gray-900 mb-6 leading-tight">
              Liberte Seu
              <br />
              <span className="text-red-600">Guerreiro Interior</span>
            </h1>
            
            <p className="text-xl text-gray-700 mb-8 max-w-lg">
            Transforme seu corpo, aguce sua mente e domine a arte do combate na Iron Fist Martial Arts.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Button
                onClick={() => scrollToSection("classes")}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg"
              >
                Agende sua Aula Experimental Grátis
                <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button
                onClick={() => scrollToSection("plans")}
                variant="outline"
                className="border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-8 py-6 text-lg"
              >
                Confira os Planos
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center lg:text-left">
                <div className="flex items-center gap-2 mb-2 justify-center lg:justify-start">
                  <Award className="text-red-600" size={24} />
                  <span className="text-3xl text-gray-900">15+</span>
                </div>
                <p className="text-gray-600 text-sm">Anos de Experiência</p>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center gap-2 mb-2 justify-center lg:justify-start">
                  <Users className="text-red-600" size={24} />
                  <span className="text-3xl text-gray-900">150+</span>
                </div>
                <p className="text-gray-600 text-sm">Membros ativos</p>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center gap-2 mb-2 justify-center lg:justify-start">
                  <Dumbbell className="text-red-600" size={24} />
                  <span className="text-3xl text-gray-900">20+</span>
                </div>
                <p className="text-gray-600 text-sm">Aulas Semanais</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </div>
  );
}
