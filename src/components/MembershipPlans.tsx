import { Check } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";

const plans = [
  {
    name: "Básico",
    price: "R$129,00",
    period: "Mensal",
    description: "Perfeito para iniciante",
    features: [
      "Acesso as turmas de iniciante",
      "Três vezes por semana",
      "Acesso a uma modalidade a sua escolha",
    ],
    popular: false,
  },
  {
    name: "Advanced",
    price: "R$169,00",
    period: "Mensal",
    description: "Indicado para praticamentes dedicados, com sede de aprender",
    features: [
      "Aula 3 vezes na semana",
      "Mais de uma modalidade",
      "Armário Privado",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "$190,00",
    period: "Mensal",
    description: "Passe ultimate",
    features: [
      "Acesso a todas as modalidades",
      "Acesso a todos os horários de treino",
      "Treino específico de competição",
    ],
    popular: false,
  },
];

export function MembershipPlans() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl text-gray-900 mb-4">
            <span className="text-red-600">Planos de </span> Mensalidade
          </h2>
          <p className="text-gray-600 text-lg">
            Escolha o plano que se encaixa melhor com suas metas de treino
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative bg-white border ${
                plan.popular
                  ? "border-red-600 shadow-lg shadow-red-600/10 scale-105"
                  : "border-gray-200"
              } transition-transform hover:scale-105`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-1 rounded-full text-sm uppercase tracking-wide">
                    Mais Popular
                  </span>
                </div>
              )}

              <CardHeader className="text-center pb-8 pt-8">
                <CardTitle className="text-2xl mb-2 text-gray-900">{plan.name}</CardTitle>
                <CardDescription className="text-gray-600 mb-4">
                  {plan.description}
                </CardDescription>
                <div className="mt-4">
                  <span className="text-5xl text-red-600">{plan.price}</span>
                  <span className="text-gray-600 ml-2">{plan.period}</span>
                </div>
              </CardHeader>

              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="pt-6">
                <Button

                  className={`w-full cursor-pointer ${
                    plan.popular
                      ? "bg-red-600 hover:bg-red-700"
                      : "bg-gray-900 hover:bg-gray-200 text-gray-900"
                  } text-white`}
                >
                  Bora começar
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

      </div>
    </div>
  );
}
