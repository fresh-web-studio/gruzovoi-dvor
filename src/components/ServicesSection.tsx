import { Link } from "react-router-dom";
import { ServiceIcon } from "./ServiceIcons";
import type { ServiceIconKey } from "./ServiceIcons";

interface Service {
  name: string;
  price: string;
  icon: ServiceIconKey;
  shortDescription: string;
}

// Услуги ДЛЯ ГЛАВНОЙ СТРАНИЦЫ
export const HOME_SERVICES: Service[] = [
  {
    name: "Ремонт двигателей",
    price: "от 30 000 ₽",
    icon: "engineOil",
    shortDescription: "Полная диагностика, ремонт и восстановление двигателей грузовиков.",
  },
  {
    name: "Ремонт КПП",
    price: "от 12 000 ₽",
    icon: "gearboxOil",
    shortDescription: "Капитальный ремонт механических и автоматических коробок передач.",
  },
  {
    name: "Ремонт КПП фирмы ZF",
    price: "от 30 000 ₽",
    icon: "gearboxRemove",
    shortDescription: "Специализированный ремонт коробок передач ZF европейских грузовиков.",
  },
  {
    name: "Ремонт мостов",
    price: "от 10 000 ₽",
    icon: "axleOil",
    shortDescription: "Восстановление передних и задних мостов, замена компонентов.",
  },
  {
    name: "Ремонт ходовой части",
    price: "от 3 000 ₽",
    icon: "frontLeafSpring",
    shortDescription: "Работы по подвеске, амортизаторам, рессорам и стабилизаторам.",
  },
  {
    name: "Сварочные работы",
    price: "от 3 000 ₽",
    icon: "headGasket",
    shortDescription: "Сварка полуавтоматом. Аргонодуговая сварка, кузовной ремонт и восстановление конструкций.",
  },
  {
    name: "Ремонт механической топливной аппаратуры",
    price: "от 3 000 ₽",
    icon: "fuelFilter",
    shortDescription: "Диагностика и ремонт топливных систем дизельных двигателей.",
  },
  {
    name: "Ремонт пневматической тормозной системы",
    price: "от 3 000 ₽",
    icon: "brakeAdjust",
    shortDescription: "Обслуживание и ремонт пневматических тормозов и компрессоров.",
  },
  {
    name: "Профессиональный автоэлектрик для грузовиков с выездом",
    price: "от 3 000 ₽/час",
    icon: "starter",
    shortDescription: "Генераторы, стартеры, электронного блока управления (ЭБУ), проводка. Выезд по Нижнему Тагилу.",
  },
];

