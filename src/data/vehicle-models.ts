// Dataset of popular Brazilian vehicle brands and models
export interface VehicleModel {
  brand: string;
  model: string;
  type: "carro" | "moto";
}

export const VEHICLE_MODELS: VehicleModel[] = [
  // FIAT
  { brand: "Fiat", model: "Fiat Uno", type: "carro" },
  { brand: "Fiat", model: "Fiat Palio", type: "carro" },
  { brand: "Fiat", model: "Fiat Argo", type: "carro" },
  { brand: "Fiat", model: "Fiat Mobi", type: "carro" },
  { brand: "Fiat", model: "Fiat Cronos", type: "carro" },
  { brand: "Fiat", model: "Fiat Pulse", type: "carro" },
  { brand: "Fiat", model: "Fiat Fastback", type: "carro" },
  { brand: "Fiat", model: "Fiat Toro", type: "carro" },
  { brand: "Fiat", model: "Fiat Strada", type: "carro" },
  { brand: "Fiat", model: "Fiat Fiorino", type: "carro" },
  { brand: "Fiat", model: "Fiat Ducato", type: "carro" },
  { brand: "Fiat", model: "Fiat Siena", type: "carro" },
  { brand: "Fiat", model: "Fiat Grand Siena", type: "carro" },
  { brand: "Fiat", model: "Fiat Punto", type: "carro" },
  { brand: "Fiat", model: "Fiat Linea", type: "carro" },
  { brand: "Fiat", model: "Fiat 500", type: "carro" },
  // VOLKSWAGEN
  { brand: "Volkswagen", model: "VW Gol", type: "carro" },
  { brand: "Volkswagen", model: "VW Voyage", type: "carro" },
  { brand: "Volkswagen", model: "VW Polo", type: "carro" },
  { brand: "Volkswagen", model: "VW Polo Sedan (Virtus)", type: "carro" },
  { brand: "Volkswagen", model: "VW Virtus", type: "carro" },
  { brand: "Volkswagen", model: "VW T-Cross", type: "carro" },
  { brand: "Volkswagen", model: "VW Nivus", type: "carro" },
  { brand: "Volkswagen", model: "VW Taos", type: "carro" },
  { brand: "Volkswagen", model: "VW Tiguan", type: "carro" },
  { brand: "Volkswagen", model: "VW Jetta", type: "carro" },
  { brand: "Volkswagen", model: "VW Golf", type: "carro" },
  { brand: "Volkswagen", model: "VW Saveiro", type: "carro" },
  { brand: "Volkswagen", model: "VW Amarok", type: "carro" },
  { brand: "Volkswagen", model: "VW Fox", type: "carro" },
  { brand: "Volkswagen", model: "VW Up!", type: "carro" },
  // CHEVROLET
  { brand: "Chevrolet", model: "Chevrolet Onix", type: "carro" },
  { brand: "Chevrolet", model: "Chevrolet Onix Plus", type: "carro" },
  { brand: "Chevrolet", model: "Chevrolet Tracker", type: "carro" },
  { brand: "Chevrolet", model: "Chevrolet Spin", type: "carro" },
  { brand: "Chevrolet", model: "Chevrolet Montana", type: "carro" },
  { brand: "Chevrolet", model: "Chevrolet S10", type: "carro" },
  { brand: "Chevrolet", model: "Chevrolet Equinox", type: "carro" },
  { brand: "Chevrolet", model: "Chevrolet Cruze", type: "carro" },
  { brand: "Chevrolet", model: "Chevrolet Cruze Sport6", type: "carro" },
  { brand: "Chevrolet", model: "Chevrolet Prisma", type: "carro" },
  { brand: "Chevrolet", model: "Chevrolet Cobalt", type: "carro" },
  { brand: "Chevrolet", model: "Chevrolet Celta", type: "carro" },
  { brand: "Chevrolet", model: "Chevrolet Corsa", type: "carro" },
  { brand: "Chevrolet", model: "Chevrolet Classic", type: "carro" },
  { brand: "Chevrolet", model: "Chevrolet Trailblazer", type: "carro" },
  // FORD
  { brand: "Ford", model: "Ford Ka", type: "carro" },
  { brand: "Ford", model: "Ford Ka Sedan", type: "carro" },
  { brand: "Ford", model: "Ford Fiesta Hatch", type: "carro" },
  { brand: "Ford", model: "Ford Fiesta Sedan", type: "carro" },
  { brand: "Ford", model: "Ford Focus Hatch", type: "carro" },
  { brand: "Ford", model: "Ford Focus Sedan", type: "carro" },
  { brand: "Ford", model: "Ford EcoSport", type: "carro" },
  { brand: "Ford", model: "Ford Territory", type: "carro" },
  { brand: "Ford", model: "Ford Ranger", type: "carro" },
  { brand: "Ford", model: "Ford Maverick", type: "carro" },
  { brand: "Ford", model: "Ford Bronco Sport", type: "carro" },
  { brand: "Ford", model: "Ford Fusion", type: "carro" },
  // HYUNDAI
  { brand: "Hyundai", model: "Hyundai HB20", type: "carro" },
  { brand: "Hyundai", model: "Hyundai HB20S", type: "carro" },
  { brand: "Hyundai", model: "Hyundai HB20X", type: "carro" },
  { brand: "Hyundai", model: "Hyundai Creta", type: "carro" },
  { brand: "Hyundai", model: "Hyundai Tucson", type: "carro" },
  { brand: "Hyundai", model: "Hyundai ix35", type: "carro" },
  { brand: "Hyundai", model: "Hyundai Santa Fe", type: "carro" },
  // TOYOTA
  { brand: "Toyota", model: "Toyota Corolla", type: "carro" },
  { brand: "Toyota", model: "Toyota Corolla Cross", type: "carro" },
  { brand: "Toyota", model: "Toyota Yaris Hatch", type: "carro" },
  { brand: "Toyota", model: "Toyota Yaris Sedan", type: "carro" },
  { brand: "Toyota", model: "Toyota Hilux", type: "carro" },
  { brand: "Toyota", model: "Toyota SW4", type: "carro" },
  { brand: "Toyota", model: "Toyota RAV4", type: "carro" },
  { brand: "Toyota", model: "Toyota Etios Hatch", type: "carro" },
  { brand: "Toyota", model: "Toyota Etios Sedan", type: "carro" },
  { brand: "Toyota", model: "Toyota Camry", type: "carro" },
  // HONDA
  { brand: "Honda", model: "Honda Civic", type: "carro" },
  { brand: "Honda", model: "Honda City", type: "carro" },
  { brand: "Honda", model: "Honda Fit", type: "carro" },
  { brand: "Honda", model: "Honda HR-V", type: "carro" },
  { brand: "Honda", model: "Honda WR-V", type: "carro" },
  { brand: "Honda", model: "Honda CR-V", type: "carro" },
  { brand: "Honda", model: "Honda ZR-V", type: "carro" },
  // RENAULT
  { brand: "Renault", model: "Renault Kwid", type: "carro" },
  { brand: "Renault", model: "Renault Sandero", type: "carro" },
  { brand: "Renault", model: "Renault Logan", type: "carro" },
  { brand: "Renault", model: "Renault Duster", type: "carro" },
  { brand: "Renault", model: "Renault Captur", type: "carro" },
  { brand: "Renault", model: "Renault Oroch", type: "carro" },
  { brand: "Renault", model: "Renault Kardian", type: "carro" },
  // JEEP
  { brand: "Jeep", model: "Jeep Renegade", type: "carro" },
  { brand: "Jeep", model: "Jeep Compass", type: "carro" },
  { brand: "Jeep", model: "Jeep Commander", type: "carro" },
  { brand: "Jeep", model: "Jeep Wrangler", type: "carro" },
  // NISSAN
  { brand: "Nissan", model: "Nissan Kicks", type: "carro" },
  { brand: "Nissan", model: "Nissan Versa", type: "carro" },
  { brand: "Nissan", model: "Nissan Sentra", type: "carro" },
  { brand: "Nissan", model: "Nissan Frontier", type: "carro" },
  { brand: "Nissan", model: "Nissan March", type: "carro" },
  // CITROEN
  { brand: "Citroën", model: "Citroën C3", type: "carro" },
  { brand: "Citroën", model: "Citroën C4 Cactus", type: "carro" },
  { brand: "Citroën", model: "Citroën C3 Aircross", type: "carro" },
  // PEUGEOT
  { brand: "Peugeot", model: "Peugeot 208", type: "carro" },
  { brand: "Peugeot", model: "Peugeot 2008", type: "carro" },
  { brand: "Peugeot", model: "Peugeot 3008", type: "carro" },
  // KIA
  { brand: "Kia", model: "Kia Sportage", type: "carro" },
  { brand: "Kia", model: "Kia Cerato", type: "carro" },
  { brand: "Kia", model: "Kia Seltos", type: "carro" },
  // MITSUBISHI
  { brand: "Mitsubishi", model: "Mitsubishi L200 Triton", type: "carro" },
  { brand: "Mitsubishi", model: "Mitsubishi Outlander", type: "carro" },
  { brand: "Mitsubishi", model: "Mitsubishi Eclipse Cross", type: "carro" },
  { brand: "Mitsubishi", model: "Mitsubishi Pajero Sport", type: "carro" },
  // BMW
  { brand: "BMW", model: "BMW Série 3", type: "carro" },
  { brand: "BMW", model: "BMW X1", type: "carro" },
  { brand: "BMW", model: "BMW X3", type: "carro" },
  // MERCEDES
  { brand: "Mercedes-Benz", model: "Mercedes Classe A", type: "carro" },
  { brand: "Mercedes-Benz", model: "Mercedes Classe C", type: "carro" },
  { brand: "Mercedes-Benz", model: "Mercedes GLA", type: "carro" },
  // AUDI
  { brand: "Audi", model: "Audi A3", type: "carro" },
  { brand: "Audi", model: "Audi Q3", type: "carro" },
  { brand: "Audi", model: "Audi Q5", type: "carro" },
  // CHERY
  { brand: "Chery", model: "Chery Tiggo 5X", type: "carro" },
  { brand: "Chery", model: "Chery Tiggo 7", type: "carro" },
  { brand: "Chery", model: "Chery Tiggo 8", type: "carro" },
  // CAOA CHERY
  { brand: "CAOA Chery", model: "CAOA Chery Arrizo 6", type: "carro" },
  // GWM
  { brand: "GWM", model: "GWM Haval H6", type: "carro" },
  { brand: "GWM", model: "GWM Ora 03", type: "carro" },
  // BYD
  { brand: "BYD", model: "BYD Dolphin", type: "carro" },
  { brand: "BYD", model: "BYD Song Plus", type: "carro" },
  { brand: "BYD", model: "BYD Yuan Plus", type: "carro" },
  // RAM
  { brand: "RAM", model: "RAM Rampage", type: "carro" },
  { brand: "RAM", model: "RAM 1500", type: "carro" },
  // VOLVO
  { brand: "Volvo", model: "Volvo XC40", type: "carro" },
  { brand: "Volvo", model: "Volvo XC60", type: "carro" },

  // === MOTOS ===
  // HONDA
  { brand: "Honda", model: "Honda CG 160", type: "moto" },
  { brand: "Honda", model: "Honda CG 160 Titan", type: "moto" },
  { brand: "Honda", model: "Honda CG 160 Fan", type: "moto" },
  { brand: "Honda", model: "Honda CG 160 Start", type: "moto" },
  { brand: "Honda", model: "Honda Biz 125", type: "moto" },
  { brand: "Honda", model: "Honda Biz 110i", type: "moto" },
  { brand: "Honda", model: "Honda Pop 110i", type: "moto" },
  { brand: "Honda", model: "Honda CB 300F Twister", type: "moto" },
  { brand: "Honda", model: "Honda CB 500F", type: "moto" },
  { brand: "Honda", model: "Honda CB 500X", type: "moto" },
  { brand: "Honda", model: "Honda CBR 650R", type: "moto" },
  { brand: "Honda", model: "Honda XRE 190", type: "moto" },
  { brand: "Honda", model: "Honda XRE 300", type: "moto" },
  { brand: "Honda", model: "Honda NXR 160 Bros", type: "moto" },
  { brand: "Honda", model: "Honda PCX 160", type: "moto" },
  { brand: "Honda", model: "Honda Elite 125", type: "moto" },
  { brand: "Honda", model: "Honda ADV 160", type: "moto" },
  { brand: "Honda", model: "Honda SH 150i", type: "moto" },
  // YAMAHA
  { brand: "Yamaha", model: "Yamaha Factor 150", type: "moto" },
  { brand: "Yamaha", model: "Yamaha Factor 125", type: "moto" },
  { brand: "Yamaha", model: "Yamaha Fazer 250", type: "moto" },
  { brand: "Yamaha", model: "Yamaha MT-03", type: "moto" },
  { brand: "Yamaha", model: "Yamaha MT-07", type: "moto" },
  { brand: "Yamaha", model: "Yamaha MT-09", type: "moto" },
  { brand: "Yamaha", model: "Yamaha XTZ 150 Crosser", type: "moto" },
  { brand: "Yamaha", model: "Yamaha XTZ 250 Lander", type: "moto" },
  { brand: "Yamaha", model: "Yamaha XTZ 250 Ténéré", type: "moto" },
  { brand: "Yamaha", model: "Yamaha YBR 150", type: "moto" },
  { brand: "Yamaha", model: "Yamaha NMAX 160", type: "moto" },
  { brand: "Yamaha", model: "Yamaha Neo 125", type: "moto" },
  { brand: "Yamaha", model: "Yamaha Fluo 125", type: "moto" },
  { brand: "Yamaha", model: "Yamaha R3", type: "moto" },
  // SUZUKI
  { brand: "Suzuki", model: "Suzuki V-Strom 650", type: "moto" },
  { brand: "Suzuki", model: "Suzuki V-Strom 1050", type: "moto" },
  { brand: "Suzuki", model: "Suzuki GSX-S750", type: "moto" },
  { brand: "Suzuki", model: "Suzuki Burgman 125", type: "moto" },
  // BMW
  { brand: "BMW", model: "BMW G 310 GS", type: "moto" },
  { brand: "BMW", model: "BMW G 310 R", type: "moto" },
  { brand: "BMW", model: "BMW R 1250 GS", type: "moto" },
  // KAWASAKI
  { brand: "Kawasaki", model: "Kawasaki Z400", type: "moto" },
  { brand: "Kawasaki", model: "Kawasaki Ninja 400", type: "moto" },
  { brand: "Kawasaki", model: "Kawasaki Versys 650", type: "moto" },
  { brand: "Kawasaki", model: "Kawasaki Z900", type: "moto" },
  // TRIUMPH
  { brand: "Triumph", model: "Triumph Tiger 900", type: "moto" },
  { brand: "Triumph", model: "Triumph Trident 660", type: "moto" },
  // ROYAL ENFIELD
  { brand: "Royal Enfield", model: "Royal Enfield Meteor 350", type: "moto" },
  { brand: "Royal Enfield", model: "Royal Enfield Classic 350", type: "moto" },
  // DAFRA
  { brand: "Dafra", model: "Dafra NH 190", type: "moto" },
  { brand: "Dafra", model: "Dafra Apache 200", type: "moto" },
  // SHINERAY
  { brand: "Shineray", model: "Shineray Jet 125", type: "moto" },
  { brand: "Shineray", model: "Shineray Worker 150", type: "moto" },
  // HAOJUE
  { brand: "Haojue", model: "Haojue DK 150", type: "moto" },
  { brand: "Haojue", model: "Haojue NK 150", type: "moto" },
];

export function searchVehicleModels(query: string, limit = 8): VehicleModel[] {
  if (!query || query.length < 2) return [];
  const lower = query.toLowerCase();
  return VEHICLE_MODELS
    .filter((v) => v.model.toLowerCase().includes(lower) || v.brand.toLowerCase().includes(lower))
    .slice(0, limit);
}
