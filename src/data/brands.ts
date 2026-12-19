export interface PartnerBrand {
  id: string;
  name: string;
  playStoreId: string;
  appStoreId?: string;
  featured?: boolean;
}

export const partnerPlatformSummary = {
  totalDistributions: 60,
  flagshipName: "PesantrenQu",
  playStoreBaseUrl: "https://play.google.com/store/apps/details?id=",
  appStoreBaseUrl: "https://apps.apple.com/id/app/id",
  description:
    "A single multi-brand Flutter codebase compiles, brands, and ships independent Android and iOS applications for PesantrenQu and partner institutions through automated asset generation, runtime configuration, and Fastlane release pipelines.",
};

export const featuredPartnerBrands: PartnerBrand[] = [
  {
    id: "pqu",
    name: "PesantrenQu (Flagship)",
    playStoreId: "id.siesta.app.pesantrenqu",
    appStoreId: "1606900728",
    featured: true,
  },
  {
    id: "alyasini",
    name: "Al YasiniQu",
    playStoreId: "id.siesta.app.madrasahqu.alyasini",
    appStoreId: "1611532011",
    featured: true,
  },
  {
    id: "krapyaku",
    name: "Krapyak-U",
    playStoreId: "id.siesta.app.pesantrenqu.krapyak.alimaksum",
    appStoreId: "1609186570",
    featured: true,
  },
  {
    id: "risalah",
    name: "Ar Risalah Mobile",
    playStoreId: "id.siesta.app.pesantrenqu.arrisalah",
    appStoreId: "1661530884",
    featured: true,
  },
  {
    id: "pmh",
    name: "PMH Mobile",
    playStoreId: "id.siesta.app.pesantrenqu.maslakulhuda.kajen.pati",
    appStoreId: "6449520927",
    featured: true,
  },
  {
    id: "alfusaqu",
    name: "AlfusaQu",
    playStoreId: "id.siesta.app.pesantrenqu.alfurqon.sanden",
    appStoreId: "1609211126",
    featured: true,
  },
  {
    id: "assalafie",
    name: "Assalafie Babakan Mobile",
    playStoreId: "id.siesta.app.pesantrenqu.assalafie.babakan.ciwaringin",
    appStoreId: "6448840690",
    featured: true,
  },
  {
    id: "kwagean",
    name: "Pondok Kwagean",
    playStoreId: "id.siesta.app.pesantrenqu.kwagean.kediri",
    appStoreId: "6780780842",
  },
  {
    id: "alamin",
    name: "Al Amin Manyar",
    playStoreId: "id.siesta.app.pesantrenqu.alamin.manyar.gresik",
    appStoreId: "6740137676",
  },
  {
    id: "albadar",
    name: "My Al-Badar",
    playStoreId: "id.siesta.app.pesantrenqu.albadar.parepare.sulsel",
    appStoreId: "6755033011",
  },
  {
    id: "almuhajirin",
    name: "Al Muhajirin Mobile",
    playStoreId: "id.siesta.app.pesantrenqu.almuhajirin.purwakarta",
    appStoreId: "6751620333",
  },
  {
    id: "kauman",
    name: "Kauman Lasem Mobile",
    playStoreId: "id.siesta.app.pesantrenqu.kauman.lasem",
    appStoreId: "6740805787",
  },
  {
    id: "mhf",
    name: "MHF Mobile",
    playStoreId: "id.siesta.app.pesantrenqu.alanwar.sarang.rembang",
    appStoreId: "6784636837",
  },
  {
    id: "hmsmart",
    name: "HM-SMART",
    playStoreId: "id.siesta.app.sqoola.harapanmulya.kendal",
    appStoreId: "6751622792",
  },
  {
    id: "darby",
    name: "DARBY MOBILE",
    playStoreId: "id.siesta.app.pesantrenqu.darulmaghfuralkhotiby.banyuwangi",
    appStoreId: "6478907470",
  },
  {
    id: "yppmu",
    name: "YPPMU",
    playStoreId: "id.siesta.app.pesantrenqu.yppmu.bengkak",
    appStoreId: "1604115309",
  },
];