// ПОЛНАЯ БАЗА УСЛУГ (для страницы Услуги)
export const ALL_SERVICES: Service[] = [
  {
    name: "Ремонт двигателей",
    price: "от 30 000 ₽",
    icon: "engineOil",
    shortDescription: "Полная диагностика, ремонт и восстановление двигателей грузовиков.",
  },
  {
    name: "Ремонт автоэлектрики грузовиков",
    price: "от 3 000 ₽/час",
    icon: "starter",
    shortDescription: "Генераторы КамАЗ, стартеры Volvo, ЭБУ Scania, CAN-шина МАЗ. Выезд.",
  },
  // Масла, фильтры, жидкости
  {
    name: "Замена масла и фильтра ДВС",
    price: "от 1 500 ₽",
    icon: "engineOil",
    shortDescription: "Плановая замена моторного масла и фильтра с проверкой уровней.",
  },
  {
    name: "Замена фильтра воздушного",
    price: "от 200 ₽",
    icon: "airFilter",
    shortDescription: "Чистый воздух на впуске снижает расход топлива и износ ДВС.",
  },
  {
    name: "Замена фильтра топливного",
    price: "от 400 ₽",
    icon: "fuelFilter",
    shortDescription: "Защита топливной аппаратуры от грязи и влаги в дизельном топливе.",
  },
  {
    name: "Замена масла в КПП",
    price: "от 600 ₽",
    icon: "gearboxOil",
    shortDescription: "Обновление масла в коробке передач для стабильной работы агрегата.",
  },
  {
    name: "Замена масла в мосту заднем",
    price: "от 600 ₽",
    icon: "axleOil",
    shortDescription: "Продление ресурса заднего моста и снижение шума в работе.",
  },
  {
    name: "Замена жидкости ГУР частичная",
    price: "от 750 ₽",
    icon: "powerSteeringFluid",
    shortDescription: "Частичная замена жидкости ГУР для лёгкого и безопасного руления.",
  },
  {
    name: "Замена охлаждающей жидкости",
    price: "от 800 ₽",
    icon: "coolant",
    shortDescription: "Обновление антифриза для защиты двигателя от перегрева и коррозии.",
  },
  {
    name: "Замена ремней генератора",
    price: "от 600 ₽",
    icon: "belt",
    shortDescription: "Замена приводных ремней для надёжной работы генератора и навесного.",
  },
  {
    name: "Шприцевание автомобиля (одна точка смазки)",
    price: "от 75 ₽",
    icon: "greasing",
    shortDescription: "Смазка узлов шасси для снижения износа и устранения скрипов.",
  },
  {
    name: "Регулировка тормозов",
    price: "от 1 500 ₽",
    icon: "brakeAdjust",
    shortDescription: "Настройка тормозной системы для ровного и эффективного торможения.",
  },
  {
    name: "Регулировка стояночного тормоза",
    price: "от 600 ₽",
    icon: "handbrakeAdjust",
    shortDescription: "Обеспечивает надёжную фиксацию автомобиля на уклонах.",
  },
  {
    name: "Замена колодок тормозных FR (передних)",
    price: "от 1 500 ₽",
    icon: "frontBrakePads",
    shortDescription: "Замена передних колодок для стабильного тормозного пути.",
  },
  {
    name: "Замена колодок тормозных RR (задних)",
    price: "от 2 000 ₽",
    icon: "rearBrakePads",
    shortDescription: "Обновление задних колодок для правильного распределения усилий.",
  },
  {
    name: "Замена Тормозных накладок",
    price: "Цена не указана",
    icon: "brakeLining",
    shortDescription: "Замена накладок барабанных тормозов, стоимость зависит от модели.",
  },
  {
    name: "Снятие/Установка КПП",
    price: "от 6 000 ₽",
    icon: "gearboxRemove",
    shortDescription: "Комплексная работа по демонтажу и установке коробки передач.",
  },
  {
    name: "Замена сцепления при снятой КПП",
    price: "от 1 200 ₽",
    icon: "clutch",
    shortDescription: "Замена комплекта сцепления при уже демонтированной КПП.",
  },
  {
    name: "Замена подвесного подшипника",
    price: "от 1 800 ₽",
    icon: "centerBearing",
    shortDescription: "Восстановление опоры карданного вала для устранения вибраций.",
  },
  {
    name: "Замена крестовины карданного вала",
    price: "от 600 ₽",
    icon: "uJoint",
    shortDescription: "Замена крестовины кардана для плавной и тихой работы трансмиссии.",
  },
  {
    name: "Замена сальника хвостовика редуктора",
    price: "от 1 200 ₽",
    icon: "pinionSeal",
    shortDescription: "Устранение течи масла из редуктора заднего моста.",
  },
  {
    name: "Замена шкворней",
    price: "от 10 000 ₽",
    icon: "kingpin",
    shortDescription: "Восстановление поворотных цапф для точного управления и безопасности.",
  },
  {
    name: "Замена рессоры FR (передней)",
    price: "от 1 800 ₽",
    icon: "frontLeafSpring",
    shortDescription: "Замена передней рессоры для корректной высоты и комфорта движения.",
  },
  {
    name: "Замена рессоры RR (задней)",
    price: "от 2 200 ₽",
    icon: "rearLeafSpring",
    shortDescription: "Обновление задней рессоры под рабочую нагрузку и стабильность хода.",
  },
  {
    name: "Замена прокладки ГБЦ",
    price: "от 12 000 ₽",
    icon: "headGasket",
    shortDescription: "Сложный ремонт с заменой прокладки головки блока цилиндров.",
  },
  {
    name: "Замена прокладки клапанной крышки",
    price: "от 1 000 ₽",
    icon: "valveCover",
    shortDescription: "Устранение подтёков масла по периметру клапанной крышки.",
  },
  {
    name: "Регулировка клапанов с протяжкой болтов",
    price: "от 3 500 ₽",
    icon: "valveAdjust",
    shortDescription: "Регулировка тепловых зазоров и протяжка крепежа ГБЦ и крышки.",
  },
  {
    name: "Замена вакуумного насоса",
    price: "от 2 200 ₽",
    icon: "vacuumPump",
    shortDescription: "Замена вакуумного насоса системы усиления тормозов.",
  },
  {
    name: "Снятие/Установка стартера",
    price: "от 1 000 ₽",
    icon: "starter",
    shortDescription: "Демонтаж и монтаж стартера для ремонта или замены.",
  },
  {
    name: "Снятие/Установка генератора",
    price: "от 1 000 ₽",
    icon: "alternator",
    shortDescription: "Снятие и установка генератора для обслуживания или замены.",
  },
  {
    name: "Снятие/Установка ТНВД",
    price: "от 7 500 ₽",
    icon: "injectionPump",
    shortDescription: "Демонтаж и установка топливного насоса высокого давления.",
  },
  {
    name: "Снятие/Установка турбокомпрессора",
    price: "от 6 500 ₽",
    icon: "turbo",
    shortDescription: "Работы по снятию и установке турбокомпрессора.",
  },
];

