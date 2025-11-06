import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Clock } from "lucide-react";

interface ScheduleClass {
  id: string;
  name: string;
  time: string;
  instructor: string;
  level: string;
}

const scheduleData: { [key: string]: ScheduleClass[] } = {
  Segunda: [
    { id: "mon1", name: "Boxing", time: "6:00 - 7:00", instructor: "Mike Chen", level: "Iniciante" },
    { id: "mon2", name: "Muay Thai", time: "10:00 - 11:30", instructor: "Sarah Johnson", level: "Intermediário" },
    { id: "mon3", name: "Jiu Jitsu", time: "18:00 - 19:30", instructor: "Carlos Silva", level: "Misto" },
    { id: "mon4", name: "Kickboxing", time: "19:30 - 20:30", instructor: "Alex Rivera", level: "Avançado" },
  ],
  Terça: [
    { id: "tue1", name: "Karate", time: "7:00 - 8:00", instructor: "Ken Takahashi", level: "Iniciante" },
    { id: "tue2", name: "MMA Training", time: "12:00 - 13:30", instructor: "James Williams", level: "Avançado" },
    { id: "tue3", name: "Boxing", time: "18:00 - 19:30", instructor: "Mike Chen", level: "Misto" },
  ],
  Quarta: [
    { id: "wed1", name: "Muay Thai", time: "6:00 - 7:30", instructor: "Sarah Johnson", level: "Intermediário" },
    { id: "wed2", name: "Jiu Jitsu", time: "10:00 - 11:30", instructor: "Carlos Silva", level: "Avançado" },
    { id: "wed3", name: "Kickboxing", time: "18:00 - 19:00", instructor: "Alex Rivera", level: "Misto" },
    { id: "wed4", name: "Wrestling", time: "19:30 - 21:00", instructor: "Tom Anderson", level: "Intermediário" },
  ],
  Quinta: [
    { id: "thu1", name: "Boxing", time: "7:00 - 8:00", instructor: "Mike Chen", level: "Iniciante" },
    { id: "thu2", name: "Karate", time: "12:00 - 13:30", instructor: "Ken Takahashi", level: "Avançado" },
    { id: "thu3", name: "MMA", time: "18:00 - 19:30", instructor: "James Williams", level: "Misto" },
  ],
  Sexta: [
    { id: "fri1", name: "Muay Thai", time: "6:00 - 7:30", instructor: "Sarah Johnson", level: "Misto" },
    { id: "fri2", name: "Jiu Jitsu Open Mat", time: "10:00 - 12:00", instructor: "Carlos Silva", level: "Misto" },
    { id: "fri3", name: "Boxing Sparring", time: "18:00 - 19:30", instructor: "Mike Chen", level: "Intermediário" },
    { id: "fri4", name: "Kickboxing", time: "19:30 - 20:30", instructor: "Alex Rivera", level: "Iniciante" },
  ],
  Sábado: [
    { id: "sat1", name: "Kids Martial Arts", time: "9:00 - 10:00", instructor: "Ken Takahashi", level: "Kids" },
    { id: "sat2", name: "Open Gym", time: "10:00 - 12:00", instructor: "All Instructors", level: "Misto" },
    { id: "sat3", name: "MMA Fundamentos", time: "13:00 - 14:30", instructor: "James Williams", level: "Iniciante" },
  ],
};

export function ClassSchedule() {
  const [selectedClass, setSelectedClass] = useState<ScheduleClass | null>(null);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    trainedBefore: "",
  });

  const handleClassClick = (day: string, classItem: ScheduleClass) => {
    setSelectedClass(classItem);
    setSelectedDay(day);
    setIsDialogOpen(true);
  };

  const sendToWhatsApp = () => {
    if (!selectedClass || !selectedDay) return;

    const { name: className, instructor, time, level } = selectedClass;
    const { name, email, phone, trainedBefore } = formData;

    const message =
      `👋 Olá! Quero agendar uma *aula experimental*.\n\n` +
      `📌 *Dados do aluno:*\n` +
      `• Nome: ${name}\n` +
      `• Email: ${email}\n` +
      `• Telefone: ${phone}\n` +
      `• Já treinou antes: ${trainedBefore}\n\n` +
      `📅 *Aula escolhida:*\n` +
      `• Dia: ${selectedDay}\n` +
      `• Aula: ${className}\n` +
      `• Instrutor: ${instructor}\n` +
      `• Horário: ${time}\n` +
      `• Nível: ${level}`;

    const encodedMessage = encodeURIComponent(message);
    const phoneNumber = "5541998510002"; // coloque o número do WhatsApp da academia

    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendToWhatsApp();
    setIsDialogOpen(false);
    setFormData({ name: "", email: "", phone: "", trainedBefore: "" });
  };

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl text-gray-900 mb-4">
            <span className="text-red-600">Grade</span> de Horários
          </h2>
          <p className="text-gray-600 text-lg">
            Clique em qualquer classe para agendar sua aula experimental gratuita
          </p>
        </div>

        {/* Grade de aulas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {Object.entries(scheduleData).map(([day, classes]) => (
            <div
              key={day}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="bg-gradient-to-r from-red-600 to-red-700 px-4 py-3">
                <h3 className="text-xl text-white">{day}</h3>
              </div>
              <div className="p-4 space-y-3">
                {classes.map((classItem) => (
                  <button
                    key={classItem.id}
                    onClick={() => handleClassClick(day, classItem)}
                    className="w-full text-left p-4 bg-gray-50 hover:bg-red-50 border border-gray-200 hover:border-red-300 rounded-lg transition-all group cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-gray-900 group-hover:text-red-600 transition-colors">
                        {classItem.name}
                      </h4>
                      <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">
                        {classItem.level}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {classItem.time}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Instrutor: {classItem.instructor}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Modal de agendamento */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="bg-white border-gray-200">
            <DialogHeader>
              <DialogTitle className="text-2xl text-gray-900">
                Agende sua Aula <span className="text-red-600">Experimental Grátis</span>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                {selectedClass && (
                  <div className="mt-4 space-y-2">
                    <p className="text-lg text-gray-900">{selectedClass.name}</p>
                    <p className="flex items-center gap-2">
                      <Clock size={16} />
                      {selectedClass.time}
                    </p>
                    <p>Instrutor: {selectedClass.instructor}</p>
                    <p>Nível: {selectedClass.level}</p>
                  </div>
                )}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div>
                <Label htmlFor="name" className="text-gray-700">
                  Nome Completo
                </Label>
                <Input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="bg-white border-gray-300 mt-1"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-gray-700">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="bg-white border-gray-300 mt-1"
                  placeholder="seu.email@example.com"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-gray-700">
                  Telefone
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="bg-white border-gray-300 mt-1"
                  placeholder="(41)99999-9999"
                />
              </div>

              <div>
                <Label htmlFor="train" className="text-gray-700">
                  Já treinou antes?
                </Label>
                <select
                  id="train"
                  required
                  value={formData.trainedBefore}
                  onChange={(e) =>
                    setFormData({ ...formData, trainedBefore: e.target.value })
                  }
                  className="w-full bg-white border border-gray-300 rounded-md mt-1 p-2 focus:outline-none focus:ring-2 focus:ring-red-600"
                >
                  <option value="">Selecione uma opção</option>
                  <option value="Sim, já treinei antes">Sim, já treinei antes</option>
                  <option value="Não, será minha primeira vez">
                    Não, será minha primeira vez
                  </option>
                </select>
              </div>

              <Button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white cursor-pointer"
              >
                Agendar Aula Experimental
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
