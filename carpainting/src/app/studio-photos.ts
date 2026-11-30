type PhotoText = Readonly<{ en: string; al: string; sq: string }>;

export interface StudioPhoto {
  src: string;
  srcset: string;
  width: number;
  height: number;
  alt: PhotoText;
  caption: PhotoText;
}

function text(en: string, al: string): PhotoText {
  return { en, al, sq: al };
}

function photo(stem: string, height: number, caption: PhotoText, alt: PhotoText, width = 1440): StudioPhoto {
  const base = 'assets/studio/photos/' + stem;
  return {
    src: base + '-' + width + '.webp',
    srcset: [480, 768, 960, width].map(width => base + '-' + width + '.webp ' + width + 'w').join(', '),
    width,
    height,
    caption,
    alt,
  };
}

export const heroPhotoSizes = '(max-width: 1600px) 92vw, 1472px';
export const paintingPhotoSizes = '(max-width: 800px) 92vw, (max-width: 1600px) 49vw, 784px';

export const heroPhoto = photo('workshop-restored', 1026,
  text('Auto Ngjyrosje Naseri workshop', 'Punëtoria Auto Ngjyrosje Naseri'),
  text('The Auto Ngjyrosje Naseri sign above the open workshop bays and red paint booth.',
    'Tabela Auto Ngjyrosje Naseri mbi hyrjet e hapura të punëtorisë dhe kabinën e kuqe të ngjyrosjes.'), 1533);

export const galleryPhotos = [
  photo('graphite-sedan', 960, text('Graphite sedan under booth lights', 'Sedani ngjyrë grafiti nën dritat e kabinës'),
    text('Rear three-quarter view of a graphite sedan under the paint booth lights.', 'Sedan ngjyrë grafiti, parë pjerrtas nga pas nën dritat e kabinës së lyerjes.')),
  photo('red-hatch', 1800, text('Workshop windows reflected in the red doors', 'Pasqyrimi i dritareve në dyert e kuqe'),
    text('Workshop windows reflected along the red doors and rear quarter panel of a hatchback.', 'Dritaret e punëtorisë pasqyrohen te dyert dhe paneli anësor i pasmë i makinës së kuqe.')),
  photo('white-hatch', 1280, text('Round headlights on the white hatchback', 'Fenerët e rrumbullakët të veturës së bardhë'),
    text('Front three-quarter view of a white hatchback with round headlights outside the workshop.', 'Makinë e bardhë me fenerë të rrumbullakët, parë pjerrtas nga përpara jashtë punëtorisë.')),
  photo('midnight-coupe', 1800, text('Window reflections on the blue coupé', 'Pasqyrimi i dritareve në kupenë blu'),
    text('A dark blue coupe reflects the gridded workshop windows across its roof and hood.', 'Dritaret me kuadrate të punëtorisë pasqyrohen në çatinë dhe kofanon e kupesë blu të errët.')),
  photo('graphite-detail', 1152, text('Light along the front wheel arch', 'Vija e dritës mbi harkun e rrotës'),
    text('Close view of the light reflected along the graphite door and front wheel arch.', 'Pamje nga afër e dritës së pasqyruar përgjatë derës ngjyrë grafiti dhe harkut të rrotës së përparme.')),
];

export const servicePhotos = {
  paint: photo('paint', 960, text('Spraying the exposed boot lid', 'Ngjyrosja e kapakut të bagazhit'),
    text('A technician sprays the exposed red boot lid of a masked car in a paint booth.', 'Një teknik lyen me pistoletë kapakun e kuq të bagazhit të një makine të mbuluar në kabinën e lyerjes.')),
  polish: photo('polish', 960, text('Machine polishing', 'Lustrim me makinë'),
    text('A rotary polishing pad works across a red front fender.', 'Një disk lustrimi punon mbi parafangon e përparme të kuqe.')),
  repair: photo('repair', 960, text('Collision repair', 'Riparim pas aksidentit'),
    text('The exposed rear structure of a silver car is being repaired in a workshop.', 'Struktura e pasme e zbuluar e një makine të argjendtë gjatë riparimit në punishte.')),
};

export const comparisonPairs = [
  {
    title: text('Door panel repair', 'Riparimi i panelit të derës'),
    selectorLabel: text('Door panel', 'Paneli i derës'),
    description: text('The door had a dent and the side moulding was missing. After the panel repair, the surface reflects evenly and the trim is back in place.',
      'Dera kishte një gropëzim dhe i mungonte shiriti anësor. Pas riparimit, paneli pasqyron dritën njëtrajtshëm dhe shiriti është në vend.'),
    serviceHref: '#service-repair',
    service: text('Bodywork repair', 'Riparim karoserie'),
    before: photo('door-before', 720, text('Before repair', 'Para riparimit'),
      text('Dented dark door panel with missing side moulding.', 'Panel dere i errët me gropëzime dhe pa shiritin mbrojtës anësor.')),
    after: photo('door-after', 720, text('After repair', 'Pas riparimit'),
      text('Repaired door with smooth reflections and its side moulding fitted.', 'Dera e riparuar me reflektime të njëtrajtshme dhe shiritin anësor të montuar.')),
  },
  {
    title: text('Headlight restoration', 'Restaurimi i fenerit'),
    selectorLabel: text('Headlight', 'Feneri'),
    description: text('The cloudy lens obscured the reflectors. Polishing cleared the lens so the individual reflectors are visible again.',
      'Lentja e mjegulluar i fshihte reflektorët. Pas polirimit të lentes, reflektorët duken përsëri qartë.'),
    serviceHref: '#service-polish',
    service: text('Headlight polishing', 'Polirim fenerësh'),
    before: photo('lamp-before', 720, text('Before polishing', 'Para lustrimit'),
      text('Hazy lens obscuring the reflectors of a silver car’s headlight.', 'Sipërfaqja e mjegulluar e fenerit të një makine të argjendtë fsheh reflektorët.')),
    after: photo('lamp-after', 720, text('After polishing', 'Pas lustrimit'),
      text('Clear headlight lens showing the individual reflectors after polishing.', 'Pas lustrimit, reflektorët dallohen qartë përmes sipërfaqes së fenerit.')),
  },
];