export function ServicesSection() {
  return (
    <section className="py-16 border-b border-gray-300 bg-muted/40">
      <div className="max-w-7xl mx-auto px-4">
        {/* Заголовок + кнопка */}
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
              Услуги нашего сервиса
            </h2>
            <p className="mt-2 text-sm md:text-base text-muted-foreground">
              Основные направления ремонта и обслуживания грузовой техники.
            </p>
          </div>

          <Link
            to="/uslugi"
            className="
              mt-2 inline-flex w-max 
              items-center justify-center 
              rounded-md bg-[#c92424] 
              px-5 py-2.5 text-sm 
              font-medium text-white 
              hover:bg-[#b02020] transition-colors
            "
          >
            Все услуги
          </Link>
        </div>

        {/* Сетка услуг для главной */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOME_SERVICES.map((service) => {
            const isEngineRepair = service.name === "Ремонт двигателей";
            const isAutoElektrik = service.name === "Профессиональный автоэлектрик для грузовиков с выездом"; // 👈 НОВОЕ

            const card = (
              <article
                key={service.name}
                className="
        border border-border
        rounded-xl
        bg-card
        p-6
        shadow-sm
        hover:border-primary/70 hover:shadow-md
        transition-colors transition-shadow
      "
              >
                <div className="w-16 h-16 rounded-lg border border-border mb-4 flex items-center justify-center bg-primary/5">
                  <ServiceIcon type={service.icon} />
                </div>

                <h3 className="text-base md:text-lg font-semibold text-foreground mb-3">
                  {service.name}
                </h3>

                <p className="text-sm text-muted-foreground mb-4">
                  {service.shortDescription}
                </p>

                <div className="text-sm font-semibold text-foreground">
                  {service.price}
                </div>
              </article>
            );

            // 👈 ОБНОВИ УСЛОВИЕ:
            if (isEngineRepair) {
              return (
                <Link to="/dvigateli" key={service.name} className="block hover:no-underline">
                  {card}
                </Link>
              );
            }

            if (isAutoElektrik) {
              return (
                <Link to="/avtoelektrik" key={service.name} className="block hover:no-underline">
                  {card}
                </Link>
              );
            }

            return card;
          })}

        </div>

      </div>
    </section>
  );
}
